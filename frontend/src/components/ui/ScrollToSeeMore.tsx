import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

type CharacterProps = {
  char: string;
  index: number;
  centerIndex: number;
  scrollYProgress: MotionValue<number>;
};

const CharacterV1: React.FC<CharacterProps> = ({
  char,
  index,
  centerIndex,
  scrollYProgress,
}) => {
  const isSpace = char === ' ';
  const distanceFromCenter = index - centerIndex;

  const x = useTransform(scrollYProgress, [0, 0.65], [distanceFromCenter * 35, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.65], [distanceFromCenter * 30, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.65], [0.35, 0.85, 1]);

  return (
    <motion.span
      className={`inline-block transition-colors ${isSpace ? 'w-3 sm:w-4' : ''} text-[#111111] hover:text-[#ef6f8e]`}
      style={{ x, rotateX, opacity }}
    >
      {char}
    </motion.span>
  );
};

export const ScrollToSeeMore: React.FC = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'center center'],
  });

  const text = 'About me';
  const characters = text.split('');
  const centerIndex = Math.floor(characters.length / 2);

  return (
    <div
      ref={targetRef}
      className="relative w-full py-16 sm:py-24 flex flex-col items-center justify-center overflow-hidden select-none bg-[#fcf4f6]"
    >
      {/* Top hint with gradient line */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <span className="font-mono text-[11px] font-semibold tracking-[0.3em] uppercase text-[#ef6f8e]">
          Scroll to explore
        </span>
        <div className="h-10 w-[1.5px] bg-gradient-to-b from-[#ef6f8e] to-transparent animate-pulse" />
      </div>

      {/* 3D Perspective Character Convergence */}
      <div
        className="w-full max-w-4xl text-center font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111111] px-4"
        style={{ perspective: '600px' }}
      >
        {characters.map((char, index) => (
          <CharacterV1
            key={index}
            char={char}
            index={index}
            centerIndex={centerIndex}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      {/* Downward indicator pointing to Education & Career */}
      <div className="mt-8 flex flex-col items-center gap-1.5 opacity-60">
        <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#111111]/60">
          About &bull; Career &bull; Life
        </span>
        <div className="w-1.5 h-1.5 rounded-full bg-[#ef6f8e]" />
      </div>
    </div>
  );
};

export default ScrollToSeeMore;

