import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Terminal, 
  ShieldCheck, 
  Lock, 
  FileCode2, 
  CheckCircle2, 
  Layers, 
  Code2, 
  Sparkles,
  ChevronRight,
  ListTodo,
  CheckSquare
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import SteganographyDemo from './SteganographyDemo';
import TodoListDemo from './TodoListDemo';

export default function Projects() {
  const { projects } = resumeData;
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0].id);
  const [showCodeModal, setShowCodeModal] = useState(false);

  const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  return (
    <section id="projects" className="py-24 relative bg-[#07090e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Interactive Applications</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Practical software projects featuring cryptographic digital security and responsive state management workflows.
          </p>

          {/* Project Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            {projects.map((proj) => {
              const isSelected = proj.id === currentProject.id;
              const isStego = proj.id === 'invisible-ink';
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? isStego 
                        ? 'bg-emerald-500 text-dark-950 font-bold shadow-lg shadow-emerald-500/25 scale-105'
                        : 'bg-cyan-500 text-dark-950 font-bold shadow-lg shadow-cyan-500/25 scale-105'
                      : 'bg-dark-900 text-slate-300 hover:text-white hover:bg-dark-850 border border-slate-800'
                  }`}
                >
                  {isStego ? (
                    <Lock className="w-4 h-4" />
                  ) : (
                    <ListTodo className="w-4 h-4" />
                  )}
                  <span>{proj.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Main Card */}
        <div className="rounded-3xl bg-gradient-to-b from-dark-900 to-[#0a0e17] border border-slate-800 p-6 sm:p-10 shadow-2xl space-y-10">
          
          {/* Top Header of Card */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-3 py-1 rounded-md text-xs font-mono font-bold border ${
                  currentProject.id === 'invisible-ink'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                }`}>
                  {currentProject.language}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-dark-800 text-slate-300 border border-slate-700">
                  {currentProject.category}
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-400 bg-dark-850 border border-slate-700">
                  Interactive Demo Ready
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {currentProject.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
                {currentProject.tagline}
              </p>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowCodeModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-dark-850 hover:bg-dark-800 border border-slate-700 hover:border-slate-500 transition-all shadow-sm"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>View Architecture Code</span>
              </button>

              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 transition-all shadow-md shadow-emerald-500/20"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Project Detailed Description & Verified Bullets */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Summary & Bullet Points */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className={`w-2 h-5 rounded-full inline-block ${
                    currentProject.id === 'invisible-ink' ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`} />
                  Engineering Overview &amp; Architecture
                </h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {currentProject.overview}
                </p>
              </div>

              {/* Technical Contributions */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                  Key Technical Features &amp; Implementation:
                </h4>
                <div className="space-y-2.5">
                  {currentProject.bullets.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-dark-850/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
                    >
                      <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                        currentProject.id === 'invisible-ink' ? 'text-emerald-400' : 'text-cyan-400'
                      }`} />
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Badges */}
              <div className="pt-2 space-y-2">
                <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  Technology Stack:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {currentProject.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-dark-850 text-slate-200 border border-slate-700/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Key Architecture Pillars */}
            <div className="lg:col-span-5 space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-5 rounded-full bg-teal-400 inline-block" />
                Core Capabilities
              </h4>
              <div className="space-y-3.5">
                {currentProject.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-dark-850/80 border border-slate-800 hover:border-slate-700 transition-all group"
                  >
                    <h5 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                      <span>{feat.title}</span>
                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                    </h5>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Embedded Interactive Demo Component */}
          <div className="pt-4 border-t border-white/10">
            {currentProject.id === 'invisible-ink' ? (
              <SteganographyDemo />
            ) : (
              <TodoListDemo />
            )}
          </div>

        </div>

      </div>

      {/* Code Architecture Modal */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0c1017] border border-slate-700 max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 font-mono text-sm text-emerald-400 font-bold">
                <FileCode2 className="w-4 h-4" />
                <span>
                  {currentProject.id === 'invisible-ink' ? 'steganography_core.py' : 'TodoListDemo.jsx'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowCodeModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                ✕
              </button>
            </div>
            
            <pre className="p-4 rounded-xl bg-[#06080d] border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto max-h-[60vh] leading-relaxed">
{currentProject.id === 'invisible-ink' ? (
`# Invisible Ink Steganography Tool
# Developed by: Riva Lunagaria (Parul University)
# Technique: Least Significant Bit (LSB) + Lossless Carrier Preservation

from PIL import Image

def text_to_binary(message: str) -> str:
    """Converts a string of characters into an 8-bit binary stream."""
    return ''.join(format(ord(c), '08b') for c in message)

def encode_image(carrier_image_path: str, secret_text: str, output_path: str):
    """
    Embeds confidential text into the LSB of 24-bit RGB pixel data.
    Ensures zero visual distortion on lossless formats (PNG/BMP).
    """
    image = Image.open(carrier_image_path).convert('RGB')
    pixels = list(image.getdata())
    binary_message = text_to_binary(secret_text) + '1111111111111110'
    
    encoded_pixels = []
    bit_index = 0
    msg_len = len(binary_message)
    
    for r, g, b in pixels:
        if bit_index < msg_len:
            r = (r & ~1) | int(binary_message[bit_index])
            bit_index += 1
        if bit_index < msg_len:
            g = (g & ~1) | int(binary_message[bit_index])
            bit_index += 1
        if bit_index < msg_len:
            b = (b & ~1) | int(binary_message[bit_index])
            bit_index += 1
        encoded_pixels.append((r, g, b))
        
    image.putdata(encoded_pixels)
    image.save(output_path)
    return True`
) : (
`// Smart Task & Workflow Manager (To-Do List)
// Architecture: React State + LocalStorage Synchronization
import React, { useState, useEffect } from 'react';

export default function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('riva_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('riva_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, category, priority) => {
    setTasks([{ id: Date.now(), title, category, priority, completed: false }, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return <div>Task Manager Ready</div>;
}`
)}
            </pre>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
              <span>Production validated implementation</span>
              <button
                type="button"
                onClick={() => setShowCodeModal(false)}
                className="px-4 py-1.5 rounded-lg bg-emerald-500 text-dark-950 font-bold hover:bg-emerald-400"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
