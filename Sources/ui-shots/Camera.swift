import AVFoundation
import CoreImage
import CoreImage.CIFilterBuiltins
import FridayUI
import StarUI
import SwiftUI
import VideoToolbox

/// Where finished pictures and films go: beside the code, because they are far too big for it.
let shelf = URL(filePath: ProcessInfo.processInfo.environment["FRIDAY_MEDIA"] ?? ".build/media")

/// Writes one film, picture by picture.
@MainActor final class Film {
    enum Kind {
        /// Ten bits for each colour, so that a dark sky has no steps in it.
        case full
        /// See-through where nothing is: one film to work with, and one that Safari plays.
        case clear
    }
    private struct Reel { let writer: AVAssetWriter, input: AVAssetWriterInput, pages: AVAssetWriterInputPixelBufferAdaptor, isStraight: Bool }
    private var reels: [Reel] = [], count = 0
    private let context: CIContext, box: CGRect
    static let speed = 60

    init(_ name: String, _ width: Int, _ height: Int, _ kind: Kind = .full, context: CIContext) {
        (self.context, box) = (context, CGRect(x: 0, y: 0, width: width, height: height))
        try? FileManager.default.createDirectory(at: shelf, withIntermediateDirectories: true)
        if kind == .full {
            // As good as it gets, however big it is. With a fixed size instead, a dark glow gets rings.
            add(name, .hevc, [kVTCompressionPropertyKey_Quality as String: 0.95, AVVideoProfileLevelKey: "HEVC_Main10_AutoLevel"], page: kCVPixelFormatType_64RGBAHalf)
        } else {
            // The colours of a half see-through dot as they are; Safari's film wants them already mixed with black.
            add(name, .proRes4444, nil, page: kCVPixelFormatType_64RGBAHalf, isStraight: true)
            add(name + "-safari", .hevcWithAlpha, [kVTCompressionPropertyKey_Quality as String: 0.82, kVTCompressionPropertyKey_TargetQualityForAlpha as String: 0.95], page: kCVPixelFormatType_32BGRA)
        }
    }

    private func add(_ name: String, _ codec: AVVideoCodecType, _ squeeze: [String: Any]?, page: OSType, isStraight: Bool = false) {
        let to = shelf.appending(path: name + ".mov")
        try? FileManager.default.removeItem(at: to)
        let writer = try! AVAssetWriter(url: to, fileType: .mov)
        var how: [String: Any] = [AVVideoCodecKey: codec, AVVideoWidthKey: Int(box.width), AVVideoHeightKey: Int(box.height)]
        how[AVVideoColorPropertiesKey] = [AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2, AVVideoTransferFunctionKey: AVVideoTransferFunction_IEC_sRGB, AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2]
        if let squeeze { how[AVVideoCompressionPropertiesKey] = squeeze.merging([AVVideoExpectedSourceFrameRateKey: Self.speed, AVVideoMaxKeyFrameIntervalKey: Self.speed]) { a, _ in a } }
        let input = AVAssetWriterInput(mediaType: .video, outputSettings: how)
        input.expectsMediaDataInRealTime = false
        let pages = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: page, kCVPixelBufferWidthKey as String: Int(box.width), kCVPixelBufferHeightKey as String: Int(box.height), kCVPixelBufferMetalCompatibilityKey as String: true,
        ])
        // Safari may begin before all of it is there.
        writer.shouldOptimizeForNetworkUse = page == kCVPixelFormatType_32BGRA
        writer.add(input)
        writer.startWriting()
        writer.startSession(atSourceTime: .zero)
        reels.append(Reel(writer: writer, input: input, pages: pages, isStraight: isStraight))
    }

    func add(_ picture: CIImage) {
        for reel in reels {
            while !reel.input.isReadyForMoreMediaData { usleep(1000) }
            var page: CVPixelBuffer?
            CVPixelBufferPoolCreatePixelBuffer(nil, reel.pages.pixelBufferPool!, &page)
            guard let page else { continue }
            // As a screen shows it. The Mac's own "709" makes a dark sky three times too bright.
            for (key, value) in [(kCVImageBufferColorPrimariesKey, kCVImageBufferColorPrimaries_ITU_R_709_2), (kCVImageBufferTransferFunctionKey, kCVImageBufferTransferFunction_sRGB), (kCVImageBufferYCbCrMatrixKey, kCVImageBufferYCbCrMatrix_ITU_R_709_2)] { CVBufferSetAttachment(page, key, value, .shouldPropagate) }
            context.render(reel.isStraight ? picture.straight() : picture, to: page, bounds: box, colorSpace: reel.isStraight ? nil : CGColorSpace(name: CGColorSpace.sRGB)!)
            // Only now: with this mark on it, Core Image would take the colours apart a second time.
            CVBufferSetAttachment(page, kCVImageBufferAlphaChannelModeKey, reel.isStraight ? kCVImageBufferAlphaChannelMode_StraightAlpha : kCVImageBufferAlphaChannelMode_PremultipliedAlpha, .shouldPropagate)
            reel.pages.append(page, withPresentationTime: CMTime(value: CMTimeValue(count), timescale: CMTimeScale(Self.speed)))
        }
        count += 1
    }

    func end() {
        for reel in reels {
            reel.input.markAsFinished()
            let done = DispatchSemaphore(value: 0)
            reel.writer.finishWriting { done.signal() }
            done.wait()
            if reel.writer.status != .completed { print("film failed: \(reel.writer.error?.localizedDescription ?? "?")") }
        }
    }
}

/// Moves that begin and end softly.
func ease(_ t: Double) -> Double { let t = min(1, max(0, t)); return t * t * t * (t * (t * 6 - 15) + 10) }
func mix(_ a: Double, _ b: Double, _ t: Double) -> Double { a + (b - a) * t }

/// The light behind everything: a night with a few far lights in it.
struct Night {
    struct Glow { var x, y, wide, high: Double, color: SIMD3<Double> }
    /// Places and sizes are parts of the picture's height, from its middle.
    var ground = SIMD3(0.0016, 0.0024, 0.0062)
    var glows: [Glow]

    static let ice = SIMD3(0.011, 0.040, 0.088), deep = SIMD3(0.005, 0.012, 0.042), violet = SIMD3(0.020, 0.010, 0.050), warm = SIMD3(0.075, 0.022, 0.018)

    /// A soft light behind the thing in the middle; the corners stay dark.
    static func behind(_ y: Double, wide: Double = 0.85, strong: Double = 1, warm: Double = 0) -> Night {
        Night(glows: [
            .init(x: 0, y: y, wide: 1.25, high: 0.80, color: (deep * 0.55 + violet * 0.10) * strong), .init(x: 0, y: y, wide: wide, high: 0.56, color: ice * 0.62 * strong),
            .init(x: -0.52, y: y - 0.16, wide: 0.62, high: 0.46, color: violet * 0.62 * strong), .init(x: 0.56, y: y + 0.08, wide: 0.55, high: 0.42, color: deep * 0.75 * strong + Self.warm * warm),
        ])
    }

    func picture(_ w: Double, _ h: Double) -> CIImage {
        var all = CIImage(color: CIColor(red: ground.x, green: ground.y, blue: ground.z, colorSpace: PhotoSet.linear)!)
        for glow in glows {
            // Many small steps of a curve that ends flat, so that no edge can be seen.
            let one = CIFilter.radialGradient()
            one.center = .zero
            (one.radius0, one.radius1) = (0, 1000)
            one.color0 = CIColor(red: 1, green: 1, blue: 1, alpha: 1, colorSpace: PhotoSet.linear)!
            one.color1 = CIColor(red: 0, green: 0, blue: 0, alpha: 1, colorSpace: PhotoSet.linear)!
            // x*x*(3-2x), twice: soft in the middle and at the end.
            let curve = CIFilter.colorPolynomial()
            curve.inputImage = one.outputImage
            for path in [\CIColorPolynomial.redCoefficients, \.greenCoefficients, \.blueCoefficients] { curve[keyPath: path] = CIVector(x: 0, y: 0, z: 3, w: -2) }
            let tint = CIFilter.colorMatrix()
            tint.inputImage = curve.outputImage?.applyingFilter("CIGammaAdjust", parameters: ["inputPower": 1.6])
            (tint.rVector, tint.gVector, tint.bVector) = (CIVector(x: glow.color.x, y: 0, z: 0, w: 0), CIVector(x: 0, y: glow.color.y, z: 0, w: 0), CIVector(x: 0, y: 0, z: glow.color.z, w: 0))
            let put = CGAffineTransform(translationX: w / 2 + glow.x * h, y: h / 2 + glow.y * h).scaledBy(x: glow.wide * h / 1000, y: glow.high * h / 1000)
            all = tint.outputImage!.transformed(by: put).applyingFilter("CIAdditionCompositing", parameters: [kCIInputBackgroundImageKey: all])
        }
        return all.cropped(to: CGRect(x: 0, y: 0, width: w, height: h))
    }
}

extension CIImage {
    /// A little grain, as much as one step of a colour: it hides the steps in a dark sky.
    func grained(_ seed: Double = 0, much: Double = 1.4) -> CIImage {
        let box = extent
        let noise = CIFilter.randomGenerator().outputImage!
            .transformed(by: CGAffineTransform(translationX: -(seed * 7919).truncatingRemainder(dividingBy: 4096), y: -(seed * 6101).truncatingRemainder(dividingBy: 4096)))
            .applyingFilter("CIColorMatrix", parameters: ["inputRVector": CIVector(x: much / 255, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: much / 255, y: 0, z: 0, w: 0), "inputBVector": CIVector(x: much / 255, y: 0, z: 0, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputBiasVector": CIVector(x: -much / 510, y: -much / 510, z: -much / 510, w: 0)])
        return applyingFilter("CILinearToSRGBToneCurve").applyingFilter("CIAdditionCompositing", parameters: [kCIInputBackgroundImageKey: noise]).applyingFilter("CISRGBToneCurveToLinear").cropped(to: box)
    }

    /// Bright things shine over their edges, as in a real lens.
    func glowing(_ much: Double, _ wide: Double) -> CIImage {
        let bright = applyingFilter("CIColorMatrix", parameters: ["inputBiasVector": CIVector(x: -0.55, y: -0.55, z: -0.55, w: 0)]).applyingFilter("CIColorClamp", parameters: ["inputMinComponents": CIVector(x: 0, y: 0, z: 0, w: 0), "inputMaxComponents": CIVector(x: 4, y: 4, z: 4, w: 1)])
        let soft = bright.clampedToExtent().applyingGaussianBlur(sigma: wide).applyingFilter("CIColorMatrix", parameters: ["inputRVector": CIVector(x: much, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 0, y: much, z: 0, w: 0), "inputBVector": CIVector(x: 0, y: 0, z: much, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0)])
        return soft.applyingFilter("CIAdditionCompositing", parameters: [kCIInputBackgroundImageKey: self]).cropped(to: extent)
    }
}

extension CIImage {
    /// Light alone covers nothing, and a see-through picture would lose it. So it covers as much as it is bright.
    /// This is done with the numbers as they are in the picture: made linear first, faint light gets a hard edge.
    static func solid(_ picture: CGImage) -> CIImage {
        let raw = CIImage(cgImage: picture, options: [.colorSpace: NSNull()])
        return cover.apply(extent: raw.extent, arguments: [raw]) ?? raw
    }
    private static let cover = CIColorKernel(source: "kernel vec4 cover(__sample s) { float a = clamp(max(s.a, max(s.r, max(s.g, s.b))), 0.0, 1.0); return a > 0.0 ? vec4(srgb_to_linear(s.rgb / a) * a, a) : vec4(0.0); }")!
}

extension CIImage {
    /// The colour of each dot apart from how much of it is there, already as a screen shows it.
    func straight() -> CIImage { Self.apart.apply(extent: extent, arguments: [self]) ?? self }
    private static let apart = CIColorKernel(source: "kernel vec4 apart(__sample s) { vec3 c = s.a > 0.0 ? s.rgb / s.a : vec3(0.0); return vec4(linear_to_srgb(clamp(c, 0.0, 1.0)), clamp(s.a, 0.0, 1.0)); }")!
}

/// A whole desktop, for the MacBook: our own picture behind it, a menu bar, Friday's window and its pill.
@MainActor @Observable final class DeskState { var share = 1.0 }

struct Desk<Window: View>: View {
    static var size: CGSize { CGSize(width: 1512, height: 981.3) }
    let bar: BarModel, state: DeskState
    @ViewBuilder var window: Window

    var body: some View {
        ZStack {
            DeskPicture()
            window.frame(width: Studio.size.width, height: Studio.size.height)
                .shadow(color: .black.opacity(0.45), radius: 34, y: 22)
                .scaleEffect(1.24 * (0.93 + 0.07 * state.share)).opacity(state.share)
                .offset(y: -26)
            VStack { Spacer(); BarView<EmptyView>(bar, glass: .real).scaleEffect(1.7, anchor: .bottom).padding(.bottom, -38) }
            VStack(spacing: 0) {
                HStack(spacing: 17) {
                    Spacer()
                    Star().fill(.white.opacity(0.95)).frame(width: 14, height: 14)
                    Image(systemName: "wifi"); Image(systemName: "battery.100percent"); Text("9:41").monospacedDigit()
                }
                .font(.system(size: 14, weight: .medium)).foregroundStyle(.white.opacity(0.92)).padding(.horizontal, 20).frame(height: 37)
                .overlay(alignment: .top) { UnevenRoundedRectangle(bottomLeadingRadius: 11, bottomTrailingRadius: 11, style: .continuous).fill(.black).frame(width: 186, height: 33) }
                Spacer()
            }
        }
        .frame(width: Self.size.width, height: Self.size.height)
        .environment(\.colorScheme, .dark)
    }
}

struct DeskPicture: View {
    var body: some View {
        MeshGradient(width: 4, height: 4, points: [
            [0, 0], [0.33, 0], [0.7, 0], [1, 0], [0, 0.3], [0.28, 0.38], [0.72, 0.24], [1, 0.36], [0, 0.68], [0.38, 0.72], [0.66, 0.6], [1, 0.7], [0, 1], [0.3, 1], [0.7, 1], [1, 1],
        ], colors: [
            Color(red: 0.02, green: 0.04, blue: 0.12), Color(red: 0.03, green: 0.08, blue: 0.22), Color(red: 0.05, green: 0.10, blue: 0.30), Color(red: 0.03, green: 0.04, blue: 0.15),
            Color(red: 0.05, green: 0.13, blue: 0.36), Color(red: 0.10, green: 0.30, blue: 0.68), Color(red: 0.20, green: 0.22, blue: 0.66), Color(red: 0.10, green: 0.08, blue: 0.34),
            Color(red: 0.10, green: 0.10, blue: 0.40), Color(red: 0.36, green: 0.26, blue: 0.74), Color(red: 0.30, green: 0.52, blue: 0.92), Color(red: 0.14, green: 0.16, blue: 0.50),
            Color(red: 0.04, green: 0.03, blue: 0.16), Color(red: 0.24, green: 0.12, blue: 0.42), Color(red: 0.62, green: 0.32, blue: 0.52), Color(red: 0.16, green: 0.08, blue: 0.30),
        ])
    }
}
