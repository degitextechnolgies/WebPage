export const liquidChromeVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uDistortion;
  uniform float uFrequency;
  uniform vec2 uMouse;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;

  // Ashima 3D Simplex Noise
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float evalDisplacement(vec3 p) {
    float mouseInfluence = length(uMouse) * 0.35;
    float n1 = snoise(p * uFrequency + vec3(uTime * 0.36, uTime * 0.24, uTime * 0.30));
    float n2 = snoise(p * (uFrequency * 2.2) - vec3(uTime * 0.48, uMouse.x * 0.8, uMouse.y * 0.8));
    float n3 = snoise(p * (uFrequency * 4.4) + vec3(uTime * 0.62, -uMouse.y * 0.6, uMouse.x * 0.6));
    return (n1 * 0.64 + n2 * 0.26 + n3 * 0.10) * (uDistortion + mouseInfluence * 0.22);
  }

  void main() {
    vec3 pos = position;
    vec3 nrm = normalize(normal);
    float disp = evalDisplacement(pos);
    vec3 displaced = pos + nrm * disp;

    // Finite-difference perturbed normal for ultra-crisp, artifact-free reflections
    vec3 up = abs(nrm.y) < 0.999 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, nrm));
    vec3 bitangent = cross(nrm, tangent);
    float eps = 0.015;

    vec3 pT = pos + tangent * eps;
    vec3 pB = pos + bitangent * eps;
    vec3 dT = (pT + normalize(pT) * evalDisplacement(pT)) - displaced;
    vec3 dB = (pB + normalize(pB) * evalDisplacement(pB)) - displaced;
    vec3 perturbedNormal = normalize(cross(dT, dB));
    if (dot(perturbedNormal, nrm) < 0.0) perturbedNormal = -perturbedNormal;

    vNoise = disp;
    vNormal = normalize(normalMatrix * perturbedNormal);

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

export const liquidChromeFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uAccent;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vNoise;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    vec3 normal = normalize(vNormal);

    float ndotv = max(dot(viewDir, normal), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.8);
    float rim = pow(1.0 - ndotv, 5.0);

    // Dual-lobe specular: broad satin chrome + pinpoint 8K mirror clearcoat glint
    vec3 lightDir1 = normalize(vec3(1.2, 1.6, 1.4));
    vec3 lightDir2 = normalize(vec3(-1.4, -0.8, 1.1));
    vec3 half1 = normalize(lightDir1 + viewDir);
    vec3 half2 = normalize(lightDir2 + viewDir);

    float specBroad = pow(max(dot(normal, half1), 0.0), 28.0);
    float specPinpoint = pow(max(dot(normal, half1), 0.0), 160.0);
    float specFill = pow(max(dot(normal, half2), 0.0), 48.0);

    // Studio environment horizon reflection
    vec3 refl = reflect(-viewDir, normal);
    float horizon = smoothstep(-0.25, 0.35, refl.y);
    vec3 envSky = mix(vec3(0.03, 0.04, 0.06), vec3(0.55, 0.62, 0.72), horizon);

    // Obsidian, steel-grey & electric-blue liquid chrome bands
    float band = 0.5 + 0.5 * sin(vNoise * 12.0 + uTime * 1.4 + refl.y * 4.0);
    vec3 baseChrome = mix(envSky * 0.75, vec3(0.36, 0.42, 0.52), band * 0.65);

    vec3 chaosMix = mix(uColorA, uColorB, 0.5 + 0.5 * sin(vNoise * 8.0 - uTime));
    chaosMix = mix(chaosMix, uAccent, fresnel * 0.8);

    vec3 finalColor =
      baseChrome +
      chaosMix * (fresnel * 1.15 + rim * 0.9 + 0.14) +
      vec3(0.92, 0.97, 1.0) * (specBroad * 0.45 + specPinpoint * 1.35) +
      uColorA * (specFill * 0.38);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`

export const chaosFieldVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const chaosFieldFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uAccent;
  uniform float uScroll;

  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 centered = uv - 0.5;
    float distToMouse = length(centered - uMouse * 0.25);

    float wave1 = sin(uv.x * 5.0 + uTime * 0.4 + uScroll * 4.0) * cos(uv.y * 4.0 - uTime * 0.3);
    float wave2 = sin((uv.x + uv.y) * 7.0 - uTime * 0.55);
    float energy = smoothstep(-0.2, 0.95, (wave1 + wave2) * 0.5);

    float mouseGlow = exp(-distToMouse * 4.2) * 0.35;

    vec3 deepObsidian = vec3(0.028, 0.032, 0.048);
    vec3 cobaltGlow = vec3(0.15, 0.38, 0.92);
    vec3 col = deepObsidian;
    col += mix(cobaltGlow, uAccent, 0.55) * (energy * 0.11 + mouseGlow * 0.40);

    gl_FragColor = vec4(col, 1.0);
  }
`
