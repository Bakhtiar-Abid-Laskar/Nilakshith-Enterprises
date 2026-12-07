'use client';

import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { PALETTE, createSignalCurve, createSignalPulseMaterial } from './materials';
import { SceneLighting } from './SceneLighting';

export type ServiceEmphasis =
  | 'all'
  | 'network-infrastructure'
  | 'cctv-security'
  | 'website-design'
  | 'mobile-app-development'
  | 'it-support'
  | 'solar-energy';

interface ConnectedBlockSceneProps {
  emphasis?: ServiceEmphasis;
  animate?: boolean;
}

const LED_COUNT = 12;

export function ConnectedBlockScene({
  emphasis = 'all',
  animate = true,
}: ConnectedBlockSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ledsRef = useRef<THREE.InstancedMesh>(null);
  const domeConeRef = useRef<THREE.Mesh>(null);
  const sunLightRef = useRef<THREE.PointLight>(null);

  // Signal line geometries & shader materials
  const signalLines = useMemo(() => {
    const curves = [
      createSignalCurve([
        [-1.05, 0.24, -0.75],
        [-0.3, 0.26, -0.3],
        [0.0, 0.28, 0.0],
        [0.95, 0.24, -0.75],
      ]),
      createSignalCurve([
        [-1.05, 0.24, -0.75],
        [-0.5, 0.25, 0.1],
        [-0.95, 0.24, 0.85],
      ]),
      createSignalCurve([
        [0.95, 0.24, -0.75],
        [0.45, 0.25, 0.1],
        [0.95, 0.24, 0.85],
      ]),
      createSignalCurve([
        [-0.95, 0.24, 0.85],
        [0.0, 0.26, 0.45],
        [0.95, 0.24, 0.85],
      ]),
    ];

    return curves.map((curve, idx) => ({
      geometry: new THREE.TubeGeometry(curve, 36, 0.032, 8, false),
      material: createSignalPulseMaterial(idx * 0.23),
    }));
  }, []);

  useEffect(() => {
    return () => {
      signalLines.forEach((line) => {
        line.geometry.dispose();
        line.material.dispose();
      });
    };
  }, [signalLines]);

  const ledDummy = useMemo(() => new THREE.Object3D(), []);
  const ledColors = useMemo(() => {
    const cBlue = new THREE.Color(PALETTE.blue500);
    const cAmber = new THREE.Color(PALETTE.sun500);
    return Array.from({ length: LED_COUNT }, (_, i) => (i % 4 === 0 ? cAmber : cBlue));
  }, []);

  useEffect(() => {
    const mesh = ledsRef.current;
    if (!mesh) return;
    for (let i = 0; i < LED_COUNT; i += 1) {
      const row = Math.floor(i / 4);
      const col = i % 4;
      ledDummy.position.set(-0.22 + col * 0.145, 0.35 + row * 0.22, 0.31);
      ledDummy.scale.setScalar(1);
      ledDummy.updateMatrix();
      mesh.setMatrixAt(i, ledDummy.matrix);
      mesh.setColorAt(i, ledColors[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [ledDummy, ledColors]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (animate) {
      signalLines.forEach((line) => {
        const mat = line.material as THREE.ShaderMaterial;
        if (mat.uniforms?.uTime) {
          mat.uniforms.uTime.value = t;
        }
      });

      // Blinking instanced rack LEDs at different rates
      const mesh = ledsRef.current;
      if (mesh) {
        for (let i = 0; i < LED_COUNT; i += 1) {
          const row = Math.floor(i / 4);
          const col = i % 4;
          const blink = 0.65 + 0.35 * Math.sin(t * (2.2 + (i % 5) * 0.7) + i * 1.1);
          ledDummy.position.set(-0.22 + col * 0.145, 0.35 + row * 0.22, 0.31);
          ledDummy.scale.setScalar(blink);
          ledDummy.updateMatrix();
          mesh.setMatrixAt(i, ledDummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      }

      // Sweeping CCTV view-cone
      if (domeConeRef.current) {
        domeConeRef.current.rotation.y = Math.sin(t * 0.65) * 0.55;
      }

      // Drifting warm solar highlight
      if (sunLightRef.current) {
        sunLightRef.current.position.x = 1.1 + Math.sin(t * 0.5) * 0.8;
      }

      // Gentle idle float + pointer parallax (max ±6 deg = ~0.105 rad)
      if (rootRef.current) {
        const targetRotX = -state.pointer.y * 0.09;
        const targetRotY = state.pointer.x * 0.1;
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          0.05
        );
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          0.05
        );
        rootRef.current.position.y = Math.sin(t * 1.1) * 0.06;
      }
    }
  });

  const scaleFor = (target: ServiceEmphasis | ServiceEmphasis[]) => {
    if (emphasis === 'all') return 1;
    const list = Array.isArray(target) ? target : [target];
    return list.includes(emphasis) ? 1.18 : 0.88;
  };

  return (
    <group ref={rootRef} position={[0, -0.15, 0]} rotation={[0.08, -0.42, 0]}>
      <SceneLighting />
      {/* Isometric Clay-Engineering Plinth */}
      <RoundedBox args={[3.4, 0.36, 3.0]} radius={0.14} smoothness={4} position={[0, 0, 0]} receiveShadow castShadow>
        <meshPhysicalMaterial color={PALETTE.paper} roughness={0.62} metalness={0.04} clearcoat={0.08} />
      </RoundedBox>
      <RoundedBox args={[3.15, 0.08, 2.75]} radius={0.04} smoothness={2} position={[0, 0.18, 0]} receiveShadow>
        <meshPhysicalMaterial color={PALETTE.paper2} roughness={0.7} metalness={0.02} />
      </RoundedBox>

      {/* Signal Lines */}
      {signalLines.map((line, i) => (
        <mesh key={i} geometry={line.geometry} material={line.material} />
      ))}

      {/* Central Node Hub */}
      <mesh position={[0, 0.26, 0.05]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.1, 24]} />
        <meshPhysicalMaterial color={PALETTE.blue600} roughness={0.4} metalness={0.15} />
      </mesh>

      {/* 1. Network Server Rack (Back-Left) */}
      <group
        position={[-1.05, 0.22, -0.75]}
        scale={scaleFor(['network-infrastructure', 'it-support'])}
      >
        <RoundedBox args={[0.74, 1.12, 0.6]} radius={0.06} smoothness={3} position={[0, 0.56, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.48} metalness={0.14} />
        </RoundedBox>
        {[0.34, 0.56, 0.78].map((y, idx) => (
          <RoundedBox key={idx} args={[0.62, 0.14, 0.04]} radius={0.02} smoothness={2} position={[0, y, 0.29]}>
            <meshPhysicalMaterial color="#3B4D75" roughness={0.46} />
          </RoundedBox>
        ))}
        <instancedMesh ref={ledsRef} args={[undefined, undefined, LED_COUNT]}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial />
        </instancedMesh>
      </group>

      {/* 2. CCTV Dome Camera on Mast (Back-Right) */}
      <group position={[0.95, 0.22, -0.75]} scale={scaleFor('cctv-security')}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.08, 0.9, 16]} />
          <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.9, 0.14]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.32, 12]} />
          <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} />
        </mesh>
        <group position={[0, 0.85, 0.28]}>
          <mesh castShadow>
            <sphereGeometry args={[0.2, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshPhysicalMaterial color={PALETTE.white} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <sphereGeometry args={[0.14, 20, 16]} />
            <meshPhysicalMaterial color={PALETTE.ink950} roughness={0.2} metalness={0.3} />
          </mesh>
          {/* Faint translucent view-cone */}
          <group ref={domeConeRef}>
            <mesh position={[0, -0.35, 0.32]} rotation={[Math.PI / 2.6, 0, 0]}>
              <coneGeometry args={[0.38, 0.78, 24, 1, true]} />
              <meshBasicMaterial
                color={PALETTE.blue500}
                transparent
                opacity={0.14}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* 3. Web/App Screen Station (Front-Left) */}
      <group
        position={[-0.95, 0.22, 0.85]}
        scale={scaleFor(['website-design', 'mobile-app-development'])}
      >
        <RoundedBox args={[0.88, 0.62, 0.06]} radius={0.04} smoothness={3} position={[0, 0.48, 0]} rotation={[-0.18, 0.2, 0]} castShadow>
          <meshPhysicalMaterial color={PALETTE.ink950} roughness={0.45} metalness={0.1} />
        </RoundedBox>
        <RoundedBox args={[0.78, 0.52, 0.02]} radius={0.02} smoothness={2} position={[0, 0.48, 0.03]} rotation={[-0.18, 0.2, 0]}>
          <meshPhysicalMaterial color={PALETTE.white} roughness={0.35} />
        </RoundedBox>
        {/* Abstract UI cards */}
        <RoundedBox args={[0.3, 0.18, 0.015]} radius={0.015} smoothness={2} position={[-0.17, 0.54, 0.05]} rotation={[-0.18, 0.2, 0]}>
          <meshPhysicalMaterial color={PALETTE.blue600} roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.32, 0.18, 0.015]} radius={0.015} smoothness={2} position={[0.18, 0.52, 0.04]} rotation={[-0.18, 0.2, 0]}>
          <meshPhysicalMaterial color={PALETTE.paper2} roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[0.66, 0.14, 0.015]} radius={0.015} smoothness={2} position={[0, 0.34, 0.07]} rotation={[-0.18, 0.2, 0]}>
          <meshPhysicalMaterial color={PALETTE.blue100} roughness={0.5} />
        </RoundedBox>
        {/* Stand */}
        <mesh position={[0, 0.14, -0.02]} castShadow>
          <cylinderGeometry args={[0.04, 0.07, 0.28, 12]} />
          <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} />
        </mesh>
      </group>

      {/* 4. Solar Array Station (Front-Right) */}
      <group position={[0.95, 0.22, 0.85]} scale={scaleFor('solar-energy')}>
        <pointLight ref={sunLightRef} position={[1.1, 1.4, 0.6]} intensity={1.8} distance={3.5} color={PALETTE.sun300} />
        <mesh position={[0, 0.18, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.07, 0.36, 12]} />
          <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} />
        </mesh>
        <group position={[0, 0.42, 0]} rotation={[0.48, -0.2, 0]}>
          <RoundedBox args={[0.98, 0.06, 0.72]} radius={0.025} smoothness={2} castShadow receiveShadow>
            <meshPhysicalMaterial color={PALETTE.ink900} roughness={0.4} metalness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.88, 0.02, 0.62]} radius={0.01} smoothness={2} position={[0, 0.035, 0]}>
            <meshPhysicalMaterial
              color={PALETTE.blue600}
              roughness={0.18}
              metalness={0.45}
              clearcoat={0.75}
              clearcoatRoughness={0.12}
            />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}
