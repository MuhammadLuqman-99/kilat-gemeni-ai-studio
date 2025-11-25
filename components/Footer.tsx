import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="font-display font-bold text-2xl text-white mb-4 block">KILAT</span>
            <p className="text-gray-500 max-w-sm">
              Empowering businesses with intelligent solutions. From AI resources to full-scale development.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-kilat-accent">AI Guides</a></li>
              <li><a href="#" className="hover:text-kilat-accent">Developer Blog</a></li>
              <li><a href="#" className="hover:text-kilat-accent">Case Studies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-kilat-accent">About Us</a></li>
              <li><a href="#" className="hover:text-kilat-accent">Careers</a></li>
              <li><a href="#" className="hover:text-kilat-accent">Contact</a></li>
              <li className="text-xs pt-4 text-gray-600">Based in Kuala Lumpur, Malaysia</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Kilat Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;