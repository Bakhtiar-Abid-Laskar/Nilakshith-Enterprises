'use client';

export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={1.1} color="#FFFFFF" />
      <hemisphereLight args={['#FFFDF8', '#D6D0C4', 0.9]} />
      <directionalLight position={[4, 6, 4]} intensity={1.65} castShadow color="#FFF8EC" />
      <directionalLight position={[-4, 3, 2]} intensity={0.7} color="#E6EEFD" />
    </>
  );
}
