import React, { useState } from "react";
import {
  FileCheck, ShieldCheck, AlertTriangle, CheckCircle2, RefreshCw,
  Download, ArrowRight, Printer, Sparkles, Layers, Sliders,
  Check, X, Eye, FileText, Zap, Award
} from "lucide-react";
import confetti from "canvas-confetti";

export interface VistaprintPreflightInspectorProps {
  documentTitle?: string;
  onApproveForPress?: () => void;
  onSpoolJob?: (job: any) => void;
}

interface PreflightCheckItem {
  id: string;
  name: string;
  category: "resolution" | "geometry" | "color" | "fonts";
  status: "pass" | "warning" | "error";
  measured: string;
  expected: string;
  desc: string;
  canAutoFix: boolean;
}

export const VistaprintPreflightInspector: React.FC<VistaprintPreflightInspectorProps> = ({
  documentTitle = "Swiggy_Visiting_Card_Offset.pdf",
  onApproveForPress,
  onSpoolJob,
}) => {
  const [isFixing, setIsFixing] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<"all" | "warnings" | "geometry" | "color">("all");

  const [checks, setChecks] = useState<PreflightCheckItem[]>([
    {
      id: "dpi_check",
      name: "Image Resolution (DPI)",
      category: "resolution",
      status: "pass",
      measured: "350 DPI",
      expected: "Min 300 DPI",
      desc: "Embedded logo and background rasters exceed the minimum 300 DPI threshold for offset press.",
      canAutoFix: false,
    },
    {
      id: "bleed_check",
      name: "3mm Full Bleed Coverage",
      category: "geometry",
      status: "pass",
      measured: "3.175 mm (0.125 in)",
      expected: "3.00 mm",
      desc: "Background artwork extends uniformly past the trim line to eliminate white unprinted paper edges.",
      canAutoFix: false,
    },
    {
      id: "safe_margin",
      name: "Safe Zone Boundary Audit",
      category: "geometry",
      status: "warning",
      measured: "2.8 mm clearance",
      expected: "Min 3.5 mm from cut",
      desc: "Contact phone number is slightly close to the die-cutter trim edge. Recommended 3.5mm safety clearance.",
      canAutoFix: true,
    },
    {
      id: "cmyk_gamut",
      name: "RGB to Fogra 39 CMYK Gamut",
      category: "color",
      status: "warning",
      measured: "RGB Neon Blue (0, 211, 238)",
      expected: "CMYK (C:75, M:0, Y:10, K:0)",
      desc: "Electric RGB cyan converted to ISO Coated v2 press profile. Ink gamut simulation verified.",
      canAutoFix: true,
    },
    {
      id: "ink_coverage",
      name: "Total Ink Coverage (TIC)",
      category: "color",
      status: "pass",
      measured: "265% Max Density",
      expected: "Under 300% TIC",
      desc: "Four-color density levels prevent ink smearing, offset setoff, and drying delays on 350 GSM stock.",
      canAutoFix: false,
    },
    {
      id: "font_curves",
      name: "Font Outline / Vector Curves",
      category: "fonts",
      status: "pass",
      measured: "100% Converted to Paths",
      expected: "All glyphs vectorized",
      desc: "Zero missing font substitution risk. Text converted to PostScript vector bezier curves.",
      canAutoFix: false,
    },
    {
      id: "min_font_size",
      name: "Micro-Text Legibility Check",
      category: "fonts",
      status: "pass",
      measured: "7.5 pt Minimum",
      expected: "Min 6.0 pt",
      desc: "All legal disclaimers and address details satisfy readability standards for commercial print.",
      canAutoFix: false,
    },
  ]);

  const handleAutoFix = () => {
    setIsFixing(true);
    setTimeout(() => {
      setChecks((prev) =>
        prev.map((c) => (c.status === "warning" ? { ...c, status: "pass", measured: c.expected } : c))
      );
      setIsFixing(false);
      confetti({ particleCount: 50, spread: 70 });
    }, 1200);
  };

  const handleApprove = () => {
    setIsApproved(true);
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    if (onApproveForPress) onApproveForPress();
    if (onSpoolJob) {
      onSpoolJob({
        id: `VP-AUDIT-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "Preflight Engine",
        file: documentTitle,
        pages: 1,
        copies: 500,
        color: "Fogra 39 CMYK",
        type: "350 GSM Velvet Matte • Preflight Passed",
        status: "Queued",
        time: "Just now",
      });
    }
  };

  const warningCount = checks.filter((c) => c.status === "warning").length;
  const passCount = checks.filter((c) => c.status === "pass").length;

  const filteredChecks = checks.filter((c) => {
    if (selectedFilter === "warnings") return c.status === "warning";
    if (selectedFilter === "geometry") return c.category === "geometry";
    if (selectedFilter === "color") return c.category === "color";
    return true;
  });

  return (
    <div className="space-y-6 text-slate-100">
      {/* HEADER BAR */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-xl flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40">
              VISTAPRINT PREFLIGHT AI
            </span>
            <span className="text-xs text-gray-400 font-mono">Job: {documentTitle}</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            Automated Press Quality & Pre-Flight Inspector
          </h2>
          <p className="text-xs text-gray-300">
            Real-time geometry, bleed margins, Fogra 39 CMYK gamut, and 300+ DPI resolution validation.
          </p>
        </div>

        {/* METRIC BADGES */}
        <div className="flex items-center gap-3">
          <div className="bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-center">
            <div className="text-[10px] font-mono text-gray-400">PASSED CHECKS</div>
            <div className="text-lg font-black font-mono text-emerald-400">{passCount}/{checks.length}</div>
          </div>

          <div className="bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-center">
            <div className="text-[10px] font-mono text-gray-400">WARNINGS</div>
            <div className={`text-lg font-black font-mono ${warningCount > 0 ? "text-amber-400" : "text-emerald-400"}`}>
              {warningCount}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER TABS & AUTO-FIX ACTION ROW */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5 bg-[#080d24] p-1 rounded-xl border border-[#1c2752] text-xs font-bold">
          <button
            onClick={() => setSelectedFilter("all")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedFilter === "all" ? "bg-cyan-400 text-black font-black" : "text-gray-400"
            }`}
          >
            All Checks ({checks.length})
          </button>
          <button
            onClick={() => setSelectedFilter("warnings")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedFilter === "warnings" ? "bg-amber-400 text-black font-black" : "text-gray-400"
            }`}
          >
            Warnings ({warningCount})
          </button>
          <button
            onClick={() => setSelectedFilter("geometry")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedFilter === "geometry" ? "bg-cyan-400 text-black font-black" : "text-gray-400"
            }`}
          >
            Bleed & Geometry
          </button>
          <button
            onClick={() => setSelectedFilter("color")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedFilter === "color" ? "bg-cyan-400 text-black font-black" : "text-gray-400"
            }`}
          >
            CMYK Color Gamut
          </button>
        </div>

        {warningCount > 0 && (
          <button
            onClick={handleAutoFix}
            disabled={isFixing}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-98 transition-all flex items-center gap-2"
          >
            {isFixing ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>Adjusting Margins & Color Gamut...</span>
              </>
            ) : (
              <>
                <Sparkles size={14} />
                <span>Auto-Fix All Pre-Flight Warnings (1-Tap)</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* CHECKLIST MATRIX CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredChecks.map((item) => {
          const isPass = item.status === "pass";
          const isWarn = item.status === "warning";
          return (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all ${
                isPass
                  ? "bg-[#0a122e]/80 border-emerald-500/30 shadow-sm"
                  : "bg-[#181124] border-amber-500/40 shadow-md"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {isPass ? (
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 size={16} />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <AlertTriangle size={16} />
                    </div>
                  )}
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.name}</h4>
                    <span className="text-[10px] text-gray-400 font-mono uppercase">{item.category}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    isPass
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse"
                  }`}
                >
                  {isPass ? "PRESS READY" : "WARNING"}
                </span>
              </div>

              <p className="text-[11px] text-gray-300 mb-3">{item.desc}</p>

              <div className="bg-[#060919] p-2.5 rounded-xl border border-[#162046] flex items-center justify-between text-[10.5px] font-mono">
                <div>
                  <span className="text-gray-500">Measured: </span>
                  <span className={isPass ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                    {item.measured}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Target: </span>
                  <span className="text-cyan-300 font-bold">{item.expected}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CROP MARKS & PRODUCTION PROOF VIEWER PREVIEW */}
      <div className="bg-[#080d24] border border-[#1e2a58] rounded-3xl p-6 text-center space-y-4">
        <div className="max-w-md mx-auto p-4 bg-[#050714] border-2 border-dashed border-gray-600 rounded-2xl relative shadow-inner">
          {/* Japanese/European Crop Mark Crosshairs */}
          <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-cyan-400" />
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-cyan-400" />
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-cyan-400" />

          {/* CMYK DENSITY COLOR WEDGES */}
          <div className="flex justify-center gap-1 mb-3">
            {["#00ffff", "#ff00ff", "#ffff00", "#000000", "#00a8a8", "#a800a8", "#a8a800", "#545454"].map((c, i) => (
              <div key={i} className="w-4 h-3 rounded-sm shadow-sm" style={{ background: c }} />
            ))}
          </div>

          <div className="text-xs font-mono text-cyan-300 font-bold">
            FOGRA 39 OFFSET PRESS PROOF • 3.5" x 2.0"
          </div>
          <div className="text-[10px] text-gray-400 mt-1">
            Registration Targets: Aligned • Trapping: 0.14pt • Black Overprint: Active
          </div>
        </div>

        {/* APPROVAL CERTIFICATE ACTIONS */}
        <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={handleApprove}
            className={`py-3 px-6 rounded-2xl font-black text-xs shadow-xl flex items-center gap-2 transition-all ${
              isApproved
                ? "bg-emerald-500 text-slate-950 shadow-emerald-500/30"
                : "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-cyan-500/25 hover:brightness-110 active:scale-98"
            }`}
          >
            <CheckCircle2 size={16} />
            <span>{isApproved ? "Approved for Press! Spooled to Queue" : "Sign & Approve for Commercial Press"}</span>
          </button>

          <button
            onClick={() => {
              confetti({ particleCount: 30, spread: 60 });
              alert("Vistaprint ISO 12647-2 Technical Pre-Flight Audit Report downloaded!");
            }}
            className="py-3 px-5 rounded-2xl bg-[#11193d] hover:bg-[#182352] border border-[#232d5c] text-white font-bold text-xs flex items-center gap-2 transition-all"
          >
            <Download size={15} />
            <span>Download Pre-Flight Ticket (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VistaprintPreflightInspector;
