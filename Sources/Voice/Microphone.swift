import AVFoundation
#if os(macOS)
import CoreAudio
import FridayCore

/// The Mac's microphone, as pieces of 16,000 samples a second. Open only while something needs it.
public class Microphone {
    private var engine: AVAudioEngine?
    private var watch: (any NSObjectProtocol)?

    public init() {}

    public static var isAllowed: Bool { AVCaptureDevice.authorizationStatus(for: .audio) == .authorized }
    /// Asked before and refused: only System Settings can change it.
    public static var isRefused: Bool { [.denied, .restricted].contains(AVCaptureDevice.authorizationStatus(for: .audio)) }
    public static func ask() async -> Bool { await AVCaptureDevice.requestAccess(for: .audio) }

    public static func all() -> [(id: String, name: String)] {
        AVCaptureDevice.DiscoverySession(deviceTypes: [.microphone, .external], mediaType: .audio, position: .unspecified).devices.map { ($0.uniqueID, $0.localizedName) }
    }

    public var isOpen: Bool { engine != nil }
    var mayOpen: Bool { Self.isAllowed }

    /// `lost` is called when the microphone goes away, such as headphones that are taken out.
    public func open(_ id: String?, lost: @escaping @Sendable () -> Void, _ hear: @escaping @Sendable ([Float]) -> Void) throws {
        close()
        guard Self.isAllowed else { throw VoiceTrouble("Friday isn't allowed to use the microphone") }
        let engine = AVAudioEngine()
        if let id, let device = Self.device(id), let unit = engine.inputNode.audioUnit {
            var device = device
            AudioUnitSetProperty(unit, kAudioOutputUnitProperty_CurrentDevice, kAudioUnitScope_Global, 0, &device, UInt32(MemoryLayout<AudioDeviceID>.size))
        }
        let from = engine.inputNode.outputFormat(forBus: 0)
        guard from.sampleRate > 0, from.channelCount > 0, let to = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: 16000, channels: 1, interleaved: false), let convert = Converter(from, to)
        else { throw VoiceTrouble("There is no microphone") }
        engine.inputNode.installTap(onBus: 0, bufferSize: 4096, format: from, block: tap(convert, hear))
        engine.prepare()
        do { try engine.start() } catch { throw VoiceTrouble("The microphone didn't start: \(error.localizedDescription)") }
        self.engine = engine
        watch = NotificationCenter.default.addObserver(forName: .AVAudioEngineConfigurationChange, object: engine, queue: nil) { _ in lost() }
    }

    public func close() {
        if let watch { NotificationCenter.default.removeObserver(watch) }
        watch = nil
        engine?.inputNode.removeTap(onBus: 0)
        engine?.stop()
        engine = nil
    }

    private static func device(_ id: String) -> AudioDeviceID? {
        var place = AudioObjectPropertyAddress(mSelector: kAudioHardwarePropertyTranslateUIDToDevice, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        var uid = id as CFString, found = AudioDeviceID(0), size = UInt32(MemoryLayout<AudioDeviceID>.size)
        let status = withUnsafeMutablePointer(to: &uid) { AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &place, UInt32(MemoryLayout<CFString>.size), $0, &size, &found) }
        return status == noErr && found != 0 ? found : nil
    }
}

#endif

/// Made outside of any actor, because the system calls it on its own sound thread.
func tap(_ convert: Converter, _ hear: @escaping @Sendable ([Float]) -> Void) -> AVAudioNodeTapBlock {
    { buffer, _ in
        let samples = convert(buffer)
        if !samples.isEmpty { hear(samples) }
    }
}

/// Turns a microphone's sound into what the models want. Only ever used from the sound thread.
public final class Converter: @unchecked Sendable {
    let converter: AVAudioConverter, to: AVAudioFormat

    /// `onlyFirst`: with echo removal there are many channels, and the first one is your voice.
    public init?(_ from: AVAudioFormat, _ to: AVAudioFormat, onlyFirst: Bool = false) {
        guard let converter = AVAudioConverter(from: from, to: to) else { return nil }
        if onlyFirst, from.channelCount > 1 { converter.channelMap = [0] }
        (self.converter, self.to) = (converter, to)
    }

    public func callAsFunction(_ buffer: AVAudioPCMBuffer) -> [Float] {
        let room = AVAudioFrameCount(Double(buffer.frameLength) * to.sampleRate / buffer.format.sampleRate) + 32
        guard let out = AVAudioPCMBuffer(pcmFormat: to, frameCapacity: room) else { return [] }
        nonisolated(unsafe) var given = false
        nonisolated(unsafe) let buffer = buffer
        converter.convert(to: out, error: nil) { _, status in
            status.pointee = given ? .noDataNow : .haveData
            defer { given = true }
            return given ? nil : buffer
        }
        guard let data = out.floatChannelData?[0] else { return [] }
        return Array(UnsafeBufferPointer(start: data, count: Int(out.frameLength)))
    }
}

public struct VoiceTrouble: Error, CustomStringConvertible {
    public let description: String
    public init(_ description: String) { self.description = description }
}
