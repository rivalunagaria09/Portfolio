import React from 'react';
import { GraduationCap, MapPin, Calendar, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Education() {
  const { education } = resumeData;
  const edu = education[0];

  return (
    <section id="education" className="py-24 relative bg-[#090d14]/70 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Formal Learning</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Rigorous undergraduate training in computer engineering, modern machine intelligence, and secure software development.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto">
          <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500/30 space-y-12">
            
            {/* Timeline node */}
            <div className="relative group">
              {/* Pulsing indicator node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#090d14] shadow-sm shadow-emerald-500/50" />

              <div className="rounded-2xl bg-dark-900 border border-slate-800 p-6 sm:p-8 shadow-xl hover:border-emerald-500/30 transition-all space-y-6">
                
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 uppercase tracking-wide">
                      Undergraduate Degree
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-1.5">
                      {edu.institution}
                    </h3>
                    <p className="text-base sm:text-lg font-semibold text-emerald-400">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono space-y-1">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {edu.location}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-dark-850 border border-slate-700 text-emerald-300">
                      Current Degree (In Progress)
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {edu.description}
                </p>

                {/* Coursework highlights */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Key Academic Curriculum & Practical Laboratory Work:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {edu.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-dark-850/60 border border-slate-800/80 text-xs sm:text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {['Artificial Intelligence', 'Data Structures & Algorithms', 'Object-Oriented Programming (Java)', 'Cybersecurity Principles', 'Python Scripting', 'C/C++ Systems'].map((c, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs rounded-md bg-dark-850 text-slate-400 border border-slate-800 font-mono"
                    >
                      {c}
                    </span>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
