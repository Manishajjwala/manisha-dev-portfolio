import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Brain, Wrench } from 'lucide-react';

const SkillCategory = ({ title, icon: Icon, skills }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="card p-6"
  >
    <div className="flex items-center gap-3 mb-6">
      <div className="bg-primary/10 p-2 rounded-lg text-primary">
        <Icon size={24} />
      </div>
      <h3 className="font-bold text-xl text-slate-100">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span 
          key={index} 
          className="px-3 py-1.5 bg-slate-800 text-slate-200 text-sm font-medium rounded-full hover:bg-primary/10 hover:text-primary hover:-translate-y-1 hover:shadow-lg transition-all cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillData = [
    {
      title: 'Programming',
      icon: Code2,
      skills: ['Python', 'JavaScript']
    },
    {
      title: 'Frontend',
      icon: Layout,
      skills: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'JavaScript', 'React.js']
    },
    {
      title: 'Backend',
      icon: Server,
      skills: ['Node.js', 'Express.js']
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['MongoDB', 'SQL']
    },
    {
      title: 'Concepts',
      icon: Brain,
      skills: ['DBMS', 'OOP']
    },
    {
      title: 'Tools',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Figma']
    }
  ];

  return (
    <section id="skills" className="bg-slate-900">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Skills</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            A detailed overview of my technical proficiencies and core competencies across multiple domains of software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillData.map((category, index) => (
            <SkillCategory 
              key={index}
              title={category.title}
              icon={category.icon}
              skills={category.skills}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
