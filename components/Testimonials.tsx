import React from 'react';
import TestimonialCard from './TestimonialCard';

const testimonialsData = [
  {
    quote: "PrintGo delivered 5 sets of our 180-page engineering project with spiral binding in just 14 minutes. Incredible quality and speed!",
    author: "Aditya Deshmukh",
    title: "Engineering Student, PDA College",
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    quote: "The CR80 PVC Smart Card for my Ayushman PMJAY card is indistinguishable from an original debit card. Crisp UV finish and sturdy.",
    author: "Rahul S. Patil",
    title: "Citizen, Kalaburagi",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    quote: "Our DTP center's daily volume doubled after connecting to PrintGo. Orders arrive pre-paid with automated print spooling!",
    author: "Suresh Gowda",
    title: "Owner, Sri Balaji DTP & Xerox Center",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-[#0c1230] text-white border-t border-[#232d5c]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-cyan-400 font-bold font-mono text-xs bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-400/30">
            VERIFIED USER REVIEWS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-3 text-white">What Customers & Stores Say About PrintGo</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-2 text-sm">Real stories from students, advocates, store owners, and citizens relying on PrintGo daily.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard 
              key={index} 
              quote={testimonial.quote} 
              author={testimonial.author}
              title={testimonial.title}
              imageUrl={testimonial.imageUrl} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
