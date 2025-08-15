import React, { Suspense, useState } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import * as THREE from 'three';

function CarModel() {
  const { scene } = useGLTF('/car.glb');
  const [spinning, setSpinning] = useState(true);

  const { position } = useSpring({
    from: { position: [0, 0, -60] },
    to: { position: [0, -1, 2] },
    config: { mass: 1, tension: 60, friction: 12 },
    loop: false
  });

  useFrame((state, delta) => {
    if (spinning) {
      scene.rotation.y += delta * 0.4;
    }
  });

  const handleClick = () => {
    setSpinning((prev) => !prev);
  };



  return (
    <a.group onClick={handleClick}>
      <a.primitive object={scene} scale={0.5} position={position} />
    </a.group>
  );
}



function SceneBackgroundPlane() {
  const texture = useLoader(THREE.TextureLoader, '/back.png');
  return (
    <mesh position={[0, 0, 0]}>
      <planeGeometry args={[11.8, 5.6]} />
      <meshStandardMaterial map={texture} roughness={3} metalness={0} />
    </mesh>
  );
}



export default function CarScene() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas
        style={{ width: "100%", height: "100%" }}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ toneMappingExposure: 0.8 }}
      >
        <SceneBackgroundPlane />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} />
        <Environment preset="sunset" background={false} blur={0.0} />
        <Suspense fallback={null}>
          <CarModel />
        </Suspense>
      </Canvas>
    </div>
  );
}



