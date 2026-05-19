precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_mouse;       // normalized [0,1] UV space, damped
uniform vec2 u_resolution;
uniform vec3 u_lineColor;   // default: dim green
uniform vec3 u_glowColor;   // default: bright green
uniform float u_isMobile;   // 1.0 on mobile → fewer octaves

// ─── Hash / Noise Primitives ──────────────────────────────────────────────────
vec3 hash3(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.xxy + p.yzz) * p.zyx);
}

// Gradient noise (value noise variant that is smooth)
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  float n000 = dot(hash3(i + vec3(0,0,0)) * 2.0 - 1.0, f - vec3(0,0,0));
  float n100 = dot(hash3(i + vec3(1,0,0)) * 2.0 - 1.0, f - vec3(1,0,0));
  float n010 = dot(hash3(i + vec3(0,1,0)) * 2.0 - 1.0, f - vec3(0,1,0));
  float n110 = dot(hash3(i + vec3(1,1,0)) * 2.0 - 1.0, f - vec3(1,1,0));
  float n001 = dot(hash3(i + vec3(0,0,1)) * 2.0 - 1.0, f - vec3(0,0,1));
  float n101 = dot(hash3(i + vec3(1,0,1)) * 2.0 - 1.0, f - vec3(1,0,1));
  float n011 = dot(hash3(i + vec3(0,1,1)) * 2.0 - 1.0, f - vec3(0,1,1));
  float n111 = dot(hash3(i + vec3(1,1,1)) * 2.0 - 1.0, f - vec3(1,1,1));

  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

// ─── Fractional Brownian Motion ───────────────────────────────────────────────
float fbm(vec3 p, int octaves) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  float total = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= octaves) break;
    value     += amplitude * noise(p * frequency);
    total     += amplitude;
    amplitude *= 0.5;
    frequency *= 2.1;
  }
  return value / total;
}

// ─── Main ─────────────────────────────────────────────────────────────────────
void main() {
  vec2 uv = v_uv;

  // Aspect-correct UV so patterns aren't squished on widescreen
  float aspect = u_resolution.x / u_resolution.y;
  vec2 aUV = vec2(uv.x * aspect, uv.y);

  // ── Octave budget: 5 desktop / 3 mobile ──────────────────────────────────
  int octaves = (u_isMobile > 0.5) ? 3 : 5;

  float t = u_time;

  // ── 1. Cursor warp ────────────────────────────────────────────────────────
  vec2 mouseAspect = vec2(u_mouse.x * aspect, u_mouse.y);
  float mouseDist  = length(aUV - mouseAspect);
  float mouseInfluence = smoothstep(0.6, 0.0, mouseDist);

  // Radial push outward from cursor
  vec2 toMouse = normalize(aUV - mouseAspect + 0.0001);
  vec2 warpedUV = aUV + toMouse * mouseInfluence * 0.18;

  // ── 2. Primary domain warp (gives the organic, non-repetitive look) ───────
  float warpX = fbm(vec3(warpedUV * 1.8, t * 0.07), octaves);
  float warpY = fbm(vec3(warpedUV * 1.8 + 5.2, t * 0.07 + 1.3), octaves);
  vec2 warped = warpedUV + vec2(warpX, warpY) * 0.15;
  

  // ── 3. Height field → contour bands ──────────────────────────────────────
  float height = fbm(vec3(warped * 3.2, t * 0.055), octaves);

  // Map height to [0,1] cleanly
  height = height * 0.5 + 0.5;
  height = floor(height * 28.0) / 28.0;

  // Contour bands: sin creates repeating bands, abs+threshold creates thin lines
  float bands     = 70.0;  // number of contour lines across the terrain range
  float contourRaw = sin(height * bands * 3.14159);
  float lineWidth = 0.018 + mouseInfluence * 0.015; // lines slightly thicker near cursor
  float line       = 1.0 - smoothstep(0.0, lineWidth, abs(contourRaw));
  float breakup = fbm(vec3(warped * 18.0, t * 0.02), 2);
line *= step(0.22, breakup);

  // ── 4. Glow mask: a second slow, low-frequency noise field ────────────────
  // Creates the 3-4 luminous "cloud" patches in the reference image
  float glowNoise1 = fbm(vec3(aUV * 1.1, t * 0.035), 3);
  float glowNoise2 = fbm(vec3(aUV * 0.8 + 3.7, t * 0.028 + 2.0), 3);
  float glowMask = glowNoise1 * 0.6 + glowNoise2 * 0.4;
  glowMask = glowMask * 0.5 + 0.5;  // remap to [0,1]

  // Threshold the glow — we want only 3-4 bright patches, not uniform coverage
  glowMask = smoothstep(0.58, 0.82, glowMask);

  // Cursor also brightens the local area slightly
  glowMask = max(glowMask, mouseInfluence * 0.35);

  // ── 5. Compose final color ─────────────────────────────────────────────────
  // Line color scales from very dim (no glow) to bright (inside glow patch)
  float lineBrightness = mix(0.58, 0.78, glowMask);
  vec3 darkGreen  = vec3(0.03, 0.11, 0.04);
vec3 mossGreen  = vec3(0.10, 0.22, 0.08);
vec3 paleGreen  = vec3(0.22, 0.35, 0.16);

float colorNoise = fbm(vec3(warped * 2.0, 0.0), 2);

vec3 terrainColor = mix(
    darkGreen,
    mossGreen,
    smoothstep(0.2, 0.7, colorNoise)
);

terrainColor = mix(
    terrainColor,
    paleGreen,
    glowMask * 0.25
);

vec3 lineCol = terrainColor * line * lineBrightness;

  // Faint diffuse glow bleed on the black (even without lines visible)
 vec3 glowBleed = u_glowColor * glowMask * 0.02;

  // Very subtle ambient height tint (just barely lifts black in mid-terrain)
  vec3 ambientTint = u_lineColor * height * 0.012;

  vec3 finalColor = vec3(1.0, 0.0, 0.0);

  gl_FragColor = vec4(finalColor, 1.0);
}
