import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  MessageSquare, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { resumeData } from '../data/resumeData';

export default function Contact() {
  const { personal } = resumeData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Opportunity / Inquiry for Riva Lunagaria',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personal.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg('Please include a message or inquiry details.');
      return;
    }

    // Prepare mailto link with encoded parameters
    const subjectEncoded = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const bodyContent = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const bodyEncoded = encodeURIComponent(bodyContent);
    const mailtoUrl = `mailto:${personal.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    // Trigger celebration
    try {
      confetti({
        particleCount: 70,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#10b981', '#06b6d4', '#34d399']
      });
    } catch (err) {
      // ignore
    }

    // Launch mailto
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  const handleCopyFormattedMessage = () => {
    const text = `To: ${personal.email}\nSubject: ${formData.subject}\nFrom: ${formData.name} (${formData.email})\n\n${formData.message}`;
    navigator.clipboard.writeText(text);
    alert('Formatted message copied to clipboard! You can paste it directly into your email.');
  };

  return (
    <section id="contact" className="py-24 relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect With <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">{personal.name}</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            I am actively seeking internships, project collaborations, and software engineering opportunities. Reach out via email, phone, or LinkedIn!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-6 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-full inline-block" />
              Direct Contact Details
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Feel free to initiate conversations regarding student developer opportunities, technical queries, or academic collaborations.
            </p>

            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-dark-900 border border-slate-800 hover:border-emerald-500/30 transition-all group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400">Email Address</span>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition-colors block break-all"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-slate-700 text-xs transition-colors"
                  title="Copy email address"
                >
                  {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copiedEmail && (
                <span className="text-[11px] font-mono text-emerald-400 mt-2 block">
                  ✓ Email copied to clipboard!
                </span>
              )}
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-dark-900 border border-slate-800 hover:border-emerald-500/30 transition-all group">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400">Phone Number</span>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-bold text-white group-hover:text-teal-300 transition-colors block"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-slate-700 text-xs transition-colors"
                  title="Copy phone number"
                >
                  {copiedPhone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copiedPhone && (
                <span className="text-[11px] font-mono text-teal-400 mt-2 block">
                  ✓ Phone number copied to clipboard!
                </span>
              )}
            </div>

            {/* LinkedIn Card */}
            <div className="p-5 rounded-2xl bg-dark-900 border border-slate-800 hover:border-blue-500/30 transition-all group">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 group-hover:scale-105 transition-transform">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400">Professional Network</span>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors block"
                    >
                      linkedin.com/in/{personal.linkedinHandle}
                    </a>
                  </div>
                </div>

                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-dark-850 hover:bg-dark-800 text-slate-400 hover:text-white border border-slate-700 text-xs transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-dark-900 border border-slate-800 flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-400">Geographic Location</span>
                <p className="text-sm font-semibold text-white">
                  Surat, Gujarat &amp; Vadodara, Gujarat (India)
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-dark-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
              
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Send className="w-4 h-4 text-emerald-400" />
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Submitting this form connects directly via your configured mail client to <strong className="text-slate-300 font-mono">{personal.email}</strong>.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Inquiry Ready to Dispatch!</span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    We triggered your default email client to send your message to <strong>{personal.email}</strong>. If your email client didn't open automatically, you can click below to copy the formatted text.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyFormattedMessage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-medium hover:bg-dark-800"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy Pre-formatted Message
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 font-mono">
                      Your Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe / Tech Recruiter"
                      required
                      className="w-full bg-[#06080d] text-slate-100 text-sm px-4 py-2.5 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 font-mono">
                      Your Email <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. recruiter@company.com"
                      required
                      className="w-full bg-[#06080d] text-slate-100 text-sm px-4 py-2.5 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 font-mono">
                    Subject / Discussion Topic
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Internship Opportunity / Technical Interview"
                    className="w-full bg-[#06080d] text-slate-100 text-sm px-4 py-2.5 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 font-mono flex items-center justify-between">
                    <span>Message <span className="text-emerald-400">*</span></span>
                    <span className="text-[11px] text-slate-500">{formData.message.length} chars</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Riva, I reviewed your steganography project and resume from Parul University..."
                    required
                    className="w-full bg-[#06080d] text-slate-100 text-sm p-4 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 resize-none transition-all font-sans"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-500">
                    Transparent delivery: opens your verified email client with all fields pre-composed.
                  </p>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer text-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email Client</span>
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
