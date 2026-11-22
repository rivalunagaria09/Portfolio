import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Lock, Unlock, ArrowDown, RefreshCw, Sparkles, CheckCircle2, Binary, Cpu } from 'lucide-react';

export default function SteganographyDemo() {
  const [secretText, setSecretText] = useState('Confidential message secured with Python LSB');
  const [isEncoded, setIsEncoded] = useState(true);
  const [extractedMessage, setExtractedMessage] = useState('Confidential message secured with Python LSB');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('demo'); // 'demo' | 'algorithm'

  const handleEncode = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsEncoded(true);
      setExtractedMessage(secretText);
      setIsProcessing(false);
    }, 400);
  };

  const handleClear = () => {
    setSecretText('');
    setExtractedMessage('');
    setIsEncoded(false);
  };

  // Convert first few chars to binary for visual demo
  const sampleBinary = secretText
    .slice(0, 4)
    .split('')
    .map(c => c.charCodeAt(0).toString(2).padStart(8, '0'))
    .join(' ');

  return (
    <div className="rounded-2xl bg-[#090d15] border border-emerald-500/30 p-5 sm:p-7 shadow-2xl relative overflow-hidden">
      
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base sm:text-lg font-bold text-white">
                Live Interactive Steganography Simulator
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-300">
                LSB Engine
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive testbed demonstrating message embedding into 24-bit RGB pixel data
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-dark-850 border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab('demo')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'demo' ? 'bg-emerald-500 text-dark-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Simulator
          </button>
          <button
            onClick={() => setActiveTab('algorithm')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'algorithm' ? 'bg-emerald-500 text-dark-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            How LSB Works
          </button>
        </div>
      </div>

      {activeTab === 'demo' ? (
        <div className="pt-6 space-y-6">
          
          {/* Two-column layout: Input & Carrier Visualization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Left: Input Text to Embed */}
            <div className="flex flex-col space-y-3 bg-dark-900/90 p-4 sm:p-5 rounded-xl border border-slate-800">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <EyeOff className="w-3.5 h-3.5 text-cyan-400" />
                  1. Confidential Secret Message
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {secretText.length} characters
                </span>
              </label>
              
              <textarea
                value={secretText}
                onChange={(e) => {
                  setSecretText(e.target.value);
                  setIsEncoded(false);
                }}
                rows={3}
                placeholder="Type any confidential text to conceal..."
                className="w-full bg-[#06080d] text-slate-100 text-sm font-mono p-3 rounded-lg border border-slate-700/80 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 resize-none transition-all"
              />

              {/* Binary preview stream */}
              <div className="p-2.5 rounded-lg bg-[#06080d]/80 border border-slate-800 font-mono text-[11px] text-slate-400">
                <span className="text-slate-500">Binary Bitstream Preview: </span>
                <span className="text-emerald-400">{sampleBinary || '00000000'} ...</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1 mt-auto">
                <button
                  type="button"
                  onClick={handleEncode}
                  disabled={!secretText.trim() || isProcessing}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-dark-950 text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Encoding...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Embed into Image (LSB)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  className="py-2 px-3 rounded-lg bg-dark-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs border border-slate-700 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Right: Carrier Image & Visual State */}
            <div className="flex flex-col space-y-3 bg-dark-900/90 p-4 sm:p-5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  2. Carrier Image (Pixel Matrix)
                </span>
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${isEncoded ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                  {isEncoded ? 'Payload Embedded' : 'Empty Carrier'}
                </span>
              </div>

              {/* Simulated Image with pixel grid overlay */}
              <div className="relative rounded-lg overflow-hidden border border-slate-700 h-32 sm:h-36 bg-gradient-to-br from-slate-900 via-teal-950/40 to-slate-900 flex items-center justify-center group">
                <div className="absolute inset-0 bg-dots-pattern opacity-30" />
                
                {/* Visual Representation of Pixels */}
                <div className="relative z-10 flex flex-col items-center text-center p-3">
                  <div className="w-12 h-12 rounded-xl bg-dark-850/90 border border-slate-700 flex items-center justify-center mb-2 shadow-inner">
                    {isEncoded ? (
                      <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
                    ) : (
                      <Binary className="w-6 h-6 text-slate-500" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-white">
                    {isEncoded ? 'Stego-Image (Lossless PNG)' : 'Standard Digital Image'}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {isEncoded ? 'Human Visual Delta: 0.00% (Undetectable)' : 'Ready for message insertion'}
                  </span>
                </div>

                {isEncoded && (
                  <div className="absolute bottom-2 right-2 text-[10px] font-mono text-emerald-400 bg-black/60 px-2 py-0.5 rounded border border-emerald-500/30">
                    LSB MODIFIED ✓
                  </div>
                )}
              </div>

              {/* Extraction / Decoded Result */}
              <div className="mt-auto pt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Extracted Secret Message:
                  </span>
                  <span className="text-slate-500 font-mono">Decoded in 2ms</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#06080d] border border-slate-800 font-mono text-xs text-emerald-300 break-all min-h-[38px] flex items-center">
                  {isEncoded && extractedMessage ? (
                    <span>"{extractedMessage}"</span>
                  ) : (
                    <span className="text-slate-600 italic">No message decoded yet. Click "Embed into Image" above.</span>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Technical metric badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
              <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Method</span>
              <span className="text-xs font-bold text-white font-mono">LSB Bit Substitution</span>
            </div>
            <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
              <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Format Safety</span>
              <span className="text-xs font-bold text-emerald-400 font-mono">PNG / BMP Lossless</span>
            </div>
            <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
              <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Security Tier</span>
              <span className="text-xs font-bold text-cyan-400 font-mono">Encrypted Payload</span>
            </div>
            <div className="p-2.5 rounded-lg bg-dark-900 border border-slate-800 text-center">
              <span className="text-slate-500 text-[10px] block uppercase tracking-wider">Carrier Integrity</span>
              <span className="text-xs font-bold text-white font-mono">100% Intact</span>
            </div>
          </div>

        </div>
      ) : (
        /* Algorithm tab explaining the computer science */
        <div className="pt-6 space-y-4 font-mono text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-dark-900 border border-slate-800 space-y-3">
            <h5 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              Least Significant Bit (LSB) Algorithm Mechanics
            </h5>
            <p className="text-slate-400 leading-relaxed font-sans text-xs">
              Every pixel in a 24-bit digital image consists of 3 bytes (Red, Green, Blue), ranging from 0 to 255 (e.g. <code className="text-cyan-300">11010110</code>). 
              The rightmost bit is the <em>Least Significant Bit</em>. Modifying this bit changes the color by at most 1/256th, 
              which is completely imperceptible to the human eye.
            </p>

            <div className="p-3 rounded-lg bg-[#06080d] border border-slate-800 space-y-2">
              <div className="text-slate-400">
                <span className="text-purple-400">Original Pixel Byte:</span> <span className="text-slate-200">1101011</span><span className="text-rose-400 font-bold">0</span> (Decimal 214)
              </div>
              <div className="text-slate-400">
                <span className="text-blue-400">Secret Bit to Hide:</span> <span className="text-emerald-400 font-bold">1</span>
              </div>
              <div className="text-slate-400">
                <span className="text-emerald-400">Stego Pixel Byte:   </span> <span className="text-slate-200">1101011</span><span className="text-emerald-400 font-bold">1</span> (Decimal 215)
              </div>
              <div className="text-slate-500 text-[11px] pt-1">
                Visual change: 0.39% — mathematically invisible, yet fully recoverable during decoding!
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
