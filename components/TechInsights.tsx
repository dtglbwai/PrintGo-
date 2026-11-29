import React, { useState } from 'react';
import { GoogleGenAI, GroundingChunk } from '@google/genai';

const TechInsights: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [insight, setInsight] = useState('');
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetInsights = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }
    setIsLoading(true);
    setError('');
    setInsight('');
    setSources([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide a concise and up-to-date summary on the following technology topic: "${topic}".`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
      
      setInsight(response.text);
      if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
        setSources(response.candidates[0].groundingMetadata.groundingChunks);
      }

    } catch (err) {
      console.error('Error fetching tech insights:', err);
      setError('Sorry, we encountered an error while fetching insights. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderMarkdown = (text: string) => {
    const html = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br />');
    return { __html: html };
  };

  return (
    <section id="insights" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold">LATEST TECH NEWS</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Get Up-to-the-Minute Tech Insights</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mt-4">
            Curious about the latest in AI, cybersecurity, or cloud computing? Get a real-time summary from the web, powered by Gemini and Google Search.
          </p>
        </div>
        <div className="max-w-4xl mx-auto bg-gray-50 p-8 rounded-lg shadow-xl">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              className="flex-grow p-4 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-lg"
              placeholder="e.g., 'Quantum computing advancements in 2024'"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleGetInsights()}
              aria-label="Technology topic input"
            />
            <button
              onClick={handleGetInsights}
              disabled={isLoading}
              className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-blue-700 transition-all duration-300 disabled:bg-blue-400 disabled:cursor-not-allowed text-lg shadow-md"
            >
              {isLoading ? 'Searching...' : 'Get Insights'}
            </button>
          </div>
          {error && <p className="mt-6 text-center text-red-600">{error}</p>}
          {isLoading && (
            <div className="mt-8 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">Searching the web for the latest info...</p>
            </div>
          )}
          {insight && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Summary for "{topic}"</h3>
              <div className="text-gray-700 leading-relaxed space-y-4" dangerouslySetInnerHTML={renderMarkdown(insight)} />

              {sources.length > 0 && (
                 <div className="mt-8">
                    <h4 className="text-xl font-semibold text-gray-800 mb-3">Sources:</h4>
                    <ul className="list-disc list-inside space-y-2">
                        {sources.map((source, index) => (
                            source.web && (
                                <li key={index}>
                                    <a 
                                        href={source.web.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        {source.web.title || source.web.uri}
                                    </a>
                                </li>
                            )
                        ))}
                    </ul>
                 </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TechInsights;
