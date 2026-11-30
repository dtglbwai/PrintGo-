import React from "react";

export type ArtisticFontStyle = "righteous" | "unbounded" | "syne" | "orbitron";

export const EPOG_OFFICIAL_LOGO_URL =
  "/assets/aistudio/file_00000000cd8081fda8ffa30fb0bb348b_50666766.png";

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

const HEIGHT_PRESETS: Record<NonNullable<EPOGLogoProps["size"]>, string> = {
  sm: "h-8 sm:h-9",
  md: "h-11 sm:h-12",
  lg: "h-14 sm:h-16",
  xl: "h-16 sm:h-20",
  "2xl": "h-20 sm:h-24",
  "3xl": "h-24 sm:h-28",
  hero: "h-28 sm:h-32",
};

const PADDING_PRESETS: Record<NonNullable<EPOGLogoProps["size"]>, string> = {
  sm: "px-2 py-1 rounded-lg",
  md: "px-2.5 py-1.5 rounded-xl",
  lg: "px-3 py-1.5 rounded-xl",
  xl: "px-3.5 py-2 rounded-2xl",
  "2xl": "px-4 py-2 rounded-2xl",
  "3xl": "px-5 py-2.5 rounded-2xl",
  hero: "px-6 py-3 rounded-3xl",
};

export const EPOGLogo: React.FC<EPOGLogoProps> = ({
  size = "md",
  showTagline = false,
  tagline = "Print on Go",
  theme = "dark",
  className = "",
}) => {
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div
        className={`inline-flex items-center justify-center bg-white shadow-md border ${
          theme === "dark" ? "border-white/90" : "border-slate-200"
        } ${PADDING_PRESETS[size]}`}
      >
        <img
          src={EPOG_OFFICIAL_LOGO_URL}
          alt="ePOG Print on Go"
          className={`${HEIGHT_PRESETS[size]} w-auto object-contain block`}
        />
      </div>

      {showTagline && tagline && (
        <span
          className={`mt-1.5 text-[11px] font-medium tracking-wide ${
            theme === "dark" ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {tagline}
        </span>
      )}
    </div>
  );
};

export const ePOGLogo = EPOGLogo;
export const EpogLogo = EPOGLogo;
export default EPOGLogo;
