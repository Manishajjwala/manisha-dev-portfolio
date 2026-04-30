import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';

const ProjectCard = ({ title, description, tech, github, demo, image }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-slate-700 flex flex-col h-full"
  >
    {/* Project Image */}
    <div className="relative h-48 overflow-hidden shrink-0">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
        <div className="flex gap-4">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800/50 backdrop-blur-md rounded-full text-white hover:bg-slate-800 hover:text-primary transition-all">
              <Github size={20} />
            </a>
          )}
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800/50 backdrop-blur-md rounded-full text-white hover:bg-slate-800 hover:text-primary transition-all">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>
    </div>

    {/* Project Info */}
    <div className="p-6 flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-3">
        {description}
      </p>
      
      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t, index) => (
            <span key={index} className="px-2.5 py-1 bg-primary/5 text-primary text-xs font-bold rounded-md uppercase tracking-wider">
              {t}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <a href={github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-500 hover:text-primary flex items-center gap-1 transition-colors">
            Source Code <Github size={14} />
          </a>
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 transition-colors">
              Live Demo <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: 'Online Food Delivery System',
      description: 'A comprehensive full-stack platform featuring secure user authentication, optimized cart management, and real-time order lifecycle tracking. Built with a scalable REST API architecture.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      github: 'https://github.com/Manishajjwala/food-delivery-system',
      demo: null,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Tic-Tac-Toe Engine',
      description: 'An interactive gaming application utilizing advanced state management and efficient game logic. Features a highly responsive UI with fluid animations.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Manishajjwala/TIC-TAC-TOE',
      demo: 'https://manishajjwala.github.io/TIC-TAC-TOE/',
      image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Strategic RPS Game',
      description: 'A logic-driven web application featuring real-time result computation against computer algorithms, complemented by a persistent session-based scoring system.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Manishajjwala/RPS-GAME',
      demo: 'https://manishajjwala.github.io/RPS-GAME/',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Enterprise Admin Dashboard',
      description: 'A high-performance administrative interface for data visualization and management. Implements modern UI/UX principles for optimized data entry and analysis.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Manishajjwala/task-2-dashboard',
      demo: 'https://manishajjwala.github.io/task-2-dashboard/',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <section id="projects" className="bg-slate-900">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full"></div>
          </div>
          <p className="text-slate-300 max-w-lg">
            Here are some of my key projects that showcase my technical skills and passion for building functional web solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a 
            href="https://github.com/Manishajjwala" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 font-bold hover:text-primary transition-colors group"
          >
            View More on GitHub 
            <Github className="group-hover:translate-x-1 transition-transform" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
