'use client';

import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { PALETTE } from './materials';
import { SceneLighting } from './SceneLighting';

export function CctvSpotlightScene({ animate = true }: { animate?: boolean }) {
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!animate || !headRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY = state.pointer.x * 0.55 + Math.sin(t * 0.5) * 0.15;
    const targetX = -state.pointer.y * 0.25;
    headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY, 0.06);
    headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX, 0.06);
  });

  return (
    <group position={[0, -0.1, 0]}>
      <SceneLighting />
      <mesh position={[0, -0.45, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.3, 0.14, 24]} />
        <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.9, 16]} />
        <meshPhysicalMaterial color={PALETTE.ink950} roughness={0.45} />
      </mesh>
      <group ref={headRef} position={[0, 0.55, 0]}>
        <RoundedBox args={[0.62, 0.44, 0.84]} radius={0.14} smoothness={4} castShadow>
          <meshPhysicalMaterial color={PALETTE.white} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0, 0.44]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 24]} />
          <meshPhysicalMaterial color={PALETTE.ink950} roughness={0.2} metalness={0.4} />
        </mesh>
        <mesh position={[0, -0.08, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.45, 1.1, 24, 1, true]} />
          <meshBasicMaterial
            color={PALETTE.blue500}
            transparent
            opacity={0.13}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

export function SolarSpotlightScene({
  scrollProgress = 0.5,
  animate = true,
}: {
  scrollProgress?: number;
  animate?: boolean;
}) {
  const panelRef = useRef<THREE.Group>(null);
  const sunRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.getElapsedTime();
    if (panelRef.current) {
      const targetTilt = 0.25 + scrollProgress * 0.45 + Math.sin(t * 0.4) * 0.04;
      panelRef.current.rotation.x = THREE.MathUtils.lerp(panelRef.current.rotation.x, targetTilt, 0.08);
    }
    if (sunRef.current) {
      const angle = (scrollProgress - 0.5) * 1.4;
      sunRef.current.position.set(Math.sin(angle) * 1.3, 1.15 + Math.cos(angle) * 0.25, -0.4);
    }
  });

  return (
    <group position={[0, -0.2, 0]} rotation={[0.1, -0.35, 0]}>
      <SceneLighting />
      <mesh ref={sunRef} position={[0.8, 1.2, -0.4]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshBasicMaterial color={PALETTE.sun500} />
      </mesh>
      <mesh position={[0, -0.2, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.8, 16]} />
        <meshPhysicalMaterial color={PALETTE.ink700} roughness={0.5} />
      </mesh>
      <group ref={panelRef} position={[0, 0.25, 0]} rotation={[0.45, 0, 0]}>
        <RoundedBox args={[1.9, 0.08, 1.35]} radius={0.04} smoothness={3} castShadow receiveShadow>
          <meshPhysicalMaterial color={PALETTE.ink900} roughness={0.4} metalness={0.2} />
        </RoundedBox>
        <RoundedBox args={[1.72, 0.03, 1.18]} radius={0.02} smoothness={2} position={[0, 0.05, 0]}>
          <meshPhysicalMaterial
            color={PALETTE.blue600}
            roughness={0.16}
            metalness={0.5}
            clearcoat={0.8}
          />
        </RoundedBox>
      </group>
    </group>
  );
}

export function ClosingCtaObjectsScene({ animate = true }: { animate?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!animate || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.2;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <SceneLighting />
      <RoundedBox args={[0.6, 0.9, 0.45]} radius={0.06} position={[-1.1, 0.1, 0]} castShadow>
        <meshPhysicalMaterial color={PALETTE.blue600} roughness={0.45} />
      </RoundedBox>
      <mesh position={[-0.35, 0.25, 0.25]} castShadow>
        <sphereGeometry args={[0.25, 24, 24]} />
        <meshPhysicalMaterial color={PALETTE.paper} roughness={0.35} />
      </mesh>
      <RoundedBox args={[0.75, 0.5, 0.07]} radius={0.04} position={[0.4, -0.05, -0.15]} rotation={[0, -0.25, 0]} castShadow>
        <meshPhysicalMaterial color={PALETTE.sun500} roughness={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.85, 0.08, 0.6]} radius={0.03} position={[1.15, 0.2, 0.15]} rotation={[0.4, -0.2, 0]} castShadow>
        <meshPhysicalMaterial color={PALETTE.blue500} roughness={0.25} metalness={0.35} />
      </RoundedBox>
    </group>
  );
}
