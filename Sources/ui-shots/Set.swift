import AppKit
import CoreImage
import Metal
import SceneKit
import simd
import SwiftUI

/// A photo studio: soft lamps, an iPhone, a MacBook and panes of glass. One unit is one centimetre.
/// Everything is made here from plain shapes, so nothing of it belongs to anybody else.
@MainActor final class PhotoSet {
    let scene = SCNScene(), camera = SCNNode(), stage = SCNNode()
    private let renderer: SCNRenderer
    private let device = MTLCreateSystemDefaultDevice()!
    private let queue: MTLCommandQueue
    private var target: (color: MTLTexture, depth: MTLTexture)?
    nonisolated static let linear = CGColorSpace(name: CGColorSpace.extendedLinearSRGB)!
    let context: CIContext

    init(lamps: Lamps = Lamps()) {
        queue = device.makeCommandQueue()!
        renderer = SCNRenderer(device: device, options: nil)
        context = CIContext(mtlCommandQueue: queue, options: [.workingColorSpace: Self.linear, .workingFormat: CIFormat.RGBAh, .cacheIntermediates: false])
        renderer.scene = scene
        let eye = SCNCamera()
        (eye.fieldOfView, eye.zNear, eye.zFar) = (22, 1, 1000)
        camera.camera = eye
        camera.position = SCNVector3(0, 0, 60)
        scene.rootNode.addChildNode(camera)
        scene.rootNode.addChildNode(stage)
        scene.background.contents = NSColor.clear
        scene.lightingEnvironment.contents = lamps.picture()
        scene.lightingEnvironment.intensity = 1
        renderer.pointOfView = camera
    }

    /// One picture with nothing behind it. It is drawn twice as big and made smaller, so that no edge is jagged.
    func shot(_ width: Int, _ height: Int, at time: Double = 0, finer: Int = 2) -> CIImage {
        let w = width * finer, h = height * finer
        if target?.color.width != w || target?.color.height != h {
            let color = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba16Float, width: w, height: h, mipmapped: false)
            (color.usage, color.storageMode) = ([.renderTarget, .shaderRead], .private)
            let depth = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .depth32Float, width: w, height: h, mipmapped: false)
            (depth.usage, depth.storageMode) = (.renderTarget, .private)
            target = (device.makeTexture(descriptor: color)!, device.makeTexture(descriptor: depth)!)
        }
        let pass = MTLRenderPassDescriptor()
        (pass.colorAttachments[0].texture, pass.colorAttachments[0].loadAction, pass.colorAttachments[0].storeAction) = (target!.color, .clear, .store)
        pass.colorAttachments[0].clearColor = MTLClearColor(red: 0, green: 0, blue: 0, alpha: 0)
        (pass.depthAttachment.texture, pass.depthAttachment.loadAction, pass.depthAttachment.clearDepth, pass.depthAttachment.storeAction) = (target!.depth, .clear, renderer.usesReverseZ ? 0 : 1, .dontCare)
        let work = queue.makeCommandBuffer()!
        // Outside of a running app, nothing that was just placed is there before this.
        SCNTransaction.flush()
        renderer.render(atTime: time, viewport: CGRect(x: 0, y: 0, width: w, height: h), commandBuffer: work, passDescriptor: pass)
        work.commit()
        work.waitUntilCompleted()
        let raw = CIImage(mtlTexture: target!.color, options: [.colorSpace: Self.linear])!.transformed(by: CGAffineTransform(scaleX: 1, y: -1).translatedBy(x: 0, y: -Double(h)))
        guard finer > 1 else { return raw }
        // First no brighter than white: one far too bright dot would otherwise make a jagged edge.
        return (Self.white.apply(extent: raw.extent, arguments: [raw]) ?? raw).clampedToExtent().applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: 1 / Double(finer)]).cropped(to: CGRect(x: 0, y: 0, width: width, height: height))
    }

    private static let white = CIColorKernel(source: "kernel vec4 white(__sample s) { return vec4(min(s.rgb, vec3(1.0)), s.a); }")!

    func save(_ image: CIImage, _ size: CGSize, _ name: String) {
        let box = CGRect(origin: .zero, size: size)
        guard let made = context.createCGImage(image.cropped(to: box), from: box, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!) else { return print("no picture: \(name)") }
        Studio.save(made, name)
    }
}

/// The lamps around the set, painted on the inside of a ball: they are what metal and glass reflect.
struct Lamps {
    var key = SIMD3(0.78, 0.9, 1.0), fill = SIMD3(0.42, 0.55, 1.0), power = 1.0
    /// The lamps overhead and behind. They make everything that lies flat evenly bright.
    var above = 1.0

    func picture() -> CGImage {
        let w = 1024, h = 512
        var dots = [Float](repeating: 1, count: w * h * 4)
        /// A lamp with soft edges. The middle in degrees around and up, half its width and height, and how bright.
        let all: [(SIMD2<Double>, SIMD2<Double>, Double, SIMD3<Double>, Double)] = [
            (SIMD2(-62, 28), SIMD2(16, 34), 9, key, 6), (SIMD2(58, 12), SIMD2(5, 46), 11, key, 3), (SIMD2(-112, 0), SIMD2(9, 60), 2.6, fill, 16),
            (SIMD2(118, 8), SIMD2(12, 50), 2.4, key, 16), (SIMD2(0, 76), SIMD2(70, 9), 6 * above, key, 8), (SIMD2(180, 20), SIMD2(40, 20), 0.5 * above, fill, 20), (SIMD2(0, -70), SIMD2(90, 8), 0.8, fill, 12),
        ]
        for y in 0..<h {
            let up = 90 - (Double(y) + 0.5) / Double(h) * 180
            for x in 0..<w {
                let around = (Double(x) + 0.5) / Double(w) * 360 - 180
                var c = SIMD3(0.010, 0.013, 0.022) * (1 + 0.6 * sin(up * .pi / 180))
                for (at, half, bright, color, soft) in all {
                    var dx = abs(around - at.x); if dx > 180 { dx = 360 - dx }
                    func edge(_ d: Double, _ half: Double) -> Double { let t = min(1, max(0, (half - d) / soft + 0.5)); return t * t * (3 - 2 * t) }
                    c += color * (bright * edge(dx, half.x) * edge(abs(up - at.y), half.y))
                }
                c *= power
                let i = (y * w + x) * 4
                (dots[i], dots[i + 1], dots[i + 2]) = (Float(c.x), Float(c.y), Float(c.z))
            }
        }
        let data = dots.withUnsafeBytes { Data($0) } as CFData
        return CGImage(width: w, height: h, bitsPerComponent: 32, bitsPerPixel: 128, bytesPerRow: w * 16, space: PhotoSet.linear, bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.noneSkipLast.rawValue | CGBitmapInfo.floatComponents.rawValue | CGBitmapInfo.byteOrder32Little.rawValue), provider: CGDataProvider(data: data)!, decode: nil, shouldInterpolate: true, intent: .defaultIntent)!
    }
}

// MARK: Shapes

/// The outline of a box with round corners like Apple's, and which way each point looks.
@MainActor func outline(_ w: Double, _ h: Double, _ r: Double) -> (points: [SIMD2<Double>], looks: [SIMD2<Double>]) {
    let shape = RoundedRectangle(cornerRadius: r * 100, style: .continuous).path(in: CGRect(x: -w * 50, y: -h * 50, width: w * 100, height: h * 100)).cgPath
    var points: [SIMD2<Double>] = []
    func add(_ p: SIMD2<Double>) { if let last = points.last, distance(p, last) < 1e-5 { return }; points.append(p) }
    func at(_ p: CGPoint) -> SIMD2<Double> { SIMD2(p.x, p.y) / 100 }
    shape.applyWithBlock { one in
        let p = one.pointee.points
        switch one.pointee.type {
        case .moveToPoint, .addLineToPoint: add(at(p[0]))
        case .addCurveToPoint:
            let a = points.last!, b = at(p[0]), c = at(p[1]), d = at(p[2])
            for i in 1...20 { let t = Double(i) / 20, s = 1 - t; add(a * (s * s * s) + b * (3 * s * s * t) + c * (3 * s * t * t) + d * (t * t * t)) }
        case .addQuadCurveToPoint: add(at(p[1]))
        default: break
        }
    }
    if distance(points.first!, points.last!) < 1e-5 { points.removeLast() }
    // Always the same way round.
    let n = points.count
    if (0..<n).reduce(0, { $0 + points[$1].x * points[($1 + 1) % n].y - points[($1 + 1) % n].x * points[$1].y }) < 0 { points.reverse() }
    let looks = (0..<n).map { i -> SIMD2<Double> in
        // The nearer neighbour says more: next to a long straight side a corner has begun only a little.
        let a = points[i] - points[(i + n - 1) % n], b = points[(i + 1) % n] - points[i]
        let along = normalize(normalize(a) / length(b) * length(a) + normalize(b))
        return SIMD2(along.y, -along.x)
    }
    return (points, looks)
}

/// A body with round corners and round edges, closed everywhere, so that no light comes through a seam.
@MainActor func slab(_ w: Double, _ h: Double, _ r: Double, deep: Double, bevel: Double = 0, _ material: SCNMaterial) -> SCNNode {
    let (points, looks) = outline(w, h, r), n = points.count, steps = bevel > 0 ? 10 : 0
    // From the back to the front: how far inside, how high, and how much it looks forward.
    var rings: [(inside: Double, z: Double, out: Double, front: Double)] = []
    for i in 0...steps { let a = steps == 0 ? 0 : Double(steps - i) / Double(steps) * .pi / 2; rings.append((bevel * (1 - cos(a)), -deep / 2 + bevel * (1 - sin(a)), cos(a), -sin(a))) }
    rings += rings.reversed().map { ($0.inside, -$0.z, $0.out, -$0.front) }
    var at: [SCNVector3] = [], normals: [SCNVector3] = [], parts: [Int32] = []
    for ring in rings {
        for i in 0..<n {
            let p = points[i] - looks[i] * ring.inside
            at.append(SCNVector3(p.x, p.y, ring.z))
            normals.append(SCNVector3(looks[i].x * ring.out, looks[i].y * ring.out, ring.front))
        }
    }
    for k in 0..<rings.count - 1 {
        for i in 0..<n {
            let a = Int32(k * n + i), b = Int32(k * n + (i + 1) % n), c = a + Int32(n), d = b + Int32(n)
            parts += [a, b, d, a, d, c]
        }
    }
    for (ring, z) in [(rings.count - 1, 1.0), (0, -1.0)] {
        let first = Int32(at.count)
        at.append(SCNVector3(0, 0, rings[ring].z)); normals.append(SCNVector3(0, 0, z))
        for i in 0..<n { at.append(at[ring * n + i]); normals.append(SCNVector3(0, 0, z)) }
        for i in 0..<Int32(n) { let a = first + 1 + i, b = first + 1 + (i + 1) % Int32(n); parts += z > 0 ? [first, a, b] : [first, b, a] }
    }
    let shape = SCNGeometry(sources: [SCNGeometrySource(vertices: at), SCNGeometrySource(normals: normals)], elements: [SCNGeometryElement(indices: parts, primitiveType: .triangles)])
    shape.materials = [material]
    return SCNNode(geometry: shape)
}

/// A flat picture with round corners, laid over the whole shape from corner to corner.
@MainActor func sheet(_ w: Double, _ h: Double, _ r: Double, _ material: SCNMaterial) -> SCNNode {
    let points = [SIMD2(0, 0)] + outline(w, h, r).points, n = Int32(points.count - 1)
    let shape = SCNGeometry(sources: [
        SCNGeometrySource(vertices: points.map { SCNVector3($0.x, $0.y, 0) }), SCNGeometrySource(normals: points.map { _ in SCNVector3(0, 0, 1) }),
        SCNGeometrySource(textureCoordinates: points.map { CGPoint(x: $0.x / w + 0.5, y: 0.5 - $0.y / h) }),
    ], elements: [SCNGeometryElement(indices: (0..<n).flatMap { [0, $0 + 1, ($0 + 1) % n + 1] }, primitiveType: .triangles)])
    shape.materials = [material]
    return SCNNode(geometry: shape)
}

@MainActor enum Stuff {
    static func metal(_ color: NSColor, rough: Double = 0.3) -> SCNMaterial {
        let one = SCNMaterial()
        one.lightingModel = .physicallyBased
        (one.diffuse.contents, one.metalness.contents, one.roughness.contents) = (color, 1.0, rough)
        // Seen very flat, metal mirrors everything behind it: a white thread around each shape. A little less of that.
        one.shaderModifiers = [.fragment: "_output.color.rgb *= 0.22 + 0.78 * smoothstep(0.0, 0.30, abs(dot(_surface.normal, _surface.view)));"]
        return one
    }
    static func glass(_ color: NSColor = .black, rough: Double = 0.04) -> SCNMaterial {
        let one = metal(color, rough: rough)
        one.metalness.contents = 0.0
        return one
    }
    /// Without see-through parts, which a screen doesn't have, and in the colours that SceneKit expects.
    static func flat(_ picture: Any?) -> Any? {
        guard let picture, CFGetTypeID(picture as CFTypeRef) == CGImage.typeID else { return picture }
        let one = picture as! CGImage
        guard let page = CGContext(data: nil, width: one.width, height: one.height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { return picture }
        page.draw(one, in: CGRect(x: 0, y: 0, width: one.width, height: one.height))
        return page.makeImage()
    }

    /// A screen: it shines by itself, whatever the lamps do.
    static func screen(_ picture: Any?) -> SCNMaterial {
        let one = SCNMaterial()
        one.lightingModel = .constant
        one.diffuse.contents = flat(picture)
        (one.diffuse.minificationFilter, one.diffuse.magnificationFilter, one.diffuse.mipFilter, one.diffuse.maxAnisotropy) = (.linear, .linear, .linear, 16)
        return one
    }
    /// Black, whatever the lamps do.
    static func dark() -> SCNMaterial { let one = SCNMaterial(); one.lightingModel = .constant; one.diffuse.contents = NSColor(srgbRed: 0.018, green: 0.021, blue: 0.03, alpha: 1); return one }

    /// The glass over a screen: one soft lamp, seen at a slant. It is only added, so black stays black.
    static func shine() -> SCNMaterial {
        let one = SCNMaterial()
        one.lightingModel = .constant
        one.diffuse.contents = gleam
        (one.diffuse.wrapS, one.diffuse.wrapT, one.blendMode, one.writesToDepthBuffer) = (.clamp, .clamp, .add, false)
        // Light alone: it covers nothing.
        one.shaderModifiers = [.fragment: "_output.color.a = 0.0;"]
        return one
    }
    private static let gleam: CGImage = {
        let side = 512
        var dots = [Float](repeating: 1, count: side * side * 4)
        for y in 0..<side {
            for x in 0..<side {
                let u = Double(x) / Double(side), v = Double(y) / Double(side), at = u + v * 0.42
                func soft(_ a: Double, _ b: Double) -> Double { let t = min(1, max(0, (at - a) / (b - a))); return t * t * (3 - 2 * t) }
                // A sharp side and a soft side, and less of it further down.
                let much = soft(0.50, 0.506) * (1 - soft(0.52, 1.02)) * (1 - 0.75 * v) + 0.45 * soft(0.44, 0.443) * (1 - soft(0.455, 0.46)) * (1 - v)
                for (k, c) in [0.62, 0.80, 1.0].enumerated() { dots[(y * side + x) * 4 + k] = Float(c * much) }
            }
        }
        return CGImage(width: side, height: side, bitsPerComponent: 32, bitsPerPixel: 128, bytesPerRow: side * 16, space: PhotoSet.linear, bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.noneSkipLast.rawValue | CGBitmapInfo.floatComponents.rawValue | CGBitmapInfo.byteOrder32Little.rawValue), provider: CGDataProvider(data: dots.withUnsafeBytes { Data($0) } as CFData)!, decode: nil, shouldInterpolate: true, intent: .defaultIntent)!
    }()
    /// `turn`: how far the thing is turned away from you. The lamp wanders over the glass with it.
    static func move(_ shine: SCNMaterial, turn: Double, much: Double) {
        shine.diffuse.intensity = much
        shine.diffuse.contentsTransform = SCNMatrix4MakeTranslation(turn * 0.9, 0, 0)
    }
    /// A picture as it is, with its own see-through parts.
    static func pane(_ picture: Any?) -> SCNMaterial {
        let one = SCNMaterial()
        one.lightingModel = .constant
        one.diffuse.contents = picture
        (one.diffuse.mipFilter, one.diffuse.maxAnisotropy, one.blendMode, one.isDoubleSided, one.writesToDepthBuffer) = (.linear, 16, .alpha, true, false)
        return one
    }
}

// MARK: The iPhone

/// As big as a real one: 7.19 by 15 centimetres.
@MainActor final class PhoneModel {
    let node = SCNNode()
    let screen: SCNMaterial, shine = Stuff.shine()
    static let size = (w: 7.19, h: 15.0, deep: 0.86, r: 1.34)

    init(_ picture: Any?, metal color: NSColor = NSColor(srgbRed: 0.30, green: 0.36, blue: 0.48, alpha: 1)) {
        let (w, h, deep, r) = Self.size
        let frame = Stuff.metal(color, rough: 0.24)
        let bevel = 0.115
        node.addChildNode(slab(w, h, r, deep: deep, bevel: bevel, frame))
        // The glass lies inside the metal edge, a hair above it.
        let edge = bevel + 0.005
        let front = slab(w - edge * 2, h - edge * 2, r - edge, deep: 0.05, bevel: 0.02, Stuff.dark())
        front.position.z = deep / 2
        node.addChildNode(front)
        screen = Stuff.screen(picture)
        let inset = edge + 0.125
        let face = sheet(w - inset * 2, h - inset * 2, r - inset, screen)
        face.position.z = deep / 2 + 0.027
        node.addChildNode(face)
        let over = sheet(w - edge * 2 - 0.04, h - edge * 2 - 0.04, r - edge - 0.02, shine)
        over.position.z = deep / 2 + 0.029
        over.renderingOrder = 5
        node.addChildNode(over)
        func button(_ side: Double, _ y: Double, _ long: Double) {
            // Lying on its side, so that its round ends point up and down.
            let one = slab(0.3, long, 0.149, deep: 0.1, bevel: 0.03, frame)
            one.eulerAngles.y = side * .pi / 2
            one.position = SCNVector3(side * (w / 2 - 0.012), y, 0)
            node.addChildNode(one)
        }
        button(-1, 3.95, 0.72); button(-1, 2.6, 1.15); button(-1, 1.2, 1.15); button(1, 2.1, 1.85)
        // Where the antennas are, the metal is cut.
        let gap = Stuff.glass(NSColor(srgbRed: 0.13, green: 0.16, blue: 0.22, alpha: 1), rough: 0.5)
        for (x, y, isTop) in [(-1.0, 5.7, false), (1, 5.7, false), (-1, -5.7, false), (1, -5.7, false), (-1, 1, true), (1, -1, true)] {
            let line = SCNNode(geometry: SCNBox(width: isTop ? 0.055 : 0.012, height: isTop ? 0.012 : 0.055, length: deep - bevel * 2, chamferRadius: 0))
            line.geometry?.materials = [gap]
            line.position = isTop ? SCNVector3(x * 2.05, y * (h / 2 - 0.0035), 0) : SCNVector3(x * (w / 2 - 0.0035), y, 0)
            node.addChildNode(line)
        }
    }
}

// MARK: The MacBook

/// About a 14-inch one. Its screen is 30.2 by 19.6 centimetres, and what stands on it is a whole desktop.
@MainActor final class BookModel {
    let node = SCNNode(), lid = SCNNode()
    let screen: SCNMaterial, shine = Stuff.shine()
    static let w = 31.26, deep = 22.12, r = 1.15

    /// `open`: how far, in degrees.
    init(_ picture: Any?, keys: Any?, open: Double = 108, metal color: NSColor = NSColor(srgbRed: 0.115, green: 0.132, blue: 0.185, alpha: 1)) {
        let (w, d, r) = (Self.w, Self.deep, Self.r)
        let body = Stuff.metal(color, rough: 0.38)
        // The lower half lies flat; its front edge looks at you.
        let base = SCNNode()
        let block = slab(w, d, r, deep: 1.02, bevel: 0.12, body)
        base.addChildNode(block)
        let top = sheet(w - 0.26, d - 0.26, r - 0.13, Stuff.pane(keys))
        top.position.z = 0.512
        base.addChildNode(top)
        // The place for your finger, to open it.
        let dent = slab(4.4, 0.5, 0.24, deep: 0.3, bevel: 0.05, Stuff.metal(NSColor(srgbRed: 0.05, green: 0.055, blue: 0.075, alpha: 1), rough: 0.5))
        dent.position = SCNVector3(0, -d / 2 + 0.14, 0.38)
        base.addChildNode(dent)
        base.eulerAngles.x = -.pi / 2
        base.position = SCNVector3(0, -0.51, d / 2)
        node.addChildNode(base)
        // The lid turns around the back edge.
        let tall = 21.4
        let back = slab(w, tall, r, deep: 0.44, bevel: 0.1, body)
        let front = slab(w - 0.24, tall - 0.24, r - 0.12, deep: 0.03, bevel: 0.01, Stuff.dark())
        front.position.z = 0.22
        screen = Stuff.screen(picture)
        let face = sheet(30.2, 19.6, 0.62, screen)
        face.position = SCNVector3(0, 0.33, 0.24)
        let over = sheet(w - 0.3, tall - 0.3, r - 0.15, shine)
        over.position.z = 0.243
        over.renderingOrder = 5
        let hold = SCNNode()
        for one in [back, front, face, over] { hold.addChildNode(one) }
        hold.position = SCNVector3(0, tall / 2 + 0.12, 0)
        lid.addChildNode(hold)
        let bar = SCNNode(geometry: SCNCylinder(radius: 0.36, height: w - 6))
        bar.geometry?.materials = [Stuff.metal(NSColor(srgbRed: 0.07, green: 0.075, blue: 0.09, alpha: 1), rough: 0.5)]
        bar.eulerAngles.z = .pi / 2
        lid.addChildNode(bar)
        lid.eulerAngles.x = -(open - 90) * .pi / 180
        node.addChildNode(lid)
    }
}

/// The keys and the pad below them, as one picture seen from above.
struct KeyDeck: View {
    static let size = CGSize(width: 1240, height: 874.4)
    /// How bright the pad is.
    var pad = 0.028
    private struct Key: View {
        let name: String, wide: Double
        var high = 60.0, isSmall = false
        var body: some View {
            RoundedRectangle(cornerRadius: 9, style: .continuous).fill(LinearGradient(colors: [Color(white: 0.052), Color(white: 0.032)], startPoint: .top, endPoint: .bottom))
                .overlay(RoundedRectangle(cornerRadius: 9, style: .continuous).strokeBorder(LinearGradient(colors: [.white.opacity(0.17), .white.opacity(0.03)], startPoint: .top, endPoint: .bottom), lineWidth: 1))
                .overlay { Text(name).font(.system(size: isSmall ? 12.5 : 19, weight: .regular)).foregroundStyle(.white.opacity(0.74)) }
                .frame(width: wide, height: high)
        }
    }
    private func row(_ names: [String], first: Double = 60, last: Double = 60) -> some View {
        HStack(spacing: 8) { ForEach(Array(names.enumerated()), id: \.offset) { at, name in Key(name: name, wide: at == 0 ? first : at == names.count - 1 ? last : 60, isSmall: name.count > 1) } }
    }
    var body: some View {
        VStack(spacing: 0) {
            VStack(spacing: 8) {
                HStack(spacing: 8) { Key(name: "esc", wide: 93, isSmall: true); ForEach(1..<13) { Key(name: "F\($0)", wide: 60, isSmall: true) }; Key(name: "", wide: 60) }
                row(["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "delete"], last: 93)
                row(["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"], first: 93)
                row(["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "return"], first: 110, last: 111)
                row(["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"], first: 144, last: 145)
                HStack(spacing: 8) {
                    ForEach(["fn", "control", "option"], id: \.self) { Key(name: $0, wide: 60, isSmall: true) }
                    Key(name: "command", wide: 77, isSmall: true); Key(name: "", wide: 332); Key(name: "command", wide: 77, isSmall: true); Key(name: "option", wide: 60, isSmall: true)
                    HStack(alignment: .bottom, spacing: 8) { Key(name: "◀", wide: 60, high: 28, isSmall: true); VStack(spacing: 4) { Key(name: "▲", wide: 60, high: 28, isSmall: true); Key(name: "▼", wide: 60, high: 28, isSmall: true) }; Key(name: "▶", wide: 60, high: 28, isSmall: true) }
                }
            }
            .padding(9)
            .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(Color(white: 0.012)))
            .padding(.top, 46)
            RoundedRectangle(cornerRadius: 20, style: .continuous).fill(.white.opacity(pad))
                .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous).strokeBorder(LinearGradient(colors: [.black.opacity(0.5), .white.opacity(0.14)], startPoint: .top, endPoint: .bottom), lineWidth: 1.5))
                .frame(width: 520, height: 318).padding(.top, 24)
            Spacer(minLength: 0)
        }
        .frame(width: Self.size.width, height: Self.size.height)
    }
}
