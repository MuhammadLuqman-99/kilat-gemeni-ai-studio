import React from 'react';
import Parallax from './Parallax';
import { Binary, Hexagon, Code, Database, Globe } from 'lucide-react';

const ScrollBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      
      {/* Top Section - Hero Area */}
      <div className="absolute top-[10%] left-[10%] opacity-20">
        <Parallax speed={0.2}>
          <Binary className="w-24 h-24 text-kilat-primary" />
        </Parallax>
      </div>

      <div className="absolute top-[15%] right-[5%] opacity-10">
        <Parallax speed={-0.1}>
          <Hexagon className="w-64 h-64 text-kilat-secondary" />
        </Parallax>
      </div>

      {/* Services Section Area */}
      <div className="absolute top-[35%] left-[2%] opacity-10">
         <Parallax speed={0.15}>
            <div className="text-xs font-mono text-kilat-primary space-y-1">
              <div>01010101</div>
              <div>10101100</div>
              <div>00110011</div>
            </div>
         </Parallax>
      </div>
      
      <div className="absolute top-[40%] right-[15%] opacity-10">
        <Parallax speed={0.3}>
          <Code className="w-32 h-32 text-kilat-accent" />
        </Parallax>
      </div>

      {/* Products Section Area */}
      <div className="absolute top-[60%] left-[20%] opacity-10 blur-sm">
        <Parallax speed={0.05}>
          <Globe className="w-48 h-48 text-white" />
        </Parallax>
      </div>

      <div className="absolute top-[55%] right-[5%] opacity-20">
         <Parallax speed={-0.2}>
            <div className="w-4 h-64 bg-gradient-to-b from-kilat-primary to-transparent"></div>
         </Parallax>
      </div>

      {/* Portfolio/About Area */}
      <div className="absolute top-[80%] left-[5%] opacity-10">
        <Parallax speed={0.1}>
          <Database className="w-40 h-40 text-kilat-secondary" />
        </Parallax>
      </div>

      <div className="absolute top-[85%] right-[20%] opacity-15">
        <Parallax speed={0.25}>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-kilat-primary"></div>
            <div className="w-2 h-2 rounded-full bg-kilat-primary"></div>
            <div className="w-2 h-2 rounded-full bg-kilat-primary"></div>
          </div>
        </Parallax>
      </div>

    </div>
  );
};

export default ScrollBackground;