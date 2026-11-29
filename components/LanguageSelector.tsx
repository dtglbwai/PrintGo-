import React, { useState } from "react";
import { Globe, Volume2, Check, Sparkles, ChevronDown, CheckCircle2 } from "lucide-react";
import { INDIAN_LANGUAGES, LanguageOption, playIndianLanguageVoiceAnnouncement, getTranslation } from "../data/languages";

interface LanguageSelectorProps {
  currentLang: string;
  onLanguageChange: (langCode: string) => void;
  compact?: boolean;
  showVoicePreview?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLang,
  onLanguageChange,
  compact = false,
  showVoicePreview = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [speakingCode, setSpeakingCode] = useState<string | null>(null);

  const selected = INDIAN_LANGUAGES.find((l) => l.code === currentLang) || INDIAN_LANGUAGES[0];

  const handleSelect = (lang: LanguageOption) => {
    onLanguageChange(lang.code);
    setIsOpen(false);
    if (showVoicePreview) {
      setSpeakingCode(lang.code);
      playIndianLanguageVoiceAnnouncement(`${lang.greeting}. ${lang.welcomeMessage}`, lang.code);
      setTimeout(() => setSpeakingCode(null), 3500);
    }
  };

  const handleSpeakOnly = (e: React.MouseEvent, lang: LanguageOption) => {
    e.stopPropagation();
    setSpeakingCode(lang.code);
    playIndianLanguageVoiceAnnouncement(`${lang.greeting}. ${lang.welcomeMessage}`, lang.code);
    setTimeout(() => setSpeakingCode(null), 3500);
  };

  return (
    <div className="relative inline-block text-left">
      {compact ? (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111a3d] border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 transition-all text-xs font-bold shadow-sm active:scale-95"
          title="Change Indian Language (ಎಲ್ಲಾ ಭಾರತೀಯ ಭಾಷೆಗಳು)"
        >
          <Globe size={14} className="text-cyan-400 animate-spin-slow" />
          <span className="font-sans font-bold">{selected.nativeName}</span>
          <span className="text-[10px] text-gray-400 font-mono uppercase">({selected.code})</span>
          <ChevronDown size={12} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0c1230] border border-[#232d5c] hover:border-cyan-500/50 text-gray-200 hover:text-white transition-all text-xs font-medium shadow-md"
        >
          <div className="w-6 h-6 rounded-full bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
            <Globe size={13} />
          </div>
          <div className="text-left leading-tight">
            <div className="text-[10px] text-cyan-400 font-mono font-bold flex items-center gap-1">
              <span>INDIAN LANGUAGES</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[9px] px-1 rounded">13 REGIONAL</span>
            </div>
            <div className="font-bold text-white text-xs">{selected.nativeName} ({selected.name})</div>
          </div>
          <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      {/* Language Selection Modal / Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0b1028] border-2 border-cyan-500/40 shadow-2xl z-50 p-3 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#232d5c]">
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-cyan-400" />
                <div>
                  <div className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    SELECT INDIAN LANGUAGE / ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ
                  </div>
                  <div className="text-[10px] text-gray-400">
                    Supports all State & Central application platforms
                  </div>
                </div>
              </div>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full font-mono font-bold">
                13 Official
              </span>
            </div>

            {/* Quick Language Grid */}
            <div className="grid grid-cols-1 gap-1.5 max-h-[380px] overflow-y-auto pr-1">
              {INDIAN_LANGUAGES.map((lang) => {
                const isSelected = lang.code === currentLang;
                const isSpeaking = speakingCode === lang.code;

                return (
                  <div
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all border ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-400 text-white shadow-sm"
                        : "bg-[#111a3d]/60 border-[#1f2954] hover:bg-[#162254] hover:border-cyan-500/30 text-gray-300 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs font-mono shrink-0 transition-colors ${
                          isSelected
                            ? "bg-cyan-400 text-black shadow"
                            : "bg-[#0c1333] border border-[#263368] text-cyan-300 group-hover:bg-cyan-500/20"
                        }`}
                      >
                        {lang.code.toUpperCase()}
                      </div>

                      <div className="text-left">
                        <div className="flex items-center gap-1.5 leading-none">
                          <span className="font-extrabold text-sm text-white tracking-wide font-sans">
                            {lang.nativeName}
                          </span>
                          <span className="text-xs text-gray-400">({lang.name})</span>
                        </div>
                        <div className="text-[10px] text-gray-400 font-mono mt-0.5">
                          {lang.region}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Voice Pronounce Button */}
                      <button
                        onClick={(e) => handleSpeakOnly(e, lang)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isSpeaking
                            ? "bg-amber-400 text-black border-amber-300 scale-105 shadow animate-pulse"
                            : "bg-[#0d1436] border-[#232f63] text-gray-400 hover:text-cyan-300 hover:border-cyan-400/40"
                        }`}
                        title={`Listen greeting in ${lang.nativeName}`}
                      >
                        <Volume2 size={12} />
                      </button>

                      {isSelected && (
                        <div className="w-5 h-5 rounded-full bg-cyan-400 text-black flex items-center justify-center">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Notice */}
            <div className="mt-2.5 pt-2 border-t border-[#232d5c] text-[10px] text-gray-400 flex items-center justify-between">
              <span className="flex items-center gap-1 text-emerald-400 font-mono">
                <CheckCircle2 size={11} /> 100% Native Script Rendering
              </span>
              <span className="text-cyan-400 font-bold">ePOGpay Voice Enabled</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
