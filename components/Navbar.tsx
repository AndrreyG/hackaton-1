
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const navItems = [
    { name: 'Despre', href: '#about' },
    { name: 'Educație', href: '#education' },
    { name: 'Competențe', href: '#skills' },
    { name: 'Proiecte', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-4"
    >
      <div className="max-w-5xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between">
        <span className="font-bold text-xl tracking-tighter gradient-text">GA.</span>
        
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-sm font-medium text-gray-400 hover:text-emerald-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
        
        <a 
          href="#contact" 
          className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-1.5 px-4 rounded-full text-xs transition-all transform hover:scale-105 active:scale-95"
        >
          Contact me
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
