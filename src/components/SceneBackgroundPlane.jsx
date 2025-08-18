// SceneBackgroundPlane.js
import React from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function SceneBackgroundPlane() {
  const texture = useLoader(THREE.TextureLoader, "/back.png");
  return (
    <mesh position={[0, 0, 0]}>  {/* Moved further back */}
      <planeGeometry args={[17, 7.6]} />  {/* Increased size */}
      <meshBasicMaterial 
        map={texture} 
        toneMapped={false}
        transparent={false}
      />
    </mesh>
  );
}