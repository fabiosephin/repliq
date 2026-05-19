'use client';

import { useRef, useEffect, useCallback } from 'react';

// ─── Vertex Shader ────────────────────────────────────────────────────────────
const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// ─── Fragment Shader ──────────────────────────────────────────────────────────
const FRAG = `
precision highp float;
varying vec2 v_uv;

uniform float u_t;
uniform vec2  u_mouse;
uniform vec2  u_res;
uniform vec3  u_line;
uniform vec3  u_glow;

// ── Hash → [0,1] ─────────────────────────────────────────────────────
float hash(vec2 p) {
  p  = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

// ── Bilinear value noise → [0,1] ──────────────────────────────────────
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  float a = hash(i),
        b = hash(i+vec2(1,0)),
        c = hash(i+vec2(0,1)),
        d = hash(i+vec2(1,1));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}

// ── fBm: returns [0, ~0.97] ────────────────────────────────────────────
float fbm(vec2 p) {
  float s=0.0, a=0.5, f=1.0;
  s += a*noise(p*f); a*=0.5; f*=2.07;
  s += a*noise(p*f); a*=0.5; f*=2.07;
  s += a*noise(p*f); a*=0.5; f*=2.07;
  s += a*noise(p*f); a*=0.5; f*=2.07;
  s += a*noise(p*f);
  return s;
}

void main() {
  float asp = u_res.x / u_res.y;
  vec2 uv   = vec2(v_uv.x * asp, v_uv.y);   // aspect-correct
  float t   = u_t;

  // ── Cursor spring warp ─────────────────────────────────────────────
  vec2  mc  = vec2(u_mouse.x * asp, u_mouse.y);
  float md  = length(uv - mc);
  float mi  = smoothstep(0.5, 0.0, md);
  vec2 muv = uv + normalize(uv - mc + 0.0001) * mi * 0.015;

  // ── Domain warp: makes lines organic (not straight) ────────────────
  float wx = fbm(muv * 1.8 + vec2(t*0.08, 1.7));
  float wy = fbm(muv * 1.8 + vec2(5.3,    t*0.08));
  vec2 wp = muv + (vec2(wx, wy) - 0.5) * 0.08;

  // ── Height field → topology height ─────────────────────────────────
  vec2 flowUV = vec2(
    wp.x * 1.1 + wp.y * 0.08,
    wp.y * 0.68
  );
  flowUV += vec2(flowUV.y * 0.12, 0.0);
  flowUV.x += floor(sin(flowUV.y * 1.8) * 12.0) / 12.0 * 0.18;
  flowUV.y += cos(flowUV.x * 1.7) * 0.04;
  float h = fbm(flowUV * 5.0 + vec2(t * 0.03, t * 0.015));
  // h ∈ [0, ~0.97] — normalize to [0,1]
  h = h / 0.97;
  h = clamp(h, 0.0, 1.0);
  h = floor(h * 220.0)/220.0;
  h += floor(noise(flowUV * 55.0) * 12.0) / 12.0 * 0.003;
  wp += (noise(wp * 90.0 + t * 0.02) - 0.5) * 0.002;
 
  // ── Contour extraction via derivative approach ──────────────────────
  // Map h → repeating ramp [0,1] with N bands
  float N = 20.0;
  float ramp  = fract(h * N);          // sawtooth in [0,1] — N teeth
  // Derivative magnitude approximation (thin = sharp edge)
  float dramp = abs(ramp - 0.5) * 2.0; // 0 at band edges, 1 in middle
  // Line = bright near 0 (band edge)
  float line = 1.0 - smoothstep(0.0, 0.25 + mi*0.015, dramp);
  float densityField = fbm(flowUV * 1.2 + vec2(12.4, 5.7));

  float streakNoise = noise(flowUV * 40.0);

  line *= mix(
    0.7,
    1.25,
    streakNoise
  );
  float breakup = fbm(wp * 42.0 + vec2(t * 0.01));
  line *= smoothstep(0.18, 0.55, breakup);

  // ── Glow patches ──────────────────────────────────────────────────
  float g1   = fbm(v_uv * 1.3 + vec2(t*0.022, t*0.015));
  float g2   = fbm(v_uv * 0.8 + vec2(3.9+t*0.018, 2.1+t*0.014));
  float glow = g1*0.55 + g2*0.45;
  glow = smoothstep(0.46, 0.70, glow);
  glow = max(glow, mi * 0.30);

  // ── Compose ─────────────────────────────────────────────────────────
  float bright = mix(0.52, 0.72, glow);         // lines always ≥ 30%
  vec3 ridgeAccum = u_line * pow(line, 1.15) * 0.50;
  vec3 deepGreen  = vec3(0.01, 0.08, 0.025);
  vec3 mossGreen  = vec3(0.03, 0.22, 0.06);
  vec3 paleGreen  = vec3(0.18, 0.42, 0.12);
  vec3 seafoamGreen = vec3(0.60, 0.90, 0.80); 
  vec3 blue = vec3(0.007, 0.6, 0.9762);
  vec3 terrainCol = mix(
      seafoamGreen,
      mossGreen,
      smoothstep(0.2, 0.7, streakNoise)
  );

  terrainCol = mix(
      terrainCol,
      paleGreen,
      pow(line, 1.4) * 0.5
  );

  vec3 col = terrainCol * line * bright
                  + ridgeAccum
                  + u_glow * glow * 0.025           // diffuse glow bleed
                  + u_glow * glow * line * 0.12    // line halo inside glow
                  + u_line * pow(line, 1.6) * 0.04;            // faint ambient height

  gl_FragColor = vec4(col, 1.0);
}
`;

// ─── WebGL Helpers ────────────────────────────────────────────────────────────
function mkShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error(`[Topology] Shader compile error:\n${log}`);
  }
  return s;
}

function mkProgram(gl: WebGLRenderingContext, vs: WebGLShader, fs: WebGLShader): WebGLProgram {
  const p = gl.createProgram()!;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(`[Topology] Program link error:\n${gl.getProgramInfoLog(p)}`);
  }
  return p;
}

// ─── Props ────────────────────────────────────────────────────────────────────
export interface TopologyBackgroundProps {
  lineColor?: [number, number, number];
  glowColor?: [number, number, number];
  isMobile?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TopologyBackground({
  lineColor = [0.055, 0.38, 0.09],
  glowColor = [0.10, 0.75, 0.18],
  isMobile = false,
}: TopologyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const raw = useRef({ x: 0.5, y: 0.5 });
  const smooth = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  const onMove = useCallback((e: MouseEvent) => {
    raw.current = { x: e.clientX / window.innerWidth, y: 1 - e.clientY / window.innerHeight };
  }, []);
  const onTouch = useCallback((e: TouchEvent) => {
    const t = e.touches[0]; if (!t) return;
    raw.current = { x: t.clientX / window.innerWidth, y: 1 - t.clientY / window.innerHeight };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      antialias: false, alpha: false, powerPreference: 'high-performance',
    }) as WebGLRenderingContext | null;
    if (!gl) { console.error('[Topology] WebGL unavailable'); return; }

    let prog: WebGLProgram;
    try {
      prog = mkProgram(gl, mkShader(gl, gl.VERTEX_SHADER, VERT), mkShader(gl, gl.FRAGMENT_SHADER, FRAG));
    } catch (e) { console.error(e); return; }

    gl.useProgram(prog);

    // Full-screen triangle strip
    const vbuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vbuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uT = gl.getUniformLocation(prog, 'u_t');
    const uMou = gl.getUniformLocation(prog, 'u_mouse');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uLine = gl.getUniformLocation(prog, 'u_line');
    const uGlow = gl.getUniformLocation(prog, 'u_glow');

    const resize = () => {
      // Clamp DPR to save GPU on high-density mobile screens
      const dpr = Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const t0 = performance.now();
    let isHidden = false;

    const onVisibilityChange = () => {
      isHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const tick = () => {
      // Throttle completely if tab is backgrounded
      if (isHidden) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      smooth.current.x += (raw.current.x - smooth.current.x) * 0.065;
      smooth.current.y += (raw.current.y - smooth.current.y) * 0.065;
      const elapsed = (performance.now() - t0) / 1000;
      
      gl.uniform1f(uT, prefersReducedMotion ? elapsed * 0.3 : elapsed); // Slow down animation if reduced motion
      gl.uniform2f(uMou, smooth.current.x, smooth.current.y);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform3f(uLine, lineColor[0], lineColor[1], lineColor[2]);
      gl.uniform3f(uGlow, glowColor[0], glowColor[1], glowColor[2]);
      
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      gl.deleteProgram(prog);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: 0, display: 'block' }}
    />
  );
}
