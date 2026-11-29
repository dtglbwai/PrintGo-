
import React, { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';

interface Component {
  type: string;
  name: string;
  reasoning: string;
  estimated_price: number;
}

interface PCBuild {
  build_summary: string;
  estimated_total_price: number;
  components: Component[];
}

const PCBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [buildResult, setBuildResult] = useState<PCBuild | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateBuild = async () => {
    if (!prompt.trim()) {
      setError('Please describe the PC you want to build.');
      return;
    }
    setIsLoading(true);
    setError('');
    setBuildResult(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: `Act as an expert PC builder. Based on the user's request, design a complete and compatible PC parts list. Include a summary, an estimated total price, and a list of components with the specific part name, a brief reasoning for the choice, and an estimated price for each part. User's request: "${prompt}"`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              build_summary: { type: Type.STRING, description: 'A brief summary of the build and its intended use case.' },
              estimated_total_price: { type: Type.NUMBER, description: 'The estimated total price in USD.' },
              components: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING, description: 'The type of component (e.g., CPU, GPU, Motherboard, RAM, Storage, PSU, Case).' },
                    name: { type: Type.STRING, description: 'The specific name of the component (e.g., AMD Ryzen 7 7800X3D).' },
                    reasoning: { type: Type.STRING, description: 'A brief explanation for why this component was chosen for the build.' },
                    estimated_price: { type: Type.NUMBER, description: 'The estimated price of this single component in USD.' },
                  },
                  required: ["type", "name", "reasoning", "estimated_price"],
                },
              },
            },
            required: ["build_summary", "estimated_total_price", "components"],
          },
        },
      });

      const jsonString = response.text.trim();
      const result = JSON.parse(jsonString);
      setBuildResult(result);

    } catch (err) {
      console.error('Error generating PC build:', err);
      setError('Sorry, the AI builder encountered an error. This might be due to a very complex request or a temporary issue. Please try again with a clearer prompt.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="builder" className="py-20 bg-gray-800 text-white bg-cover bg-center relative" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=1')" }}>
        <div className="absolute inset-0 bg-gray-900 opacity-90"></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-12">
                <span className="text-blue-400 font-semibold">AGENTIC AI PC BUILDER</span>
                <h2 className="text-3xl md:text-4xl font-bold mt-2">Design Your Custom PC with AI</h2>
                <p className="text-gray-300 max-w-3xl mx-auto mt-4">
                    Describe your dream PC—for gaming, creative work, or anything in between. Our AI agent will generate a complete, compatible parts list with pricing and rationale.
                </p>
            </div>
            <div className="max-w-4xl mx-auto bg-gray-700/50 p-8 rounded-lg shadow-2xl backdrop-blur-sm">
                <div className="space-y-6">
                    <div>
                        <label htmlFor="pc-description" className="block text-lg font-medium text-gray-200 mb-2">
                            Describe your ideal PC
                        </label>
                        <textarea
                            id="pc-description"
                            rows={5}
                            className="w-full p-4 border border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-base bg-gray-800 text-white placeholder-gray-400"
                            placeholder="e.g., 'I want a high-end gaming PC for titles like Cyberpunk 2077 in 4K. I prefer a white case with RGB lighting, and a budget around $2500.'"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            aria-label="PC description input"
                        />
                    </div>
                    <div className="text-center">
                        <button
                            onClick={handleGenerateBuild}
                            disabled={isLoading}
                            className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-all duration-300 disabled:bg-blue-400 disabled:cursor-not-allowed text-lg shadow-md"
                        >
                            {isLoading ? 'Building...' : 'Generate Build'}
                        </button>
                    </div>
                </div>
                {error && <p className="mt-6 text-center text-red-400">{error}</p>}
                {isLoading && (
                    <div className="mt-8 text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
                        <p className="mt-4 text-gray-300">The AI is selecting the best components...</p>
                    </div>
                )}
                {buildResult && (
                    <div className="mt-10 pt-6 border-t border-gray-600">
                        <h3 className="text-3xl font-bold text-white mb-4">Your Custom PC Build</h3>
                        <div className="bg-gray-800/50 p-6 rounded-lg mb-6">
                            <p className="text-gray-300 italic">{buildResult.build_summary}</p>
                            <p className="text-2xl font-bold text-right text-blue-400 mt-4">
                                Estimated Total: ${buildResult.estimated_total_price.toLocaleString()}
                            </p>
                        </div>
                        
                        <div className="space-y-4">
                            {buildResult.components.map((component, index) => (
                                <div key={index} className="bg-gray-800/50 p-4 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-blue-400 text-sm uppercase">{component.type}</p>
                                            <h4 className="text-xl font-semibold text-white">{component.name}</h4>
                                        </div>
                                        <p className="text-lg font-bold text-white">${component.estimated_price}</p>
                                    </div>
                                    <p className="mt-2 text-gray-300 text-sm">{component.reasoning}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    </section>
  );
};

export default PCBuilder;
