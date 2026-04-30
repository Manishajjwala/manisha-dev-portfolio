import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="bg-slate-900">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* B.Tech */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-700 flex flex-col md:flex-row gap-8 hover:shadow-md transition-shadow"
          >
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center text-primary shrink-0">
              <GraduationCap size={32} />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h3 className="text-2xl font-bold text-slate-100">B.Tech in Computer Engineering</h3>
                <span className="px-4 py-1 bg-primary text-white text-sm font-bold rounded-full">CGPA: 9.57</span>
              </div>
              <p className="text-lg text-primary font-semibold mb-1">Aditya Silver Oak Institute of Technology</p>
              <p className="text-slate-400 text-sm mb-4">Ahmedabad, Gujarat (382481)</p>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Calendar size={14} />
                <span>September 2022 - 2026</span>
              </div>
            </div>
          </motion.div>

          {/* Schooling */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* HSC */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700 group hover:border-primary/20 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl text-slate-500 group-hover:text-primary transition-colors">
                    <Award size={24} />
                  </div>
                  <h3 className="font-bold text-slate-100 text-lg">High Secondary School (HSC)</h3>
                </div>
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">75.6%</span>
              </div>
              <p className="text-slate-300 font-medium">Trident Public School (CBSE Board)</p>
              <p className="text-slate-500 text-sm mt-1 mb-3">Muzaffarpur, Bihar (843119)</p>
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Calendar size={14} />
                <span>April 2020 - 2021</span>
              </div>
            </motion.div>

            {/* SSC */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700 group hover:border-primary/20 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-xl text-slate-500 group-hover:text-primary transition-colors">
                    <Award size={24} />
                  </div>
                  <h3 className="font-bold text-slate-100 text-lg">Secondary School Certificate (SSC)</h3>
                </div>
                <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">71.6%</span>
              </div>
              <p className="text-slate-300 font-medium">M.S Memorial Public School (CBSE Board)</p>
              <p className="text-slate-500 text-sm mt-1 mb-3">Motihari, Bihar (845437)</p>
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Calendar size={14} />
                <span>April 2018 - 2019</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
