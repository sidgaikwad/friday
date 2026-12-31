// Wood in boards, worked out for every point: sharp from near, and calm from far, where a picture would flicker or be stretched.
const noise = `float h_(vec2 p){ return fract(sin(dot(p, vec2(41.31, 289.17))) * 45758.5453); } float n_(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h_(i), h_(i + vec2(1., 0.)), f.x), mix(h_(i + vec2(0., 1.)), h_(i + 1.), f.x), f.y); } float m_(vec2 p){ return n_(p) * .5 + n_(p * 2.03 + 7.) * .28 + n_(p * 4.1 + 3.) * .15 + n_(p * 8.3) * .07; }`;
/// Gives a material its own look at every place. `code` changes `diffuseColor` and `rough_`.
export function own(material, code, name) {
  const before = material.onBeforeCompile; material.onBeforeCompile = s => {
    before?.call(material, s); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 at_;").replace("#include <begin_vertex>", "#include <begin_vertex>\nat_ = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 at_; float rough_ = 1.; ${noise}`).replace("#include <color_fragment>", `#include <color_fragment>\n${code}`).replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * rough_, .05, 1.);");
  }; material.customProgramCacheKey = () => name; return material;
}
/// Boards of `wide` along x. Fibres and pores are drawn only while they are wider than a point.
export const boards = (wide, along = "at_.xz", { pores = .16, depth = 1 } = {}) => `
  vec2 p = ${along}; float b = p.y / ${wide.toFixed(2)} + 40.5, id = floor(b), in_ = fract(b), own_ = h_(vec2(id, 3.)); p.x += own_ * 31.; float px = max(length(dFdx(p)), length(dFdy(p)));
  float bend = m_(vec2(p.x * .34, p.y * .9 + own_ * 9.)) - .5, ring = m_(vec2(p.x * .22 + own_ * 5., (p.y + bend * .8) * 4.4)), line = sin((p.y + bend * 1.05 + own_ * 3.) * 26.) * .5 + .5, vein = smoothstep(.55, 1., line) * smoothstep(.35, .75, ring);
  float fibre = m_(vec2(p.x * .9, p.y * 96.)) * (1. - smoothstep(.006, .022, px)) + .5 * smoothstep(.006, .022, px), pore = smoothstep(.70, .96, n_(vec2(p.x * 13., p.y * 260.))) * smoothstep(.35, .7, n_(p * vec2(2., 9.))) * (1. - smoothstep(.0015, .0045, px));
  float light_ = .80 + ${depth.toFixed(2)} * (.30 * (own_ - .5) + .46 * (ring - .5) - .17 * vein + .20 * (fibre - .5) - ${pores.toFixed(2)} * pore); float seam = min(in_, 1. - in_) * ${wide.toFixed(2)}; light_ *= mix(1., .36, (1. - smoothstep(.005, .011 + px, seam)));
  diffuseColor.rgb *= light_ * mix(vec3(1.08, .93, .76), vec3(1.02, 1.0, .96), own_ * .5 + ring * .5); rough_ = .84 + .4 * pore + .25 * (ring - .5) + .22 * (fibre - .5);`;
