import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "QA Manager",
    company: "HotelPlanner",
    date: "April 2023 - Present",
    icon: <Briefcase size={20} className="text-slate-900" />,
    description: "Managing call center operations to ensure adherence to company procedures and high-quality customer service. Independently developing tracking tools to manage meetings, reports, and personal organization.",
  },
  {
    id: 2,
    role: "ColdFusion Certification",
    company: "Udemy",
    date: "August 2023",
    icon: <Award size={20} className="text-slate-900" />,
    description: "Completed 17 dedicated hours of deep-dive back-end development training focused on ColdFusion architecture and implementation.",
  },
  {
    id: 3,
    role: "Full Stack Web Developer",
    company: "Bethel School of Technology",
    date: "August 2020 - August 2021",
    icon: <GraduationCap size={20} className="text-slate-900" />,
    description: "Powered by Woz U. Graduated with a 3.8 GPA. Developed a Stroke Community website using MVC methodology. Collaborated on large-scale group projects utilizing JavaScript, HTML, CSS, Node.js, and React. Managed version control via GitHub.",
  },
  {
    id: 4,
    role: "Owner / Manager",
    company: "DNA Painting",
    date: "2010 - 2020",
    icon: <Briefcase size={20} className="text-slate-900" />,
    description: "Successfully owned and operated a painting company for a decade. Managed a dedicated crew, handled client relations, and oversaw project execution from start to finish.",
  }
];

export default function Experience() {
  return (
    <section className="py-20 px-6 bg-slate-800/50">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-slate-100"
        >
          My Journey
        </motion.h2>

        <div className="relative border-l border-emerald-500/30 ml-3 md:ml-6">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-10 ml-10 relative"
            >
              <span className="absolute -left-[58px] flex items-center justify-center w-9 h-9 bg-emerald-400 rounded-full ring-4 ring-slate-900">
                {exp.icon}
              </span>
              
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors duration-300">
                <h3 className="flex flex-col md:flex-row md:items-center justify-between text-xl font-bold text-slate-100 mb-1">
                  {exp.role}
                  <span className="text-sm font-normal text-emerald-400 mt-1 md:mt-0">{exp.date}</span>
                </h3>
                <h4 className="text-md font-medium text-slate-300 mb-4">{exp.company}</h4>
                <p className="text-slate-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
