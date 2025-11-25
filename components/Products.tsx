import React from 'react';
import { Download, ChevronRight, Zap, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import ScrollReveal from './ScrollReveal';

const products: Product[] = [
  {
    id: 'p1',
    title: 'The AI Architect\'s Handbook',
    description: 'Protocol for implementing LLMs in enterprise environments.',
    price: '$49.00',
    image: 'https://picsum.photos/600/400?random=1',
    features: ['200+ Pages', 'Case Studies', 'Prompt Templates'],
    tags: ['BEST_SELLER', 'TECHNICAL']
  },
  {
    id: 'p2',
    title: 'Marketing in the Age of GenAI',
    description: 'Automate content vectors and analyze customer data streams.',
    price: '$39.00',
    image: 'https://picsum.photos/600/400?random=2',
    features: ['Auto-Workflows', 'Tool Selection', 'ROI Calc'],
    tags: ['STRATEGY', 'MARKETING']
  },
  {
    id: 'p3',
    title: 'Kilat Dev: React & AI Core',
    description: 'Source code patterns for AI-powered web applications.',
    price: '$59.00',
    image: 'https://picsum.photos/600/400?random=3',
    features: ['Code Patterns', 'Architecture', 'Security'],
    tags: ['DEV', 'SOURCE_CODE']
  }
];

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 relative bg-kilat-bg">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal animation="blur-in">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="w-5 h-5 text-kilat-primary" />
                <span className="text-kilat-primary font-mono text-xs tracking-widest uppercase">Digital Assets</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
                Marketplace for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Intelligence</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-kilat-primary/50 to-transparent mx-8 hidden md:block"></div>
            <p className="text-gray-400 max-w-sm text-sm md:text-right leading-relaxed">
              In the realm of Kilat, intelligence knows no bounds. This marketplace celebrates the timeless nature of pure knowledge.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ScrollReveal key={product.id} delay={idx * 0.1} animation="rotate-x">
              <div className="group relative bg-kilat-card/50 backdrop-blur-sm border border-white/5 hover:border-kilat-primary/50 transition-all duration-500 flex flex-col overflow-hidden hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] h-full rounded-2xl">
                
                {/* Tech Decoration Corners */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-kilat-primary/50 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>

                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <div className="absolute inset-0 bg-kilat-secondary/20 z-10 mix-blend-overlay group-hover:opacity-0 transition-opacity"></div>
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                     <button className="bg-white text-black p-3 rounded-full hover:bg-kilat-primary transition-colors">
                        <Download className="w-4 h-4" />
                     </button>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow relative">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono font-bold px-2 py-1 bg-white/5 text-gray-300 border border-white/10 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-kilat-primary transition-colors">{product.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">{product.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-2xl font-mono font-bold text-white tracking-tight">{product.price}</span>
                    <button className="text-xs font-bold font-mono uppercase text-gray-400 group-hover:text-white flex items-center gap-1 transition-colors">
                      View Details <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-white/20 text-white font-display hover:bg-white hover:text-black transition-all duration-300">
               View All Assets <ChevronRight className="w-4 h-4" />
             </button>
        </div>
      </div>
    </section>
  );
};

export default Products;