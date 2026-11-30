import React, { useState } from "react";
import {
  Volume2, Play, Pause, Sparkles, CheckCircle2,
  RefreshCw, RotateCcw, Award, BookOpen, Heart,
  Globe, Sliders, ArrowRight, ShieldCheck, Check
} from "lucide-react";
import { WorksheetItem, EPOG_EDU_WORKSHEETS } from "./EpogEduWorksheetStudio";

interface EpogEduCompanionPlayerProps {
  currentWorksheet?: WorksheetItem;
  onClose?: () => void;
  onSelectWorksheet?: (ws: WorksheetItem) => void;
}

export const EpogEduCompanionPlayer: React.FC<EpogEduCompanionPlayerProps> = ({
  currentWorksheet = EPOG_EDU_WORKSHEETS[0],
  onClose,
  onSelectWorksheet
}) => {
  const [selectedWordIndex, setSelectedWordIndex] = useState(0);
  const [accent, setAccent] = useState<"en-GB" | "en-US" | "hi-IN">("en-GB");
  const [speechRate, setSpeechRate] = useState<number>(0.85); // 0.85 is ideal for learning
  const [isPlaying, setIsPlaying] = useState(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizStep, setQuizStep] = useState<number | null>(null);

  const activeWord = currentWorksheet.vocabularyWords[selectedWordIndex] || currentWorksheet.vocabularyWords[0];

  // Synthesize speech via Web Speech API
  const handleSpeak = (textToSpeak: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = accent;
      utterance.rate = speechRate;
      utterance.pitch = 1.1; // Friendly warm pitch for children

      setIsPlaying(true);
      utterance.onend = () => {
        setIsPlaying(false);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSpeakAll = () => {
    const fullSentence = `${activeWord.word}. ${activeWord.meaning}`;
    handleSpeak(fullSentence);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#170e36] via-[#100a26] to-[#090617] border border-purple-500/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold mb-2">
            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            EPOG EDUPRINT COMPANION AUDIO/VIDEO PLAYER • SCREEN-FREE LEARNING
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white">
            Multimodal Pronunciation &amp; Phonics Guide
          </h2>
          <p className="text-xs text-gray-300 mt-1">
            Paired with printable: <strong className="text-purple-300">{currentWorksheet.title}</strong>
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1d1242] hover:bg-[#281a5c] border border-purple-500/30 text-purple-200 text-xs font-semibold"
          >
            Back to Printable Studio
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Columns: Interactive Phonics Pronunciation Soundboard */}
        <div className="lg:col-span-7 p-6 md:p-8 rounded-3xl bg-[#0d0824] border-2 border-purple-500/40 shadow-2xl space-y-6">
          {/* Accent & Voice Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#241752] text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-semibold">Accent:</span>
              <div className="inline-flex rounded-lg bg-[#140d33] p-1 border border-[#2b1c5c]">
                <button
                  onClick={() => setAccent("en-GB")}
                  className={`px-3 py-1 rounded font-semibold transition-all ${
                    accent === "en-GB" ? "bg-purple-600 text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  British (UK)
                </button>
                <button
                  onClick={() => setAccent("en-US")}
                  className={`px-3 py-1 rounded font-semibold transition-all ${
                    accent === "en-US" ? "bg-purple-600 text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  American (US)
                </button>
                <button
                  onClick={() => setAccent("hi-IN")}
                  className={`px-3 py-1 rounded font-semibold transition-all ${
                    accent === "hi-IN" ? "bg-purple-600 text-white shadow" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Indian (IN)
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-semibold">Tempo:</span>
              <button
                onClick={() => setSpeechRate(speechRate === 0.7 ? 1.0 : 0.7)}
                className={`px-3 py-1 rounded-lg border font-mono font-bold transition-all ${
                  speechRate === 0.7
                    ? "bg-amber-500/20 border-amber-400 text-amber-300"
                    : "bg-[#140d33] border-[#2b1c5c] text-gray-300"
                }`}
              >
                {speechRate === 0.7 ? "🐢 Slow (0.7x)" : "⚡ Normal (1.0x)"}
              </button>
            </div>
          </div>

          {/* Active Big Flashcard */}
          <div className="p-8 rounded-2xl bg-gradient-to-b from-[#19103d] to-[#120a2e] border-2 border-purple-400 text-center space-y-4 shadow-xl relative overflow-hidden">
            <div className="text-[11px] font-mono text-purple-400 uppercase tracking-widest font-bold">
              Vocabulary Word {selectedWordIndex + 1} of {currentWorksheet.vocabularyWords.length}
            </div>

            <div className="text-4xl md:text-5xl font-black text-white tracking-tight">
              {activeWord.word}
            </div>

            <div className="font-mono text-sm text-purple-300 bg-purple-950/60 inline-block px-4 py-1.5 rounded-full border border-purple-700">
              {activeWord.phonetic}
            </div>

            <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
              "{activeWord.meaning}"
            </p>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={() => handleSpeak(activeWord.word)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-sm shadow-xl shadow-purple-500/25 flex items-center gap-2 active:scale-95 transition-all"
              >
                <Volume2 className="w-5 h-5" />
                Pronounce Word
              </button>

              <button
                onClick={handleSpeakAll}
                className="px-5 py-3.5 rounded-2xl bg-[#1b1142] hover:bg-[#251759] border border-purple-500/40 text-purple-200 font-semibold text-sm flex items-center gap-2 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-purple-400" />
                Read Definition Aloud
              </button>
            </div>
          </div>

          {/* Word Selector Tabs */}
          <div>
            <div className="text-xs text-gray-400 font-semibold mb-2">Select Word from this Printable:</div>
            <div className="grid grid-cols-3 gap-2">
              {currentWorksheet.vocabularyWords.map((v, idx) => (
                <button
                  key={v.word}
                  onClick={() => setSelectedWordIndex(idx)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    idx === selectedWordIndex
                      ? "bg-purple-600 text-white border-purple-300 shadow-md font-bold"
                      : "bg-[#120a2e] border-[#251752] text-gray-300 hover:bg-[#1a0f40]"
                  }`}
                >
                  <div className="text-xs font-bold">{v.word}</div>
                  <div className="text-[10px] opacity-75 font-mono">{v.phonetic}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Quiz & Interactive Reinforcement */}
        <div className="lg:col-span-5 space-y-5">
          {/* Quick Quiz Card */}
          <div className="p-6 rounded-2xl bg-[#0d0824] border border-purple-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#23164f]">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Pronunciation &amp; Meaning Quiz</h3>
              </div>
              <span className="text-xs font-bold text-purple-300">Score: {quizScore} pts</span>
            </div>

            <p className="text-xs text-gray-300">
              Listen to the definition and identify which printed element it describes:
            </p>

            <div className="p-3.5 rounded-xl bg-[#130b33] border border-[#261754] text-xs text-purple-200">
              <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Clue:</span>
              "{activeWord.meaning}"
            </div>

            <div className="space-y-2 text-xs">
              {currentWorksheet.vocabularyWords.map(vw => (
                <button
                  key={vw.word}
                  onClick={() => {
                    if (vw.word === activeWord.word) {
                      setQuizScore(prev => prev + 10);
                      handleSpeak(`Correct! ${vw.word}`);
                    } else {
                      handleSpeak(`Try again! That was ${vw.word}`);
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#160d38] hover:bg-purple-600 border border-[#2a1b5c] text-white font-bold text-left flex items-center justify-between transition-all"
                >
                  <span>{vw.word}</span>
                  <Volume2 className="w-3.5 h-3.5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {/* ePOG EduPrint Screen-Free Philosophy Card */}
          <div className="p-5 rounded-2xl bg-[#090517] border border-[#1d1240] space-y-2.5 text-xs text-gray-300">
            <div className="font-bold text-white flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-pink-400" />
              The ePOG EduPrint Screen-Free Protocol:
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              Children learn best with tangible tactile papers, crayons, and physical worksheets. The companion audio is designed for brief 2-minute auditory reference so the child spends 95% of their learning time interacting with real paper rather than staring at screens!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
