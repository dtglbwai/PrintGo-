import React, { useState } from 'react';
import { PrintGoLogo } from './PrintGoLogo';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-[#080b1a] text-white border-t border-[#232d5c]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <PrintGoLogo size="md" className="mb-2" />
          <span className="text-cyan-400 font-bold font-mono text-xs block">STORE SUPPORT & PARTNER NETWORK</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-1">Get In Touch With PrintGo</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-2 text-sm">Need help with an urgent print order, store onboarding, or KYC query? We are here 24/7.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="bg-[#0c1230] p-8 rounded-2xl border border-[#232d5c] shadow-xl">
            <h3 className="text-xl font-bold mb-6 text-white">Send Us a Message</h3>
            {sent && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-semibold">
                ✓ Thank you! The PrintGo Support Desk will reach out shortly.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-gray-300 mb-1">Your Full Name</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="block w-full px-4 py-2.5 bg-[#161f4a] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 text-sm" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-gray-300 mb-1">Email Address / Mobile</label>
                <input type="text" id="email" name="email" value={formData.email} onChange={handleChange} required className="block w-full px-4 py-2.5 bg-[#161f4a] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 text-sm" />
              </div>
               <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-gray-300 mb-1">Subject / Order ID</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="block w-full px-4 py-2.5 bg-[#161f4a] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 text-sm" />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-gray-300 mb-1">Message / File Requirements</label>
                <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} required className="block w-full px-4 py-2.5 bg-[#161f4a] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 text-sm"></textarea>
              </div>
              <div>
                <button type="submit" className="w-full bg-cyan-400 text-black font-bold py-3 px-6 rounded-xl hover:bg-cyan-300 transition-all shadow-md active:scale-95 text-sm">
                  Send Message to PrintGo Support
                </button>
              </div>
            </form>
          </div>
          <div className="space-y-6 flex flex-col justify-center">
             <div className="flex items-start space-x-4 bg-[#0c1230] p-4 rounded-xl border border-[#232d5c]">
                <div className="flex-shrink-0 bg-cyan-500/20 text-cyan-400 rounded-xl p-3"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></div>
                <div>
                    <h4 className="text-base font-bold text-white">PrintGo Central Network Hub</h4>
                    <p className="text-gray-400 text-xs mt-0.5">Station Road & Sedam Road Complex, Kalaburagi, Karnataka - 585102</p>
                </div>
             </div>
             <div className="flex items-start space-x-4 bg-[#0c1230] p-4 rounded-xl border border-[#232d5c]">
                <div className="flex-shrink-0 bg-emerald-500/20 text-emerald-400 rounded-xl p-3"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></div>
                <div>
                    <h4 className="text-base font-bold text-white">Official Email</h4>
                    <p className="text-gray-400 text-xs mt-0.5">support@printgo.in • partner@printgo.in</p>
                </div>
             </div>
             <div className="flex items-start space-x-4 bg-[#0c1230] p-4 rounded-xl border border-[#232d5c]">
                <div className="flex-shrink-0 bg-purple-500/20 text-purple-400 rounded-xl p-3"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg></div>
                <div>
                    <h4 className="text-base font-bold text-white">24x7 Helpline & WhatsApp Dispatch</h4>
                    <p className="text-gray-400 text-xs mt-0.5">+91 94820 19284 / +91 800-PRINTGO</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
