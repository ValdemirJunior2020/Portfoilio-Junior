import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, TestTube, Wrench } from 'lucide-react';

const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionH2 = motion.h2;

const skillCategories = [
  {
    title: "Frontend & Mobile",
    icon: <Layout className="text-emerald-400 mb-4" size={32} />,
    skills: ["React & React Native", "Expo (iOS & Android)", "JavaScript", "HTML5 & Tailwind CSS"]
  },
  {
    title: "Backend & Databases",
    icon: <Server className="text-emerald-400 mb-4" size={32} />,
    skills: ["Node.js", "MongoDB", "SQL Workbench", "ColdFusion"]
  },
  {
    title: "QA & Testing",
    icon: <TestTube className="text-emerald-400 mb-4" size={32} />,
    skills: ["Functional Testing", "Regression Testing", "Integration Testing", "User Acceptance Testing (UAT)"]
  },
  {
    title: "Tools & Operations",
    icon: <Wrench className="text-emerald-400 mb-4" size={32} />,
    skills: ["GitHub Version Control", "MVC Architecture", "Team Leadership", "Procedural Compliance"]
  }
];

export default function Skills() {
  return (
    <MotionSection 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <MotionH2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center text-slate-100"
        >
          Skills & Technologies
        </MotionH2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors duration-300"
            >
              {category.icon}
              <h3 className="text-xl font-semibold text-slate-100 mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="text-slate-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </MotionDiv>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
