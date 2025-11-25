import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Pricing from './components/Pricing';
import ChatWidget from './components/ChatWidget';
import Footer from './components/Footer';
import ScrollBackground from './components/ScrollBackground';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-white selection:bg-kilat-primary selection:text-black font-sans relative">
      
      {/* Global Film Grain / Noise Overlay */}
      <div className="fixed inset-0 z-[50] pointer-events-none opacity-[0.05] mix-blend-overlay overflow-hidden">
        <div className="absolute -inset-[100%] w-[300%] h-[300%] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat animate-grain"></div>
      </div>

      <ScrollBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <Products />
        <Pricing />
        <Portfolio />
        <About />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;