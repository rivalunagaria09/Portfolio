import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Bot, 
  GitBranch, 
  FileCode, 
  Coffee, 
  Binary, 
  Sparkles, 
  Lightbulb,
  Layout,
  Network,
  Smartphone
} from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Skills() {
  const { skills = {} } = resumeData;
  const [activeTab, setActiveTab] = useState('all');

  const languages = skills.languages ?? [];
  const iosFrameworks = skills.iosFrameworks ?? [];
  const coreCS = skills.coreCS ?? [];
  const technicalAreas = skills.technicalAreas ?? [];
  const tools = skills.tools ?? [];
  const softSkills = skills.softSkills ?? [];

  const tabs = [
    { id: 'all', label: 'All Capabilities' },
    { id: 'languages', label: 'Programming Languages' },
    ...(iosFrameworks.length > 0 ? [{ id: 'iosFrameworks', label: 'iOS Frameworks & APIs' }] : []),
    { id: 'coreCS', label: 'Core Computer Science' },
    ...(technicalAreas.length > 0 ? [{ id: 'technicalAreas', label: 'Technical Domains' }] : []),
    { id: 'tools', label: 'Tools & Environments' },
    { id: 'soft', label: 'Professional Strengths' },
  ];

  const getLangIcon = (iconName) => {
    switch (iconName) {
      case 'Coffee': return Coffee;
      case 'FileCode': return FileCode;
      case 'Binary': return Binary;
      case 'Layers': return Layers;
      case 'Network': return Network;
      case 'Cpu': return Cpu;
      case 'Bot': return Bot;
      case 'ShieldCheck': return ShieldCheck;
      case 'Code2': return Code2;
      case 'GitBranch': return GitBranch;
      case 'Terminal': return Terminal;
      case 'Sparkles': return Sparkles;
      case 'Layout': return Layout;
      default: return Code2;
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Technical Expertise</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Curated directly from verified academic coursework, self-study, and practical software projects.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-dark-950 font-bold shadow-lg shadow-emerald-500/25 scale-105'
                    : 'bg-dark-850 text-slate-300 hover:text-white hover:bg-dark-800 border border-slate-700/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Container */}
        <div className="space-y-12">
          
          {/* Programming Languages */}
          {(activeTab === 'all' || activeTab === 'languages') && languages.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Code2 className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">Programming Languages</h3>
                <span className="text-xs text-slate-400 font-mono">({languages.length} verified)</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {languages.map((lang, idx) => {
                  const Icon = getLangIcon(lang.icon);
                  return (
                    <div
                      key={idx}
                      className="glass-panel glass-panel-hover p-6 rounded-2xl relative group overflow-hidden"
                    >
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                          <Icon className="w-6 h-6" />
                        </div>
                        {lang.level && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            {lang.level}
                          </span>
                        )}
                      </div>
                      <div className="mt-4 space-y-1.5">
                        <h4 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                          {lang.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {lang.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* iOS Frameworks & APIs */}
          {(activeTab === 'all' || activeTab === 'iosFrameworks') && iosFrameworks.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Smartphone className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">iOS Frameworks &amp; APIs</h3>
                <span className="text-xs text-slate-400 font-mono">Mobile Persistence, UI &amp; Networking</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {iosFrameworks.map((fw, idx) => {
                  const Icon = getLangIcon(fw.icon);
                  return (
                    <div
                      key={idx}
                      className="glass-panel glass-panel-hover p-6 rounded-2xl relative group"
                    >
                      <div className="p-3 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="mt-4 space-y-1.5">
                        <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {fw.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {fw.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Core Computer Science */}
          {(activeTab === 'all' || activeTab === 'coreCS') && coreCS.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Layers className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">Core Computer Science</h3>
                <span className="text-xs text-slate-400 font-mono">Foundations &amp; Engineering Principles</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {coreCS.map((cs, idx) => {
                  const Icon = getLangIcon(cs.icon);
                  return (
                    <div
                      key={idx}
                      className="glass-panel glass-panel-hover p-6 rounded-2xl relative group"
                    >
                      <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="mt-4 space-y-1.5">
                        <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {cs.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {cs.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Technical Domains (rendered only if present) */}
          {(activeTab === 'all' || activeTab === 'technicalAreas') && technicalAreas.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">Technical Focus Domains</h3>
                <span className="text-xs text-slate-400 font-mono">Primary Areas of Study &amp; Development</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {technicalAreas.map((area, idx) => {
                  const Icon = getLangIcon(area.icon);
                  return (
                    <div
                      key={idx}
                      className="glass-panel glass-panel-hover p-6 rounded-2xl relative group"
                    >
                      <div className="p-3 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="mt-4 space-y-1.5">
                        <h4 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {area.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {area.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Development Tools */}
          {(activeTab === 'all' || activeTab === 'tools') && tools.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  <Terminal className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">Development Tools &amp; Environments</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {tools.map((tool, idx) => {
                  const Icon = getLangIcon(tool.icon);
                  return (
                    <div
                      key={idx}
                      className="glass-panel glass-panel-hover p-6 rounded-2xl flex items-start gap-4 group"
                    >
                      <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                          {tool.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                          {tool.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Soft & Professional Skills */}
          {(activeTab === 'all' || activeTab === 'soft') && softSkills.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Lightbulb className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-bold text-white">Professional &amp; Problem Solving Strengths</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {softSkills.map((soft, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-dark-900 border border-slate-800 hover:border-amber-500/30 transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs mb-3">
                      0{idx + 1}
                    </div>
                    <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                      {soft.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {soft.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
