import * as THREE from 'three';

export const PALETTE = {
  paper: '#FFFFFF',
  paper2: '#F4F8FF',
  white: '#FFFFFF',
  ink950: '#071B4D',
  ink900: '#0A3AB0',
  ink700: '#0B4FE0',
  blue600: '#0B4FE0',
  blue500: '#1E6BFF',
  blue100: '#CFE3FF',
  sun500: '#00C2FF',
  sun300: '#6AA9FF',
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
