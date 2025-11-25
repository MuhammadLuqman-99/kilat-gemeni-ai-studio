import React from 'react';
import { MapPin, Users, Server, Database } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Parallax from './Parallax';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-kilat-card relative border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1">
            <ScrollReveal animation="slide-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-kilat-primary/10 border border-kilat-primary/20 text-kilat-primary text-[10px] font-mono font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-kilat-primary animate-pulse"></span>
                Live Deployment
              </div>
              
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                National LMS <span className="text-gray-600">///</span> Malaysia
              </h2>
              
              <p className="text-lg text-kilat-muted mb-8 leading-relaxed">
                We engineered the backbone of national education. A scalable Learning Management System architecture serving high-concurrency loads with real-time analytics.
              </p>
            </ScrollReveal>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: Users, title: 'Scale', desc: '50,000+ Concurrent Active Users', color: 'text-blue-400' },
                { icon: MapPin, title: 'Edge', desc: 'Localized ISP Optimization', color: 'text-purple-400' },
                { icon: Server, title: 'Uptime', desc: '99.99% Reliability SLA', color: 'text-green-400' },
                { icon: Database, title: 'Data', desc: 'Real-time Sync & Analytics', color: 'text-yellow-400' }
              ].map((item, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.1 + 0.2} animation="zoom-in">
                  <div className="bg-black/20 p-4 rounded-lg border border-white/5 hover:border-kilat-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] group h-full">
                    <div className="flex items-center gap-3 mb-2">
                      <item.icon className={`h-5 w-5 ${item.color} group-hover:opacity-80 transition-colors`} />
                      <h4 className="text-white font-bold font-display">{item.title}</h4>
                    </div>
                    <p className="text-gray-500 text-xs">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative group">
             {/* Wrap image container in Parallax for 3D scroll effect */}
             <Parallax speed={0.08} className="relative z-10">
               <ScrollReveal delay={0.3} animation="blur-in">
                 {/* Tech Overlay Lines */}
                 <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-kilat-primary/50 to-transparent"></div>
                 <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-kilat-primary/50 to-transparent"></div>
                 
                 <div className="relative rounded-xl overflow-hidden border border-white/10 bg-black transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(112,0,255,0.2)]">
                   <div className="absolute top-4 left-4 z-20 flex gap-2">
                     <span className="w-2 h-2 rounded-full bg-red-500"></span>
                     <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                     <span className="w-2 h-2 rounded-full bg-green-500"></span>
                   </div>
                   
                   <img 
                     src="https://picsum.photos/800/600?grayscale" 
                     alt="LMS Dashboard Interface" 
                     className="w-full h-auto object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                   />
                   
                   {/* Overlay Data */}
                   <div className="absolute inset-0 bg-gradient-to-t from-kilat-bg via-transparent to-transparent opacity-90"></div>
                   
                   <div className="absolute bottom-0 left-0 right-0 p-8 border-t border-white/5 backdrop-blur-sm bg-black/40">
                      <div className="flex gap-3 mb-2">
                        <span className="text-[10px] font-mono text-kilat-primary border border-kilat-primary/30 px-2 py-0.5 rounded bg-kilat-primary/5">REACT_NATIVE</span>
                        <span className="text-[10px] font-mono text-kilat-primary border border-kilat-primary/30 px-2 py-0.5 rounded bg-kilat-primary/5">NODE.JS</span>
                        <span className="text-[10px] font-mono text-kilat-primary border border-kilat-primary/30 px-2 py-0.5 rounded bg-kilat-primary/5">AWS_LAMBDA</span>
                      </div>
                      <div className="text-xs text-gray-500 font-mono">
                        System Status: <span className="text-green-500">OPERATIONAL</span>
                      </div>
                   </div>
                 </div>
               </ScrollReveal>
             </Parallax>
             
             {/* Decorative background element moving faster */}
             <Parallax speed={-0.1} className="absolute -top-10 -right-10 z-0">
                <div className="w-40 h-40 bg-kilat-secondary/10 rounded-full blur-3xl"></div>
             </Parallax>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Portfolio;