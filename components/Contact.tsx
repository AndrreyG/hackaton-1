
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto glass p-12 md:p-20 rounded-[3rem] text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/20 blur-[100px] pointer-events-none" />
        
        <h2 className="text-4xl md:text-5xl font-black mb-6">Să începem un <span className="text-emerald-400">Proiect</span></h2>
        <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
          Sunt mereu deschis pentru colaborări, oportunități de stagiu sau pur și simplu pentru a discuta despre tehnologie.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <a href="mailto:andreigandrabur6@gmail.com" className="flex items-center p-6 glass rounded-2xl hover:bg-emerald-500 group transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 group-hover:bg-black/20 flex items-center justify-center mr-4">
              <Mail className="text-emerald-400 group-hover:text-white w-6 h-6" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-gray-500 group-hover:text-white/70 uppercase">Email</span>
              <span className="block font-semibold group-hover:text-white">andreigandrabur6@gmail.com</span>
            </div>
          </a>

          <a href="tel:+37379033119" className="flex items-center p-6 glass rounded-2xl hover:bg-blue-500 group transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 group-hover:bg-black/20 flex items-center justify-center mr-4">
              <Phone className="text-blue-400 group-hover:text-white w-6 h-6" />
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-gray-500 group-hover:text-white/70 uppercase">Telefon</span>
              <span className="block font-semibold group-hover:text-white">+373 79033119</span>
            </div>
          </a>
        </div>

        <div className="flex justify-center space-x-6">
          <a href="https://github.com/AndreiGandrabur" className="text-gray-400 hover:text-emerald-400 transition-all transform hover:scale-125">
            <Github className="w-8 h-8" />
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-400 transition-all transform hover:scale-125">
            <Linkedin className="w-8 h-8" />
          </a>
        </div>

        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 bg-white text-black font-black py-4 px-10 rounded-2xl flex items-center mx-auto"
        >
          Spune Salut! <Send className="ml-2 w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
};

export default Contact;
