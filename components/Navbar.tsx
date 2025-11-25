import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Products', href: '#products' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Projects', href: '#portfolio' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 pt-4 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between border border-white/10 shadow-[0_0_15px_rgba(0,240,255,0.1)] relative overflow-hidden">
          
          {/* Scroll Progress Bar */}
          <div 
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-kilat-secondary to-kilat-primary transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress * 100}%` }}
          ></div>

          <div className="flex items-center gap-2">
            <div className="bg-kilat-primary/10 p-1.5 rounded-lg border border-kilat-primary/30">
              <Cpu className="h-6 w-6 text-kilat-primary" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              KILAT<span className="text-kilat-primary">.AI</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-kilat-primary transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-kilat-primary transition-all group-hover:w-full"></span>
                </a>
              ))}
              <button className="bg-kilat-primary text-black font-bold font-display py-2 px-6 rounded-full transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] hover:scale-105 active:scale-95">
                Initialize Project
              </button>
            </div>
          </div>

          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-kilat-primary transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 z-40">
          <div className="glass-panel rounded-2xl p-4 space-y-2 border border-kilat-primary/20">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-kilat-primary font-display"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 bg-kilat-primary/90 text-black font-bold py-3 rounded-lg">
              Initialize Project
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;