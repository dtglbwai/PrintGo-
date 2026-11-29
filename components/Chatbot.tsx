import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { PrintGoLogo } from './PrintGoLogo';

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; }[]>([
        { role: 'bot', text: 'Hello! I am your PrintGo AI Print & KYC assistant. How can I help you today with your prints, documents, or PVC smart cards?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if(isOpen && !chatRef.current) {
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
                chatRef.current = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                         systemInstruction: 'You are a friendly and helpful customer support assistant for PrintGo, an on-demand retail DTP, Xerox, and Government KYC printing platform. Answer questions about 15-minute doorstep delivery, binding, PVC smart cards, thermal lamination, and Aadhaar/PAN services concisely and accurately.',
                    }
                });
            } catch (error) {
                console.error("Failed to initialize Gemini Chat:", error);
                setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I am unable to connect to PrintGo AI right now.' }]);
            }
        }
    }, [isOpen]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chatRef.current) return;

        const userMessage = { role: 'user' as const, text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        setMessages(prev => [...prev, { role: 'bot', text: '' }]);

        try {
            const stream = await chatRef.current.sendMessageStream({ message: input });
            
            for await (const chunk of stream) {
                const chunkText = chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    const lastMessage = newMessages[newMessages.length - 1];
                    if (lastMessage.role === 'bot') {
                        lastMessage.text += chunkText;
                    }
                    return newMessages;
                });
            }
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => {
                const newMessages = [...prev];
                const lastMessage = newMessages[newMessages.length - 1];
                if(lastMessage?.role === 'bot') {
                   lastMessage.text = 'Sorry, something went wrong. Please try again.';
                }
                return newMessages;
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-cyan-400 text-black p-3.5 rounded-2xl shadow-xl hover:bg-cyan-300 transition-all transform hover:scale-105 z-50 flex items-center gap-2 font-bold text-xs"
                aria-label={isOpen ? "Close chat" : "Open chat"}
            >
                {isOpen ? (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <>
                      <div className="w-2 h-2 rounded-full bg-black animate-ping" />
                      <span>PrintGo AI Help</span>
                    </>
                )}
            </button>

            {isOpen && (
                <div className="fixed bottom-20 right-6 w-80 sm:w-96 h-[28rem] sm:h-[32rem] bg-[#0c1230] border border-[#232d5c] rounded-2xl shadow-2xl flex flex-col z-50 transform transition-all duration-300 ease-in-out origin-bottom-right scale-100 opacity-100 overflow-hidden">
                    <header className="bg-[#111a3d] text-white p-3.5 border-b border-[#232d5c] flex justify-between items-center">
                        <PrintGoLogo size="sm" showTagline={false} />
                        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                          ✕
                        </button>
                    </header>
                    <div className="flex-1 p-4 overflow-y-auto bg-[#080b1a] space-y-3">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`rounded-xl px-3.5 py-2 max-w-xs text-xs leading-relaxed break-words ${msg.role === 'user' ? 'bg-cyan-500 text-black font-semibold' : 'bg-[#161f4a] text-gray-200 border border-[#232d5c]'}`}>
                                    {msg.text || <span className="animate-pulse">...</span>}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSendMessage} className="p-3 border-t border-[#232d5c] bg-[#111a3d]">
                        <div className="flex gap-1.5">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask PrintGo Assistant..."
                                className="flex-1 px-3 py-2 bg-[#161f4a] border border-[#232d5c] rounded-xl text-white text-xs focus:outline-none focus:border-cyan-400"
                                disabled={isLoading}
                                aria-label="Chat input"
                            />
                            <button type="submit" className="bg-cyan-400 text-black px-3 py-2 rounded-xl hover:bg-cyan-300 font-bold disabled:opacity-50 text-xs" disabled={isLoading || !input.trim()}>
                                Send
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;
