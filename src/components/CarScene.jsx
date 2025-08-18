import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import CarModel from "./CarModel";

export default function CarScene() {
  const [visible, setVisible] = useState(true);
  const [transform, setTransform] = useState({ opacity: 1, scale: 1, x: 0, y: 0 });

  useEffect(() => {
    const nextSection = document.getElementById("cards-section");
    if (!nextSection) return;

    const handleScroll = () => {
      const rect = nextSection.getBoundingClientRect();
      const fadeStart = window.innerHeight * 0.8;
      const fadeEnd = window.innerHeight * 0.4;

      if (rect.top <= fadeStart && rect.top >= fadeEnd) {
        const progress = (fadeStart - rect.top) / (fadeStart - fadeEnd);
        setTransform({
          opacity: 1 - progress,
          scale: 1 - progress * 0.8,
          x: progress * 0.5,
          y: -progress * 0.5,
        });
      } else if (rect.top < fadeEnd) {
        setVisible(false);
      } else {
        setTransform({ opacity: 1, scale: 1, x: 0, y: 0 });
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll(); // trigger on mount
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="w-full h-screen fixed top-0 left-0 pointer-events-none z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ toneMappingExposure: 0.8 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[1, 1, 1]} intensity={0.9} />
        <Environment preset="sunset" background={false} blur={0.0} />

        <Suspense fallback={null}>
          <group
            position={[transform.x, transform.y, 0]}
            scale={[transform.scale, transform.scale, transform.scale]}
          >
            <CarModel opacity={transform.opacity} />
          </group>
        </Suspense>
      </Canvas>
    </div>
  );
}
