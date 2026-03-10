import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldCheck, Clock, Smartphone } from 'lucide-react';

const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionH2 = motion.h2;

const projects = [
  {
    title: "Congregate",
    description: "A dedicated mobile application designed to connect and engage church communities. Built to streamline ministry communication and foster a stronger digital congregation.",
    icon: <Users className="text-emerald-400" size={32} />,
    tags: ["React Native", "Expo", "iOS Development", "UI/UX"],
    status: "Waiting for App Store Review"
  },
  {
    title: "StayVerified",
    description: "A comprehensive review and verification platform built to track and authenticate user experiences, providing a trustworthy ecosystem for feedback.",
    icon: <ShieldCheck className="text-emerald-400" size={32} />,
    tags: ["React Native", "Expo", "iOS Development", "API Integration"],
    status: "Waiting for App Store Review"
  }
];

export default function Projects() {
  return (
    <MotionSection 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-20 px-6 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        <MotionH2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center text-slate-100"
        >
          Featured Mobile Apps
        </MotionH2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Subtle background glow effect on hover */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all duration-500"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-100">{project.title}</h3>
              </div>
              
              <p className="text-slate-400 leading-relaxed mb-8 relative z-10 min-h-[80px]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="px-3 py-1 bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-sm font-medium relative z-10">
                <Clock size={16} />
                {project.status}
              </div>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
