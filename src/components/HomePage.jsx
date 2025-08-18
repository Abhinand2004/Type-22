import React, { Suspense, useState } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import { motion, AnimatePresence } from 'framer-motion';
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

  return (
    <a.group onClick={() => setSpinning(prev => !prev)}>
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

function TransparentCards() {
  const cardData = ["Card 1", "Card 2", "Card 3"];
  return (
    <motion.div
      className="flex gap-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {cardData.map((card, idx) => (
        <div
          key={idx}
          className="backdrop-blur-md bg-white/20 border border-white/30 rounded-lg p-6 shadow-lg text-white text-lg min-w-[150px] text-center"
        >
          {card}
        </div>
      ))}
    </motion.div>
  );
}

export default function CarScene() {
  const [showCar, setShowCar] = useState(true);

  const handleToggle = () => {
    setShowCar(prev => !prev);
  };

  return (
    <div className="w-screen h-screen relative">
      {/* Left Arrow */}
      <button
        onClick={handleToggle}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 z-10"
      >
        ◀
      </button>

      {/* Right Arrow */}
      <button
        onClick={handleToggle}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 z-10"
      >
        ▶
      </button>

      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ toneMappingExposure: 0.8 }}
      >
        <SceneBackgroundPlane />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} />
        <Environment preset="sunset" background={false} blur={0.0} />

        <Suspense fallback={null}>
          <AnimatePresence>
            {showCar && (
              <motion.group
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
              >
                <CarModel />
              </motion.group>
            )}
          </AnimatePresence>
        </Suspense>
      </Canvas>

      {/* Show Transparent Cards when car is hidden */}
      <AnimatePresence>{!showCar && <TransparentCards />}</AnimatePresence>
    </div>
  );
}
