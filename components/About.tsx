
import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, BrainCircuit, Code2, Gamepad2, Music } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold mb-8">Despre <span className="text-emerald-400">Mine</span></h2>
          <p className="text-gray-400 leading-relaxed text-lg">
            Sunt un student entuziast la <span className="text-white">UTM (Universitatea Tehnică a Moldovei)</span>. 
            Mă definesc ca fiind o persoană analitică, mereu în căutarea eficienței în cod și a noilor provocări tehnice.
          </p>
          <p className="text-gray-400 leading-relaxed text-lg">
            Îmi place să "disec" problemele până la nivel de pointeri și gestionare de memorie în C/C++, dar înțeleg și importanța unei experiențe utilizator fluide în Frontend.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="p-4 glass rounded-2xl text-center">
              <Terminal className="w-8 h-8 mx-auto mb-2 text-emerald-400" />
              <span className="text-xs font-bold text-gray-300">Problem Solver</span>
            </div>
            <div className="p-4 glass rounded-2xl text-center">
              <Cpu className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <span className="text-xs font-bold text-gray-300">Analytical</span>
            </div>
            <div className="p-4 glass rounded-2xl text-center">
              <BrainCircuit className="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <span className="text-xs font-bold text-gray-300">Adaptable</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square glass rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Code2 size={200} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Interese și Hobby-uri</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-500/20 p-3 rounded-xl">
                  <Gamepad2 className="text-emerald-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Jocuri Video</h4>
                  <p className="text-sm text-gray-400">Strategie și logică. Îmi place să analizez mecanici complexe de joc.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <Music className="text-blue-400 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold">Muzica</h4>
                  <p className="text-sm text-gray-400">Partenerul perfect pentru sesiunile lungi de coding.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
