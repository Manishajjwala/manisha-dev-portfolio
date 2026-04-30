import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-primary" />,
      label: 'Email',
      value: 'manishajhunjhunwala019@gmail.com',
      link: 'https://mail.google.com/mail/?view=cm&fs=1&to=manishajhunjhunwala019@gmail.com'
    },
    {
      icon: <Phone className="text-secondary" />,
      label: 'Phone',
      value: '+91 9065657052',
      link: 'tel:+919065657052'
    },
    {
      icon: <MapPin className="text-primary" />,
      label: 'Location',
      value: 'Ahmedabad, Gujarat',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="bg-slate-800">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto">
            I am currently available for new opportunities and collaborations. Please feel free to reach out via the form below or directly through my professional contact channels.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a 
                  key={index} 
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 p-6 bg-slate-900 rounded-2xl border border-slate-700 hover:border-primary/20 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{info.label}</p>
                    <p className="text-lg font-bold text-slate-100">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-8">
              <h4 className="text-lg font-bold text-slate-100 mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href="https://github.com/Manishajjwala" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/manisha-jhunjhunwala019/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[1.5]"
          >
            <form onSubmit={handleSubmit} className="bg-slate-900 p-8 md:p-10 rounded-3xl border border-slate-700 shadow-xl space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-200 ml-1">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-5 py-3 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-800"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-200 ml-1">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-5 py-3 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-800"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-200 ml-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about projects"
                  required
                  className="w-full px-5 py-3 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-800"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-200 ml-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell me more about your project..."
                  required
                  className="w-full px-5 py-3 rounded-xl border border-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-800 resize-none"
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center gap-2 group">
                Send Message
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
