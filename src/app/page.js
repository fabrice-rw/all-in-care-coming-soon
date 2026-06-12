"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [currentText, setCurrentText] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [glitchEffect, setGlitchEffect] = useState(false);

  const sciFiHints = [
    "INITIALIZING NEURAL NETWORKS...",
    "QUANTUM ALGORITHMS LOADING...", 
    "DIGITAL CONSCIOUSNESS AWAKENING...",
    "FUTURE PROTOCOLS ACTIVATING..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchEffect(true);
      setIsVisible(false);
      setTimeout(() => {
        setCurrentText((prev) => (prev + 1) % sciFiHints.length);
        setIsVisible(true);
        setGlitchEffect(false);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-black text-white font-[family-name:var(--font-geist-sans)] pb-6 sm:pb-8 md:pb-10">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'grid-move 20s linear infinite'
          }}
        ></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>

      {/* Holographic scanner lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 animate-pulse"
             style={{ top: '20%', animation: 'scan 6s ease-in-out infinite' }}></div>
        <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-40"
             style={{ top: '70%', animation: 'scan 8s ease-in-out infinite reverse' }}></div>
      </div>

      <main className="relative z-10 w-full max-w-6xl px-4 py-4 pb-6 text-center sm:px-6 sm:py-6 sm:pb-8 lg:px-8 lg:pb-10">
        {/* Main title with glitch effect */}
        <div className={`relative ${glitchEffect ? 'animate-pulse' : ''}`}>
          <h1 className="relative mb-4 mt-2 text-4xl font-bold tracking-wider sm:mb-6 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              ALL IN CARE
            </span>
            <span className="mt-2 block text-xl font-light tracking-[0.3em] text-gray-400 sm:text-2xl md:text-3xl">
              L T D
            </span>
            {/* Holographic overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 blur-sm opacity-50 animate-pulse"></div>
          </h1>
        </div>
        
        {/* Terminal-style rotating text */}
        <div className="mb-4 flex min-h-[4.5rem] items-center justify-center rounded-lg border border-cyan-500/30 bg-black/50 px-3 py-3 backdrop-blur-sm sm:mb-6 sm:px-4">
          <div className="flex items-center space-x-2 text-center">
            <span className="text-green-400 font-mono"></span>
            <p className={`text-sm font-mono text-cyan-300 transition-opacity duration-300 sm:text-base md:text-lg ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
              {sciFiHints[currentText]}
            </p>
            <span className="w-2 h-5 bg-cyan-400 animate-pulse"></span>
          </div>
        </div>

        {/* System status indicators */}
        <div className="mb-6 grid grid-cols-1 gap-3 text-sm sm:mb-8 md:grid-cols-3">
          <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-400 font-mono">SOFTWARE_CORE</span>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-100"></div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-200"></div>
              </div>
            </div>
            <div className="text-gray-400 font-mono text-xs">STATUS: ONLINE</div>
          </div>
          
          <div className="bg-gray-900/50 border border-blue-500/30 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-blue-400 font-mono">AI_SYSTEMS</span>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-75"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-150"></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-225"></div>
              </div>
            </div>
            <div className="text-gray-400 font-mono text-xs">STATUS: LEARNING</div>
          </div>
          
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-400 font-mono">NEURAL_NET</span>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-50"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-125"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-175"></div>
              </div>
            </div>
            <div className="text-gray-400 font-mono text-xs">STATUS: EVOLVING</div>
          </div>
        </div>

        <div className="mb-6 rounded-lg border border-cyan-500/20 bg-gray-900/30 p-4 backdrop-blur-sm sm:mb-8">
          <p className="mb-2 text-base font-light text-gray-200 sm:text-lg md:text-xl">
            <span className="text-cyan-400 font-mono">[TRANSMISSION]</span> SOMETHING EXTRAORDINARY IS MATERIALIZING
          </p>
          <p className="text-xs text-gray-400 font-mono sm:text-sm">
            QUANTUM ENTANGLEMENT WITH THE FUTURE... ESTABLISHING CONNECTION...
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          <div className="rounded-lg border border-cyan-500/30 bg-black/50 p-4 backdrop-blur-sm">
            <p className="mb-2 text-base font-mono text-cyan-300 sm:text-lg">
              <span className="text-green-400">CONTACT_PROTOCOL:</span>
            </p>
            <a href="mailto:info@allincare.rw" className="text-cyan-200 hover:text-cyan-100 transition-colors font-mono underline decoration-dotted">
              info@allincare.rw
            </a>
          </div>
          
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button
              onClick={() => window.location.href = "mailto:info@allincare.rw"}
              className="w-full rounded-lg border border-cyan-300 bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-base font-bold text-black shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] hover:from-cyan-400 hover:to-blue-500 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              INITIATE CONTACT
            </button>
            <button
              onClick={() => window.location.href = "tel:+250788513004"}
              className="w-full rounded-lg border-2 border-cyan-500 bg-transparent px-6 py-3 text-base font-bold font-mono text-cyan-300 transition-all hover:bg-cyan-500/10 hover:text-cyan-200 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
            >
              VOICE_LINK: +250788513004
            </button>
          </div>
        </div>

        {/* System info footer */}
        <footer className="mt-6 rounded-lg border-t border-cyan-500/20 bg-black/30 p-4 pb-6 text-center backdrop-blur-sm sm:mt-8 sm:p-5 sm:pb-8 md:mt-10 md:pb-10">
          <div className="space-y-1 text-[0.65rem] text-gray-400 font-mono sm:text-xs md:text-sm">
            <p><span className="text-cyan-400">LOCATION:</span> KIGALI, RWANDA</p>
            <p><span className="text-cyan-400">CONTACT:</span> info@allincare.rw • +250 788 513 004</p>
            <p><span className="text-green-400">STATUS:</span> OPERATIONAL • <span className="text-cyan-400">READY FOR PROJECTS</span></p>
          </div>
        </footer>
      </main>

      <style jsx>{`
        @keyframes scan {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
        }
        
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </div>
  );
}