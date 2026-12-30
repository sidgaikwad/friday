import ActivityKit
import StarUI
import SwiftUI
import WidgetKit

/// The star on the Lock Screen while Friday listens, over other apps while it works, and in the Dynamic Island of iPhones that have one.
struct LockStarWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: StarActivity.self) { context in
            let glance = Self.now(context)
            GlancePill(glance, words: Self.words(context), trail: Self.trail(context), turns: context.state.turns, form: .card)
                .activityBackgroundTint(GlancePill.night)
                .activitySystemActionForegroundColor(.white)
                .widgetURL(Self.link(glance))
        } dynamicIsland: { context in
            let glance = Self.now(context), turns = context.state.turns
            return DynamicIsland {
                // Beside the camera, so that the open island stays low.
                DynamicIslandExpandedRegion(.leading) { GlanceStar(glance: glance, turns: turns, size: 24).padding(.top, 9) }
                DynamicIslandExpandedRegion(.trailing) { GlanceMark(glance: glance, turns: turns).padding(.top, 11) }
                DynamicIslandExpandedRegion(.center) { if let trail = Self.trail(context), GlanceTrip.fits(glance) { GlanceTrip(glance: glance, trail: trail, turns: turns) } else { GlanceWords(glance: glance, words: Self.words(context), isCentered: true) } }
            } compactLeading: { GlanceStar(glance: glance, turns: turns, size: 15) } compactTrailing: { GlanceSign(glance: glance, turns: turns, trail: Self.trail(context)) } minimal: { GlanceStar(glance: glance, turns: turns, size: 15) }
                .widgetURL(Self.link(glance)).keylineTint(glance.light.color(1))
        }
        .contentMarginsDisabled()
    }

    /// Friday says that it is alive once a minute. If that stops, it can't hear you.
    private static func now(_ context: ActivityViewContext<StarActivity>) -> StarGlance { context.isStale ? .deaf : context.state.glance }
    private static func words(_ context: ActivityViewContext<StarActivity>) -> String? { context.isStale ? nil : context.state.words }
    private static func trail(_ context: ActivityViewContext<StarActivity>) -> Trail? { context.isStale ? nil : context.state.trail }
    /// At rest, and when it needs an answer, a tap starts to listen. Otherwise it only opens Friday.
    private static func link(_ glance: StarGlance) -> URL? { URL(string: [.ready, .asking].contains(glance) ? "friday://listen" : "friday://open") }
}
