import * as THREE from 'three';

export const PALETTE = {
  paper: '#F7F5F0',
  paper2: '#EEEBE3',
  white: '#FFFFFF',
  ink950: '#0A1020',
  ink900: '#0F1830',
  ink700: '#26324F',
  blue600: '#1A4FBF',
  blue500: '#2F6BEA',
  blue100: '#E6EEFD',
  sun500: '#F5A524',
  sun300: '#FFD27A',
} as const;

export function createSignalPulseMaterial(phaseOffset = 0): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPhase: { value: phaseOffset },
      uBaseColor: { value: new THREE.Color(PALETTE.blue600) },
      uPulseColor: { value: new THREE.Color(PALETTE.sun500) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uPhase;
      uniform vec3 uBaseColor;
      uniform vec3 uPulseColor;
      varying vec2 vUv;
      void main() {
        float t = fract(uTime * 0.42 + uPhase);
        float d = abs(vUv.x - t);
        d = min(d, 1.0 - d);
        float pulse = smoothstep(0.14, 0.0, d);
        vec3 col = mix(uBaseColor, uPulseColor, pulse * 0.92);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

export function createSignalCurve(points: [number, number, number][]): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
}
