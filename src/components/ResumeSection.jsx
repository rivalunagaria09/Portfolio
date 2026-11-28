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
  Sparkles,
  Smartphone,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { resumeData } from '../data/resumeData';

export default function ResumeSection() {
  const { personal, skills, education, projects, certifications, achievements } = resumeData;
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#06b6d4', '#10b981', '#3b82f6', '#f8fafc']
      });
    } catch (e) {}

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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Target Role: iOS Developer (Intern / Fresher)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum Vitae &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">iOS Engineering Profile</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Tailored precisely for iOS Developer Intern / Fresher requirements—featuring Swift, Core Data, Core Animation, RESTful APIs, and Apple Human Interface Guidelines.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-dark-950 bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 transition-all shadow-xl shadow-cyan-500/25 active:scale-95 group text-sm sm:text-base cursor-pointer"
            >
              <Printer className="w-4 h-4 text-dark-950 group-hover:scale-110 transition-transform" />
              <span>Print / Save as PDF</span>
            </button>

            <a
              href="/Riva_Lunagaria_iOS_Resume.html"
              target="_blank"
              rel="noreferrer"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 bg-dark-850 hover:bg-dark-800 border border-slate-700 hover:border-cyan-500/40 transition-all text-sm"
            >
              <ExternalLink className="w-4 h-4 text-cyan-400" />
              <span>Open Dedicated Printable Resume</span>
            </a>
          </div>

          {downloadSuccess && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Resume ready! You can save as PDF directly using the browser print dialogue.</span>
            </div>
          )}
        </div>

        {/* In-Browser Paper-Style Clean Resume Sheet */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-2xl overflow-hidden print:border-none print:shadow-none print:bg-white print:text-black">
          
          {/* Top Sheet Header Strip */}
          <div className="bg-[#06080d] px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono print:hidden">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block animate-pulse" />
              Targeted Application: iOS Developer - Intern / Fresher
            </span>
            <span className="text-cyan-400 font-semibold">100% JD Criteria Match</span>
          </div>

          {/* Resume Paper Content */}
          <div className="p-8 sm:p-12 space-y-7 bg-[#0c1017] text-slate-200 print:p-0 print:bg-white print:text-black">
            
            {/* Header: Name & Contact */}
            <div className="text-center pb-5 border-b border-slate-800 print:border-black/20 space-y-1.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wider uppercase font-sans print:text-black">
                {personal.name}
              </h1>
              <p className="text-sm font-semibold text-cyan-400 print:text-neutral-800 font-mono uppercase tracking-wide">
                Aspiring iOS Developer (Intern / Fresher) • B.Tech in Artificial Intelligence
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-400 print:text-neutral-700 font-sans pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                  {personal.location}
                </span>
                <span className="text-slate-600 print:hidden">•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                  {personal.phone}
                </span>
                <span className="text-slate-600 print:hidden">•</span>
                <a 
                  href={`mailto:${personal.email}`}
                  className="flex items-center gap-1 hover:text-cyan-400 underline print:no-underline"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400 print:hidden" />
                  {personal.email}
                </a>
                <span className="text-slate-600 print:hidden">•</span>
                <a 
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 hover:text-cyan-400 underline print:no-underline"
                >
                  <Linkedin className="w-3.5 h-3.5 text-blue-400 print:hidden" />
                  linkedin.com/in/{personal.linkedinHandle}
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 print:text-neutral-800 leading-relaxed font-sans text-justify">
                {personal.summary}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                EDUCATION
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between text-xs sm:text-sm">
                <div>
                  <h3 className="font-bold text-white print:text-black text-sm sm:text-base">
                    Parul University
                  </h3>
                  <p className="text-slate-300 print:text-neutral-700">
                    Bachelor of Technology (B.Tech) in Artificial Intelligence (Graduate in Relevant Field)
                  </p>
                </div>
                <div className="text-slate-400 print:text-neutral-600 sm:text-right mt-1 sm:mt-0 text-xs font-mono">
                  Vadodara, Gujarat
                </div>
              </div>
            </div>

            {/* Core iOS Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                CORE TECHNICAL SKILLS
              </h2>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-300 print:text-neutral-800 leading-relaxed">
                <p>
                  <strong className="text-white print:text-black">Programming Languages:</strong> Swift, Java (OOP), Python, C/C++
                </p>
                <p>
                  <strong className="text-white print:text-black">iOS Frameworks &amp; APIs:</strong> Core Data (Local Persistence), Core Animation, UIKit, SwiftUI fundamentals, URLSession (RESTful APIs), Auto Layout
                </p>
                <p>
                  <strong className="text-white print:text-black">Architecture &amp; Design:</strong> Apple Human Interface Guidelines (HIG), MVC/MVVM patterns, Object-Oriented Programming (OOP), Data Structures &amp; Algorithms
                </p>
                <p>
                  <strong className="text-white print:text-black">Networking &amp; Backend:</strong> RESTful APIs, JSON Parsing (Codable), Asynchronous Networking, HTTP/HTTPS protocols
                </p>
                <p>
                  <strong className="text-white print:text-black">Tools &amp; Environments:</strong> Xcode, Git, GitHub, Interface Builder, Postman, VS Code
                </p>
                <p>
                  <strong className="text-white print:text-black">Professional &amp; Soft Skills:</strong> Cross-functional Team Collaboration with QA/Testers, Application Bottleneck Resolution, Standardized Coding Guidelines, Continuous Technical Growth
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                RELEVANT PROJECTS
              </h2>
              
              {projects.map((proj, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between font-bold text-xs sm:text-sm text-white print:text-black">
                    <span className="text-cyan-300 print:text-black font-semibold">{proj.title}</span>
                    <span className="text-[11px] font-mono text-slate-400 print:text-neutral-600">{proj.technologies.slice(0, 4).join(', ')}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 print:text-neutral-800">
                    {proj.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        <span className="font-sans">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications & Learning */}
            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                CERTIFICATIONS &amp; CONTINUOUS LEARNING
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 print:text-neutral-800">
                <li><strong className="text-white print:text-black">NPTEL Course in Computer Networks and Internet Protocols:</strong> Strong foundation in TCP/IP, HTTP/HTTPS client-server networking, and socket communications.</li>
                <li><strong className="text-white print:text-black">Foundational Learning in Java &amp; OOP:</strong> Deep understanding of encapsulation, inheritance, polymorphism, and modular class design.</li>
                <li><strong className="text-white print:text-black">iOS &amp; Swift Development Practice:</strong> Exploring Xcode, UIKit, Core Data, Core Animation, and Apple Human Interface Guidelines.</li>
                <li><strong className="text-white print:text-black">Mobile Application Development Lifecycle:</strong> Experience in requirements analysis, standardized coding guidelines, bottleneck troubleshooting, and tester collaboration.</li>
              </ul>
            </div>

            {/* Key Strengths & Responsibilities Match */}
            <div className="space-y-1.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-400 print:text-black border-b border-cyan-500/20 print:border-black pb-1">
                PROFESSIONAL RESPONSIBILITIES &amp; STRENGTHS
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 print:text-neutral-800">
                <li><strong className="text-white print:text-black">Designing &amp; Building for iOS:</strong> Translating requirements into responsive, user-friendly mobile interfaces adhering to Apple's design principles.</li>
                <li><strong className="text-white print:text-black">Resolving Application Bottlenecks:</strong> Identifying memory leaks, UI rendering hitches, and optimizing network call latencies.</li>
                <li><strong className="text-white print:text-black">Team Player &amp; Tester Collaboration:</strong> Maintaining clear daily contact with developers and QA testers to ensure bug-free deliverables.</li>
                <li><strong className="text-white print:text-black">Adherence to Standardized Guidelines:</strong> Writing consistent, clean, and self-documenting code in accordance with client standards.</li>
              </ul>
            </div>

          </div>

          {/* Bottom Card Footer */}
          <div className="p-4 bg-[#06080d] border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 print:hidden">
            <span>Prepared specifically for iOS Developer (Intern / Fresher) Applications</span>
            <button
              type="button"
              onClick={handlePrint}
              className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save as PDF
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
