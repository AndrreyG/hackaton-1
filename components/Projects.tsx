
import React from 'react';
import { motion } from 'framer-motion';
import { Github, FolderGit2, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Program Gestiune Date (C++)",
    description: "Sistem complet de management al bazelor de date simplificate folosind Programare Orientată pe Obiecte. Implementează structuri CRUD, sortări și filtrări avansate.",
    stack: ["C++", "File I/O", "POO", "Algorithms"],
    github: "#"
  },
  {
    title: "Aplicații de Calcul Algoritmic",
    description: "Set de tool-uri matematice și algoritmice optimizate la nivel de performanță prin lucrul direct cu pointeri și management manual de memorie.",
    stack: ["C", "Pointers", "Memory Mgmt", "Math"],
    github: "#"
  },
  {
    title: "Web Portfolio (v1)",
    description: "Prima iterație a portofoliului meu personal explorând HTML și CSS modern.",
    stack: ["HTML", "CSS", "Responsive Design"],
    github: "#"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Proiecte <span className="text-emerald-400">Universitare</span></h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-[2rem] flex flex-col hover:border-emerald-500/30 transition-all group"
            >
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FolderGit2 className="text-emerald-400 w-7 h-7" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-[10px] font-bold text-gray-300 uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href={project.github} className="flex items-center text-sm font-bold text-emerald-400 hover:gap-2 transition-all">
                  Details <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
