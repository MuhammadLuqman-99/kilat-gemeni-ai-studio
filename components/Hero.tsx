import React, { useEffect, useRef } from 'react';
import { ArrowRight, Terminal, Cpu } from 'lucide-react';
import Parallax from './Parallax';

const Hero: React.FC = () => {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const moveX = (clientX - innerWidth / 2) / 50;
      const moveY = (clientY - innerHeight / 2) / 50;

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${moveX * -2}px, ${moveY * -2}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${moveX * 3}px, ${moveY * 3}px)`;
      }
      if (gridRef.current) {
        // Subtle 3D tilt effect on the grid
        gridRef.current.style.transform = `perspective(1000px) rotateX(${moveY * 0.05}deg) rotateY(${moveX * 0.05}deg) scale(1.1)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      
      {/* Parallax Background Grid - Minimal Dot Pattern */}
      <div 
        ref={gridRef}
        className="absolute inset-0 bg-dot-pattern-primary bg-dots [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] opacity-30 pointer-events-none transition-transform duration-200 ease-out"
      ></div>

      {/* Dynamic Background Elements - Wrapped in Parallax for Scroll Depth */}
      <Parallax speed={0.4} className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div 
          ref={blob1Ref}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-kilat-secondary/20 rounded-full blur-[100px] animate-pulse-slow transition-transform duration-1000 ease-out"
        ></div>
      </Parallax>
      
      <Parallax speed={0.6} className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div 
          ref={blob2Ref}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-kilat-primary/10 rounded-full blur-[120px] animate-pulse-slow transition-transform duration-1000 ease-out" 
          style={{ animationDelay: '2s' }}
        ></div>
      </Parallax>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Holographic Badge */}
        <Parallax speed={-0.1}>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-panel border border-kilat-primary/30 text-kilat-primary text-xs md:text-sm font-mono tracking-wide mb-8 animate-float">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-kilat-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-kilat-primary"></span>
            </span>
            SYSTEM UPDATE: MARKETING_V2.0_PDF AVAILABLE
          </div>
        </Parallax>

        <Parallax speed={0.1}>
          <h1 className="text-5xl md:text-8xl font-display font-bold leading-tight mb-6 tracking-tighter">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
              ENGINEERING
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-kilat-primary via-kilat-secondary to-kilat-primary bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">
              THE INTELLIGENCE
            </span>
          </h1>
        </Parallax>

        <Parallax speed={0.15}>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-kilat-muted font-light leading-relaxed">
            Kilat Tech merges advanced <span className="text-white font-medium">AI architecture</span> with strategic development. 
            Deploying future-proof systems for next-gen businesses.
          </p>
        </Parallax>

        <Parallax speed={0.2}>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="#products" className="group relative overflow-hidden bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative flex items-center gap-2">
                ACCESS AI KNOWLEDGE <Terminal className="h-4 w-4" />
              </span>
            </a>
            
            <a href="#services" className="group flex items-center justify-center gap-2 bg-transparent border border-white/20 hover:border-kilat-primary/50 text-white px-8 py-4 rounded-lg font-medium transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]">
              <Cpu className="h-5 w-5 text-kilat-muted group-hover:text-kilat-primary transition-colors" />
              Deploy Dev Team
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform text-kilat-primary" />
            </a>
          </div>
        </Parallax>

        {/* Tech Stats Strip */}
        <Parallax speed={0.05}>
          <div className="mt-20 border-t border-white/5 pt-10 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: 'Active Nodes', value: '500+' },
              { label: 'LMS Users', value: '50K+' },
              { label: 'Uptime', value: '99.99%' },
              { label: 'AI Efficiency', value: '10x' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs font-mono text-kilat-primary uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </Parallax>
      </div>
    </div>
  );
};

export default Hero;