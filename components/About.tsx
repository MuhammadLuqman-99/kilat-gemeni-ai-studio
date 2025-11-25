import React from 'react';
import { Target, Users, Zap, Shield } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-kilat-bg">
      {/* Background Grid - Minimal Dot Pattern */}
      <div className="absolute inset-0 bg-dot-pattern bg-dots opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-kilat-primary font-mono text-xs tracking-widest uppercase mb-4 block">Our Origin Code</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-kilat-secondary to-kilat-primary">Next Era</span>
            </h2>
            <p className="text-lg text-kilat-muted">
              Kilat Tech wasn't just founded; it was initialized with a single directive: to bridge the gap between human creativity and artificial intelligence. Based in Kuala Lumpur, we operate at the bleeding edge of the digital frontier.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
          {[
            { icon: <Target className="h-6 w-6" />, title: "Precision", desc: "Pixel-perfect execution in every line of code." },
            { icon: <Zap className="h-6 w-6" />, title: "Velocity", desc: "Rapid deployment frameworks for fast-moving markets." },
            { icon: <Users className="h-6 w-6" />, title: "Collective", desc: "A hive-mind of Malaysia's top dev talent." },
            { icon: <Shield className="h-6 w-6" />, title: "Security", desc: "Enterprise-grade protection for all assets." }
          ].map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} animation="zoom-in">
              <div className="bg-white/5 border border-white/5 p-6 rounded-xl hover:bg-white/10 hover:border-kilat-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] h-full">
                <div className="w-12 h-12 bg-black rounded-lg border border-white/10 flex items-center justify-center text-kilat-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="text-white font-bold font-display text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Team / Mission Interface */}
        <ScrollReveal delay={0.2} animation="rotate-x">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black">
            <div className="absolute inset-0 bg-gradient-to-r from-kilat-secondary/10 to-transparent"></div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center relative z-10">
                 <h3 className="text-3xl font-display font-bold text-white mb-6">
                   Join the Resistance <br/>
                   <span className="text-gray-500">Against Stagnation</span>
                 </h3>
                 <p className="text-gray-400 mb-8 leading-relaxed">
                   We are always looking for visionaries. Whether you need a strategic partner for your next moonshot or you want to join our ranks, Kilat is the platform for growth.
                 </p>
                 <button className="self-start px-8 py-3 bg-white text-black font-bold font-mono text-sm uppercase tracking-wider hover:bg-kilat-primary transition-colors hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                   Initialize Contact
                 </button>
              </div>
              <div className="relative h-64 md:h-auto bg-kilat-card/50 flex items-center justify-center overflow-hidden">
                 {/* Decorative Circles */}
                 <div className="absolute w-[400px] h-[400px] border border-white/5 rounded-full animate-spin-slow"></div>
                 <div className="absolute w-[300px] h-[300px] border border-dashed border-kilat-primary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                 <div className="relative z-10 text-center">
                   <div className="text-5xl font-bold font-display text-white">100+</div>
                   <div className="text-xs font-mono text-kilat-primary uppercase tracking-widest mt-2">Projects Shipped</div>
                 </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;