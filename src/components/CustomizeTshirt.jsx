import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { ChevronLeft, ChevronRight } from "lucide-react";

function TShirtModel({ model }) {
  const gltf = useGLTF(model);
  return <primitive object={gltf.scene} scale={5} position={[0, -6.7, 0]} />;
}

export default function CustomizeTShirt() {
  const [currentModel, setCurrentModel] = useState(0);
  const models = ["/tshirt1.glb", "/tshirt2.glb"];

  const nextModel = () => setCurrentModel((prev) => (prev + 1) % models.length);
  const prevModel = () =>
    setCurrentModel((prev) => (prev - 1 + models.length) % models.length);

  return (
    <div className="w-full min-h-screen flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 lg:px-16 py-12 text-white gap-12">
      
      {/* T-shirt Viewer */}
      <div className="relative w-full lg:w-1/2 h-[400px] sm:h-[500px] lg:h-[600px]">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <TShirtModel model={models[currentModel]} />
          <OrbitControls enableZoom={false} autoRotate />
        </Canvas>

        {/* Left/Right arrows */}
        <button
          onClick={prevModel}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-800 bg-opacity-70 hover:bg-opacity-90 p-3 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextModel}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800 bg-opacity-70 hover:bg-opacity-90 p-3 rounded-full"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Form + Header */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Customize Your T-shirt
          </h1>
          <p className="text-gray-300 max-w-lg">
            Personalize your automotive T-shirt with your favorite car silhouette,
            racing number, or license plate. We craft it exactly as you imagine.
          </p>
        </div>

        <form className="w-full flex flex-col gap-4">
          <textarea
            placeholder="Describe your customization..."
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 resize-none h-24"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-3 rounded-lg bg-gray-800 text-white placeholder-gray-400"
          />
          <button
            type="button"
            onClick={() => alert("Your T-shirt request has been submitted!")}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-bold hover:scale-105 transform transition duration-300"
          >
            Request T-shirt
          </button>
        </form>
      </div>
    </div>
  );
}
