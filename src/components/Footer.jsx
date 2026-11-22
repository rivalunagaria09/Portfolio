import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, ShieldCheck } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Footer() {
  const { personal } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070a] border-t border-white/10 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-dark-800 to-dark-900 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-emerald-400">
                RL
              </div>
              <span className="font-extrabold text-white text-lg tracking-tight">
                {personal.name}
              </span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Artificial Intelligence Student at Parul University. Exploring Software Development, Cybersecurity, 
              and Cryptographic application architecture.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Surat &amp; Vadodara, Gujarat, India</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
              Site Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#about" className="hover:text-emerald-400 transition-colors">About Me</a>
              <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills &amp; Tech</a>
              <a href="#projects" className="hover:text-emerald-400 transition-colors">Featured Project</a>
              <a href="#education" className="hover:text-emerald-400 transition-colors">Education</a>
              <a href="#experience" className="hover:text-emerald-400 transition-colors">Certifications</a>
              <a href="#resume" className="hover:text-emerald-400 transition-colors">Resume (PDF)</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">Get In Touch</a>
            </div>
          </div>

          {/* Connect & Socials */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
              Professional Links
            </h4>
            <div className="flex flex-col space-y-2 text-xs">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-400" />
                <span>GitHub Repositories</span>
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{personal.email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Built with React, Vite &amp; Tailwind CSS</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-slate-800 transition-all"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
