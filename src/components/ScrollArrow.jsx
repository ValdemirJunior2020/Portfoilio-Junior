import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const MotionDiv = motion.div;

export default function ScrollArrow() {
  const handleScroll = () => {
    // Scrolls down smoothly by roughly the height of the screen
    window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex justify-center pb-12 -mt-24 relative z-10">
      <MotionDiv 
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        onClick={handleScroll}
        className="flex flex-col items-center text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer"
      >
        <span className="text-xs uppercase tracking-[0.2em] mb-2 font-semibold">Scroll Down</span>
        <ChevronDown size={28} />
      </MotionDiv>
    </div>
  );
}
