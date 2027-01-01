import ActivityKit
import AppIntents
import StarUI
import SwiftUI
import WidgetKit

/// The star on the Lock Screen while Friday listens, over other apps while it works, and in the Dynamic Island of iPhones that have one.
struct LockStarWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: StarActivity.self) { context in
            let glance = Self.now(context)
            GlancePill(Self.ask(context) == nil ? glance : .asking, words: Self.words(context), trail: Self.trail(context), turns: context.state.turns, form: .card, ask: Self.ask(context), buttons: Self.ask(context).map { AnyView(AnswerButtons(ask: $0, question: context.state.question)) })
                .activityBackgroundTint(GlancePill.night)
                .activitySystemActionForegroundColor(.white)
                .widgetURL(Self.link(glance))
        } dynamicIsland: { context in
            let glance = Self.now(context), turns = context.state.turns
            return DynamicIsland {
                // Beside the camera, so that the open island stays low.
                DynamicIslandExpandedRegion(.leading, priority: 1) {
                    // A question needs the room for its message, so its words stand right beside the star.
                    if let ask = Self.ask(context) {
                        HStack(spacing: 8) { GlanceStar(glance: .asking, turns: turns, size: 24); GlanceAsk(ask) }.padding(.leading, 2).dynamicIsland(verticalPlacement: .belowIfTooWide)
                    } else { GlanceStar(glance: glance, turns: turns, size: 24).padding(.top, 9) }
                }
                DynamicIslandExpandedRegion(.trailing) { if let ask = Self.ask(context) { AnswerButtons(ask: ask, question: context.state.question).padding(.top, 20) } else { GlanceMark(glance: glance, turns: turns).padding(.top, 11) } }
                DynamicIslandExpandedRegion(.center) { if Self.ask(context) != nil { EmptyView() } else if let trail = Self.trail(context), GlanceTrip.fits(glance) { GlanceTrip(glance: glance, trail: trail, turns: turns) } else { GlanceWords(glance: glance, words: Self.words(context), isCentered: true) } }
            } compactLeading: { GlanceStar(glance: glance, turns: turns, size: 15) } compactTrailing: { GlanceSign(glance: glance, turns: turns, trail: Self.trail(context)) } minimal: { GlanceStar(glance: glance, turns: turns, size: 15) }
                .widgetURL(Self.link(glance)).keylineTint(glance.light.color(1))
        }
        .contentMarginsDisabled()
    }

    /// Friday says that it is alive once a minute. If that stops, it can't hear you.
    private static func now(_ context: ActivityViewContext<StarActivity>) -> StarGlance { context.isStale ? .deaf : context.state.glance }
    private static func words(_ context: ActivityViewContext<StarActivity>) -> String? { context.isStale ? nil : context.state.words }
    private static func ask(_ context: ActivityViewContext<StarActivity>) -> Ask? { context.isStale ? nil : context.state.ask }
    private static func trail(_ context: ActivityViewContext<StarActivity>) -> Trail? { context.isStale ? nil : context.state.trail }
    /// At rest, and when it needs an answer, a tap starts to listen: without a link, iOS tells Friday itself that the star was tapped. Otherwise it only opens Friday.
    private static func link(_ glance: StarGlance) -> URL? { [.ready, .asking].contains(glance) ? nil : URL(string: "friday://open") }
}

/// Like the two buttons of a call. In the last two seconds there is only ✕.
private struct AnswerButtons: View {
    let ask: Ask, question: Int

    var body: some View {
        HStack(spacing: 9) {
            Button(intent: NoIntent(question)) { GlanceAnswer(ask, isYes: false) }
            if ask.ears != .soon { Button(intent: YesIntent(question)) { GlanceAnswer(ask, isYes: true) } }
        }
        .buttonStyle(.plain)
    }
}
