import React, { useState, useRef } from "react";
import {
  Flame, Sparkles, Layers, Sliders, CheckCircle2, Zap,
  Printer, Copy, ShieldCheck, Download, Upload, Maximize2,
  RotateCcw, Info, Check, Plus, Trash2, ArrowRight, Star
} from "lucide-react";
import confetti from "canvas-confetti";

export interface GangItem {
  id: string;
  name: string;
  widthInches: number;
  heightInches: number;
  qty: number;
  x: number;
  y: number;
  color: string;
  type: "text" | "logo" | "badge";
}

interface MyPrintWarriorStudioProps {
  onSpoolJob?: (jobData: {
    id: string;
    productName: string;
    specs: string;
    qty: number;
    totalAmount: number;
    kioskName?: string;
  }) => void;
}

export const MyPrintWarriorStudio: React.FC<MyPrintWarriorStudioProps> = ({
  onSpoolJob
}) => {
  // Transfer Technology Mode
  const [transferType, setTransferType] = useState<"dtf_textile" | "uv_dtf_hard">("dtf_textile");
  const [rollWidth, setRollWidth] = useState<24 | 12>(24); // 24" wide standard master roll
  const [sheetLengthInches, setSheetLengthInches] = useState<number>(36); // e.g. 24" x 36" (1 yard)
  const [whiteUnderbase, setWhiteUnderbase] = useState<"100_percent" | "halo_choke" | "spot_white">("halo_choke");
  const [peelType, setPeelType] = useState<"cold" | "hot">("cold");
  const [previewMode, setPreviewMode] = useState<"composite" | "white_mask" | "cmyk_only">("composite");

  // Gang Sheet Items State
  const [gangItems, setGangItems] = useState<GangItem[]>([
    { id: "item-1", name: "Warrior Chest Emblem", widthInches: 10, heightInches: 10, qty: 2, x: 1, y: 1, color: "#f59e0b", type: "logo" },
    { id: "item-2", name: "Sleeve Brand Wordmark", widthInches: 3.5, heightInches: 1.5, qty: 6, x: 12, y: 1, color: "#38bdf8", type: "text" },
    { id: "item-3", name: "Back Neck Tag (XS-XXL)", widthInches: 2.5, heightInches: 2.5, qty: 8, x: 12, y: 8, color: "#ec4899", type: "badge" },
    { id: "item-4", name: "Oversized Streetwear Graphic", widthInches: 12, heightInches: 14, qty: 1, x: 1, y: 14, color: "#10b981", type: "logo" }
  ]);

  // Selected preset fabric or hard substrate
  const [targetSubstrate, setTargetSubstrate] = useState<string>("100% Bio-Wash Combed Cotton (Apparel)");

  // Price Calculation formula based on linear meters / inches (MyPrintWarrior Delhi standards)
  // 24" wide roll at ~₹250-₹350 per linear foot (approx ₹25 per 100 sq inch)
  const totalSquareInches = rollWidth * sheetLengthInches;
  const ratePerSquareInch = transferType === "dtf_textile" ? 0.28 : 0.45; // UV DTF with 3D varnish is slightly premium
  const sheetBasePrice = Math.round(totalSquareInches * ratePerSquareInch);
  const gst = Math.round(sheetBasePrice * 0.18);
  const totalPayable = sheetBasePrice + gst;

  // Add Item to Gang Sheet
  const handleAddItem = (type: "logo" | "text" | "badge") => {
    const newItem: GangItem = {
      id: `item-${Date.now()}`,
      name: type === "logo" ? "Custom Brand Graphic" : type === "text" ? "Typography Slogan" : "Care Label Tag",
      widthInches: type === "logo" ? 8 : type === "text" ? 5 : 2.5,
      heightInches: type === "logo" ? 8 : type === "text" ? 2 : 2.5,
      qty: 1,
      x: Math.floor(Math.random() * 10) + 1,
      y: Math.floor(Math.random() * 15) + 1,
      color: type === "logo" ? "#a855f7" : type === "text" ? "#06b6d4" : "#f43f5e",
      type
    };
    setGangItems(prev => [...prev, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    setGangItems(prev => prev.filter(item => item.id !== id));
  };

  // Auto Nesting Simulation
  const handleAutoNest = () => {
    // Simple heuristic compaction
    let currentY = 1;
    let currentX = 1;
    let rowMaxHeight = 0;

    const nested = gangItems.map(item => {
      if (currentX + item.widthInches > rollWidth - 1) {
        currentX = 1;
        currentY += rowMaxHeight + 0.5;
        rowMaxHeight = 0;
      }
      const placed = { ...item, x: currentX, y: currentY };
      currentX += item.widthInches + 0.5;
      if (item.heightInches > rowMaxHeight) {
        rowMaxHeight = item.heightInches;
      }
      return placed;
    });

    setGangItems(nested);
    const requiredLength = Math.max(36, Math.ceil(currentY + rowMaxHeight + 2));
    setSheetLengthInches(requiredLength);
  };

  const handleSpoolDTFJob = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `MPW-${transferType === "dtf_textile" ? "DTF" : "UVDTF"}-${Math.floor(10000 + Math.random() * 90000)}`,
        productName: `MyPrintWarrior ${transferType === "dtf_textile" ? "Direct-to-Film (DTF) Textile" : "UV DTF 3D Varnish"} Gang Sheet`,
        specs: `${rollWidth}" × ${sheetLengthInches}" Roll (${gangItems.length} nested designs), White Underbase: ${whiteUnderbase.toUpperCase()}, Peel: ${peelType.toUpperCase()}, Cured TPU Powder`,
        qty: 1,
        totalAmount: totalPayable
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner: MyPrintWarrior Direct-to-Film (DTF) & UV DTF Powerhouse */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#1c0e0b] via-[#140b08] to-[#0a0504] border border-orange-500/40 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-400/40 text-orange-300 text-xs font-bold tracking-wide">
              <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              MYPRINTWARRIOR.COM STANDARDS • DIRECT-TO-FILM (DTF) &amp; UV DTF ROLL STUDIO
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Commercial DTF &amp; UV DTF Gang Sheet Transfer Engine
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              India's premier high-resolution Direct-to-Film (DTF) transfer studio. Build custom 24-inch master gang sheets with automated nesting, 100% opaque white ink choke underbase, and thermoset polyurethane hot-melt adhesive powder. Instant 160°C heat press transfers on 100% cotton, polyester, leather, caps, or peel-and-stick <span className="text-orange-400 font-semibold">UV DTF 3D embossed varnish transfers</span> for metal, glass, and acrylic!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSpoolDTFJob}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Zap className="w-4 h-4 fill-white" />
              Spool Gang Sheet to Production (₹{totalPayable})
            </button>
            <button
              onClick={handleAutoNest}
              className="px-4 py-3 rounded-xl bg-[#24120b] hover:bg-[#331a10] border border-orange-500/40 text-orange-300 font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
              Auto-Nest &amp; Compact
            </button>
          </div>
        </div>

        {/* Feature Badges Matrix */}
        <div className="mt-6 pt-5 border-t border-[#2d170e] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">24-Inch Master Roll</div>
              <div className="text-[11px] text-gray-400">580mm printable width</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">White Underbase Choke</div>
              <div className="text-[11px] text-gray-400">0.5pt bleed prevention</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Flame className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">50+ Wash Durability</div>
              <div className="text-[11px] text-gray-400">Elastic TPU powder cure</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Star className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">UV DTF 3D Varnish</div>
              <div className="text-[11px] text-gray-400">Peel-and-stick hard goods</div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Switchers: Technology Rail & Roll Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left 4 Columns: Specs & Gang List */}
        <div className="md:col-span-4 space-y-5">
          {/* Transfer Type Selector */}
          <div className="p-5 rounded-2xl bg-[#0f0806] border border-[#2d180f] shadow-xl space-y-4">
            <h3 className="text-xs font-extrabold uppercase text-orange-400 tracking-wider">
              1. Transfer Technology Rail
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setTransferType("dtf_textile")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  transferType === "dtf_textile"
                    ? "bg-orange-500/20 border-orange-400 text-orange-200 shadow-md font-bold"
                    : "bg-[#170c08] border-[#29140b] text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span>Textile DTF</span>
                </div>
                <div className="text-[10px] text-gray-400 font-normal">
                  Cotton, Poly, Hoodies, Tees, Caps (160°C Heat Press)
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTransferType("uv_dtf_hard")}
                className={`p-3 rounded-xl border text-left transition-all ${
                  transferType === "uv_dtf_hard"
                    ? "bg-orange-500/20 border-orange-400 text-orange-200 shadow-md font-bold"
                    : "bg-[#170c08] border-[#29140b] text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>UV DTF 3D</span>
                </div>
                <div className="text-[10px] text-gray-400 font-normal">
                  Glass, Metal, Acrylic, Mugs, Wood (Peel &amp; Stick, No Heat)
                </div>
              </button>
            </div>

            {/* Roll Dimensions */}
            <div className="space-y-3 pt-2 text-xs">
              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Master Roll Width</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRollWidth(24)}
                    className={`py-2 px-3 rounded-xl border font-bold text-center ${
                      rollWidth === 24 ? "bg-orange-600 text-white border-orange-400" : "bg-[#170c08] border-[#29140b] text-gray-400"
                    }`}
                  >
                    24-Inch Standard (580mm)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRollWidth(12)}
                    className={`py-2 px-3 rounded-xl border font-bold text-center ${
                      rollWidth === 12 ? "bg-orange-600 text-white border-orange-400" : "bg-[#170c08] border-[#29140b] text-gray-400"
                    }`}
                  >
                    12-Inch Compact (290mm)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 flex items-center justify-between">
                  <span>Gang Sheet Length</span>
                  <span className="text-orange-400 font-mono font-bold">{sheetLengthInches} Inches ({(sheetLengthInches / 36).toFixed(1)} Yards)</span>
                </label>
                <input
                  type="range"
                  min="12"
                  max="120"
                  step="6"
                  value={sheetLengthInches}
                  onChange={e => setSheetLengthInches(parseInt(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">Target Garment / Surface</label>
                <select
                  value={targetSubstrate}
                  onChange={e => setTargetSubstrate(e.target.value)}
                  className="w-full px-3 py-2 bg-[#170c08] border border-[#29140b] rounded-xl text-white text-xs focus:outline-none focus:border-orange-400"
                >
                  <option value="100% Bio-Wash Combed Cotton (Apparel)">100% Bio-Wash Combed Cotton (T-Shirts / Hoodies)</option>
                  <option value="Polyester Dry-Fit Activewear (Jerseys)">Polyester Dry-Fit Activewear (Jerseys / Sportswear)</option>
                  <option value="Denim & Heavy Canvas Tote Bags">Denim &amp; Heavy Canvas Tote Bags</option>
                  <option value="Nylon Windbreakers & Caps">Nylon Windbreakers &amp; Caps</option>
                  <option value="Stainless Steel Flasks & Tumblers (UV DTF)">Stainless Steel Flasks &amp; Tumblers (UV DTF)</option>
                  <option value="Glassware & Cast Acrylic Panels (UV DTF)">Glassware &amp; Cast Acrylic Panels (UV DTF)</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">White Underbase Choke</label>
                <select
                  value={whiteUnderbase}
                  onChange={e => setWhiteUnderbase(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#170c08] border border-[#29140b] rounded-xl text-white text-xs focus:outline-none focus:border-orange-400"
                >
                  <option value="halo_choke">0.5pt Underbase Choke (Recommended • Zero Bleed)</option>
                  <option value="100_percent">100% Solid Opaque White Base (For Jet Black Fabrics)</option>
                  <option value="spot_white">Spot White Only (Highlights &amp; Vector Emblems)</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 font-semibold mb-1 block">PET Film Release Technique</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPeelType("cold")}
                    className={`py-1.5 px-3 rounded-lg border font-semibold ${
                      peelType === "cold" ? "bg-cyan-500/20 border-cyan-400 text-cyan-300" : "bg-[#170c08] border-[#29140b] text-gray-400"
                    }`}
                  >
                    Cold Peel (Ultra-Smooth)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPeelType("hot")}
                    className={`py-1.5 px-3 rounded-lg border font-semibold ${
                      peelType === "hot" ? "bg-orange-500/20 border-orange-400 text-orange-300" : "bg-[#170c08] border-[#29140b] text-gray-400"
                    }`}
                  >
                    Instant Hot Peel (Fast)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Gang Sheet Item Controls */}
          <div className="p-5 rounded-2xl bg-[#0f0806] border border-[#2d180f] shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold uppercase text-orange-400 tracking-wider">
                Gang Items ({gangItems.length})
              </h3>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleAddItem("logo")}
                  className="px-2 py-1 rounded bg-[#1e0f0a] hover:bg-orange-600 hover:text-white border border-orange-500/40 text-orange-300 text-[10px] font-bold flex items-center gap-0.5"
                >
                  <Plus className="w-3 h-3" /> Logo
                </button>
                <button
                  onClick={() => handleAddItem("text")}
                  className="px-2 py-1 rounded bg-[#1e0f0a] hover:bg-orange-600 hover:text-white border border-orange-500/40 text-orange-300 text-[10px] font-bold flex items-center gap-0.5"
                >
                  <Plus className="w-3 h-3" /> Text
                </button>
              </div>
            </div>

            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {gangItems.map(item => (
                <div
                  key={item.id}
                  className="p-2.5 rounded-xl bg-[#170c08] border border-[#2c140a] flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      {item.name}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {item.widthInches}" × {item.heightInches}" • Qty: {item.qty}
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="p-1 rounded text-red-400 hover:bg-red-500/20"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 8 Columns: Live Visual 24" Gang Roll Canvas & Pricing Slab */}
        <div className="md:col-span-8 space-y-5">
          <div className="p-6 rounded-2xl bg-[#0f0806] border border-orange-500/40 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#2b160e]">
              <div>
                <span className="text-[10px] font-mono text-orange-400 uppercase tracking-wider font-bold">
                  Live Roll Visualizer ({rollWidth}" W × {sheetLengthInches}" L)
                </span>
                <h3 className="text-base font-extrabold text-white">
                  MyPrintWarrior High-Precision Gang Canvas
                </h3>
              </div>

              {/* View Mode Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-gray-400">Layer:</span>
                <div className="inline-flex rounded-lg bg-[#1a0e08] p-0.5 border border-[#2b170e]">
                  <button
                    onClick={() => setPreviewMode("composite")}
                    className={`px-2.5 py-1 rounded font-medium text-[11px] ${
                      previewMode === "composite" ? "bg-orange-500 text-white font-bold" : "text-gray-400"
                    }`}
                  >
                    Full Composite
                  </button>
                  <button
                    onClick={() => setPreviewMode("white_mask")}
                    className={`px-2.5 py-1 rounded font-medium text-[11px] ${
                      previewMode === "white_mask" ? "bg-orange-500 text-white font-bold" : "text-gray-400"
                    }`}
                  >
                    White Mask
                  </button>
                  <button
                    onClick={() => setPreviewMode("cmyk_only")}
                    className={`px-2.5 py-1 rounded font-medium text-[11px] ${
                      previewMode === "cmyk_only" ? "bg-orange-500 text-white font-bold" : "text-gray-400"
                    }`}
                  >
                    CMYK Only
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Master Gang Sheet Roll Visual */}
            <div className="p-4 rounded-xl bg-[#050302] border border-[#26130b] overflow-x-auto text-center">
              <div
                className="relative bg-gradient-to-b from-[#171717] to-[#0c0c0c] border-2 border-dashed border-orange-500/50 rounded-lg mx-auto shadow-2xl overflow-hidden"
                style={{
                  width: `${rollWidth * 20}px`,
                  minHeight: `${Math.min(500, sheetLengthInches * 10)}px`,
                  backgroundImage: previewMode === "white_mask" ? "none" : "radial-gradient(#262626 1px, transparent 1px)",
                  backgroundSize: "16px 16px"
                }}
              >
                {/* Roll Rulers / Guides */}
                <div className="absolute top-1 left-2 text-[9px] font-mono text-orange-400/70 pointer-events-none">
                  0" Width Guide (PET Film Carrier)
                </div>
                <div className="absolute top-1 right-2 text-[9px] font-mono text-orange-400/70 pointer-events-none">
                  {rollWidth}" Max Printable Edge
                </div>

                {/* Render Gang Items */}
                {gangItems.map(item => {
                  const leftPx = item.x * 18;
                  const topPx = item.y * 10;
                  const widthPx = item.widthInches * 18;
                  const heightPx = item.heightInches * 10;

                  return (
                    <div
                      key={item.id}
                      style={{
                        left: `${leftPx}px`,
                        top: `${topPx}px`,
                        width: `${widthPx}px`,
                        height: `${heightPx}px`,
                        backgroundColor:
                          previewMode === "white_mask"
                            ? "#ffffff"
                            : previewMode === "cmyk_only"
                            ? item.color
                            : item.color
                      }}
                      className="absolute rounded-lg border border-white/30 shadow-md p-1.5 flex flex-col justify-between text-left select-none group cursor-move hover:ring-2 hover:ring-orange-400 transition-all"
                    >
                      <div className="text-[9px] font-mono font-bold text-gray-900 bg-white/80 px-1 py-0.5 rounded truncate">
                        {item.name}
                      </div>
                      <div className="text-[8px] font-mono text-white/90 drop-shadow">
                        {item.widthInches}" × {item.heightInches}"
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-[11px] text-gray-400 mt-2 font-mono">
                Total Printable Area: <strong className="text-white">{rollWidth}" × {sheetLengthInches}"</strong> ({totalSquareInches} sq. inches) • 100% Zero Margins Wastage
              </div>
            </div>

            {/* Application Heat Press Instruction Guide */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs p-3.5 rounded-xl bg-[#140a06] border border-[#2b140b]">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Press Temp</span>
                <span className="font-extrabold text-orange-400 text-sm">160°C (320°F)</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Dwell Time</span>
                <span className="font-extrabold text-white text-sm">15 Seconds</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Pneumatic Pressure</span>
                <span className="font-extrabold text-white text-sm">Medium (5–6 Bar)</span>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Release Peel</span>
                <span className="font-extrabold text-cyan-300 text-sm">{peelType === "cold" ? "Cold Peel" : "Hot Peel"}</span>
              </div>
            </div>

            {/* Pricing Summary & Checkout Bar */}
            <div className="p-4 rounded-xl bg-[#090403] border border-[#241008] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">Master Sheet Total:</span>
                  <span className="font-mono text-xl font-extrabold text-orange-300">₹{totalPayable.toFixed(2)}</span>
                  <span className="text-[10px] text-gray-400">(Incl. 18% GST)</span>
                </div>
                <div className="text-[11px] text-emerald-400 font-semibold">
                  Saves ~62% vs single garment printing • Ready for instant counter pickup or press transfer
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSpoolDTFJob}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-orange-500/20 flex items-center gap-1.5 transition-all"
                >
                  <Flame className="w-4 h-4 fill-white" />
                  Spool DTF Gang Sheet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
