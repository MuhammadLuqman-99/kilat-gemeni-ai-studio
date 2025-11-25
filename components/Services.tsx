import React from 'react';
import { Code2, LineChart, Cpu, Globe, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Services: React.FC = () => {
  const services = [
    {
      title: "Custom Development",
      description: "Full-stack web & mobile architectures built with React, Node, and scalable cloud infrastructure.",
      icon: <Code2 className="h-6 w-6 text-white" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Marketing Intelligence",
      description: "Data-driven growth algorithms. We analyze market signals to position your tech product with precision.",
      icon: <LineChart className="h-6 w-6 text-white" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "LMS Platforms",
      description: "Enterprise-grade educational technology. Scalable Learning Management Systems for national deployment.",
      icon: <Globe className="h-6 w-6 text-white" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "AI Integration",
      description: "Embedding Gemini & GPT models into workflows for automated support and content generation.",
      icon: <Cpu className="h-6 w-6 text-white" />,
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-kilat-card/80 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal animation="fade-up">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              ENGINEERING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-kilat-primary to-kilat-secondary">
                & STRATEGY
              </span>
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-px w-20 bg-kilat-primary"></div>
              <span className="font-mono text-kilat-primary text-xs tracking-widest">SYSTEM CAPABILITIES</span>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <ScrollReveal 
              key={idx} 
              delay={idx * 0.1} 
              animation={idx % 2 === 0 ? 'slide-left' : 'slide-right'}
            >
              <div className="group relative p-1 rounded-2xl bg-gradient-to-br from-white/10 to-transparent hover:from-kilat-primary/50 hover:to-kilat-secondary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] h-full">
                <div className="relative h-full bg-kilat-bg/90 backdrop-blur-xl p-8 rounded-xl overflow-hidden">
                  
                  {/* Hover Glow Background */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`}></div>
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} p-0.5`}>
                      <div className="w-full h-full bg-black/50 backdrop-blur-sm rounded-[7px] flex items-center justify-center">
                        {service.icon}
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-gray-500 group-hover:text-white transition-colors transform group-hover:rotate-45 duration-300" />
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-kilat-primary transition-colors">{service.title}</h3>
                  <p className="text-kilat-muted leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;