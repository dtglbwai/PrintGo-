import React from 'react';
import { PrintGoLogo } from './PrintGoLogo';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#0c1230] text-white border-t border-[#232d5c]">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#232d5c]">
            <img 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80" 
              alt="PrintGo Retail Print & DTP Network" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div>
            <div className="mb-2">
              <PrintGoLogo size="lg" showTagline={false} />
            </div>
            <span className="text-cyan-400 font-bold font-mono text-xs tracking-wider">RETAIL PRINTING & DIGITAL REVOLUTION</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-4">Your 15-Minute Instant Print & KYC Partner</h2>
            <p className="text-gray-300 mb-4 leading-relaxed text-sm">
              At <strong className="text-cyan-300">PrintGo</strong>, we power local DTP, Xerox, and digital service centers with state-of-the-art automated counter hardware, high-speed 15-minute doorstep delivery, and comprehensive Government KYC issuance.
            </p>
            <p className="text-gray-300 leading-relaxed text-sm">
              Whether you need urgent high-speed thesis binding, official Land Bhoomi RTC records, PVC Smart Identity Cards, or merchant banking solutions, PrintGo connects customers and store operators into one frictionless network.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
