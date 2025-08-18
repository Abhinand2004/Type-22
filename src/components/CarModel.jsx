import React, { useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useSpring, a } from "@react-spring/three";
import { useFrame } from "@react-three/fiber";

export default function CarModel() {
  const { scene } = useGLTF("/car.glb");
  const [spinning, setSpinning] = useState(true);

  const { position } = useSpring({
    from: { position: [0, 0, -60] },
    to: { position: [0, -1, 2] },
    config: { mass: 1, tension: 60, friction: 12 },
    loop: false
  });

  useFrame((_, delta) => {
    if (spinning) scene.rotation.y += delta * 0.4;
  });

  return (
    <a.group onClick={() => setSpinning(prev => !prev)}>
      <a.primitive object={scene} scale={0.5} position={position} />
    </a.group>
  );
}
