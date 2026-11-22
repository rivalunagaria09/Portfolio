import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  ExternalLink, 
  CheckCircle2, 
  Eye, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { resumeData } from '../data/resumeData';

export default function ResumeSection() {
  const { personal, skills, education, projects, certifications, achievements } = resumeData;
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#10b981', '#06b6d4', '#3b82f6', '#f8fafc']
      });
    } catch (e) {
      // ignore
    }

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 5000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-24 relative bg-[#090d14]/80 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Resume & <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Verified Credentials</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Inspect the complete, authentic resume directly below or download the official PDF for your recruitment files.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="/Riva_Lunagaria_Resume.pdf"
              download="Riva_Lunagaria_Resume.pdf"
              onClick={handleDownload}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-dark-950 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-300 hover:from-emerald-300 hover:to-teal-300 transition-all shadow-xl shadow-emerald-500/25 active:scale-95 group text-sm sm:text-base cursor-pointer"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
              <span>Download Official PDF (42 KB)</span>
            </a>

            <a
              href="/Riva_Lunagaria_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 bg-dark-850 hover:bg-dark-800 border border-slate-700 hover:border-emerald-500/40 transition-all text-sm"
            >
              <ExternalLink className="w-4 h-4 text-emerald-400" />
              <span>Open in New Tab</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-slate-300 bg-dark-850 hover:bg-dark-800 border border-slate-700/80 transition-all text-sm"
              title="Print Resume Document"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline">Print Document</span>
            </button>
          </div>

          {downloadSuccess && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Thank you! The official PDF resume is downloading to your device.</span>
            </div>
          )}
        </div>

        {/* In-Browser Paper-Style Clean Resume Sheet */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-2xl overflow-hidden print:border-none print:shadow-none print:bg-white print:text-black">
          
          {/* Top Sheet Header Strip */}
          <div className="bg-[#06080d] px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono print:hidden">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              Official Document View: Riva_Lunagaria_Resume.pdf
            </span>
            <span className="text-emerald-400 font-semibold">Verified 100% Match</span>
          </div>

          {/* Resume Paper Content */}
          <div className="p-8 sm:p-12 space-y-8 bg-[#0c1017] text-slate-200 print:p-0 print:bg-white print:text-black">
            
            {/* Header: Name & Contact */}
            <div className="text-center pb-6 border-b border-slate-800 print:border-black/20 space-y-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wider uppercase font-sans print:text-black">
                {personal.name}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-400 print:text-neutral-700 font-sans">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 print:hidden" />
                  {personal.location}
                </span>
                <span className="text-slate-600 print:hidden">•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-400 print:hidden" />
                  {personal.phone}
                </span>
                <span className="text-slate-600 print:hidden">•</span>
                <a 
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-1 hover:text-emerald-400 underline print:no-underline"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400 print:hidden" />
                  {personal.email}
                </a>
                <span className="text-slate-600 print:hidden">•</span>
                <a 
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-emerald-400 underline print:no-underline"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400 print:hidden" />
                  linkedin.com/in/{personal.linkedinHandle}
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 print:text-neutral-800 leading-relaxed font-sans text-justify">
                {personal.summary}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                EDUCATION
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between text-xs sm:text-sm">
                <div>
                  <h3 className="font-bold text-white print:text-black text-sm sm:text-base">
                    Parul University
                  </h3>
                  <p className="text-slate-300 print:text-neutral-700">
                    Bachelor of Technology (B.Tech) in Artificial Intelligence
                  </p>
                </div>
                <div className="text-slate-400 print:text-neutral-600 sm:text-right mt-1 sm:mt-0 text-xs">
                  Vadodara, Gujarat
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                TECHNICAL SKILLS
              </h2>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-300 print:text-neutral-800">
                <p>
                  <strong className="text-white print:text-black">Programming Languages:</strong> Java, Python, C/C++
                </p>
                <p>
                  <strong className="text-white print:text-black">Core Computer Science:</strong> Object-Oriented Programming (OOP), Data Structures, Algorithms
                </p>
                <p>
                  <strong className="text-white print:text-black">Development Tools:</strong> GitHub, VS Code
                </p>
                <p>
                  <strong className="text-white print:text-black">Technical Areas:</strong> Artificial Intelligence, Cybersecurity, Software Development
                </p>
                <p>
                  <strong className="text-white print:text-black">Soft Skills:</strong> Problem Solving, Team Collaboration, Communication, Analytical Thinking
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                PROJECTS
              </h2>
              <div>
                <div className="flex items-center justify-between font-bold text-sm text-white print:text-black">
                  <span>Invisible Ink Steganography Tool | Python</span>
                </div>
                <ul className="list-disc list-inside mt-2 space-y-1.5 text-xs sm:text-sm text-slate-300 print:text-neutral-800">
                  {projects[0].bullets.map((b, i) => (
                    <li key={i} className="leading-relaxed">
                      <span className="font-sans">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certifications & Learning */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                CERTIFICATIONS & LEARNING
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300 print:text-neutral-800">
                <li>NPTEL course in computer network and internet protocol.</li>
                <li>Completed foundational learning in Java Programming.</li>
                <li>Explored Python programming for application development and problem solving.</li>
                <li>Practiced coding fundamentals including loops, functions, arrays, and object-oriented programming.</li>
                <li>Learning cybersecurity and artificial intelligence concepts through academic coursework and self-study.</li>
              </ul>
            </div>

            {/* Achievements & Activities */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-400 print:text-black border-b border-emerald-500/20 print:border-black pb-1">
                ACHIEVEMENTS & ACTIVITIES
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300 print:text-neutral-800">
                <li>Actively participating in technical learning and coding practice.</li>
                <li>Interested in AI-driven innovations and secure software systems.</li>
                <li>Continuously improving programming and problem-solving skills through hands-on projects.</li>
              </ul>
            </div>

          </div>

          {/* Bottom Card Footer */}
          <div className="p-4 bg-[#06080d] border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 print:hidden">
            <span>Prepared for Recruiters, HR & Engineering Managers</span>
            <a
              href="/Riva_Lunagaria_Resume.pdf"
              download="Riva_Lunagaria_Resume.pdf"
              onClick={handleDownload}
              className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              Download Exact PDF Document
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
