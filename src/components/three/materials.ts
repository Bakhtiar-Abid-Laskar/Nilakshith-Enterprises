import * as THREE from 'three';

export const PALETTE = {
  paper: '#F8FAFC',
  paper2: '#E4EDF7',
  white: '#FFFFFF',
  ink950: '#050B14',
  ink900: '#0D1E36',
  ink700: '#25568A',
  blue600: '#25568A',
  blue500: '#17365C',
  blue100: '#E4EDF7',
  sun500: '#5A90C8',
  sun300: '#6EA1D4',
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
