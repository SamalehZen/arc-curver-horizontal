
import React from 'react';

interface HeroProps {
  onConnect: () => void;
}

const Hero: React.FC<HeroProps> = ({ onConnect }) => {
  return (
    <section className="relative pt-44 pb-32 px-6 flex flex-col items-center text-center overflow-visible bg-black">
      {/* 1. Global Background Ambient */}
      <div className="absolute top-0 left-0 w-full h-[150%] bg-gradient-to-b from-indigo-950/20 via-black to-transparent -z-10 pointer-events-none"></div>
      
      {/* 2. Top Glow (Atmospheric) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* 3. Content */}
      <div className="relative z-30 max-w-5xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_8px_indigo]"></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Edition 2025</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-[0.95] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/30">
          AI-Driven <br /> Success Redefined.
        </h1>

        <p className="max-w-xl mx-auto text-lg md:text-xl text-zinc-500 mb-12 font-medium leading-relaxed">
          The next generation of AI Studio logic. <br className="hidden md:block" />
          Seamlessly bridging the gap between imagination and deployment.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <button 
            onClick={onConnect}
            className="group relative px-10 py-4 bg-white text-black font-black rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.2)] overflow-hidden"
          >
            <span className="relative z-10">Launch Studio</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          <button className="px-10 py-4 bg-zinc-900/40 text-white font-bold rounded-full border border-white/5 hover:bg-white/10 transition-all backdrop-blur-md">
            Documentation
          </button>
        </div>
      </div>

      {/* 4. THE HYPER-HORIZON ARC */}
      <div className="absolute bottom-0 left-0 w-full h-[400px] pointer-events-none select-none overflow-visible">
        
        {/* Deep Bottom Wash (The light spill onto next section) */}
        <div className="absolute bottom-[-150px] left-1/2 -translate-x-1/2 w-[120%] h-[300px] bg-indigo-600/10 blur-[150px] rounded-[100%] opacity-50"></div>

        <svg 
          viewBox="0 0 1440 320" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="absolute bottom-[-1px] left-1/2 -translate-x-1/2 w-[200%] md:w-[140%] lg:w-full min-w-[1440px] overflow-visible"
          preserveAspectRatio="none"
        >
          {/* Layer 1: Extreme Bloom */}
          <path 
            d="M0 320 Q 720 120 1440 320" 
            stroke="url(#arc-gradient-bloom)" 
            strokeWidth="80"
            style={{ filter: 'blur(60px)', opacity: 0.2 }}
          />
          
          {/* Layer 2: Medium Glow */}
          <path 
            d="M0 320 Q 720 120 1440 320" 
            stroke="url(#arc-gradient-medium)" 
            strokeWidth="12"
            style={{ filter: 'blur(12px)', opacity: 0.6 }}
          />

          {/* Layer 3: The Pulsating Core */}
          <path 
            d="M0 320 Q 720 120 1440 320" 
            stroke="url(#arc-gradient-core)" 
            strokeWidth="2.5"
            className="animate-pulse"
            style={{ filter: 'drop-shadow(0 0 12px white)', animationDuration: '4s' }}
          />

          <defs>
            <linearGradient id="arc-gradient-bloom" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(79, 70, 229, 0)" />
              <stop offset="0.5" stopColor="rgba(79, 70, 229, 0.4)" />
              <stop offset="1" stopColor="rgba(79, 70, 229, 0)" />
            </linearGradient>
            <linearGradient id="arc-gradient-medium" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(99, 102, 241, 0)" />
              <stop offset="0.5" stopColor="rgba(165, 180, 252, 0.8)" />
              <stop offset="1" stopColor="rgba(99, 102, 241, 0)" />
            </linearGradient>
            <linearGradient id="arc-gradient-core" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(255, 255, 255, 0)" />
              <stop offset="0.4" stopColor="rgba(255, 255, 255, 0.3)" />
              <stop offset="0.5" stopColor="rgba(255, 255, 255, 1)" />
              <stop offset="0.6" stopColor="rgba(255, 255, 255, 0.3)" />
              <stop offset="1" stopColor="rgba(255, 255, 255, 0)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central "Sun" Point Flare */}
        <div className="absolute top-[120px] left-1/2 -translate-x-1/2 w-40 h-40 bg-white blur-[80px] opacity-20 rounded-full"></div>
        <div className="absolute top-[120px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white blur-[1px] shadow-[0_0_15px_white] rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;
