import React, { useState } from "react";
import {
  FileText, BookOpen, Layers, Printer, Sliders, CheckCircle2,
  Download, Upload, Sparkles, AlertCircle, Bookmark, Copy,
  ArrowRight, ShieldCheck, Zap, Info
} from "lucide-react";
import confetti from "canvas-confetti";

export interface EpogHubDocumentPrintingSuiteProps {
  onSpoolJob?: (job: {
    id: string;
    source: string;
    file: string;
    pages: number;
    copies: number;
    color: string;
    type: string;
    status: string;
    time: string;
  }) => void;
  selectedStoreName?: string;
}

export function EpogHubDocumentPrintingSuite({
  onSpoolJob,
  selectedStoreName = "ePOG Hub Koramangala Hub"
}: EpogHubDocumentPrintingSuiteProps) {
  // Document Parameters
  const [docType, setDocType] = useState<"thesis" | "report" | "manual" | "portfolio" | "legal">("thesis");
  const [totalPages, setTotalPages] = useState<number>(120);
  const [colorPages, setColorPages] = useState<number>(24);
  const [copies, setCopies] = useState<number>(3);
  const [paperGsm, setPaperGsm] = useState<"75" | "80" | "100" | "130" | "170">("100");
  const [printSide, setPrintSide] = useState<"single" | "double">("single");
  const [bindingType, setBindingType] = useState<"hardbound_thesis" | "spiral" | "wire_o" | "perfect_bound" | "saddle_stitch" | "staple">("hardbound_thesis");
  const [thesisCoverColor, setThesisCoverColor] = useState<"navy_blue" | "maroon" | "black" | "forest_green">("navy_blue");
  const [foilColor, setFoilColor] = useState<"gold" | "silver">("gold");
  const [thesisTitle, setThesisTitle] = useState<string>("DEEP REINFORCEMENT LEARNING FOR AUTONOMOUS GRID LOGISTICS");
  const [authorName, setAuthorName] = useState<string>("ADITYA RAO");
  const [universityName, setUniversityName] = useState<string>("INDIAN INSTITUTE OF SCIENCE, BENGALURU");
  const [degreeName, setDegreeName] = useState<string>("MASTER OF TECHNOLOGY (M.TECH) IN ARTIFICIAL INTELLIGENCE");
  const [submissionYear, setSubmissionYear] = useState<string>("2026");
  const [activePreviewTab, setActivePreviewTab] = useState<"cover" | "inside">("cover");

  // Paper GSM pricing table (per sheet)
  const gsmPerSheetRates: Record<string, { label: string; bAndW: number; color: number }> = {
    "75": { label: "75 GSM Sunshine Super White", bAndW: 1.5, color: 5.5 },
    "80": { label: "80 GSM JK Copier Plus Executive", bAndW: 1.8, color: 6.0 },
    "100": { label: "100 GSM Alabaster Bond (Thesis Standard)", bAndW: 2.4, color: 7.2 },
    "130": { label: "130 GSM Gloss / Matte Art Paper", bAndW: 3.5, color: 9.0 },
    "170": { label: "170 GSM Heavyweight Premium Coated", bAndW: 4.8, color: 11.5 }
  };

  // Binding types and cost
  const bindingRates: Record<string, { name: string; cost: number; desc: string }> = {
    hardbound_thesis: {
      name: "Hardbound Thesis Book (Gold/Silver Foil)",
      cost: 380,
      desc: "Leatherette hardback with hot foil embossed title on front & spine. Standard for PhD / Master's dissertations."
    },
    wire_o: {
      name: "Twin Loop Wire-O Metal Binding",
      cost: 75,
      desc: "Silver/Black steel double wire loop with transparent acetate front and thick leather grain back."
    },
    spiral: {
      name: "Continuous Spiral Coil Binding",
      cost: 45,
      desc: "Durable flexible plastic coil with clear PVC front and protective 300 GSM black cover."
    },
    perfect_bound: {
      name: "Softcover Perfect Binding (Thermal Glued)",
      cost: 120,
      desc: "Square edge book-style spine glued with 300 GSM laminated cover. Magazine / corporate report finish."
    },
    saddle_stitch: {
      name: "Saddle Stitch Center Stapling",
      cost: 25,
      desc: "Folded and center stapled. Best for brochures and manuals up to 48 pages."
    },
    staple: {
      name: "Corner Heavy-Duty Staple",
      cost: 10,
      desc: "Industrial corner staple with optional 2-hole / 4-hole file punch."
    }
  };

  // Calculations
  const bwPages = Math.max(0, totalPages - colorPages);
  const sheetsCount = printSide === "double" ? Math.ceil(totalPages / 2) : totalPages;
  const currentGsmRate = gsmPerSheetRates[paperGsm];

  // Raw printing cost per copy
  const bwCostPerCopy = bwPages * (printSide === "double" ? currentGsmRate.bAndW * 0.9 : currentGsmRate.bAndW);
  const colorCostPerCopy = colorPages * (printSide === "double" ? currentGsmRate.color * 0.9 : currentGsmRate.color);
  const printCostPerCopy = bwCostPerCopy + colorCostPerCopy;
  const bindingCostPerCopy = bindingRates[bindingType].cost;
  const singleBookTotal = printCostPerCopy + bindingCostPerCopy;

  // Volume discount on copies
  const volumeDiscountPercent = copies >= 10 ? 20 : copies >= 5 ? 12 : copies >= 3 ? 5 : 0;
  const grandTotal = Math.round(singleBookTotal * copies * (1 - volumeDiscountPercent / 100));

  // Spine thickness calculation (approx 0.1mm per sheet of 100 GSM)
  const spineThicknessMm = Math.max(4, Math.round(sheetsCount * (parseInt(paperGsm) / 1000) * 1.25 + 3));

  const handleSpoolDocumentOrder = () => {
    const jobId = `DOC-${Math.floor(1000 + Math.random() * 9000)}`;
    if (onSpoolJob) {
      onSpoolJob({
        id: jobId,
        source: "ePOG Hub Document Suite",
        file: `${thesisTitle.slice(0, 24).trim()}.pdf`,
        pages: totalPages,
        copies,
        color: colorPages > 0 ? `${colorPages} Color / ${bwPages} B&W` : "B&W",
        type: bindingRates[bindingType].name,
        status: "Spooling to Digital Press",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
    }
    confetti({ particleCount: 40, spread: 70 });
  };

  const coverBgClasses: Record<string, string> = {
    navy_blue: "bg-[#0b1d42] border-[#1d356d]",
    maroon: "bg-[#450a14] border-[#701524]",
    black: "bg-[#0a0a0f] border-[#222230]",
    forest_green: "bg-[#08281a] border-[#12452e]"
  };

  const foilTextClasses: Record<string, string> = {
    gold: "text-[#d4af37] border-[#d4af37]/40 shadow-[0_0_10px_rgba(212,175,55,0.25)]",
    silver: "text-[#e0e0e0] border-[#e0e0e0]/40 shadow-[0_0_10px_rgba(224,224,224,0.25)]"
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c132f] via-[#09102b] to-[#060a1d] border border-[#202e64] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>ePOG Hub Fast Document & Dissertation Binding OS</span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              Document Printing & Thesis Hardbound Workshop
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl mt-1">
              Precision university thesis binding with real hot foil gold embossing, corporate annual reports, training courseware,
              and executive presentations. Produced in-house on high-speed Canon imagePRESS digital presses.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#091230] border border-cyan-500/40 text-xs space-y-1">
            <div className="text-gray-400 font-mono text-[10px]">PICKUP AT STORE:</div>
            <div className="font-black text-white flex items-center gap-1.5">
              <Printer className="w-4 h-4 text-cyan-400" />
              <span>{selectedStoreName}</span>
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold">Same-Day 2-Hour Express Turnaround</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Controls, Right Live Book Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Specifications & Slabs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Doc Type Selector */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>1. Select Document Category</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: "thesis", label: "PhD / College Thesis", badge: "Gold Foil Book" },
                { id: "report", label: "Corporate Report", badge: "Wire-O / Perfect" },
                { id: "manual", label: "Training Manual", badge: "Spiral Coil" },
                { id: "portfolio", label: "Architecture Portfolio", badge: "Heavy Coated Art" },
                { id: "legal", label: "Legal Document", badge: "Executive Bond" }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setDocType(t.id as any);
                    if (t.id === "thesis") setBindingType("hardbound_thesis");
                    else if (t.id === "report") setBindingType("wire_o");
                    else if (t.id === "manual") setBindingType("spiral");
                  }}
                  className={`p-3 rounded-xl border text-left transition ${
                    docType === t.id
                      ? "bg-cyan-500/20 border-cyan-400 text-white"
                      : "bg-[#080d24] border-[#1b2652] text-gray-300 hover:border-gray-600"
                  }`}
                >
                  <div className="text-xs font-black">{t.label}</div>
                  <div className="text-[10px] text-cyan-300 font-mono mt-0.5">{t.badge}</div>
                </button>
              ))}
            </div>

            {/* Page Count Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#192450]">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-300 font-semibold">Total Document Pages:</span>
                  <span className="font-black text-cyan-300 font-mono">{totalPages} Pages</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={450}
                  step={2}
                  value={totalPages}
                  onChange={e => {
                    const v = parseInt(e.target.value);
                    setTotalPages(v);
                    if (colorPages > v) setColorPages(v);
                  }}
                  className="w-full accent-cyan-400 h-1.5 bg-gray-700 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-300 font-semibold">Color Pages (Charts / Photos):</span>
                  <span className="font-black text-amber-400 font-mono">{colorPages} Pages</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={totalPages}
                  step={1}
                  value={colorPages}
                  onChange={e => setColorPages(parseInt(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-gray-700 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#070b1c] border border-[#172248] text-xs font-mono">
              <span className="text-gray-400">Page Distribution:</span>
              <span className="text-gray-200">
                <strong>{bwPages} B&W</strong> (₹{currentGsmRate.bAndW}/p) + <strong className="text-amber-400">{colorPages} Color</strong> (₹{currentGsmRate.color}/p)
              </span>
            </div>
          </div>

          {/* Paper Substrate & Print Side */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              <span>2. Paper Substrate & Duplex Printing</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Paper Grade / Thickness:</label>
                <select
                  value={paperGsm}
                  onChange={e => setPaperGsm(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-cyan-300 font-semibold"
                >
                  {Object.entries(gsmPerSheetRates).map(([gsm, val]) => (
                    <option key={gsm} value={gsm}>
                      {val.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Duplex Mode:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPrintSide("single")}
                    className={`py-2 px-3 rounded-xl border text-center font-bold text-xs transition ${
                      printSide === "single"
                        ? "bg-cyan-500/20 border-cyan-400 text-white"
                        : "bg-[#070b1c] border-[#1d2b5e] text-gray-400"
                    }`}
                  >
                    Single-Sided
                  </button>
                  <button
                    onClick={() => setPrintSide("double")}
                    className={`py-2 px-3 rounded-xl border text-center font-bold text-xs transition ${
                      printSide === "double"
                        ? "bg-cyan-500/20 border-cyan-400 text-white"
                        : "bg-[#070b1c] border-[#1d2b5e] text-gray-400"
                    }`}
                  >
                    Back-to-Back (10% Off)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Binding Style Selection */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>3. Select Binding Solution</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(bindingRates).map(([key, item]) => {
                const isSelected = bindingType === key;
                return (
                  <button
                    key={key}
                    onClick={() => setBindingType(key as any)}
                    className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                      isSelected
                        ? "bg-cyan-500/20 border-cyan-400 text-white ring-1 ring-cyan-400/40"
                        : "bg-[#080d24] border-[#1b2652] text-gray-300 hover:border-gray-600"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-black text-xs text-white">{item.name}</span>
                        <span className="text-xs font-mono font-bold text-emerald-400">+₹{item.cost}</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Special Thesis Cover Form (when Thesis is selected) */}
            {bindingType === "hardbound_thesis" && (
              <div className="mt-4 p-4 rounded-xl bg-[#070b1c] border border-amber-500/30 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    Hot Foil Cover Embossing Customizer
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">Calculated Spine: {spineThicknessMm} mm</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 mb-1">Leatherette Cover Color:</label>
                    <div className="flex gap-2">
                      {[
                        { id: "navy_blue", label: "Navy Blue", colorHex: "#0b1d42" },
                        { id: "maroon", label: "Maroon", colorHex: "#450a14" },
                        { id: "black", label: "Pure Black", colorHex: "#0a0a0f" },
                        { id: "forest_green", label: "Forest Green", colorHex: "#08281a" }
                      ].map(c => (
                        <button
                          key={c.id}
                          onClick={() => setThesisCoverColor(c.id as any)}
                          className={`w-7 h-7 rounded-full border-2 transition ${
                            thesisCoverColor === c.id ? "border-amber-400 scale-110" : "border-gray-600"
                          }`}
                          style={{ backgroundColor: c.colorHex }}
                          title={c.label}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1">Foil Lettering Stamp:</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setFoilColor("gold")}
                        className={`px-3 py-1 rounded-lg border text-xs font-bold font-mono transition ${
                          foilColor === "gold" ? "bg-amber-500/20 border-amber-400 text-amber-300" : "border-gray-700 text-gray-400"
                        }`}
                      >
                        Gold Foil Stamp
                      </button>
                      <button
                        onClick={() => setFoilColor("silver")}
                        className={`px-3 py-1 rounded-lg border text-xs font-bold font-mono transition ${
                          foilColor === "silver" ? "bg-gray-400/20 border-gray-300 text-gray-200" : "border-gray-700 text-gray-400"
                        }`}
                      >
                        Silver Foil Stamp
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <input
                    type="text"
                    value={thesisTitle}
                    onChange={e => setThesisTitle(e.target.value)}
                    placeholder="Thesis Title"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#040714] border border-[#213066] text-white font-mono text-xs uppercase"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={authorName}
                      onChange={e => setAuthorName(e.target.value)}
                      placeholder="Candidate Name"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#040714] border border-[#213066] text-white font-mono text-xs uppercase"
                    />
                    <input
                      type="text"
                      value={submissionYear}
                      onChange={e => setSubmissionYear(e.target.value)}
                      placeholder="Year (e.g. 2026)"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#040714] border border-[#213066] text-white font-mono text-xs uppercase"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right 5 Columns: Live 3D / Realistic Book Simulation & Final Checkout Card */}
        <div className="lg:col-span-5 space-y-5">
          {/* Visual Book Simulation Canvas */}
          <div className="p-6 rounded-2xl bg-[#0a0f26] border border-[#202d63] shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
              <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5" />
                <span>3D BINDING & FINISHING SIMULATOR</span>
              </span>
              <div className="flex gap-1">
                <button
                  onClick={() => setActivePreviewTab("cover")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    activePreviewTab === "cover" ? "bg-cyan-500 text-black" : "bg-[#101738] text-gray-400"
                  }`}
                >
                  Cover
                </button>
                <button
                  onClick={() => setActivePreviewTab("inside")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    activePreviewTab === "inside" ? "bg-cyan-500 text-black" : "bg-[#101738] text-gray-400"
                  }`}
                >
                  Inside Pages
                </button>
              </div>
            </div>

            {/* Book Graphic */}
            <div className="py-6 flex items-center justify-center">
              {activePreviewTab === "cover" ? (
                <div className="relative group perspective-1000">
                  {/* Hardbound Cover Simulation */}
                  <div
                    className={`w-56 h-80 rounded-r-lg border-2 shadow-2xl p-4 flex flex-col justify-between relative transition-transform duration-300 group-hover:scale-105 ${
                      coverBgClasses[thesisCoverColor]
                    }`}
                  >
                    {/* Spine Ridge Shadow */}
                    <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/40 border-r border-white/10 rounded-l" />

                    {/* Gold Foil University Title on Front */}
                    <div className="text-center pt-2 pl-3">
                      <div className={`text-[10px] font-black font-serif tracking-wider uppercase ${foilTextClasses[foilColor]}`}>
                        {universityName}
                      </div>
                      <div className="w-12 h-[1px] bg-amber-400/40 mx-auto my-3" />
                      <div className={`text-xs font-black font-serif uppercase leading-tight ${foilTextClasses[foilColor]}`}>
                        {thesisTitle}
                      </div>
                    </div>

                    <div className="text-center pl-3">
                      <div className="text-[9px] opacity-75 text-gray-300 font-mono">A DISSERTATION SUBMITTED FOR</div>
                      <div className={`text-[10px] font-bold font-serif uppercase mt-0.5 ${foilTextClasses[foilColor]}`}>
                        {degreeName}
                      </div>
                    </div>

                    <div className="text-center pb-2 pl-3">
                      <div className={`text-[11px] font-black font-serif uppercase ${foilTextClasses[foilColor]}`}>
                        BY {authorName}
                      </div>
                      <div className={`text-[10px] font-mono mt-0.5 ${foilTextClasses[foilColor]}`}>
                        {submissionYear}
                      </div>
                    </div>

                    {/* Ribbon Marker */}
                    <div className="absolute -top-1 left-8 w-2 h-16 bg-red-600 rounded-b shadow-md" />
                  </div>

                  {/* Spine Indicator badge */}
                  <div className="text-center mt-3 text-[11px] font-mono text-gray-400">
                    Calculated Spine Thickness: <span className="text-amber-400 font-bold">{spineThicknessMm} mm</span>
                  </div>
                </div>
              ) : (
                /* Inside pages preview */
                <div className="w-72 h-80 rounded-lg bg-white text-slate-900 shadow-2xl p-5 border border-gray-300 flex flex-col justify-between font-serif text-[9px] relative">
                  {/* Binding Left Margin */}
                  <div className="absolute left-0 top-0 bottom-0 w-6 border-r border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
                    <span className="text-[8px] font-mono text-gray-400 rotate-90 whitespace-nowrap">30mm Gutter Margin</span>
                  </div>

                  <div className="pl-6 space-y-2">
                    <div className="text-center font-bold text-xs uppercase border-b pb-1 text-slate-800">
                      CHAPTER 1: INTRODUCTION & OBJECTIVES
                    </div>
                    <p className="text-[8.5px] leading-relaxed text-gray-700">
                      High-throughput cloud printing networks require strict adherence to international PDF/X-4 standards and color calibration.
                      In this experimental dissertation, we demonstrate an automated microservices pipeline for distributed RIP rendering...
                    </p>
                    <div className="p-2 rounded bg-amber-50 border border-amber-200 text-[8px] font-mono text-amber-900">
                      FIGURE 1.2: Chromatic Gamut Shift Analysis across CMYK vs RGB Profiles (300 DPI Rendering Engine)
                    </div>
                  </div>

                  <div className="pl-6 pt-2 border-t border-gray-200 flex justify-between text-[8px] font-mono text-gray-500">
                    <span>{paperGsm} GSM Alabaster Bond</span>
                    <span>Page 14 of {totalPages}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Checkout & Instant Quotation Card */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
              <span className="font-bold text-white text-sm">Document Production Invoice</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                GST 18% INCLUDED
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-300 font-semibold">Total Bound Copies:</span>
              <div className="flex items-center gap-2">
                {[1, 3, 5, 10].map(q => (
                  <button
                    key={q}
                    onClick={() => setCopies(q)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition font-mono ${
                      copies === q ? "bg-cyan-500 text-black" : "bg-[#0b1029] border border-[#202f68] text-gray-300"
                    }`}
                  >
                    {q} {q === 1 ? "Book" : "Books"}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Line Breakdown */}
            <div className="space-y-1.5 text-xs font-mono text-gray-300 border-t border-[#162148] pt-3">
              <div className="flex justify-between">
                <span>B&W Printing ({bwPages} pages × ₹{currentGsmRate.bAndW}):</span>
                <span>₹{(bwPages * currentGsmRate.bAndW).toFixed(2)}</span>
              </div>
              {colorPages > 0 && (
                <div className="flex justify-between text-amber-300">
                  <span>Color Printing ({colorPages} pages × ₹{currentGsmRate.color}):</span>
                  <span>₹{(colorPages * currentGsmRate.color).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{bindingRates[bindingType].name}:</span>
                <span>₹{bindingCostPerCopy}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Per Book Subtotal:</span>
                <span>₹{singleBookTotal.toFixed(2)}</span>
              </div>
              {volumeDiscountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Volume Slab Discount ({volumeDiscountPercent}%):</span>
                  <span>-₹{Math.round(singleBookTotal * copies * (volumeDiscountPercent / 100))}</span>
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="p-3.5 rounded-xl bg-[#070b1a] border border-[#1e2a56] flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-400 font-mono">TOTAL ESTIMATED PRICE:</div>
                <div className="text-2xl font-black text-emerald-400 font-mono">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="text-right text-[11px] text-cyan-300">
                <div>₹{(grandTotal / copies).toFixed(0)} / Book</div>
                <div className="text-[10px] text-gray-400">Zero Delivery Fee (Store Pickup)</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={handleSpoolDocumentOrder}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition"
              >
                <Printer className="w-4 h-4" />
                <span>Spool Document to {selectedStoreName} Press</span>
              </button>

              <div className="text-center text-[10.5px] text-gray-400 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Standard university submission specifications pre-calibrated.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
