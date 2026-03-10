import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const MotionH2 = motion.h2;
const MotionH1 = motion.h1;
const MotionP = motion.p;
const MotionDiv = motion.div;
const MotionImg = motion.img;

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        <MotionImg
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          src="/junior.png"
          alt="Valdemir Junior"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover mx-auto mb-8 border-4 border-slate-800 shadow-[0_0_40px_rgba(16,185,129,0.3)]"
        />

        <MotionH2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-emerald-400 font-semibold tracking-wide uppercase text-sm mb-4"
        >
          Operations Leadership | Full Stack & iOS Development
        </MotionH2>

        <MotionH1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-slate-100"
        >
          Hi, I'm Valdemir Junior.
        </MotionH1>

        <MotionP 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          I am a Full Stack and iOS Developer with a strong background in operations and team leadership. 
          Currently managing Quality Assurance for call centers, where I ensure procedural excellence 
          while developing internal tools and mobile applications to streamline reporting and organization.
        </MotionP>

        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-6"
        >
          <a href="mailto:Infojr.83@gmail.com" className="p-3 bg-slate-800 rounded-full hover:bg-emerald-500 hover:text-slate-900 transition-colors duration-300">
            <Mail size={24} />
          </a>
          <a href="https://github.com/ValdemirJunior2020" target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-emerald-500 hover:text-slate-900 transition-colors duration-300">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/valdemir-junior-23442676/" className="p-3 bg-slate-800 rounded-full hover:bg-emerald-500 hover:text-slate-900 transition-colors duration-300">
            <Linkedin size={24} />
          </a>
        </MotionDiv>

      </div>
    </section>
  );
}
