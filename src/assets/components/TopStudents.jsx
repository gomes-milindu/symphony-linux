import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TopStudentsData as students } from "../data/TopStudentsData";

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
            className="absolute w-44 h-64 sm:w-48 sm:h-72 bg-white rounded-[26px] sm:rounded-[28px] border-[3px] border-yellow-400 p-[9px] sm:p-[10px] shadow-[0_14px_34px_-6px_rgba(224,138,0,0.16)] transition-[border-color,box-shadow] duration-300 hover:border-[#FFC107] hover:shadow-[0_16px_38px_-6px_rgba(255,193,7,0.32)] flex flex-col cursor-pointer select-none font-secondary"
          >
            {/* Image Frame */}
            <div className="w-full h-[108px] sm:h-[126px] shrink-0 rounded-[18px] sm:rounded-[20px] bg-[#FFF4D2] overflow-hidden shadow-[0_6px_14px_-3px_rgba(200,124,3,0.22)]">
              <img
                src={student.image}
                alt={student.name}
                className="w-full h-full object-cover object-top pointer-events-none"
              />
            </div>

            {/* Student Info */}
            <div className="flex-1 flex flex-col justify-center items-center px-1 pt-1.5 text-center">
              <h3 className="text-[11px] sm:text-[12px] font-medium text-[#2B2B2B] leading-tight tracking-[-0.01em]">
                {student.name}
              </h3>
              <span className="mt-1 text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#C87C03]">
                {student.instrument}
              </span>
              <p className="mt-1 text-[8.5px] sm:text-[9.5px] font-normal text-[#454545] leading-[1.3]">
                {student.achievement}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}