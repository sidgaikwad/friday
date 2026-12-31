import SwiftUI

/// Several things from one wish, as small as a pill can show them: one star for each, and where it is now.
public struct Trail: Codable, Hashable, Sendable {
    public enum Mark: String, Codable, Sendable { case waiting = "w", going = "g", done = "d", failed = "f", left = "l", yours = "y" }
    public var marks: [Mark]
    /// The app it is in now, and what it does there. At the end: how many are done, and what is left for you.
    public var place: String?, words: String?, note: String?
    /// It waits for your answer.
    public var asks: Bool
    public init(_ marks: [Mark], place: String? = nil, words: String? = nil, note: String? = nil, asks: Bool = false) { (self.marks, self.place, self.words, self.note, self.asks) = (marks, place, words, note, asks) }

    public var over: Int { marks.count { $0 != .waiting && $0 != .going } }
    /// On the Lock Screen anybody can read it, so there it is only stars.
    public var bare: Trail { Trail(marks, asks: asks) }
    /// Room for each star, but never wider than a pill has.
    static func width(_ count: Int, most: Double = 84) -> Double { min(most, Double(count) * 11) }
}

/// The steps as stars on a line. What is proven shines, and the line between them lights up.
///
/// Only plain shapes: iOS moves nothing else outside of an app.
public struct StarTrail: View {
    let trail: Trail, light: Light, isLarge: Bool, isNight: Bool, turns: Int
    public init(_ trail: Trail, light: Light = .ice, isLarge: Bool = false, isNight: Bool = true, turns: Int = 0) { 
        (self.trail, self.isLarge, self.isNight, self.turns) = (trail, isLarge, isNight, turns)
        // On white, a pale star would be lost.
        self.light = isNight ? light : Light(r: light.r * 0.5, g: light.g * 0.68, b: light.b * 0.93)
    }

    /// Up and down like a constellation, always the same way.
    private static let sway = [0.35, -0.75, 0.55, -0.2, 0.9, -0.55, 0.15, -0.9, 0.6, -0.35, 0.8, -0.6]
    private var faint: Color { isNight ? .white.opacity(0.26) : Color(.sRGB, red: 0.2, green: 0.28, blue: 0.42, opacity: 0.28) }

    public var body: some View {
        GeometryReader { space in
            let wide = space.size.width / Double(max(1, trail.marks.count)), middle = space.size.height / 2, high = isLarge ? middle - 13 : 1.6
            let points = trail.marks.indices.map { CGPoint(x: (Double($0) + 0.5) * wide, y: middle + Self.sway[$0 % Self.sway.count] * high) }
            let size = min(isLarge ? 13 : 7, wide * 0.72)
            // Not always in order: the iPhone does first what needs no other app.
            let lit = points.indices.dropLast().filter { trail.marks[$0] != .waiting && trail.marks[$0 + 1] != .waiting }.map { [points[$0], points[$0 + 1]] }
            ZStack {
                Thread(parts: [points]).stroke(faint.opacity(0.6), style: StrokeStyle(lineWidth: isLarge ? 1 : 0.7, lineCap: .round, dash: isLarge ? [1, 4] : []))
                Thread(parts: lit).stroke(light.color(isNight ? 0.75 : 1), style: StrokeStyle(lineWidth: isLarge ? 1 : 0.8, lineCap: .round))
                if isLarge, isNight { Thread(parts: lit).stroke(light.color(0.35), lineWidth: 3).blur(radius: 4) }
                ForEach(trail.marks.indices, id: \.self) { place in star(trail.marks[place], size).position(points[place]) }
            }
        }
        .accessibilityElement().accessibilityLabel("\(trail.marks.count { $0 == .done }) of \(trail.marks.count) steps are done")
    }

    @ViewBuilder private func star(_ mark: Trail.Mark, _ size: Double) -> some View {
        let glow = mark == .failed ? Light.coral : mark == .yours || mark == .going && trail.asks ? .amber : light
        switch mark {
        case .waiting: Circle().fill(faint).frame(width: size * 0.34, height: size * 0.34)
        case .left: Circle().strokeBorder(faint, lineWidth: 1).frame(width: size * 0.6, height: size * 0.6)
        case .done, .failed, .yours:
            ZStack {
                if isLarge { Circle().fill(RadialGradient(colors: [glow.color(isNight ? 0.6 : 0.4), glow.color(0)], center: .center, startRadius: 0, endRadius: size)).frame(width: size * 2, height: size * 2) }
                Star().fill(mark != .done ? glow.color(1) : isNight ? .white : glow.color(1)).frame(width: size * 1.25, height: size * 1.25)
            }
        case .going:
            ZStack {
                Circle().fill(RadialGradient(colors: [glow.color(0.95), glow.color(0.25), glow.color(0)], center: .center, startRadius: 0, endRadius: size * 1.5)).frame(width: size * 3, height: size * 3)
                    .scaleEffect(turns.isMultiple(of: 2) ? 1 : 0.8)
                Star().fill(isNight ? .white : glow.color(1)).frame(width: size * 2, height: size * 2).rotationEffect(.degrees(90 * Double(turns)))
            }
        }
    }

    private struct Thread: Shape {
        let parts: [[CGPoint]]
        func path(in rect: CGRect) -> Path { Path { path in for part in parts { path.addLines(part) } } }
    }
}

/// An app as a small tile in its own colour, where its real picture can't be had.
public struct AppTile: View {
    let place: String, size: Double, icon: Image?
    public init(_ place: String, size: Double, icon: Image? = nil) { (self.place, self.size, self.icon) = (place, size, icon) }

    public var body: some View {
        if let icon { icon.resizable().scaledToFit().frame(width: size * 1.16, height: size * 1.16).frame(width: size, height: size) } else {
            let look = Self.look(place)
            let shape = RoundedRectangle(cornerRadius: size * 0.26, style: .continuous)
            Image(systemName: look.sign).font(.system(size: size * 0.5, weight: .semibold)).foregroundStyle(look.ink).frame(width: size, height: size)
                .background(LinearGradient(colors: [look.top, look.bottom], startPoint: .top, endPoint: .bottom), in: shape)
                .overlay { shape.strokeBorder(.white.opacity(0.22), lineWidth: 0.6) }
                // Without it a white one is lost on a white card.
                .overlay { shape.strokeBorder(.black.opacity(0.12), lineWidth: 0.6) }
        }
    }

    private struct Look { let sign: String, top: Color, bottom: Color, ink: Color }
    private static func color(_ hex: Int) -> Color { Color(.sRGB, red: Double(hex >> 16 & 255) / 255, green: Double(hex >> 8 & 255) / 255, blue: Double(hex & 255) / 255) }

    private static func look(_ place: String) -> Look {
        func tile(_ sign: String, _ top: Int, _ bottom: Int, _ ink: Int = 0xFFFFFF) -> Look { Look(sign: sign, top: color(top), bottom: color(bottom), ink: color(ink)) }
        return switch place {
        case "Web": tile("safari.fill", 0x3FB4FF, 0x1070EE)
        case "You": tile("person.fill", 0xFFD27A, 0xF0A030, 0x3A2400)
        case "Screen": tile("eye.fill", 0x8C9BB5, 0x55637E)
        case "Mac": tile("laptopcomputer", 0x8C9BB5, 0x55637E)
        case "iPhone": tile("iphone", 0x8C9BB5, 0x55637E)
        case "Calendar": tile("calendar", 0xFFFFFF, 0xEDEFF4, 0xF23B30)
        case "Reminders": tile("checklist", 0xFFFFFF, 0xEDEFF4, 0xFF8A00)
        case "Notes": tile("note.text", 0xFFE27A, 0xFFC52E, 0x6B4A00)
        case "Timer", "Alarm", "Clock": tile(place == "Alarm" ? "alarm.fill" : place == "Timer" ? "timer" : "clock.fill", 0x3A3A3E, 0x111113, 0xFF9F0A)
        case "WhatsApp": tile("phone.bubble.fill", 0x5CEB82, 0x1FBF57)
        case "Messages": tile("message.fill", 0x6BF07C, 0x18C43B)
        case "Telegram": tile("paperplane.fill", 0x4CC2F5, 0x1E94D6)
        case "Mail": tile("envelope.fill", 0x4FC3FF, 0x1B78F2)
        case "Phone": tile("phone.fill", 0x6BF07C, 0x18C43B)
        case "Maps": tile("location.fill", 0x7ADB7F, 0x2E9BE6)
        case "YouTube": tile("play.fill", 0xFF5148, 0xE01B12)
        case "Spotify": tile("music.note", 0x2A2A2C, 0x0E0E0F, 0x35E06B)
        case "Music": tile("music.note", 0xFF6378, 0xF32B48)
        case "App Store": tile("bag.fill", 0x3FB4FF, 0x1070EE)
        case "Zepto": tile("cart.fill", 0x9B5CFF, 0x5A1FC4)
        case "Amazon": tile("cart.fill", 0xFFC46B, 0xF09A1F, 0x3A2400)
        case "Shortcuts": tile("square.stack.3d.up.fill", 0xF25BA8, 0x5B5BF0)
        case "Settings", "System Settings": tile("gearshape.fill", 0xA5ABB8, 0x666D7B)
        case "Light": tile("flashlight.on.fill", 0x3A3A3E, 0x111113)
        case "Battery": tile("battery.75percent", 0x6BF07C, 0x18C43B)
        case "Calculator": tile("plus.forwardslash.minus", 0x3A3A3E, 0x111113, 0xFF9F0A)
        default: tile("app.fill", 0x6F8FC4, 0x3E5C92)
        }
    }
}
