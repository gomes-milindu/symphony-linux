import React, { useState } from "react";
import { motion } from "framer-motion";

const students = [
  {
    id: 1,
    name: "Kasun Perera",
    instrument: "Classical Piano",
    achievement: "Trinity Grade 8 Distinction",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&q=80",
  },
  {
    id: 2,
    name: "Nethmi Silva",
    instrument: "Violin",
    achievement: "National Youth Orchestra",
    image:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=500&q=80",
  },
  {
    id: 3,
    name: "Ravindu Fernando",
    instrument: "Electric Guitar",
    achievement: "All-Island Best Guitarist",
    image:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&q=80",
  },
  {
    id: 4,
    name: "Kavindi Jayawardena",
    instrument: "Vocal & Opera",
    achievement: "ABRSM Grade 8 Merit",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500&q=80",
  },
  {
    id: 5,
    name: "Dinuka Bandara",
    instrument: "Drums & Percussion",
    achievement: "Rockschool Distinction",
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=500&q=80",
  },
];

export default function ChainedSpringArcCarousel() {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(students.length / 2)
  );
  // Animation එක නැවත run කරන්න (test කරන්න පහසු වෙන්න)
  const [animKey, setAnimKey] = useState(0);

  return (
    <div className="relative w-full py-6 flex flex-col items-center justify-center">
      {/* Test / Replay Button */}
      <button
        type="button"
        onClick={() => setAnimKey((k) => k + 1)}
        className="mb-3 px-3 py-1 text-xs rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition cursor-pointer z-30"
      >
        Replay Motion
      </button>

      {/* Cards Container */}
      <div
        key={animKey}
        style={{ minHeight: "440px" }}
        className="relative w-full h-[440px] flex items-center justify-center overflow-visible"
      >
        {students.map((student, index) => {
          let offset = index - activeIndex;
          const half = Math.floor(students.length / 2);
          if (offset < -half) offset += students.length;
          if (offset > half) offset -= students.length;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          const targetX = offset * 195;
          const targetY = Math.pow(absOffset, 2) * 32;
          const targetRotate = offset * 10;
          const targetScale = isCenter ? 1.04 : Math.max(0.76, 1 - absOffset * 0.11);
          const targetOpacity = absOffset > 2 ? 0 : 1 - absOffset * 0.15;

          return (
            <motion.div
              key={student.id}
              onClick={() => setActiveIndex(index)}
              // මුලින්ම යට මැදින් (y: 280) පටන් ගන්නවා
              initial={{
                x: 0,
                y: 280,
                rotate: 0,
                scale: 0.65,
                opacity: 0,
              }}
              animate={{
                x: targetX,
                y: targetY,
                rotate: targetRotate,
                scale: targetScale,
                opacity: targetOpacity,
              }}
              // Chained spring: දුර වැඩි card ටික ටිකක් පස්සෙන් spring වෙලා එනවා
              transition={{
                type: "spring",
                stiffness: 170 - absOffset * 25,
                damping: 16 + absOffset * 2,
                mass: 0.9 + absOffset * 0.25,
                delay: absOffset * 0.08,
              }}
              whileHover={{
                y: targetY - 14,
                scale: targetScale * 1.04,
                transition: { type: "spring", stiffness: 350, damping: 20 },
              }}
              style={{ zIndex: 20 - absOffset }}
              className={`absolute w-64 h-80 rounded-2xl overflow-hidden cursor-pointer shadow-2xl border select-none bg-neutral-900 ${
                isCenter ? "border-amber-400/70" : "border-white/15"
              }`}
            >
              <img
                src={student.image}
                alt={student.name}
                className="w-full h-full object-cover pointer-events-none"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-5 text-white">
                <span className="text-xs font-medium uppercase tracking-wider text-amber-400">
                  {student.instrument}
                </span>
                <h3 className="text-lg font-bold leading-tight mt-0.5">
                  {student.name}
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  {student.achievement}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}