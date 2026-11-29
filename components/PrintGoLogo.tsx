import React, { useState } from "react";
import { Sparkles, Image as ImageIcon, Type, Zap } from "lucide-react";

export type ArtisticFontStyle = "righteous" | "unbounded" | "syne" | "orbitron";

interface EPOGLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "hero";
  showTagline?: boolean;
  tagline?: string;
  theme?: "dark" | "light";
  className?: string;
  shiny3DLevel?: "ultra" | "standard" | "subtle";
  artisticFont?: ArtisticFontStyle;
  interactiveFontSwitch?: boolean;
  allowRenderToggle?: boolean;
}

export const EPOGLogo: React.FC<EPOGLogoProps> = ({
  size = "md",
  showTagline = false,
  tagline = "Print on Go",
  theme = "dark",
  className = "",
  shiny3DLevel = "ultra",
  artisticFont = "righteous",
  interactiveFontSwitch = false,
  allowRenderToggle = false,
}) => {
  const [currentFont, setCurrentFont] = useState<ArtisticFontStyle>(artisticFont);
  const [activeMode, setActiveMode] = useState<"artistic_font" | "3d_render">("artistic_font");
  const [imageError, setImageError] = useState(false);

  // Container & Emblem Sizing presets
  const emblemSizes = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-14 h-14",
    xl: "w-16 h-16",
    "2xl": "w-20 h-20",
    "3xl": "w-24 h-24",
    hero: "w-28 h-28",
  };

  const textSizes = {
    sm: "text-2xl sm:text-3xl",
    md: "text-3xl sm:text-4xl",
    lg: "text-4xl sm:text-5xl",
    xl: "text-5xl sm:text-6xl",
    "2xl": "text-6xl sm:text-7xl",
    "3xl": "text-7xl sm:text-8xl",
    hero: "text-8xl sm:text-9xl",
  };

  const badgeSizes = {
    sm: "text-[7.5px] px-1.5 py-0.2",
    md: "text-[9px] px-2 py-0.5",
    lg: "text-[10px] px-2.5 py-0.5",
    xl: "text-[11px] px-3 py-0.5",
    "2xl": "text-[12.5px] px-3.5 py-1",
    "3xl": "text-[13.5px] px-4 py-1",
    hero: "text-[15px] px-4.5 py-1.5",
  };

  // Font family mappings
  const fontFamilies: Record<ArtisticFontStyle, string> = {
    righteous: "'Righteous', 'Syne', cursive, sans-serif",
    unbounded: "'Unbounded', 'Space Grotesk', sans-serif",
    syne: "'Syne', 'Righteous', sans-serif",
    orbitron: "'Orbitron', 'Space Grotesk', monospace",
  };

  const activeFontFamily = fontFamilies[currentFont] || fontFamilies.righteous;

  // Render 3D Octane Image Mode for large/hero sizes
  const isLarge = size === "xl" || size === "2xl" || size === "3xl" || size === "hero";

  if (isLarge && activeMode === "3d_render") {
    return (
      <div className={`flex flex-col items-center select-none group relative ${className}`}>
        {/* Photorealistic 3D Embossed Logo Artwork Chassis */}
        <div className="relative rounded-3xl p-1.5 bg-gradient-to-tr from-cyan-500 via-blue-600 to-amber-500 shadow-2xl shadow-cyan-500/20 max-w-xl w-full">
          <div className="bg-[#070b20] rounded-[22px] overflow-hidden relative p-1.5 border border-[#202b5c]">
            <img
              src="/src/assets/images/epog_artistic_logo_1791460046461.jpg"
              alt="ePOG Artistic 3D Embossed Logo"
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-52 object-contain rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]"
            />
            {/* Specular overlay glint */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-2xl" />
          </div>
        </div>

        {/* Mode & Font Controls Bar */}
        <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveMode("artistic_font");
            }}
            className="px-3 py-1 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/30 hover:brightness-110 transition-all active:scale-95"
          >
            <Type size={13} />
            <span>Switch to Artistic Font Mode</span>
          </button>
          <div className="px-2.5 py-1 rounded-xl bg-[#0e163b] text-cyan-300 border border-cyan-500/30 font-mono text-[11px] font-bold">
            💎 3D EMBOSSED OCTANE RENDER ACTIVE
          </div>
        </div>

        {showTagline && (
          <div className="flex items-center gap-2 mt-2">
            <span
              className="text-xs font-mono tracking-wider font-bold"
              style={{
                background: "linear-gradient(90deg, #94a3b8 0%, #cbd5e1 50%, #94a3b8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {tagline}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 select-none group relative ${className}`}>
      {/* ========================================================================= */}
      {/* 3D EMBOSSED SHINY MULTI-LAYER CHROMA ARTISTIC EMBLEM                      */}
      {/* ========================================================================= */}
      <div
        className={`${emblemSizes[size]} relative shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1`}
        style={{ perspective: "600px" }}
      >
        {/* Outer 3D Extrusion Bevel Shadow Ring with Rainbow Metallic Border */}
        <div
          className="w-full h-full rounded-2xl p-[2.5px] relative"
          style={{
            background: "linear-gradient(135deg, #10b981 0%, #06b6d4 25%, #3b82f6 50%, #ec4899 75%, #f59e0b 100%)",
            boxShadow: `
              0 2px 0 #059669,
              0 4px 0 #0284c7,
              0 6px 0 #be185d,
              0 8px 16px rgba(0, 0, 0, 0.85),
              0 0 28px rgba(6, 182, 212, 0.55),
              inset 0 1.5px 2px rgba(255, 255, 255, 0.95)
            `,
          }}
        >
          {/* Inner Glossy Glass Facet Body with 3D Emblem Asset or Vector Fallback */}
          <div
            className="w-full h-full rounded-[14px] flex items-center justify-center relative overflow-hidden"
            style={{
              background: "linear-gradient(160deg, #0e1638 0%, #080d24 50%, #030614 100%)",
              boxShadow: "inset 0 2px 4px rgba(255, 255, 255, 0.4), inset 0 -3px 6px rgba(0, 0, 0, 0.9)",
            }}
          >
            {/* If 3D emblem image loads, render it with specular overlay */}
            {!imageError ? (
              <img
                src="/src/assets/images/epog_logo_emblem_1791460064417.jpg"
                alt="ePOG 3D Emblem"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover rounded-[14px] scale-105"
              />
            ) : (
              /* Vector SVG Fallback with 3D Printer and Hologram Paper Sheet */
              <svg
                className="w-[75%] h-[75%] relative z-10"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="epogTopBevelFallback" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                    <stop offset="25%" stopColor="#22d3ee" />
                    <stop offset="60%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                  <linearGradient id="epogPaperSheetFallback" x1="12" y1="6" x2="36" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="30%" stopColor="#fef08a" />
                    <stop offset="70%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  <linearGradient id="epogGoldRidgeFallback" x1="0" y1="0" x2="24" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="50%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#b45309" />
                  </linearGradient>
                </defs>
                <ellipse cx="24" cy="42" rx="16" ry="3.5" fill="#000000" opacity="0.65" />
                <path d="M8 26C8 23 10 21 13 21H35C38 21 40 23 40 26V35C40 37 38 38 35 38H13C10 38 8 37 8 35V26Z" fill="url(#epogTopBevelFallback)" />
                <path d="M8 34C8 36.5 10 38 13 38H35C38 38 40 36.5 40 34V36.5C40 38.5 38 40 35 40H13C10 40 8 38.5 8 36.5V34Z" fill="#0f172a" />
                <rect x="13" y="27" width="22" height="6" rx="2" fill="#050814" />
                <rect x="14" y="27" width="20" height="1" fill="#38bdf8" opacity="0.7" />
                <path d="M14 11C14 9.5 15.5 8 17 8H31C32.5 8 34 9.5 34 11V23H14V11Z" fill="url(#epogPaperSheetFallback)" />
                <line x1="17" y1="12" x2="31" y2="12" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.95" />
                <path d="M26 18L20 27H25L23 35L30 25H25L27 18H26Z" fill="url(#epogGoldRidgeFallback)" stroke="#ffffff" strokeWidth="0.6" />
                <path d="M34 6L35 9L38 10L35 11L34 14L33 11L30 10L33 9L34 6Z" fill="#ffffff" />
              </svg>
            )}

            {/* Specular Diagonal Sheen Reflection */}
            <div
              className="absolute -inset-full w-[300%] h-[300%] pointer-events-none opacity-45 group-hover:opacity-90 transition-opacity duration-500"
              style={{
                background: "linear-gradient(115deg, transparent 40%, rgba(255, 255, 255, 0.9) 50%, transparent 60%)",
                transform: "rotate(-25deg)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* UNIQUE ARTISTIC FONT CATCHY 3D EMBOSSED COLOURFUL WORDMARK                */}
      {/* "ePOG" CRAFTED WITH SCULPTED LETTERFORMS, MULTI-TIER DEPTH & STAR GLINTS  */}
      {/* ========================================================================= */}
      <div className="flex flex-col">
        <div
          className={`font-black leading-none ${textSizes[size]} flex items-baseline flex-wrap gap-x-0.5 relative`}
          style={{
            fontFamily: activeFontFamily,
            letterSpacing: "-0.04em",
          }}
        >
          {/* LETTER 1: "e" (Artistic Fluid Dynamic Emerald-Mint into Electric Cyan Crystal) */}
          <span
            className="font-black italic tracking-normal relative inline-block transition-transform duration-300 group-hover:-translate-y-1 mr-0.5"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #a7f3d0 18%, #34d399 42%, #06b6d4 70%, #0284c7 92%, #0369a1 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: `
                0 1px 0 #6ee7b7,
                0 2px 0 #34d399,
                0 3px 0 #10b981,
                0 4px 0 #059669,
                0 5px 0 #0891b2,
                0 6px 0 #0284c7,
                0 7px 0 #0369a1,
                0 8px 0 #0f172a,
                0 9px 2px rgba(0, 0, 0, 0.6),
                0 14px 28px rgba(6, 182, 212, 0.7)
              `,
              filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.9))",
              transform: "skewX(-3deg)",
            }}
          >
            e
            {/* Top specular star glint */}
            <span
              className="absolute -top-2 -left-1 text-[10px] text-emerald-100 opacity-95 pointer-events-none select-none font-normal animate-pulse"
              style={{ filter: "drop-shadow(0 0 4px #34d399)" }}
            >
              ✦
            </span>
          </span>

          {/* LETTER 2: "P" (Monumental Sculpted Sapphire Diamond & Neon Electric Cyan Chrome) */}
          <span
            className="font-black tracking-tight relative inline-block transition-transform duration-300 group-hover:-translate-y-1"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #e0f2fe 18%, #7dd3fc 38%, #0ea5e9 65%, #0284c7 88%, #1e40af 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: `
                0 1px 0 #bae6fd,
                0 2px 0 #38bdf8,
                0 3px 0 #0ea5e9,
                0 4px 0 #0284c7,
                0 5px 0 #0369a1,
                0 6px 0 #1e40af,
                0 7px 0 #1e3a8a,
                0 8px 0 #0f172a,
                0 9px 2px rgba(0, 0, 0, 0.6),
                0 14px 28px rgba(14, 165, 233, 0.7)
              `,
              filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.9))",
            }}
          >
            P
            {/* Sharp Diamond Specular Glint */}
            <span
              className="absolute -top-2 left-0.5 text-[9px] text-cyan-100 opacity-95 pointer-events-none select-none font-normal"
              style={{ filter: "drop-shadow(0 0 3px #38bdf8)" }}
            >
              ✧
            </span>
          </span>

          {/* LETTER 3: "O" (Hypnotic Radiant Holographic Prism Ring in Neon Fuchsia & Hot Magenta) */}
          <span
            className="font-black tracking-tight relative inline-block transition-transform duration-300 group-hover:-translate-y-1"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #fce7f3 18%, #f472b6 38%, #ec4899 65%, #d946ef 88%, #701a75 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: `
                0 1px 0 #fbcfe8,
                0 2px 0 #f472b6,
                0 3px 0 #ec4899,
                0 4px 0 #d946ef,
                0 5px 0 #c026d3,
                0 6px 0 #9333ea,
                0 7px 0 #701a75,
                0 8px 0 #0f172a,
                0 9px 2px rgba(0, 0, 0, 0.6),
                0 14px 28px rgba(236, 72, 153, 0.7)
              `,
              filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.9))",
            }}
          >
            O
            {/* Center diamond star */}
            <span
              className="absolute -top-1.5 right-0.5 text-[9px] text-pink-100 opacity-95 pointer-events-none select-none font-normal"
              style={{ filter: "drop-shadow(0 0 3px #f43f5e)" }}
            >
              ✦
            </span>
          </span>

          {/* LETTER 4: "G" (Bold Majestic Curved Power Crest in Molten Solar Gold & Blazing Amber Flame) */}
          <span
            className="font-black tracking-tight relative inline-block transition-transform duration-300 group-hover:-translate-y-1"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #fef9c3 18%, #fde047 38%, #f59e0b 65%, #d97706 88%, #7c2d12 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: `
                0 1px 0 #fef08a,
                0 2px 0 #fde047,
                0 3px 0 #fbbf24,
                0 4px 0 #f59e0b,
                0 5px 0 #d97706,
                0 6px 0 #b45309,
                0 7px 0 #7c2d12,
                0 8px 0 #0f172a,
                0 9px 2px rgba(0, 0, 0, 0.6),
                0 14px 28px rgba(245, 158, 11, 0.75)
              `,
              filter: "drop-shadow(0 3px 6px rgba(0, 0, 0, 0.9))",
            }}
          >
            G
            {/* Top right golden star glint */}
            <span
              className="absolute -top-2.5 -right-1.5 text-[11px] text-amber-100 opacity-95 pointer-events-none select-none font-normal animate-pulse"
              style={{ filter: "drop-shadow(0 0 4px #fbbf24)" }}
            >
              ★
            </span>
          </span>

          {/* SHINY 3D ARTISTIC METALLIC CHROME PRO EMBOSSED BADGE */}
          <span
            className={`font-black font-mono ml-2 sm:ml-2.5 rounded-lg tracking-widest uppercase inline-flex items-center gap-1 shadow-md transition-all self-center ${badgeSizes[size]}`}
            style={{
              background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
              color: "#fef08a",
              border: "1.5px solid",
              borderImageSlice: 1,
              borderImageSource: "linear-gradient(135deg, #fef08a 0%, #f59e0b 50%, #38bdf8 100%)",
              boxShadow: `
                0 1px 0 #78350f,
                0 2px 0 #451a03,
                0 4px 8px rgba(0, 0, 0, 0.7),
                inset 0 1px 1px rgba(255, 255, 255, 0.45)
              `,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span style={{ textShadow: "0 1px 2px rgba(0,0,0,0.8)" }}>ARTISTIC 3D OS</span>
          </span>
        </div>

        {/* Catchy Chromatic Underline Plinth / Laser Filament */}
        <div
          className="h-[2px] w-full rounded-full mt-0.5"
          style={{
            background: "linear-gradient(90deg, #10b981 0%, #06b6d4 25%, #3b82f6 50%, #ec4899 75%, #f59e0b 100%)",
            boxShadow: "0 0 8px rgba(6, 182, 212, 0.7)",
          }}
        />

        {/* Optional Tagline with Crisp Typography & Metallic Sheen */}
        {showTagline && (
          <div className="flex items-center gap-2 mt-1.5">
            <span
              className="text-[10px] sm:text-[11px] font-mono tracking-wider font-bold"
              style={{
                background: "linear-gradient(90deg, #94a3b8 0%, #cbd5e1 50%, #94a3b8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 1px 2px rgba(0, 0, 0, 0.8)",
              }}
            >
              {tagline}
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-emerald-500/40 via-cyan-500/40 to-pink-500/40" />
          </div>
        )}

        {/* Interactive Font Style Switcher & 3D Render Switcher Pill */}
        {(interactiveFontSwitch || isLarge) && (
          <div className="flex items-center gap-1.5 mt-2 text-[9px] font-mono flex-wrap justify-center sm:justify-start">
            <span className="text-gray-400 font-bold">Artistic Font:</span>
            {(["righteous", "unbounded", "syne", "orbitron"] as ArtisticFontStyle[]).map((f) => (
              <button
                key={f}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentFont(f);
                }}
                className={`px-1.5 py-0.5 rounded-lg uppercase font-bold transition-all ${
                  currentFont === f
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "bg-[#11183d] text-gray-400 hover:text-white border border-[#232f63]"
                }`}
              >
                {f}
              </button>
            ))}

            {isLarge && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMode("3d_render");
                }}
                className="ml-1 px-2 py-0.5 rounded-lg bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-black text-[9px] flex items-center gap-1 shadow-sm hover:brightness-110 transition-all active:scale-95"
                title="View photorealistic 3D embossed Octane render"
              >
                <Sparkles size={10} />
                <span>View 3D Octane Render</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Aliases for backwards compatibility so all previous imports work seamlessly
export const TruePOGLogo = EPOGLogo;
export const PrintGoLogo = EPOGLogo;
export default EPOGLogo;
