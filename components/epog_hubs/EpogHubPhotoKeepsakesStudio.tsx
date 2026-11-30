import React, { useState } from "react";
import {
  Camera, Image as ImageIcon, Sparkles, Sliders, CheckCircle2,
  Maximize2, RotateCcw, Palette, Printer, ShieldCheck, Download,
  Upload, Eye, Star, Heart, Flame, RefreshCw
} from "lucide-react";
import confetti from "canvas-confetti";

export type PhotoProductType = "acrylic_panel" | "canvas_wrap" | "photobook" | "wood_plaque" | "magic_mug";

export interface PhotoProductConfig {
  id: PhotoProductType;
  title: string;
  tagline: string;
  defaultSize: string;
  availableSizes: string[];
  basePrice: number;
  specs: string;
}

export const PHOTO_PRODUCTS: Record<PhotoProductType, PhotoProductConfig> = {
  acrylic_panel: {
    id: "acrylic_panel",
    title: "Frameless Acrylic Floating Photo Panel",
    tagline: "5mm Cast Acrylic • Diamond Polished Edge • 4 Chrome Standoffs",
    defaultSize: "12\" x 8\" (A4 Wall Floating)",
    availableSizes: ["8\" x 6\" Desktop", "12\" x 8\" Wall Floating", "16\" x 12\" Statement", "24\" x 18\" Gallery Master"],
    basePrice: 799,
    specs: "Ultra-vibrant direct reverse UV print with opaque white backing. Glass-like 3D depth with zero fading."
  },
  canvas_wrap: {
    id: "canvas_wrap",
    title: "Stretched Canvas Gallery Wrap",
    tagline: "380 GSM Textured Cotton Canvas • 1.5\" Kiln-Dried Pinewood Frame",
    defaultSize: "16\" x 12\" (Gallery Wrap)",
    availableSizes: ["12\" x 8\" Compact", "16\" x 12\" Gallery Wrap", "20\" x 16\" Living Room", "30\" x 20\" Panorama"],
    basePrice: 650,
    specs: "Museum-grade fine art canvas hand-stretched over solid wooden stretcher bars with protective satin UV coat."
  },
  photobook: {
    id: "photobook",
    title: "Lay-Flat Hardcover Photo Book",
    tagline: "250 GSM Lustre Photo Paper • 180° Seamless Panoramic Spreads",
    defaultSize: "8\" x 8\" Square (20 Pages)",
    availableSizes: ["8\" x 8\" Square (20 Pages)", "11\" x 8.5\" Landscape (30 Pages)", "12\" x 12\" Royal Album (40 Pages)"],
    basePrice: 999,
    specs: "Zero gutter loss lay-flat binding allowing seamless full-bleed panoramic photos across left and right pages."
  },
  wood_plaque: {
    id: "wood_plaque",
    title: "Laser Engraved Beechwood Photo Plaque",
    tagline: "Natural Solid German Beechwood • High-Contrast Laser Relief Burn",
    defaultSize: "7\" x 5\" Desktop Easel",
    availableSizes: ["6\" x 4\" Petite", "7\" x 5\" Desktop Easel", "9\" x 7\" Executive Plaque", "12\" x 9\" Wall Plaque"],
    basePrice: 549,
    specs: "Permanent high-precision laser etching with natural wood grain showing through. Includes brass desktop stand."
  },
  magic_mug: {
    id: "magic_mug",
    title: "Magic Heat-Activated Color Changing Mug",
    tagline: "11 Oz Ceramic • Heat Activated Thermochromic Reveal",
    defaultSize: "11 Oz (325 ml)",
    availableSizes: ["11 Oz Standard", "15 Oz Jumbo", "11 Oz Heart Handle"],
    basePrice: 299,
    specs: "Matte black ceramic at room temperature. Pour hot tea/coffee to instantly reveal your personalized full-color photo."
  }
};

export interface EpogHubPhotoKeepsakesStudioProps {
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

export function EpogHubPhotoKeepsakesStudio({
  onSpoolJob,
  selectedStoreName = "ePOG Hub Koramangala Hub"
}: EpogHubPhotoKeepsakesStudioProps) {
  const [selectedProduct, setSelectedProduct] = useState<PhotoProductType>("acrylic_panel");
  const [selectedSize, setSelectedSize] = useState<string>(PHOTO_PRODUCTS.acrylic_panel.defaultSize);
  const [activeFilter, setActiveFilter] = useState<"vibrant" | "natural" | "bw" | "sepia">("vibrant");
  const [mugTemperature, setMugTemperature] = useState<"cold" | "hot">("hot");
  const [customCaption, setCustomCaption] = useState<string>("CELEBRATING MEMORIES • 2026");
  const [samplePhoto, setSamplePhoto] = useState<string>(
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
  );
  const [qty, setQty] = useState<number>(1);

  const product = PHOTO_PRODUCTS[selectedProduct];

  // Dynamic Size Price Multiplier
  const sizeMultiplier =
    selectedSize.includes("Gallery Master") || selectedSize.includes("Panorama") || selectedSize.includes("Royal")
      ? 2.2
      : selectedSize.includes("Statement") || selectedSize.includes("Living Room") || selectedSize.includes("Landscape")
      ? 1.5
      : 1.0;

  const unitPrice = Math.round(product.basePrice * sizeMultiplier);
  const totalPrice = unitPrice * qty;

  const filterStyles: Record<string, string> = {
    vibrant: "contrast-110 saturate-125 brightness-105",
    natural: "contrast-100 saturate-100",
    bw: "grayscale contrast-125",
    sepia: "sepia contrast-110 saturate-85"
  };

  const handleSpoolPhotoOrder = () => {
    const jobId = `PHOTO-${Math.floor(1000 + Math.random() * 9000)}`;
    if (onSpoolJob) {
      onSpoolJob({
        id: jobId,
        source: "ePOG Hub Photo Keepsakes Studio",
        file: `${product.title} (${selectedSize})`,
        pages: 1,
        copies: qty,
        color: "High-Gamut 12-Color Photo RIP",
        type: product.title,
        status: "High-Res RIP Spooled",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
    }
    confetti({ particleCount: 45, spread: 70 });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c132f] via-[#09102b] to-[#060a1d] border border-[#202e64] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold mb-2">
              <Camera className="w-3.5 h-3.5" />
              <span>ePOG Hub Photo Decor & Premium Keepsakes Studio</span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              Frameless Acrylic, Canvas Gallery Wraps & Magic Photo Gifts
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl mt-1">
              Transform high-resolution family portraits, vacation moments, and fine art photography into gallery-grade home decor.
              Direct UV flatbed printing, precision laser relief etching, and same-day in-store collection at {selectedStoreName}.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#091230] border border-cyan-500/40 text-xs space-y-1">
            <div className="text-gray-400 font-mono text-[10px]">COLOR CALIBRATION:</div>
            <div className="font-black text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>12-Color Lucia PRO Inks</span>
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold">100-Year Anti-Fade Guarantee</div>
          </div>
        </div>
      </div>

      {/* Product Selection Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {(Object.keys(PHOTO_PRODUCTS) as PhotoProductType[]).map(key => {
          const item = PHOTO_PRODUCTS[key];
          const isSelected = selectedProduct === key;
          return (
            <button
              key={key}
              onClick={() => {
                setSelectedProduct(key);
                setSelectedSize(item.defaultSize);
              }}
              className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                isSelected
                  ? "bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/15"
                  : "bg-[#080d24] border-[#1b2652] text-gray-300 hover:border-gray-600"
              }`}
            >
              <div>
                <div className="text-xs font-black text-white">{item.title}</div>
                <div className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">{item.tagline}</div>
              </div>
              <div className="mt-2 text-[11px] font-mono font-bold text-emerald-400">
                ₹{item.basePrice}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Visual Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Interactive 3D Mockup Stage */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-2xl bg-[#070b1a] border border-[#1e2a56] shadow-xl relative min-h-[420px] flex flex-col justify-between">
            {/* Top Toolbar */}
            <div className="flex items-center justify-between pb-3 border-b border-[#151f42]">
              <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>REAL-TIME 3D LIGHTING & MATERIAL SIMULATION</span>
              </span>

              {/* Special Toggle for Magic Mug */}
              {selectedProduct === "magic_mug" && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-gray-400 font-semibold">Liquid State:</span>
                  <button
                    onClick={() => setMugTemperature(prev => (prev === "cold" ? "hot" : "cold"))}
                    className={`px-3 py-1 rounded-lg text-xs font-bold font-mono transition flex items-center gap-1 ${
                      mugTemperature === "hot"
                        ? "bg-orange-500/20 border border-orange-400 text-orange-300"
                        : "bg-blue-500/20 border border-blue-400 text-blue-300"
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>{mugTemperature === "hot" ? "HOT TEA (PHOTO REVEALED)" : "COLD (BLACK MASKED)"}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Central Stage rendering corresponding product */}
            <div className="py-8 flex items-center justify-center">
              {/* 1. ACRYLIC FLOATING PANEL */}
              {selectedProduct === "acrylic_panel" && (
                <div className="relative group">
                  {/* Chrome Wall Standoffs (4 corners) */}
                  <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 shadow-xl border border-white z-20" />
                  <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 shadow-xl border border-white z-20" />
                  <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 shadow-xl border border-white z-20" />
                  <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 shadow-xl border border-white z-20" />

                  {/* 5mm Acrylic Glass with Depth Refraction */}
                  <div className="w-80 h-56 rounded-lg overflow-hidden relative shadow-[0_25px_50px_rgba(0,0,0,0.8)] border border-white/40 ring-4 ring-white/10 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={samplePhoto}
                      alt="Uploaded Portrait"
                      className={`w-full h-full object-cover ${filterStyles[activeFilter]}`}
                    />
                    {/* Glass Surface Specular Reflection */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2 right-3 text-[9px] font-mono text-white/80 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                      {customCaption}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. CANVAS WRAP */}
              {selectedProduct === "canvas_wrap" && (
                <div className="relative group">
                  {/* Stretched 1.5 inch 3D Side Shadow */}
                  <div className="w-80 h-56 rounded bg-slate-900 overflow-hidden relative shadow-[15px_25px_40px_rgba(0,0,0,0.9)] border-4 border-amber-900/30 group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={samplePhoto}
                      alt="Canvas Print"
                      className={`w-full h-full object-cover filter contrast-105 ${filterStyles[activeFilter]}`}
                    />
                    {/* Canvas Texture Overlay Simulation */}
                    <div
                      className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
                      style={{
                        backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                        backgroundSize: "4px 4px"
                      }}
                    />
                    <div className="absolute bottom-2 left-2 text-[9px] font-serif text-white/90 bg-black/50 px-2 py-0.5 rounded">
                      {customCaption}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. PHOTOBOOK */}
              {selectedProduct === "photobook" && (
                <div className="relative group flex items-center justify-center">
                  <div className="w-96 h-60 rounded-lg bg-white shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-2 border border-gray-400 flex overflow-hidden">
                    {/* Left Page */}
                    <div className="w-1/2 h-full p-2 border-r border-gray-300 flex flex-col justify-between">
                      <img
                        src={samplePhoto}
                        alt="Left spread"
                        className={`w-full h-40 object-cover rounded ${filterStyles[activeFilter]}`}
                      />
                      <div className="text-[8px] font-mono text-gray-500 text-center">Page 12</div>
                    </div>
                    {/* Right Page */}
                    <div className="w-1/2 h-full p-2 flex flex-col justify-between">
                      <div className="text-center my-auto px-2">
                        <div className="text-xs font-serif font-black text-slate-800">{customCaption}</div>
                        <div className="text-[8px] text-gray-500 font-mono mt-1">Lay-Flat Panoramic Spread (250 GSM Lustre)</div>
                      </div>
                      <div className="text-[8px] font-mono text-gray-500 text-center">Page 13</div>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. WOODEN PLAQUE */}
              {selectedProduct === "wood_plaque" && (
                <div className="relative group">
                  <div className="w-72 h-52 rounded-xl bg-[#c49257] border-4 border-[#946938] shadow-2xl p-4 flex flex-col justify-between text-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    {/* Natural Wood Grain Simulation */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900 via-amber-800 to-amber-950 pointer-events-none" />

                    <div className="relative z-10 mx-auto w-32 h-32 rounded-lg overflow-hidden border-2 border-[#5c3c1e] shadow-inner">
                      <img
                        src={samplePhoto}
                        alt="Wood relief"
                        className="w-full h-full object-cover filter grayscale contrast-200 brightness-90 mix-blend-multiply"
                      />
                    </div>

                    <div className="relative z-10 mt-2 font-serif font-black text-xs text-[#40230e] tracking-wider uppercase">
                      {customCaption}
                    </div>
                  </div>
                </div>
              )}

              {/* 5. MAGIC MUG */}
              {selectedProduct === "magic_mug" && (
                <div className="relative flex items-center justify-center">
                  <div
                    className={`w-44 h-52 rounded-2xl border-4 shadow-2xl relative flex items-center justify-center overflow-hidden transition-all duration-700 ${
                      mugTemperature === "hot"
                        ? "bg-white border-gray-300"
                        : "bg-slate-950 border-slate-800"
                    }`}
                  >
                    {/* Mug Handle */}
                    <div className="absolute -right-6 top-10 w-9 h-28 rounded-r-full border-8 border-gray-300 bg-transparent shadow-xl pointer-events-none" />

                    {/* Photo printed surface */}
                    {mugTemperature === "hot" ? (
                      <div className="w-36 h-40 rounded overflow-hidden shadow-inner animate-fadeIn">
                        <img
                          src={samplePhoto}
                          alt="Revealed photo"
                          className={`w-full h-full object-cover ${filterStyles[activeFilter]}`}
                        />
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <div className="w-8 h-8 rounded-full bg-slate-800 text-gray-400 mx-auto mb-2 flex items-center justify-center">
                          <Flame className="w-4 h-4" />
                        </div>
                        <div className="text-[10px] font-mono text-gray-400 uppercase">
                          Thermochromic Solid Black State
                        </div>
                        <div className="text-[9px] text-gray-500 mt-1">Pour Hot Coffee to Reveal</div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Caption Input */}
            <div className="pt-3 border-t border-[#151f42] flex items-center gap-2">
              <span className="text-[11px] font-semibold text-gray-400 whitespace-nowrap">Laser / Print Caption:</span>
              <input
                type="text"
                value={customCaption}
                onChange={e => setCustomCaption(e.target.value)}
                placeholder="Enter personalized caption or date..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#040714] border border-[#1e2a56] text-xs text-cyan-300 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Right 5 Columns: Filters, Sizes & Checkout */}
        <div className="lg:col-span-5 space-y-5">
          {/* Controls Card */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4 text-xs">
            {/* Dimensions / Sizes */}
            <div>
              <label className="block text-gray-400 mb-1 font-semibold">Select Display Size:</label>
              <select
                value={selectedSize}
                onChange={e => setSelectedSize(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-cyan-300 font-semibold"
              >
                {product.availableSizes.map(s => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Artistic Tone / Color Filter */}
            <div>
              <label className="block text-gray-400 mb-1 font-semibold">Photo Tone Profile:</label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: "vibrant", label: "Vibrant" },
                  { id: "natural", label: "Natural" },
                  { id: "bw", label: "Mono B&W" },
                  { id: "sepia", label: "Warm Sepia" }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFilter(f.id as any)}
                    className={`py-1.5 rounded-lg border text-center font-bold transition text-xs ${
                      activeFilter === f.id
                        ? "bg-cyan-500/20 border-cyan-400 text-white"
                        : "bg-[#070b1c] border-[#1d2b5e] text-gray-400"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Alternative Photo URL */}
            <div>
              <label className="block text-gray-400 mb-1 font-semibold">Custom Photo Asset URL:</label>
              <input
                type="text"
                value={samplePhoto}
                onChange={e => setSamplePhoto(e.target.value)}
                placeholder="Paste high-res image URL or drop file"
                className="w-full px-3 py-1.5 rounded-lg bg-[#070b1c] border border-[#22336d] text-gray-300 font-mono text-[11px]"
              />
            </div>

            {/* Specifications summary */}
            <div className="p-3 rounded-xl bg-[#070b1c] border border-[#192654] text-[11px] text-gray-300 space-y-1">
              <div className="font-bold text-white">{product.title} Specifications:</div>
              <p className="text-gray-400 leading-relaxed">{product.specs}</p>
            </div>
          </div>

          {/* Pricing & Checkout Card */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
              <span className="font-bold text-white text-sm">Fine Art Print Quotation</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                MUSEUM ARCHIVAL
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-300 font-semibold">Quantity:</span>
              <div className="flex gap-2">
                {[1, 2, 4, 8].map(n => (
                  <button
                    key={n}
                    onClick={() => setQty(n)}
                    className={`px-3 py-1 rounded-lg font-mono font-bold transition ${
                      qty === n ? "bg-cyan-500 text-black" : "bg-[#070b1a] border border-[#1e2a56] text-gray-300"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 text-xs font-mono text-gray-300 border-t border-[#162148] pt-3">
              <div className="flex justify-between">
                <span>Unit Rate ({selectedSize}):</span>
                <span>₹{unitPrice}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Pickup At {selectedStoreName}:</span>
                <span className="text-emerald-400 font-bold">₹0 (FREE)</span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="p-3.5 rounded-xl bg-[#070b1a] border border-[#1e2a56] flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-400 font-mono">TOTAL PRICE:</div>
                <div className="text-2xl font-black text-emerald-400 font-mono">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="text-right text-[11px] text-cyan-300 font-semibold">
                <div>Ready in 2 Hours</div>
                <div className="text-[10px] text-gray-400">Store Counter Collection</div>
              </div>
            </div>

            {/* Spool Button */}
            <button
              onClick={handleSpoolPhotoOrder}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition"
            >
              <Camera className="w-4 h-4" />
              <span>Spool Fine Art Keepsake to {selectedStoreName}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
