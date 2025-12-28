
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen relative bg-[#020205] text-white">
      <Navbar />
      
      <main className="relative overflow-hidden">
        {/* HERO + HORIZON FOLD */}
        <div className="relative">
          <Hero onConnect={() => setIsChatOpen(true)} />
          
          {/* Logo cloud sits inside the arc's bottom spill */}
          <div className="relative z-40 -mt-20 md:-mt-28 pointer-events-none">
            <LogoCloud />
          </div>
        </div>

        {/* FEATURES SECTION */}
        <section className="relative py-40 px-6 max-w-7xl mx-auto z-40">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Core Capabilities</h2>
            <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full blur-[1px]"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: 'Neural Compute', desc: 'Enterprise-grade GPU orchestration for the most demanding model training.', icon: '⚡' },
              { title: 'Agentic Flow', desc: 'Autonomous multi-agent systems that solve complex, non-linear problems.', icon: '🤖' },
              { title: 'Synthesis', desc: 'High-fidelity multimodal generation with zero-shot latency.', icon: '🔮' }
            ].map((feature, i) => (
              <div key={i} className="group relative p-10 rounded-[2.5rem] bg-zinc-900/20 border border-white/5 transition-all duration-700 hover:bg-zinc-900/40 hover:border-indigo-500/50">
                <div className="absolute inset-0 bg-indigo-600/5 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity pointer-events-none"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-8 grayscale group-hover:grayscale-0 transition-all">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="relative py-24 border-t border-white/5 flex flex-col items-center gap-12 bg-black z-40">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center font-black text-xl shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              N
            </div>
            <span className="font-bold text-3xl tracking-tighter">Nubien</span>
          </div>
          
          <div className="flex gap-16 text-sm font-semibold tracking-widest uppercase text-zinc-600">
            <a href="#" className="hover:text-indigo-400 transition-colors">Platform</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">API</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">About</a>
          </div>
          
          <p className="text-[10px] text-zinc-800 font-bold uppercase tracking-[0.4em]">Proprietary AI Logic © 2025</p>
        </footer>
      </main>

      {/* Floating Status Badge */}
      <div className="fixed bottom-8 left-8 z-[100] hidden md:flex items-center gap-3 bg-zinc-950/80 border border-white/10 px-4 py-2 rounded-full backdrop-blur-xl">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">System Nominal</span>
      </div>

      <ChatWidget 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
      />
    </div>
  );
};

export default App;
