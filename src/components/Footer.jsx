import React from 'react';
import { Mail, Heart, Code2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Experience', to: 'experience' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-500 py-16">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="bg-primary p-2 rounded-lg">
                <Code2 className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                &lt;/&gt; Manisha.dev
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-xs">
              MERN Stack Developer dedicated to engineering high-performance, scalable, and user-centric web solutions.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/Manishajjwala" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/manisha-jhunjhunwala019/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:manishajhunjhunwala019@gmail.com" className="hover:text-primary transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-primary transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Location</h4>
            <p className="text-slate-500 leading-relaxed mb-4">
              Ahmedabad, Gujarat, India<br />
              Open to relocation & remote work.
            </p>
            <p className="text-slate-500 mb-2">Email: manishajhunjhunwala019@gmail.com</p>
            <p className="text-slate-500">Phone: +91 9065657052</p>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {currentYear} Manisha Jhunjhunwala. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Built with <Heart size={14} className="text-red-500 fill-red-500" /> by Manisha
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
