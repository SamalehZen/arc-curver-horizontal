
import React from 'react';
import { Menu, X, Shield } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Nubien</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Products</a>
          <a href="#" className="hover:text-white transition-colors">Solutions</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Resources</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block px-5 py-2 text-sm font-semibold border border-white/10 rounded-full hover:bg-white/5 transition-colors">
            Log In
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-white/5 px-6 py-8 space-y-6 flex flex-col items-center">
          <a href="#" className="text-lg font-medium">Products</a>
          <a href="#" className="text-lg font-medium">Solutions</a>
          <a href="#" className="text-lg font-medium">Pricing</a>
          <a href="#" className="text-lg font-medium">Resources</a>
          <button className="w-full py-3 bg-white text-black font-bold rounded-full">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
