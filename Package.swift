// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Friday",
    platforms: [.macOS(.v15), .iOS(.v18)],
    products: [
        .library(name: "FridayCore", targets: ["FridayCore"]),
        // The iPhone app, without its start. The project is in iPhone/.
        .library(name: "PhoneUI", targets: ["PhoneUI"]),
        .library(name: "StarUI", targets: ["StarUI"]),
    ],
    dependencies: [
        // Kokoro and Parakeet on the Mac and iPhone, without Python. Apache 2.0.
        .package(url: "https://github.com/FluidInference/FluidAudio.git", exact: "0.18.8"),
    ],
    targets: [
        .target(name: "FridayCore"),
        // Made-up apps to practise on. Never part of Friday itself.
        .target(name: "PretendApps", dependencies: ["FridayCore"]),
        .executableTarget(name: "practice", dependencies: ["FridayCore", "PretendApps"]),
        // Reads and presses real windows. Mac only.
        .target(name: "MacHands", dependencies: ["FridayCore"]),
        .executableTarget(name: "practice-window", dependencies: ["FridayCore", "MacHands", "PretendApps"]),
        // Hears and speaks, on this device only.
        .target(name: "Voice", dependencies: ["FridayCore", .product(name: "FluidAudio", package: "FluidAudio")]),
        // Speaks sentences and reads them back, without a microphone.
        .executableTarget(name: "voice-try", dependencies: ["Voice", "FridayCore"]),
        // Does what you said, start to end.
        .target(name: "FridayEngine", dependencies: ["FridayCore", "MacHands"]),
        .testTarget(name: "FridayEngineTests", dependencies: ["FridayEngine", "FridayCore", "MacHands", "Brains", "PretendApps"]),
        // The ways to reach an AI.
        .target(name: "Brains", dependencies: ["FridayCore"]),
        // Scores the planner on 20 requests, in the pretend app.
        .executableTarget(name: "measure", dependencies: ["FridayCore", "PretendApps", "Brains", "PhoneKit"]),
        // Friday itself: the app, and the Terminal program.
        .executableTarget(name: "friday-app", dependencies: ["FridayCore", "MacHands", "Brains", "FridayEngine", "FridayUI", "StarUI", "ListUI", "Voice", "MacLink"]),
        // The star and its bar. SwiftUI only, so an iPhone app can use it too.
        .target(name: "StarUI"),
        // The table of a wish in several apps, the same in both.
        .target(name: "ListUI", dependencies: ["FridayCore", "StarUI"]),
        // The locked line between the iPhone and the Mac.
        .target(name: "MacLink", dependencies: ["FridayCore"]),
        .testTarget(name: "MacLinkTests", dependencies: ["MacLink"]),
        // The iPhone app's thinking.
        .target(name: "PhoneKit", dependencies: ["FridayCore", "Brains", "MacLink", "StarUI"]),
        .testTarget(name: "PhoneKitTests", dependencies: ["PhoneKit", "MacLink", "Brains", "FridayCore"]),
        // Its screens, and what touches the iPhone. It builds on a Mac too, so that it can be drawn there.
        .target(name: "PhoneUI", dependencies: ["PhoneKit", "StarUI", "ListUI", "FridayCore", "Brains", "MacLink", "Voice"]),
        .testTarget(name: "PhoneUITests", dependencies: ["PhoneUI", "PhoneKit", "ListUI", "StarUI", "FridayCore"]),
        // Friday's windows. They only show things, so they can be drawn without Friday running.
        .target(name: "FridayUI", dependencies: ["FridayCore", "StarUI", "ListUI"]),
        // Draws every screen into a picture, to look at the design.
        .executableTarget(name: "ui-shots", dependencies: ["FridayUI", "StarUI", "ListUI", "FridayCore"]),
        // Shows the bar with a made-up story. Not connected to Friday.
        .executableTarget(name: "star-demo", dependencies: ["StarUI"]),
        .testTarget(name: "FridayCoreTests", dependencies: ["FridayCore", "PretendApps"], exclude: ["FreefallCases"]),
        .testTarget(name: "BrainsTests", dependencies: ["FridayCore", "Brains", "PretendApps"]),
        .testTarget(name: "VoiceTests", dependencies: ["Voice"]),
        .testTarget(name: "MacHandsTests", dependencies: ["FridayCore", "MacHands"]),
        .testTarget(name: "FridayUITests", dependencies: ["FridayUI"]),
        .testTarget(name: "StarUITests", dependencies: ["StarUI"]),
        .testTarget(name: "PretendAppsTests", dependencies: ["FridayCore", "PretendApps"]),
    ]
)
