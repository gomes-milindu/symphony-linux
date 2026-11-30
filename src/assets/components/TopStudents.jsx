import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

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

export default function TopStudents() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [expanded, setExpanded] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // හරියටම TopStudents cards කොටසට ref එක දෙනවා
  const carouselRef = useRef(null);

  // Cards කොටසෙන් 50%ක් (amount: 0.5) viewport එකට ආවම තමයි animation එක පටන් ගන්නේ
  const isInView = useInView(carouselRef, {
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      setExpanded(true);
    }, 450);

    return () => clearTimeout(timer);
  }, [isInView]);

  useEffect(() => {
    if (!expanded || isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % students.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [expanded, isPaused]);

  return (
    <div
      ref={carouselRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[380px] flex items-center justify-center overflow-hidden"
    >
      {students.map((student, index) => {
        let offset = index - activeIndex;
        const half = Math.floor(students.length / 2);
        if (offset < -half) offset += students.length;
        if (offset > half) offset -= students.length;

        const absOffset = Math.abs(offset);
        const isCenter = offset === 0;
        const isVisible = absOffset <= 1;

        const targetX = expanded ? offset * 235 : offset * 40;
        const targetY = expanded ? Math.pow(absOffset, 2) * 32 : 0;
        const targetRotate = expanded ? offset * 14 : 0;
        const targetScale = !expanded ? 1 : isCenter ? 1 : 0.9;
        const targetOpacity = isVisible ? 1 : 0;

        return (
          <motion.div
            key={student.id}
            onClick={() => {
              setExpanded(true);
              setActiveIndex(index);
            }}
            initial={{
              x: 0,
              y: 240,
              rotate: 0,
              scale: 0.78,
              opacity: 0,
            }}
            animate={
              isInView
                ? {
                    x: targetX,
                    y: targetY,
                    rotate: targetRotate,
                    scale: targetScale,
                    opacity: targetOpacity,
                  }
                : {
                    x: 0,
                    y: 240,
                    rotate: 0,
                    scale: 0.78,
                    opacity: 0,
                  }
            }
            transition={{
              type: "spring",
              stiffness: expanded ? 95 - absOffset * 12 : 170,
              damping: expanded ? 20 + absOffset * 2 : 18,
              mass: expanded ? 1.15 + absOffset * 0.25 : 0.9,
              delay: !expanded ? 0 : absOffset * 0.06,
            }}
            style={{
              zIndex: 20 - absOffset,
              pointerEvents: isVisible ? "auto" : "none",
            }}
            className="absolute w-44 h-64 sm:w-48 sm:h-72 rounded-xl overflow-hidden cursor-pointer shadow-xl select-none bg-neutral-900"
          >
            <img
              src={student.image}
              alt={student.name}
              className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex flex-col justify-end p-4 text-white">
              <span className="text-[10px] font-medium uppercase tracking-wider text-amber-400">
                {student.instrument}
              </span>
              <h3 className="text-sm font-bold leading-tight mt-0.5">
                {student.name}
              </h3>
              <p className="text-[11px] text-gray-300 mt-0.5 line-clamp-1">
                {student.achievement}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}