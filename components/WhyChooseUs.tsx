import React from 'react';

const Feature: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 bg-cyan-500 text-black font-bold rounded-xl p-3 shadow-md">
      {icon}
    </div>
    <div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-gray-300">{children}</p>
    </div>
  </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-[#0a0f26] text-white relative border-t border-[#232d5c]">
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
                <span className="text-cyan-400 font-bold font-mono tracking-wider text-xs bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-400/30">
                  PRINTGO RETAIL ADVANTAGE
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold mt-3">Why Thousands Choose PrintGo</h2>
                <p className="text-gray-300 max-w-2xl mx-auto mt-2 text-sm">
                  The quickest, most reliable retail printing and digital fulfillment network delivered to your doorstep in 15 minutes.
                </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} title="15-Minute Instant Doorstep Delivery">
                    Get urgent college thesis, legal affidavits, and documents printed and delivered to your doorstep in 15 minutes.
                </Feature>
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6-4a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} title="100% Government Verified KYC">
                    Authentic Central and State certificates with 2048-Bit SHA-256 digital seals, Bhoomi RTC extracts, and smart cards.
                </Feature>
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>} title="CR80 PVC Smart ID Cards">
                    Durable 30-mil heat-fused PVC smart cards for Aadhaar, Ayushman PMJAY, Driving Licenses, and student IDs.
                </Feature>
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} title="Multi-Grade Hot Thermal Lamination">
                    Wide selection of 80 to 250 Micron glossy, matte anti-glare, and heavy-duty rigid thermal protective seals.
                </Feature>
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} title="Integrated PrintGo Merchant Banking">
                    Full AePS biometric cash withdrawals, Micro-ATM, 24x7 IMPS remittance, and instant Soundbox payment alerts.
                </Feature>
                <Feature icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>} title="Automated Windows Print Agent">
                    Zero manual store delays — orders directly spool to high-speed laser and PVC smart card printers.
                </Feature>
            </div>
        </div>
    </section>
  );
};

export default WhyChooseUs;
