
import React from 'react';

const LogoCloud: React.FC = () => {
  const logos = [
    { text: 'VUM' },
    { text: 'QUARK' },
    { text: 'INFINITE' },
    { text: 'LUMINE' },
    { text: 'SPECTRA' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 relative">
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30">
        {logos.map((logo, i) => (
          <div key={i} className="flex items-center transition-all duration-700 hover:opacity-100 hover:scale-110">
            <span className="text-2xl md:text-3xl font-black tracking-tighter italic text-white uppercase">{logo.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoCloud;
