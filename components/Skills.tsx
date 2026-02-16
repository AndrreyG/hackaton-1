
import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'C++', level: 85, color: 'from-blue-500 to-blue-700' },
  { name: 'C Language', level: 80, color: 'from-gray-400 to-gray-600' },
  { name: 'Python', level: 40, color: 'from-yellow-400 to-yellow-600' },
  { name: 'HTML/CSS', level: 45, color: 'from-orange-400 to-orange-600' },
];

const languages = [
  { name: 'Română', proficiency: 'Nativ' },
  { name: 'Engleză', proficiency: 'C1 - Avansat' },
  { name: 'Rusă', proficiency: 'A2 - Începător' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Abilități <span className="text-emerald-400">Tehnice</span></h2>
        
        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center mr-3">
                <Code className="text-emerald-400 w-5 h-5" />
              </span>
              Development Stack
            </h3>
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-gray-500 text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3">
                <Languages className="text-blue-400 w-5 h-5" />
              </span>
              Limbi Străine
            </h3>
            <div className="grid gap-4">
              {languages.map((lang) => (
                <motion.div 
                  key={lang.name}
                  whileHover={{ scale: 1.02 }}
                  className="glass p-6 rounded-2xl flex items-center justify-between"
                >
                  <span className="font-bold text-lg">{lang.name}</span>
                  <span className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-bold border border-blue-500/20">
                    {lang.proficiency}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { Code, Languages } from 'lucide-react';
export default Skills;
