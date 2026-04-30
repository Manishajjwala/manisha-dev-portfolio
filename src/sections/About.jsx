import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, Target, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: <User className="text-primary" />, title: 'Full-Stack Developer', text: 'Building end-to-end web applications with the MERN stack.' },
    { icon: <Code className="text-secondary" />, title: 'Problem Solver', text: 'Creating efficient solutions for complex technical challenges.' },
    { icon: <Target className="text-primary" />, title: 'Goal Oriented', text: 'Focused on delivering high-quality, performant software products.' },
    { icon: <Users className="text-secondary" />, title: 'Team Player', text: 'Collaborating effectively to achieve shared project success.' },
  ];

  return (
    <section id="about" className="bg-slate-800">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Me</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mb-8"></div>
            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
              I am a results-driven Computer Engineering student specializing in full-stack web development. My core expertise lies in the MERN stack, where I focus on architecting scalable backend systems and designing high-performance, intuitive user interfaces.
            </p>
            <p className="text-slate-300 leading-relaxed mb-8 text-lg">
              With a systematic approach to software engineering, I emphasize clean code, robust technical architecture, and seamless integrations to deliver impactful digital solutions that solve complex real-world challenges.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-100">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-700 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16"></div>
              <div className="flex items-center gap-6 mb-8">
                <div className="text-4xl font-black text-primary">3+</div>
                <div className="text-xl font-bold text-white">Internships & Roles Completed</div>
              </div>
              <div className="flex items-center gap-6 mb-8">
                <div className="text-4xl font-black text-secondary">5+</div>
                <div className="text-xl font-bold text-white">Successful Projects Delivered</div>
              </div>
              <div className="p-6 bg-slate-800 rounded-2xl border-l-4 border-primary">
                <p className="italic text-slate-300">
                  "I believe in the power of technology to simplify life and create meaningful experiences for users around the globe."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
