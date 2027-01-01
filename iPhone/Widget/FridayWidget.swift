import AppIntents
import StarUI
import SwiftUI
import WidgetKit

@main
struct FridayWidgets: WidgetBundle {
    var body: some Widget { TalkWidget(); TalkControl(); LockStarWidget() }
}

private struct Now: TimelineEntry { let date = Date.now }
private struct Once: TimelineProvider {
    func placeholder(in context: Context) -> Now { Now() }
    func getSnapshot(in context: Context, completion: @escaping (Now) -> Void) { completion(Now()) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Now>) -> Void) { completion(Timeline(entries: [Now()], policy: .never)) }
}

/// The star on your Home Screen or Lock Screen. One tap, and Friday listens.
struct TalkWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "talk", provider: Once()) { _ in TalkView() }
            .configurationDisplayName("Talk to Friday").description("One tap, and I listen.")
            .supportedFamilies([.systemSmall, .accessoryCircular])
            // The button goes to the edge, so that a tap anywhere counts.
            .contentMarginsDisabled()
    }
}

private struct TalkView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.widgetContentMargins) private var margins
    private let light = Light.ice

    var body: some View {
        // Not a link: any app could open that one too. iOS opens Friday, and runs this in it.
        Button(intent: TalkIntent()) { star.padding(margins).frame(maxWidth: .infinity, maxHeight: .infinity).contentShape(.rect) }
            .buttonStyle(.plain)
            .containerBackground(for: .widget) {
                LinearGradient(colors: [Color(red: 0.07, green: 0.11, blue: 0.24), Color(red: 0.03, green: 0.04, blue: 0.07)], startPoint: .top, endPoint: .bottom)
                    // To the edge, so it never ends in a square.
                    .overlay { RadialGradient(colors: [light.color(0.55), light.color(0.14), light.color(0)], center: .center, startRadius: 0, endRadius: 95) }
            }
            .accessibilityLabel("Talk to Friday")
    }

    private var star: some View {
        Group {
            if family == .accessoryCircular { ZStack { AccessoryWidgetBackground(); Star().padding(13) } } else {
                ZStack {
                    Star().fill(.white).frame(width: 62, height: 62).shadow(color: light.color(0.9), radius: 14)
                    VStack { Spacer(); Text("Talk to Friday").font(.footnote.weight(.semibold)).foregroundStyle(.white) }
                }
            }
        }
    }
}

/// For Control Center, the Lock Screen and the Action button.
struct TalkControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "dev.friday.phone.talk") { ControlWidgetButton(action: TalkIntent()) { Label("Talk to Friday", systemImage: "sparkle") } }
            .displayName("Talk to Friday")
    }
}
