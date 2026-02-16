
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Parcursul <span className="text-emerald-400">Academic</span></h2>
        
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-12"
          >
            <div className="md:w-1/2 md:pr-12 md:text-right">
              <div className="glass p-8 rounded-3xl relative">
                <div className="absolute top-6 -right-3 md:-right-1.5 w-6 h-6 bg-emerald-500 rounded-full border-4 border-[#030712] hidden md:block" />
                <span className="text-emerald-400 font-mono text-sm mb-2 block">2023 - Prezent</span>
                <h3 className="text-2xl font-bold mb-2">Tehnologia Informației</h3>
                <p className="text-gray-300 font-semibold mb-2">Universitatea Tehnică a Moldovei (UTM)</p>
                <div className="flex items-center text-gray-500 text-sm md:justify-end mb-4">
                  <MapPin className="w-4 h-4 mr-1" />
                  Chișinău, Moldova
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Momentan sunt în anul II, concentrându-mă pe fundamentele informaticii, structuri de date, algoritmi și programare orientată pe obiecte.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
