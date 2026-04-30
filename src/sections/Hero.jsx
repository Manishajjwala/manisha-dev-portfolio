import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 bg-slate-900 relative">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-4">Hello, I'm</h2>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Manisha <span className="text-primary">Jhunjhunwala</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Dedicated <span className="text-white font-bold underline decoration-primary underline-offset-4">MERN Stack Developer</span> specializing in architecting high-performance, scalable, and user-centric digital solutions with a focus on technical excellence.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
              <Link to="projects" smooth={true} duration={500} offset={-70} className="btn-primary flex items-center gap-2 cursor-pointer">
                View Projects <ArrowRight size={20} />
              </Link>
              <a 
                href="/CV-2.pdf.pdf" 
                download="Manisha_Jhunjhunwala_Resume.pdf"
                className="btn-secondary flex items-center gap-2"
              >
                Download CV <Download size={20} />
              </a>
            </div>

            <div className="flex justify-center md:justify-start gap-6">
              <a href="https://github.com/Manishajjwala" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <Github size={28} />
              </a>
              <a href="https://www.linkedin.com/in/manisha-jhunjhunwala019/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <Linkedin size={28} />
              </a>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=manishajhunjhunwala019@gmail.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <Mail size={28} />
              </a>
            </div>
          </motion.div>

          {/* Photo Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 mx-auto border-4 border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/profile-photo.jpg" 
                alt="Manisha Jhunjhunwala" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
