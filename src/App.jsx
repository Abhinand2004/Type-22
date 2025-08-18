// App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import SceneBackgroundPlane from "./components/SceneBackgroundPlane";
import CarScene from "./components/CarScene";
import TransparentCards from "./components/TransparentCards";
import DotNavigation from "./components/DotNavigation";
import CustomizeTshirt from "./components/CustomizeTshirt"; // New component below cards
import { Canvas } from "@react-three/fiber";

function App() {
  const sections = ["car-section", "cards-section", "extra-section"];

  return (
    <div className="w-screen h-auto overflow-x-hidden bg-black text-white relative">
      {/* Fixed Background Plane */}
      <div className="fixed inset-0 z-0">
        <Canvas>
          <ambientLight intensity={0.5} />
          <SceneBackgroundPlane />
        </Canvas>
      </div>

      {/* Fixed Car Scene */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <CarScene />
      </div>

      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full z-30">
        <Navbar />
      </div>

      {/* Dot Navigation */}
      <DotNavigation sections={sections} />

      {/* Scrollable Content */}
      <main className="relative z-20">
        {/* Invisible section for CarScene (for dot navigation) */}
        <section id="car-section" className="w-screen h-screen"></section>

        {/* Cards Section overlaying CarScene */}
        <section
          id="cards-section"
          className="w-full min-h-[80vh] sm:min-h-screen flex flex-col items-center justify-start px-4 sm:px-6 bg-transparent relative"
        >
          <TransparentCards />
        </section>

        {/* Extra Section Below Cards */}
        <section
          id="extra-section"
          className="w-full min-h-[60vh] sm:min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 bg-gradient-to-b from-black/0 to-black/80 relative"
        >
          <CustomizeTshirt />
        </section>

        {/* Extra bottom space */}
        <div className="h-[20vh]"></div>
      </main>
    </div>
  );
}

export default App;
