import * as THREE from 'three'

export function createSoftPointsMaterial({ color = '#0b84df', size = 6, opacity = 0.85, depthFade = true } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uSize: { value: size },
      uOpacity: { value: opacity },
      uPixelRatio: { value: 1 },
      uDepthFade: { value: depthFade ? 1 : 0 },
    },
    vertexShader: `
      attribute float aScale;
      uniform float uSize;
      uniform float uPixelRatio;
      varying float vDepth;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDepth = clamp((-mv.z - 4.0) / 8.0, 0.0, 1.0);
        float s = uSize * uPixelRatio;
        #ifdef USE_SCALE
        s *= aScale;
        #endif
        gl_PointSize = s * (8.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uDepthFade;
      varying float vDepth;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.08, d);
        float fade = mix(1.0, 1.0 - vDepth * 0.75, uDepthFade);
        gl_FragColor = vec4(uColor, a * uOpacity * fade);
        #include <colorspace_fragment>
      }
    `,
  })
}
