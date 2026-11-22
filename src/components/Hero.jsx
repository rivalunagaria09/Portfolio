import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  MapPin, 
  Linkedin, 
  ShieldCheck, 
  GraduationCap, 
  Code2, 
  ExternalLink
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Hero() {
  const { personal } = resumeData;

  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center pt-32 pb-20 overflow-hidden">
      {/* Soft, airy ambient glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-b from-emerald-500/10 via-cyan-500/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -right-20 w-[300px] h-[300px] bg-teal-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Clear, Airy Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Subtle, slim status badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 hover:border-emerald-500/30 text-slate-300 text-xs font-medium backdrop-blur-md transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>B.Tech in Artificial Intelligence • Parul University</span>
            </div>

            {/* Main Headline — Crisp & Lightweight */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Riva <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300">Lunagaria</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300 tracking-normal">
                Artificial Intelligence Student &amp; Software Developer
              </p>
            </div>

            {/* Concise, human intro with high legibility */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl font-normal">
              Undergraduate at <span className="text-slate-200 font-medium">Parul University</span> with a strong foundation in <span className="text-emerald-300 font-medium">Java, Python, and C/C++</span>. Focused on software development, data structures, and secure applications like digital image steganography.
            </p>

            {/* Delicate, minimalist stack pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-300 font-mono">
              {['Java', 'Python', 'C/C++', 'Data Structures', 'Cybersecurity', 'OOP'].map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-500/30 transition-all"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Refined, modern CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3 w-full sm:w-auto">
              <a
                href="#resume"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-dark-950 bg-emerald-400 hover:bg-emerald-300 transition-all shadow-md shadow-emerald-500/20 active:scale-98 text-sm group"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>View Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-slate-300 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 hover:text-white transition-all text-sm"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </a>
            </div>

            {/* Minimalist social and contact bar */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-4 text-xs text-slate-400 border-t border-white/5 w-full">
              <span className="flex items-center gap-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Surat / Vadodara, Gujarat</span>
              </span>
              <a 
                href={`mailto:${personal.email}`}
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personal.email}</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors font-medium"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>

          </div>

          {/* Right Column: Lighter, Airy Glass Snapshot Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm">
              
              {/* Clean, lightweight glassmorphic card */}
              <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-6 backdrop-blur-xl shadow-xl shadow-black/40 space-y-5 hover:border-emerald-500/20 transition-all">
                
                {/* Profile Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-lg text-emerald-300">
                      RL
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base leading-tight">
                        Riva Lunagaria
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">
                        Parul University
                      </p>
                    </div>
                  </div>
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" title="Active" />
                </div>

                {/* Minimalist Info Rows */}
                <div className="space-y-3 text-xs">
                  
                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.015] border border-white/5">
                    <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block text-[11px]">Academic Track</span>
                      <span className="font-semibold text-slate-200">B.Tech Artificial Intelligence</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.015] border border-white/5">
                    <Code2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block text-[11px]">Programming Foundation</span>
                      <span className="font-semibold text-slate-200">Java, Python, C/C++</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.015] border border-white/5">
                    <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block text-[11px]">Key Technical Focus</span>
                      <span className="font-semibold text-slate-200">Data Structures &amp; Steganography</span>
                    </div>
                  </div>

                </div>

                {/* Bottom interactive link */}
                <div className="pt-2 flex items-center justify-between text-xs border-t border-white/5">
                  <span className="text-slate-400 font-mono text-[11px]">
                    Vadodara &amp; Surat, IN
                  </span>
                  <a
                    href="#projects"
                    className="text-emerald-400 hover:text-emerald-300 font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
