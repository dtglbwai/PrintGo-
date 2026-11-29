import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const ITAnalyzer: React.FC = () => {
  const [businessDescription, setBusinessDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!businessDescription.trim()) {
      setError('Please describe your business first.');
      return;
    }
    setIsLoading(true);
    setError('');
    setAnalysisResult('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: `Based on the following business description, create a comprehensive, strategic IT roadmap. Focus on key areas like infrastructure, cybersecurity, cloud solutions, and communication systems. Provide actionable recommendations tailored to the business. Format the output using markdown. Business Description: "${businessDescription}"`,
        config: {
          thinkingConfig: { thinkingBudget: 32768 },
        },
      });
      setAnalysisResult(response.text);
    } catch (err) {
      console.error('Error analyzing IT strategy:', err);
      setError('Sorry, we encountered an error while analyzing your strategy. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Basic markdown to HTML conversion
  const renderMarkdown = (text: string) => {
    // NOTE: For a production app, a more robust library like 'marked' or 'react-markdown' is recommended.
    const html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>')       // Italic
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mt-4 mb-2">$1</h3>') // h3
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')     // h2
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')      // h1
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>') // list items
      .replace(/(<br \/>)?\n/g, '<br />') // newlines
      .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>') // Wrap list items in ul
      .replace(/<\/ul><br \/><ul>/g, ''); // Combine adjacent lists
      
    return { __html: html };
  };


  return (
    <section id="analyzer" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold">AI-POWERED STRATEGY</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Generate Your Custom IT Roadmap</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mt-4">
            Leverage our advanced AI, powered by Gemini 2.5 Pro with Thinking Mode, to analyze your business needs and create a strategic IT roadmap for growth and security.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl">
          <div className="space-y-6">
            <div>
              <label htmlFor="business-description" className="block text-lg font-medium text-gray-800 mb-2">
                Describe your business
              </label>
              <textarea
                id="business-description"
                rows={8}
                className="w-full p-4 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="e.g., We are a small e-commerce startup selling handmade jewelry. We have 5 employees and currently handle all orders manually through a spreadsheet. We want to scale our operations and improve our online security."
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                aria-label="Business description input"
              />
            </div>
            <div className="text-center">
              <button
                onClick={handleAnalyze}
                disabled={isLoading}
                className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 disabled:bg-blue-400 disabled:cursor-not-allowed text-lg shadow-md"
              >
                {isLoading ? 'Analyzing...' : 'Generate Roadmap'}
              </button>
            </div>
          </div>
          {error && <p className="mt-6 text-center text-red-600">{error}</p>}
          {isLoading && (
            <div className="mt-8 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">AI is thinking... this may take a moment.</p>
            </div>
          )}
          {analysisResult && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Custom IT Roadmap</h3>
              <div className="prose max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={renderMarkdown(analysisResult)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ITAnalyzer;
