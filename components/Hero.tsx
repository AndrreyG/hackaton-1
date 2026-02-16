
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 relative">
      <div className="max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 glass rounded-full mb-6"
        >
          <span className="text-emerald-400 text-sm font-semibold tracking-wider uppercase">Disponibil pentru Stagiu</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-none"
        >
          Salut, sunt <span className="gradient-text">Andrei.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Student în anul II la <span className="text-white font-semibold">Tehnologia Informației</span>, pasionat de arhitectura sistemelor și rezolvarea algoritmilor complecși.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#projects" className="bg-white text-black font-bold py-4 px-8 rounded-2xl hover:bg-emerald-400 transition-all flex items-center group">
            Vezi Proiectele
            <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>
          <div className="flex space-x-4">
            <a href="https://github.com/AndreiGandrabur" className="glass p-4 rounded-2xl hover:text-emerald-400 transition-all">
              <Github className="w-6 h-6" />
            </a>
            <a href="mailto:andreigandrabur6@gmail.com" className="glass p-4 rounded-2xl hover:text-emerald-400 transition-all">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-600"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};

export default Hero;
