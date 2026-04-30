import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceCard = ({ role, company, location, duration, points }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 last:pb-0 group"
  >
    {/* Vertical Line */}
    <div className="absolute left-0 top-0 h-full w-0.5 bg-slate-700 group-last:h-1/2"></div>
    {/* Dot */}
    <div className="absolute left-[-6px] top-1 w-3.5 h-3.5 rounded-full bg-primary border-4 border-slate-800 shadow-sm z-10"></div>
    
    <div className="card p-6 border-l-4 border-l-primary">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-100">{role}</h3>
          <div className="flex items-center gap-2 text-primary font-semibold mt-1">
            <Briefcase size={16} />
            {company}
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm text-slate-500">
          <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1 rounded-full">
            <Calendar size={14} />
            {duration}
          </div>
          <div className="flex items-center gap-1.5 ml-1">
            <MapPin size={14} />
            {location}
          </div>
        </div>
      </div>
      
      <ul className="space-y-3">
        {points.map((point, index) => (
          <li key={index} className="flex gap-3 text-slate-300 leading-relaxed">
            <span className="text-primary mt-1.5">•</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const Experience = () => {
  const experiences = [
    {
      role: 'MERN Stack Developer Intern',
      company: 'Vneviks Skill Tech Pvt. Ltd.',
      location: 'Ahmedabad, Gujarat',
      duration: 'Ongoing',
      points: [
        'Architected and developed full-stack web applications utilizing modern frontend frameworks and robust backend technologies.',
        'Spearheaded UI/UX enhancements and ensured seamless integration between client and server architectures.',
        'Maintained rigorous version control protocols using Git and GitHub to streamline team collaboration and CI/CD workflows.'
      ]
    },
    {
      role: 'Full Stack Web Development Intern',
      company: 'Prodigy Infotech',
      location: 'Remote',
      duration: 'Dec 2024 - Jan 2025',
      points: [
        'Developed and maintained web applications using HTML, CSS, and JavaScript.',
        'Architected and integrated databases using MongoDB and MySQL for seamless data management.',
        'Contributed to the end-to-end development and testing of comprehensive web applications and full-scale websites.'
      ]
    },
    {
      role: 'Web Development Intern',
      company: 'NovaNectar Services Pvt. Ltd.',
      location: 'Remote',
      duration: 'Previous',
      points: [
        'Engineered responsive and accessible user interfaces utilizing HTML5, CSS3, and modern JavaScript practices.',
        'Upheld high standards of code quality and peer review through comprehensive GitHub version control.',
        'Collaborated with cross-functional teams to analyze requirements and implement technical solutions for complex challenges.'
      ]
    }
  ];

  return (
    <section id="experience" className="bg-slate-800">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Work Experience</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
