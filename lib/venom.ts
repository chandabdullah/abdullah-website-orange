/**
 * Venom button: WebGL2 slime that reaches for the cursor.
 * Written for this site. Inspired by "Venom Button" by Alex Karpov (21st.dev, MIT).
 *
 * One full-screen canvas draws a signed-distance field: the button's pill shape,
 * seven tendrils that stretch toward the cursor, and (within 100px) a slime arrow
 * that replaces the cursor. The inside of the real button is left transparent so
 * its DOM text shows through.
 */

const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FS = `#version 300 es
precision highp float;
uniform vec2 R; uniform float T, D, reach, grab; uniform vec4 B; uniform vec2 M;
out vec4 o;
float sdRR(vec2 p, vec2 c, vec2 h, float r){ vec2 q = abs(p - c) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
float cap(vec2 p, vec2 a, vec2 b, float ra, float rb){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-3), 0., 1.); return length(pa - ba * h) - mix(ra, rb, h); }
float tri(vec2 p, vec2 a, vec2 b, vec2 c){
  vec2 e0 = b - a, e1 = c - b, e2 = a - c, v0 = p - a, v1 = p - b, v2 = p - c;
  vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0., 1.);
  vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0., 1.);
  vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0., 1.);
  float s = sign(e0.x * e2.y - e0.y * e2.x);
  vec2 d = min(min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)), vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))), vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x)));
  return -sqrt(d.x) * sign(d.y);
}
float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
float map(vec2 p){
  vec2 c = B.xy + B.zw * .5, h = B.zw * .5;
  float d = sdRR(p, c, h - 1., h.y);
  vec2 q = clamp(M, c - h, c + h); vec2 dv = M - q; float dl = length(dv);
  vec2 dir = dl > .5 ? dv / dl : normalize(M - c + 1e-3); vec2 pr = vec2(-dir.y, dir.x);
  for (int i = 0; i < 7; i++){
    float fi = float(i) - 3.;
    vec2 base = clamp(q + pr * fi * (19. - 8. * grab), c - h + 8., c + h - 8.);
    float k = reach * (.5 + .45 * hash(float(i) + 1.)) + grab * .35;
    vec2 tip = mix(base, M, clamp(k, 0., 1.)) + pr * sin(T * 2.4 + float(i) * 1.7) * 12. * (1. - k) + dir * sin(T * 3. + float(i)) * 4. * reach;
    vec2 mid = mix(base, tip, .5) + pr * sin(T * 3.1 + float(i) * 2.3) * (6. + 10. * reach);
    float r0 = 2.5 + 5.5 * reach, r1 = 1.2 + 2. * reach, rm = (r0 + r1) * .5;
    d = smin(d, min(cap(p, base, mid, r0, rm), cap(p, mid, tip, rm, r1)), 5.);
  }
  if (grab > .01){
    float a = tri(p, M, M + vec2(3., 24.), M + vec2(17., 17.)) - 2.5;
    a = min(a, cap(p, M + vec2(9., 19.), M + vec2(15., 31.), 3.2, 3.));
    d = smin(d, mix(400., a, grab), 10.);
  }
  return d;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y) / D;
  float d = map(p);
  float a = 1. - smoothstep(-.8, .8, d);
  vec2 c = B.xy + B.zw * .5;
  a *= smoothstep(-1., 1., sdRR(p, c, B.zw * .5, B.w * .5));
  if (a <= 0.003) discard;
  float e = 1.2; vec2 g = vec2(map(p + vec2(e, 0.)) - map(p - vec2(e, 0.)), map(p + vec2(0., e)) - map(p - vec2(0., e)));
  float depth = clamp(-d / 10., 0., 1.);
  vec3 n = normalize(vec3(g * (1. - depth) * 1.6, .35 + depth));
  vec3 L = normalize(vec3(-.45, -.65, .62));
  float dif = clamp(dot(n, L), 0., 1.);
  float spec = pow(clamp(dot(reflect(-L, n), vec3(0., 0., 1.)), 0., 1.), 34.);
  float rim = pow(1. - n.z, 2.) * .25;
  vec3 col = vec3(.012) + vec3(.05) * dif + vec3(.9) * spec + vec3(.12, .1, .14) * rim;
  o = vec4(col * a, a);
}`;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export class VenomEngine {
  ok = false;
  private gl: WebGL2RenderingContext | null = null;
  private U: Record<string, WebGLUniformLocation | null> = {};
  private raf = 0;
  private el: HTMLElement | null = null;
  private rect: DOMRect | null = null;
  private reach = 0;
  private grab = 0;
  mx = -9999;
  my = -9999;

  constructor(private cv: HTMLCanvasElement, private finePointer: boolean) {
    this.ok = this.init();
  }

  private compile(type: number, src: string) {
    const gl = this.gl!;
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  private init() {
    try {
      this.gl = this.cv.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
    } catch {
      this.gl = null;
    }
    const gl = this.gl;
    if (!gl) return false;
    const v = this.compile(gl.VERTEX_SHADER, VS);
    const f = this.compile(gl.FRAGMENT_SHADER, FS);
    if (!v || !f) return false;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, v);
    gl.attachShader(prog, f);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['R', 'T', 'D', 'reach', 'grab', 'B', 'M'].forEach((k) => (this.U[k] = gl.getUniformLocation(prog, k)));
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }

  private size() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(innerWidth * d);
    const h = Math.round(innerHeight * d);
    if (this.cv.width !== w || this.cv.height !== h) {
      this.cv.width = w;
      this.cv.height = h;
    }
    return d;
  }

  private frame = (t: number) => {
    this.raf = 0;
    const gl = this.gl;
    if (!this.ok || !gl) return;
    const target = this.el;
    if (target) this.rect = target.getBoundingClientRect();
    const r = this.rect;
    let dist = 1e4;
    if (target && r) dist = Math.hypot(Math.max(r.left - this.mx, 0, this.mx - r.right), Math.max(r.top - this.my, 0, this.my - r.bottom));
    const wantReach = target ? clamp((220 - dist) / 120, 0, 1) : 0;
    const wantGrab = target && dist < 100 && this.finePointer ? 1 : 0;
    this.reach += (wantReach - this.reach) * 0.12;
    this.grab += (wantGrab - this.grab) * 0.15;
    document.body.classList.toggle('venom-grab', this.grab > 0.5);

    const D = this.size();
    gl.viewport(0, 0, this.cv.width, this.cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (r && (this.reach > 0.005 || this.grab > 0.01)) {
      gl.uniform2f(this.U.R, this.cv.width, this.cv.height);
      gl.uniform1f(this.U.T, t / 1000);
      gl.uniform1f(this.U.D, D);
      gl.uniform1f(this.U.reach, this.reach);
      gl.uniform1f(this.U.grab, this.grab);
      gl.uniform4f(this.U.B, r.left, r.top, r.width, r.height);
      gl.uniform2f(this.U.M, this.mx, this.my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!target && this.reach < 0.005 && this.grab < 0.01) {
      this.rect = null;
      document.body.classList.remove('venom-grab');
      return;
    }
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Point the slime at a button (or null to let it retract). */
  target(el: HTMLElement | null) {
    if (!this.ok) return;
    if (el !== this.el) {
      this.el?.classList.remove('inked');
      this.el = el;
      el?.classList.add('inked');
    }
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }

  stop() {
    this.el?.classList.remove('inked');
    this.el = null;
    this.reach = this.grab = 0;
    document.body.classList.remove('venom-grab');
    if (this.gl) {
      this.gl.clearColor(0, 0, 0, 0);
      this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    }
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.stop();
  }
}
