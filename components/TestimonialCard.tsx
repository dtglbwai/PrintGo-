
import React from 'react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  title: string;
  imageUrl: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, title, imageUrl }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center">
      <img src={imageUrl} alt={author} className="w-24 h-24 rounded-full mb-6 border-4 border-blue-200" />
      <p className="text-gray-600 italic mb-6">"{quote}"</p>
      <div className="mt-auto">
        <h4 className="font-bold text-lg text-gray-900">{author}</h4>
        <p className="text-blue-600 font-medium">{title}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
