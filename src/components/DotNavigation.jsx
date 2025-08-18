import React, { useEffect, useState } from "react";

export default function DotNavigation({ sections }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      sections.forEach((id, idx) => {
        const section = document.getElementById(id);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const offset = window.innerHeight / 2; // middle of viewport

        if (rect.top <= offset && rect.bottom >= offset) {
          setActiveIndex(idx);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sections]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-3">
      {sections.map((id, idx) => (
        <div
          key={id}
          className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
            idx === activeIndex ? "bg-white scale-125" : "bg-gray-500"
          }`}
          onClick={() => scrollToSection(id)}
        />
      ))}
    </div>
  );
}
