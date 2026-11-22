import React from 'react';
import { 
  GraduationCap, 
  Code2, 
  ShieldCheck, 
  BrainCircuit, 
  CheckCircle, 
  MapPin, 
  Compass, 
  TerminalSquare 
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function About() {
  const { personal } = resumeData;

  const pillars = [
    {
      title: "Artificial Intelligence Focus",
      icon: BrainCircuit,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
      desc: "Pursuing specialized B.Tech in AI at Parul University, exploring algorithmic intelligence, data pipelines, and machine learning principles."
    },
    {
      title: "Cybersecurity & Cryptography",
      icon: ShieldCheck,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
      desc: "Practical experience designing tamper-resistant covert data communication with Python image steganography and foundational encryption."
    },
    {
      title: "Core Software Engineering",
      icon: Code2,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
      desc: "Grounded in Object-Oriented Programming (OOP), memory-efficient algorithms, and clean data structures across Java, Python, and C/C++."
    },
    {
      title: "Continuous Technical Growth",
      icon: TerminalSquare,
      color: "text-teal-400",
      bg: "bg-teal-500/10",
      border: "border-teal-500/20",
      desc: "Completed NPTEL certification in Computer Networks & Internet Protocols, actively solving problems, and advancing software development practices."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#090d14]/60 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Profile & Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Computer Science Rigor</span> with Intelligent Systems
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            A comprehensive overview of my academic journey, core technical interests, and commitment to building secure, dependable software.
          </p>
        </div>

        {/* Narrative & Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-base">
            <div className="p-6 sm:p-8 rounded-2xl bg-dark-900 border border-slate-800 shadow-xl space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                <span className="w-2.5 h-6 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-full inline-block" />
                Who I Am & My Academic Vision
              </h3>

              <p>
                I am an Artificial Intelligence undergraduate student currently pursuing my Bachelor of Technology 
                at <strong className="text-white font-medium">Parul University</strong> in Vadodara, Gujarat. With roots in Surat, 
                my passion lies at the intersection of <span className="text-emerald-400 font-medium">AI-driven systems, software engineering</span>, 
                and <span className="text-cyan-400 font-medium">cybersecurity architecture</span>.
              </p>

              <p>
                From foundational concepts in object-oriented programming to complex data structures and algorithmic efficiency, 
                I believe in mastering the low-level logic before assembling modern distributed tools. This discipline led me to 
                engineer my flagship academic project—the <strong className="text-white font-medium">Invisible Ink Steganography Tool</strong>—which 
                applies bit-plane manipulation to embed encrypted confidential text into digital carrier images.
              </p>

              <p>
                Beyond coursework, I invest time in structured learning like the <strong className="text-emerald-300 font-medium">NPTEL Computer Networks & Internet Protocols</strong> certification 
                and hands-on problem solving in Java, Python, and C/C++. My ambition is to join an impactful software engineering 
                or AI team where I can contribute to resilient systems, solve challenging engineering problems, and continuously level up my skills.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-400 border-t border-slate-800">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Surat / Vadodara, Gujarat, India</span>
                </span>
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                  <span>Parul University (B.Tech AI)</span>
                </span>
              </div>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {personal.stats.map((s, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-dark-900/90 border border-slate-800/80 text-center">
                  <div className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 font-mono">
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold text-white mt-1">{s.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{s.subtext}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pillars of Expertise Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-dark-900 border border-slate-800 hover:border-slate-700 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${p.bg} ${p.border} border shrink-0 group-hover:scale-105 transition-transform`}>
                      <Icon className={`w-5 h-5 ${p.color}`} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
