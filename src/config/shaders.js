const noiseChunk = `
// Permutation polynomial: (34x^2 + x) mod 289
vec3 permute(vec3 x) {
  return mod((34.0 * x + 1.0) * x, vec3(289.0));
}

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);

  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));

  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );

  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;

export const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vInstanceColor;
  
  attribute vec3 instanceColor;

  void main() {
    vUv = uv;
    vInstanceColor = instanceColor;
    
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const fragmentShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vInstanceColor;

  ${noiseChunk}

  void main() {
    float n = snoise(vUv * 5.0) * 0.5 + 0.5;
    
    vec3 baseColor = vInstanceColor;
    vec3 brightColor = mix(baseColor, vec3(1.0), 0.3); 
    vec3 darkColor = mix(baseColor, vec3(0.0), 0.3); 
    
    vec3 finalColor = mix(darkColor, brightColor, smoothstep(0.4, 0.6, n));
    
    vec3 viewDir = normalize(vViewPosition);
    float viewDot = max(0.0, dot(vNormal, viewDir));
    
    float fresnel = pow(1.0 - viewDot, 3.0);
    
    vec3 atmosphereColor = vec3(0.6, 0.8, 1.0);
    finalColor = mix(finalColor, atmosphereColor, fresnel * 0.4); 

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
