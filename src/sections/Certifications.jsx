import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, Code2 } from 'lucide-react';

const CertificationCard = ({ title, issuer, icon: Icon }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700 flex items-center gap-6 group hover:shadow-md hover:border-primary/20 transition-all duration-300"
  >
    <div className="bg-slate-900 p-4 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
      <Icon size={28} />
    </div>
    <div>
      <h3 className="font-bold text-slate-100 text-lg group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-slate-500 font-medium">{issuer}</p>
    </div>
    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
      <CheckCircle2 className="text-primary" size={20} />
    </div>
  </motion.div>
);

const Certifications = () => {
  const certifications = [
    {
      title: 'Full Stack Web Development Internship',
      issuer: 'Industry Recognition',
      icon: Code2
    },
    {
      title: 'Career Essentials in Software Development',
      issuer: 'Microsoft & LinkedIn',
      icon: Award
    },
    {
      title: 'Cyber Security',
      issuer: 'Infosys Springboard',
      icon: ShieldCheck
    }
  ];

  return (
    <section id="certifications" className="bg-slate-800">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Certifications</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
