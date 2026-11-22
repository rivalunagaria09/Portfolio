import React from 'react';
import { 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Terminal, 
  ShieldCheck, 
  FileCode, 
  Coffee, 
  TrendingUp, 
  Sparkles,
  Network
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Experience() {
  const { certifications, achievements } = resumeData;

  const getCertIcon = (idx) => {
    switch (idx) {
      case 0: return Network;
      case 1: return Coffee;
      case 2: return FileCode;
      case 3: return Terminal;
      default: return ShieldCheck;
    }
  };

  return (
    <section id="experience" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>Certifications & Continuous Learning</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Growth & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Accomplishments</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Targeted certifications, structured engineering courses, and active technical initiatives.
          </p>
        </div>

        {/* Two-column layout: Certifications on Left, Achievements on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Certifications & Learning Timeline */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-2.5 h-6 bg-gradient-to-b from-teal-400 to-emerald-500 rounded-full inline-block" />
              Verified Certifications & Structured Training
            </h3>

            <div className="space-y-4">
              {certifications.map((item, idx) => {
                const Icon = getCertIcon(idx);
                return (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 rounded-2xl bg-dark-900 border border-slate-800 hover:border-teal-500/30 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                            {item.title}
                          </h4>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-dark-800 text-slate-300 border border-slate-700">
                            {item.type}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-teal-400/90 font-medium">
                          {item.issuer}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Achievements & Activities */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-2.5 h-6 bg-gradient-to-b from-emerald-400 to-cyan-500 rounded-full inline-block" />
              Achievements & Technical Activities
            </h3>

            <div className="space-y-4">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 rounded-2xl bg-dark-900 border border-slate-800 hover:border-emerald-500/30 transition-all group"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-110 transition-transform">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Callout Box */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 to-dark-900 border border-emerald-500/20 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Engineering Mindset
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  "Committed to rigorous hands-on practice, writing modular code, and applying data structures to real-world software security and machine intelligence applications."
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
