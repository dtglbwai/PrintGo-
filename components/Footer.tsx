import React from 'react';
import { PrintGoLogo } from './PrintGoLogo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060917] text-gray-300 border-t border-[#232d5c]">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <PrintGoLogo size="lg" showTagline={true} tagline="Retail DTP, Xerox & KYC Platform" />
            <p className="mt-4 text-sm text-gray-400">
              Your neighborhood 15-minute fast retail print, government KYC certificates, PVC smart card and merchant banking ecosystem.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Services</a></li>
              <li><a href="#kyc" className="hover:text-cyan-400 transition-colors">Govt KYC Desk</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">Retail Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Xerox & High-Speed Prints</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">CR80 PVC Smart Cards</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Thermal Lamination (80-250µ)</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Spiral & Hardcover Binding</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">Follow Us</h4>
            <div className="mt-4 flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></a>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12.019c0 4.435 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12.019C22 6.477 17.523 2 12 2z" clipRule="evenodd" /></svg></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 space-y-2">
          <p>&copy; {new Date().getFullYear()} PrintGo & ePOG. All rights reserved.</p>
          <p className="font-mono text-cyan-400">
            Ownership Code: SGSR14061977820DLVR | Contact: dtglbw@gmail.com | Encapsulated against unauthorized copying, replication, or distribution.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
