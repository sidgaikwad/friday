// The star and the night behind it. The measures are those of the app: Sources/StarUI/LivingStar.swift.
// A star is 46 units wide with its light.

export const lights = {
  ice: [0.55, 0.80, 1.00], amber: [1.00, 0.76, 0.38], mint: [0.42, 0.95, 0.70], coral: [1.00, 0.47, 0.42],
  midnight: [0.55, 0.80, 1.00], carbon: [0.86, 0.89, 0.95], lavender: [0.80, 0.74, 1.00], purple: [0.78, 0.52, 1.00],
  indigo: [0.54, 0.60, 1.00], ocean: [0.42, 0.87, 0.93], rose: [1.00, 0.62, 0.78], sand: [0.95, 0.86, 0.73],
};
// What is behind it, for each of the eight.
export const grounds = {
  midnight: [0.031, 0.043, 0.074], carbon: [0.066, 0.066, 0.070], lavender: [0.105, 0.095, 0.155], purple: [0.080, 0.036, 0.135],
  indigo: [0.038, 0.042, 0.135], ocean: [0.018, 0.066, 0.086], rose: [0.102, 0.046, 0.072], sand: [0.088, 0.076, 0.062],
};

const quad = "#version 300 es\nin vec2 at; out vec2 p; void main(){ p = at; gl_Position = vec4(at, 0., 1.); }";
const noise = "float noise(vec2 c){ return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(c, vec2(39.346, 11.135))) * 24634.6345) - 1.; }";
// Four points, with sides that curve in.
const four = "float four(vec2 q, float r){ q = abs(q) / r; float f = pow(q.x + 1e-4, .56) + pow(q.y + 1e-4, .56); return 1. - smoothstep(1. - fwidth(f) * .75, 1. + fwidth(f) * .75, f); }";

function program(gl, vertex, fragment) {
  const it = gl.createProgram();
  for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const one = gl.createShader(kind);
    gl.shaderSource(one, text); gl.compileShader(one);
    if (!gl.getShaderParameter(one, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(one));
    gl.attachShader(it, one);
  }
  gl.linkProgram(it);
  const places = {};
  return { it, at: name => (places[name] ??= gl.getUniformLocation(it, name)) };
}

function shape(gl, made, parts, data) {
  const all = gl.createVertexArray();
  gl.bindVertexArray(all);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  const step = parts.reduce((sum, [, size]) => sum + size, 0) * 4;
  let from = 0;
  for (const [name, size] of parts) {
    const place = gl.getAttribLocation(made.it, name);
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, gl.FLOAT, false, step, from);
    from += size * 4;
  }
  return { all, count: data.length * 4 / step };
}

const whole = [-1, -1, 1, -1, -1, 1, 1, 1];

export class Star {
  static wide = 100; // units the canvas shows

  constructor(canvas) {
    this.canvas = canvas;
    canvas.width = canvas.height = 1500;
    const gl = this.gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) return;
    this.glow = program(gl, quad, `#version 300 es
      precision highp float; in vec2 p; out vec4 o; uniform vec3 light; uniform float energy, turn, wide, flare; ${noise} ${four}
      void main(){
        vec2 u = p * wide * .5; float r = length(u);
        float h = r / (18. * (.5 + .5 * energy) * (1. + flare * .5));
        float halo = h < .4 ? mix(.6, .2, h / .4) : h < 1. ? mix(.2, 0., (h - .4) / .6) : 0.;
        halo = halo * .8 + .16 * exp(-r / 7.5) + .045 * exp(-r / 17.);
        float across = exp(-abs(u.y) * 3.4) * pow(max(0., 1. - abs(u.x) / 44.), 2.2), down = exp(-abs(u.x) * 3.4) * pow(max(0., 1. - abs(u.y) / 30.), 2.2);
        vec3 c = light * halo + mix(light, vec3(1.), .3) * (across * .55 + down * .34);
        float a = turn * 1.5708; vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * u;
        float core = (7. + 4. * energy + 4. * flare) * .5;
        c += vec3(1.) * four(q, core) + vec3(.42) * exp(-r / (1.5 + flare));
        // Nothing may be left at the edge.
        c *= smoothstep(50., 36., r);
        c += noise(gl_FragCoord.xy) / 255. * step(.002, max(c.r, c.b));
        c = max(c, 0.); o = vec4(c, max(c.r, max(c.g, c.b)));
      }`);
    this.whole = shape(gl, this.glow, [["at", 2]], whole);

    this.beam = program(gl, `#version 300 es
      in vec2 at; in vec3 ray; out vec2 p; uniform float time, reach, wide;
      void main(){
        p = at;
        float twinkle = .45 + .55 * abs(sin(time * 3.4 * ray.z + ray.y)), far = 21. * ray.z * twinkle * reach;
        vec2 u = vec2(at.x * far, at.y * mix(.44, .10, at.x)); float c = cos(ray.x), s = sin(ray.x);
        gl_Position = vec4(mat2(c, s, -s, c) * u / (wide * .5), 0., 1.);
      }`, `#version 300 es
      precision highp float; in vec2 p; out vec4 o; uniform vec3 light;
      void main(){
        float soft = 1. - smoothstep(.2, 1., abs(p.y)), t = p.x;
        vec3 near = vec3(1.), middle = mix(light, vec3(1.), .45), far = mix(light, vec3(1.), .2);
        float a = t < .35 ? mix(1., .85, t / .35) : mix(.85, 0., (t - .35) / .65);
        o = vec4((t < .35 ? mix(near, middle, t / .35) : mix(middle, far, (t - .35) / .65)) * a * soft * .54, 0.); o.a = max(o.r, max(o.g, o.b));
      }`);
    const rays = [];
    for (let i = 0; i < 52; i++) {
      const one = [i / 52 * 2 * Math.PI + Math.sin(i * 7.3) * 0.10, i * 2.39, 0.5 + 0.5 * Math.abs(Math.sin(i * 3.1))];
      for (const [x, y] of [[0, -1], [1, -1], [0, 1], [0, 1], [1, -1], [1, 1]]) rays.push(x, y, ...one);
    }
    this.rays = shape(gl, this.beam, [["at", 2], ["ray", 3]], rays);

    this.dust = program(gl, `#version 300 es
      in vec4 spark; out float left; out float isStar; uniform float time, energy, wide, dots, flown;
      void main(){
        float far = fract(flown * spark.y + spark.z), d = 3. + pow(far, .8) * (15. + 26. * energy);
        vec2 u = vec2(cos(spark.x), sin(spark.x)) * d + vec2(sin(time * .7 + spark.w * 9.), cos(time * .6 + spark.w * 7.)) * far * 1.6;
        left = (1. - far) * smoothstep(0., .08, far) * (.6 + .4 * sin(time * 3. + spark.w * 40.));
        isStar = step(.8, spark.w);
        gl_PointSize = dots / wide * mix(.34 + .5 * fract(spark.w * 7.), 1.7, isStar);
        gl_Position = vec4(u / (wide * .5), 0., 1.);
      }`, `#version 300 es
      precision highp float; in float left; in float isStar; out vec4 o; uniform vec3 light; ${four}
      void main(){
        vec2 q = gl_PointCoord * 2. - 1.;
        float a = isStar > .5 ? four(q, .95) * .8 : pow(max(0., 1. - length(q)), 1.6);
        o = vec4(mix(light, vec3(1.), .35) * a * left, 0.); o.a = max(o.r, max(o.g, o.b));
      }`);
    const sparks = [];
    for (let i = 0; i < 84; i++) sparks.push(i * 2.399, 0.5 + (i * 0.37) % 1 * 0.7, (i * 0.618) % 1, (i * 0.7548) % 1);
    this.sparks = shape(gl, this.dust, [["spark", 4]], sparks);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    this.flown = 3;
  }

  draw({ light, energy, turn = 0, flare = 0, time, step, still }) {
    const { gl } = this;
    if (!gl) return;
    this.flown += step * (0.09 + 0.16 * energy + 0.7 * flare);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const [made, body, how] of [[this.glow, this.whole, gl.TRIANGLE_STRIP], [this.beam, this.rays, gl.TRIANGLES], [this.dust, this.sparks, gl.POINTS]]) {
      if (still && made === this.dust) continue;
      gl.useProgram(made.it);
      gl.uniform3fv(made.at("light"), light);
      for (const [name, value] of Object.entries({ energy, turn, flare, time: still ? 1 : time, flown: this.flown, wide: Star.wide, dots: this.canvas.width, reach: (3 + 13 * energy + 9 * flare) / 16 })) gl.uniform1f(made.at(name), value);
      gl.bindVertexArray(body.all);
      gl.drawArrays(how, 0, body.count);
    }
  }
}

/// The night: a soft light where the star is, and far dust that moves less the further away it is.
export class Night {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = this.gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) return;
    this.sky = program(gl, quad, `#version 300 es
      precision highp float; in vec2 p; out vec4 o; uniform vec2 size, star; uniform vec3 light, ground, second; uniform float strong, drift; ${noise}
      float soft(vec2 d){ float t = clamp(1. - length(d), 0., 1.); t = t * t * (3. - 2. * t); return pow(t, 1.5); }
      void main(){
        vec2 at = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y), d = (at - star) / size.y, m = (at - size * .5) / size.y;
        vec3 c = ground;
        // Deeper than the star itself, and as strong in every colour.
        vec3 deep = light * light * light; deep *= .57 / (deep.r + deep.g + deep.b);
        c += deep * soft(d / vec2(1.25, .82)) * strong;
        c += deep * .66 * soft(d / vec2(.70, .50)) * strong;
        c += second * .15 * soft((m - vec2(-.62, .28 + drift)) / vec2(.85, .62)) * strong;
        c += deep * .46 * soft((m - vec2(.72, -.18 - drift)) / vec2(.85, .60));
        o = vec4(c + noise(gl_FragCoord.xy) * .75 / 255., 1.);
      }`);
    this.whole = shape(gl, this.sky, [["at", 2]], whole);
    this.far = program(gl, `#version 300 es
      in vec4 dot; out float bright; uniform vec2 size, lean; uniform float time, scroll, fine;
      void main(){
        float deep = dot.z; vec2 q = vec2(dot.x, fract(dot.y - scroll * deep * .42 - time * .0016 * deep)) + lean * deep * .018;
        bright = (.16 + .62 * deep * deep) * (.55 + .45 * sin(time * (.5 + dot.w) + dot.w * 60.)) * smoothstep(0., .06, q.y) * smoothstep(1., .94, q.y);
        gl_PointSize = fine * (1.2 + 3.1 * deep * deep);
        gl_Position = vec4(q.x * 2. - 1., 1. - q.y * 2., 0., 1.);
      }`, `#version 300 es
      precision highp float; in float bright; out vec4 o; uniform vec3 light;
      void main(){ float a = pow(max(0., 1. - length(gl_PointCoord * 2. - 1.)), 1.3) * bright; o = vec4(mix(light, vec3(1.), .4) * a, 1.); }`);
    const dots = [];
    for (let i = 0; i < 190; i++) dots.push((i * 0.7548776) % 1, (i * 0.5698402) % 1, 0.12 + 0.88 * ((i * 0.618034) % 1) ** 2, (i * 0.381966) % 1);
    this.dots = shape(gl, this.far, [["dot", 4]], dots);
    gl.blendFunc(gl.ONE, gl.ONE);
  }

  coarser() { this.most = this.fine * 0.7; this.resize(); }

  resize() {
    this.fine = Math.min(devicePixelRatio || 1, this.most ?? 1.5);
    this.canvas.width = Math.round(innerWidth * this.fine);
    this.canvas.height = Math.round(this.canvas.clientHeight * this.fine);
  }

  draw({ x, y, light, ground, second, strong, time, scroll, lean }) {
    const { gl, fine } = this;
    if (!gl) return;
    const size = [this.canvas.width, this.canvas.height];
    gl.viewport(0, 0, ...size);
    gl.disable(gl.BLEND);
    gl.useProgram(this.sky.it);
    gl.uniform2fv(this.sky.at("size"), size); gl.uniform2f(this.sky.at("star"), x * fine, y * fine);
    gl.uniform3fv(this.sky.at("light"), light); gl.uniform3fv(this.sky.at("ground"), ground); gl.uniform3fv(this.sky.at("second"), second);
    gl.uniform1f(this.sky.at("strong"), strong); gl.uniform1f(this.sky.at("drift"), Math.sin(scroll * 0.7) * 0.12);
    gl.bindVertexArray(this.whole.all); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.BLEND);
    gl.useProgram(this.far.it);
    gl.uniform2fv(this.far.at("size"), size); gl.uniform2fv(this.far.at("lean"), lean); gl.uniform3fv(this.far.at("light"), light);
    gl.uniform1f(this.far.at("time"), time); gl.uniform1f(this.far.at("scroll"), scroll); gl.uniform1f(this.far.at("fine"), fine);
    gl.bindVertexArray(this.dots.all); gl.drawArrays(gl.POINTS, 0, this.dots.count);
  }
}
