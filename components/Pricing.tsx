import React from 'react';
import { Check, X, Crown, Shield, Globe, Zap, Layers } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Monthly",
      price: "$29.99",
      billing: "Billed monthly",
      description: "Flexible access to AI resources.",
      features: [
        "Access to basic PDF Guides",
        "Community Discord Access",
        "Weekly AI Newsletter",
        "Standard Support"
      ],
      highlight: false,
      color: "border-white/10"
    },
    {
      name: "Quarterly",
      price: "$79.99",
      billing: "Billed every 3 months",
      description: "Best for committed developers.",
      features: [
        "Everything in Monthly",
        "Full Source Code Access",
        "Priority Code Reviews",
        "Marketing Strategy Decks",
        "Save 15%"
      ],
      highlight: true,
      tag: "POPULAR",
      color: "border-kilat-primary shadow-[0_0_40px_rgba(0,240,255,0.15)]"
    },
    {
      name: "Annually",
      price: "$299.99",
      billing: "Billed yearly",
      description: "Maximum value for agencies.",
      features: [
        "Everything in Quarterly",
        "1-on-1 Strategy Call",
        "White-label Rights",
        "Enterprise API Keys",
        "Save 25%"
      ],
      highlight: false,
      color: "border-white/10"
    }
  ];

  const brands = [
    "MERCURY", "RIVER", "CIRCUS", "LINEAR", "DATABRICKS", "MIRO", "REMOTE"
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-kilat-bg border-t border-white/5">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-kilat-secondary/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <Crown className="w-3 h-3 text-kilat-primary" />
              <span className="text-[10px] font-mono tracking-widest text-gray-300 uppercase">Premium Access</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight">
              Membership
            </h2>
            <p className="text-kilat-muted text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Offering developers and founders a chance to own a piece of the future. 
              This platform is where intelligence meets execution.
            </p>
          </div>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-32 items-center">
          {plans.map((plan, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1} animation={plan.highlight ? "zoom-in" : "fade-up"}>
              <div 
                className={`relative flex flex-col p-8 rounded-3xl bg-kilat-card/40 backdrop-blur-xl border transition-all duration-500 hover:-translate-y-2 group ${plan.color} ${plan.highlight ? 'scale-105 z-10 bg-kilat-card/80' : 'hover:border-white/30'}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-kilat-primary text-black text-xs font-bold font-mono py-1.5 px-4 rounded-full uppercase tracking-wider shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                    {plan.tag}
                  </div>
                )}

                <div className="mb-8 text-center">
                  <h3 className="text-lg font-mono font-medium text-gray-400 mb-2 uppercase tracking-widest">{plan.name}</h3>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <span className="text-5xl font-display font-bold text-white tracking-tighter">{plan.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 font-mono">{plan.billing}</p>
                </div>

                <div className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div className={`mt-1 w-4 h-4 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-kilat-primary/20 text-kilat-primary' : 'bg-white/10 text-gray-400'}`}>
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-sm text-gray-300 font-light">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className={`w-full py-4 rounded-xl font-bold font-display text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.highlight 
                      ? 'bg-kilat-primary text-black hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-[1.02]' 
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  Join Now <Zap className="w-4 h-4" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        {/* Trusted By Section */}
        <ScrollReveal delay={0.4} animation="fade-up">
          <div className="border-t border-white/5 pt-16">
            <h4 className="text-center text-gray-500 font-mono text-xs uppercase tracking-[0.2em] mb-10">
              Trusted by the best engineering teams
            </h4>
            
            <div className="relative w-full overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-kilat-bg to-transparent z-10"></div>
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-kilat-bg to-transparent z-10"></div>
              
              <div className="flex items-center gap-16 animate-[float_10s_linear_infinite] w-max px-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                {[...brands, ...brands].map((brand, i) => (
                  <span key={i} className="text-2xl font-display font-bold text-white flex items-center gap-2">
                    <Layers className="w-6 h-6" /> {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default Pricing;