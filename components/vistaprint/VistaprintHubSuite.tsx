import React, { useState } from "react";
import {
  CreditCard, ShieldCheck, FileCheck, Landmark, Printer,
  Sparkles, Coffee, Shirt, FileText, Stamp, Flag, Package,
  Layers, Download, CheckCircle2, ChevronRight, Award, Zap
} from "lucide-react";
import confetti from "canvas-confetti";
import { VistaprintDesignStudio } from "./VistaprintDesignStudio";
import { VistaprintPreflightInspector } from "./VistaprintPreflightInspector";
import { VistaprintCorporateGstDesk } from "./VistaprintCorporateGstDesk";

export interface VistaprintHubSuiteProps {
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
  onClose?: () => void;
}

export const VistaprintHubSuite: React.FC<VistaprintHubSuiteProps> = ({
  onSpoolJob,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"studio" | "preflight" | "corporate_gst" | "catalog">("studio");
  const [activeCatalogCategory, setActiveCatalogCategory] = useState("all");

  const CATALOG_PRODUCTS = [
    {
      id: "std_cards",
      title: "Standard Visiting Cards",
      cat: "cards",
      icon: CreditCard,
      price: "From ₹199 (100 pcs)",
      spec: "350 GSM Matte / Glossy • 3.5\" x 2.0\"",
      desc: "India's highest selling business cards with crisp high-definition printing.",
    },
    {
      id: "velvet_cards",
      title: "Velvet Touch Soft-Feel Cards",
      cat: "cards",
      icon: CreditCard,
      price: "From ₹349 (100 pcs)",
      spec: "400 GSM Ultra-thick • Suede Touch",
      desc: "Silky soft velvet lamination that feels distinctively luxurious in hand.",
    },
    {
      id: "gold_foil_cards",
      title: "Metallic Raised Gold Foil",
      cat: "cards",
      icon: Sparkles,
      price: "From ₹499 (100 pcs)",
      spec: "350 GSM Matte + 24K Gold Stamping",
      desc: "Reflective embossed foil on logo and typography for executive prestige.",
    },
    {
      id: "letterheads",
      title: "Executive Bond Letterheads",
      cat: "stationery",
      icon: FileText,
      price: "From ₹399 (100 sheets)",
      spec: "100 GSM Executive Bond • A4 Format",
      desc: "Laser and inkjet compatible smooth texture with crisp official branding.",
    },
    {
      id: "rubber_stamps",
      title: "Self-Inking Pre-Inked Stamps",
      cat: "stationery",
      icon: Stamp,
      price: "From ₹249 (Each)",
      spec: "Colop/Trodat style • 10,000+ clean impressions",
      desc: "Leak-proof pre-inked round, rectangular, and dater stamps in blue, red, black.",
    },
    {
      id: "polo_tshirts",
      title: "Custom Embroidered Polo T-Shirts",
      cat: "apparel",
      icon: Shirt,
      price: "From ₹449 (Each)",
      spec: "100% Bio-Wash Combed Cotton • 240 GSM",
      desc: "Premium pique knit polo with high-density direct embroidery on chest.",
    },
    {
      id: "ceramic_mugs",
      title: "Custom Ceramic Coffee Mugs",
      cat: "gifts",
      icon: Coffee,
      price: "From ₹189 (Each)",
      spec: "11 oz AAA-grade Ceramic • Microwave Safe",
      desc: "Vivid 360° photo wrap print that never fades across 500+ dishwash cycles.",
    },
    {
      id: "rollup_standee",
      title: "Roll-up Banner Standees",
      cat: "signage",
      icon: Flag,
      price: "From ₹1,299 (Each)",
      spec: "6 x 3 ft • Aluminium Base + Padded Bag",
      desc: "Heavy-duty star flex banner with retractable spring roller for conferences.",
    },
    {
      id: "diecut_stickers",
      title: "Die-cut Waterproof Labels",
      cat: "packaging",
      icon: Package,
      price: "From ₹299 (100 pcs)",
      spec: "Vinyl Gloss / Matte • 100% Waterproof",
      desc: "Custom contoured sticker labels for product packaging, jars, and bottles.",
    },
  ];

  const filteredCatalog = activeCatalogCategory === "all"
    ? CATALOG_PRODUCTS
    : CATALOG_PRODUCTS.filter(p => p.cat === activeCatalogCategory);

  return (
    <div className="space-y-6 text-slate-100">
      {/* VISTAPRINT MASTER BRAND HEADER */}
      <div className="bg-gradient-to-r from-[#070b22] via-[#0d163d] to-[#0a1236] border-2 border-cyan-500/40 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-bold tracking-wider mb-2">
              <Zap size={14} className="text-cyan-400 animate-pulse" />
              <span>VISTAPRINT.IN CLOUD PRINT ARCHITECTURE</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Vistaprint India • Commercial Print & Merch Suite
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mt-1 leading-relaxed">
              Full-spectrum print-on-demand platform: WYSIWYG 2D/3D Design Studio, Pre-Flight ISO 12647-2 Quality Inspector, B2B GST Invoicing, and ePOG universal hardware spooler.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-[#050818] border border-[#1e2a58] rounded-2xl p-3 text-center">
              <div className="text-[10px] font-mono text-gray-400">SATISFACTION</div>
              <div className="text-sm font-black text-emerald-400">100% Guaranteed</div>
            </div>

            <div className="bg-[#050818] border border-[#1e2a58] rounded-2xl p-3 text-center">
              <div className="text-[10px] font-mono text-gray-400">COVERAGE</div>
              <div className="text-sm font-black text-cyan-300">19,000+ Pincodes</div>
            </div>
          </div>
        </div>

        {/* 4 PRIMARY NAVIGATION TABS */}
        <div className="flex rounded-2xl p-1 bg-[#060a1d] border border-[#1c2754] mt-6 text-xs font-bold flex-wrap gap-1">
          <button
            onClick={() => setActiveTab("studio")}
            className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === "studio"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/25"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <CreditCard size={15} />
            <span>Interactive Design Studio</span>
          </button>

          <button
            onClick={() => setActiveTab("preflight")}
            className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === "preflight"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/25"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FileCheck size={15} />
            <span>Pre-Flight Quality AI</span>
          </button>

          <button
            onClick={() => setActiveTab("corporate_gst")}
            className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === "corporate_gst"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/25"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Landmark size={15} />
            <span>Corporate B2B & GST Desk</span>
          </button>

          <button
            onClick={() => setActiveTab("catalog")}
            className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
              activeTab === "catalog"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/25"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Package size={15} />
            <span>All-Products Catalog</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: INTERACTIVE DESIGN STUDIO                                          */}
      {/* ========================================================================= */}
      {activeTab === "studio" && (
        <VistaprintDesignStudio
          onSpoolJob={onSpoolJob}
          onOpenPreflight={() => setActiveTab("preflight")}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB 2: PRE-FLIGHT PRESS QUALITY INSPECTOR                                 */}
      {/* ========================================================================= */}
      {activeTab === "preflight" && (
        <VistaprintPreflightInspector
          onApproveForPress={() => {
            confetti({ particleCount: 60, spread: 70 });
            alert("Preflight validation complete! Job dispatched to commercial queue.");
          }}
          onSpoolJob={onSpoolJob}
        />
      )}

      {/* ========================================================================= */}
      {/* TAB 3: CORPORATE B2B & GST INVOICING DESK                                 */}
      {/* ========================================================================= */}
      {activeTab === "corporate_gst" && (
        <VistaprintCorporateGstDesk onSpoolJob={onSpoolJob} />
      )}

      {/* ========================================================================= */}
      {/* TAB 4: ALL-PRODUCTS INTERACTIVE CATALOG                                   */}
      {/* ========================================================================= */}
      {activeTab === "catalog" && (
        <div className="space-y-4 animate-fadeIn">
          {/* CATEGORY FILTER PILLS */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold no-scrollbar">
            {[
              { id: "all", label: "All Vistaprint Products" },
              { id: "cards", label: "Visiting Cards" },
              { id: "stationery", label: "Letterheads & Stamps" },
              { id: "apparel", label: "Custom Apparel" },
              { id: "gifts", label: "Coffee Mugs & Gifts" },
              { id: "signage", label: "Standees & Signage" },
              { id: "packaging", label: "Labels & Packaging" },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCatalogCategory(c.id)}
                className={`px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all ${
                  activeCatalogCategory === c.id
                    ? "bg-cyan-400 text-black font-black border-cyan-400 shadow-md"
                    : "bg-[#0c1230] text-gray-400 border-[#1e2a56] hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* PRODUCT CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCatalog.map((prod) => {
              const IconComp = prod.icon;
              return (
                <div
                  key={prod.id}
                  className="bg-[#0c1230] border border-[#232d5c] hover:border-cyan-400/60 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComp size={20} />
                      </div>
                      <span className="text-xs font-bold font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                        {prod.price}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {prod.title}
                    </h3>
                    <div className="text-[10.5px] font-mono text-gray-400 mt-0.5">{prod.spec}</div>
                    <p className="text-xs text-gray-300 mt-2 leading-relaxed">{prod.desc}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#1a2350] flex items-center justify-between">
                    <button
                      onClick={() => setActiveTab("studio")}
                      className="text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Customize in Studio</span>
                      <ChevronRight size={14} />
                    </button>

                    <button
                      onClick={() => {
                        if (onSpoolJob) {
                          onSpoolJob({
                            id: `VP-CAT-${Math.floor(1000 + Math.random() * 9000)}`,
                            source: "Vistaprint Catalog",
                            file: `${prod.title.replace(/\s+/g, "_")}.pdf`,
                            pages: 1,
                            copies: 100,
                            color: "Offset Color",
                            type: prod.spec,
                            status: "Queued",
                            time: "Just now",
                          });
                        }
                        confetti({ particleCount: 30, spread: 60 });
                        alert(`Direct sample order for ${prod.title} sent to ePOG Spooler!`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#12193b] hover:bg-[#1b2658] border border-[#232d5c] text-white font-bold text-xs"
                    >
                      Instant Sample Spool
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default VistaprintHubSuite;
