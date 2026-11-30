import React, { useState } from "react";
import {
  Package, Gift, Sparkles, Check, CheckCircle2, ShieldCheck,
  Building2, Users, FileText, Download, Printer, Plus, Trash2,
  Sliders, Star, Tag, Zap, Copy, ArrowRight, Award
} from "lucide-react";
import confetti from "canvas-confetti";

export interface HamperItem {
  id: string;
  name: string;
  category: string;
  unitPrice: number;
  brandingTechnique: "Laser Engraved" | "Blind Debossed" | "Screen Printed" | "UV Full Color" | "Embroidered";
  iconLabel: string;
}

export interface CuratedKit {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  boxStyle: string;
  boxPrice: number;
  items: HamperItem[];
  defaultQty: number;
  samplePrice: number;
}

export const PRESET_CURATED_KITS: CuratedKit[] = [
  {
    id: "kit-day-one",
    title: "The Day-One Starter Welcome Kit",
    tagline: "India's #1 Employee Onboarding Hamper • Premium Magnetic Rigid Box",
    badge: "MOST POPULAR",
    boxStyle: "Matte Black Magnetic Rigid Box with Silver Foil Stamp",
    boxPrice: 220,
    samplePrice: 1199,
    defaultQty: 25,
    items: [
      { id: "item-flask-750", name: "750ml Matte Black Vacuum Insulated Flask", category: "Drinkware", unitPrice: 380, brandingTechnique: "Laser Engraved", iconLabel: "Flask" },
      { id: "item-journal-a5", name: "Hardbound Executive Journal (192 Rules Pages)", category: "Stationery", unitPrice: 240, brandingTechnique: "Blind Debossed", iconLabel: "Diary" },
      { id: "item-metal-pen", name: "Heavyweight Metal Ballpoint Stylus Pen", category: "Writing", unitPrice: 110, brandingTechnique: "Laser Engraved", iconLabel: "Pen" },
      { id: "item-cotton-tee", name: "180 GSM Bio-Washed Cotton Crewneck T-Shirt", category: "Apparel", unitPrice: 320, brandingTechnique: "Screen Printed", iconLabel: "Tee" },
      { id: "item-lanyard-id", name: "Satin Lanyard with Magnetic Acrylic ID Card", category: "Accessory", unitPrice: 95, brandingTechnique: "UV Full Color", iconLabel: "Lanyard" },
      { id: "item-welcome-card", name: "Gold Foil Personalized Founder's Welcome Note", category: "Card", unitPrice: 35, brandingTechnique: "UV Full Color", iconLabel: "Letter" }
    ]
  },
  {
    id: "kit-executive-leader",
    title: "Executive Leadership Gifting Hamper",
    tagline: "Curated for Directors, Senior VPs, and Strategic Clients",
    badge: "EXECUTIVE LUXURY",
    boxStyle: "Handcrafted Rigid Box with Velvet Interior Tray",
    boxPrice: 350,
    samplePrice: 2199,
    defaultQty: 10,
    items: [
      { id: "item-coffee-tumbler", name: "Thermal Coffee Tumbler with Leak-Proof Lid", category: "Drinkware", unitPrice: 480, brandingTechnique: "Laser Engraved", iconLabel: "Tumbler" },
      { id: "item-desk-pad", name: "Wireless Fast-Charging Vegan Leather Desk Mat", category: "Tech", unitPrice: 750, brandingTechnique: "Blind Debossed", iconLabel: "Desk Mat" },
      { id: "item-roller-pen", name: "Swiss-Grade Precision Brass Rollerball Pen", category: "Writing", unitPrice: 280, brandingTechnique: "Laser Engraved", iconLabel: "Roller Pen" },
      { id: "item-leather-wallet", name: "RFID-Blocking Slim Leather Card Case", category: "Leather", unitPrice: 320, brandingTechnique: "Blind Debossed", iconLabel: "Cardholder" },
      { id: "item-luxury-card", name: "Letterpress Cotton Welcome Card with Wax Seal", category: "Card", unitPrice: 65, brandingTechnique: "UV Full Color", iconLabel: "Wax Seal" }
    ]
  },
  {
    id: "kit-tech-developer",
    title: "Tech & Engineering Onboarding Pack",
    tagline: "Built for Software Engineers, Product Managers & Remote Workforces",
    badge: "TECH FAVORITE",
    boxStyle: "Kraft Corrugated Mailer Box with Custom Print Sleeve",
    boxPrice: 160,
    samplePrice: 1450,
    defaultQty: 50,
    items: [
      { id: "item-laptop-sleeve", name: "15.6\" Padded Water-Resistant Laptop Sleeve", category: "Tech", unitPrice: 420, brandingTechnique: "Embroidered", iconLabel: "Sleeve" },
      { id: "item-tech-pouch", name: "Cable & Charger Organizer Zipper Pouch", category: "Tech", unitPrice: 260, brandingTechnique: "Screen Printed", iconLabel: "Pouch" },
      { id: "item-steel-sipper", name: "Ergonomic Sports Steel Sipper (650ml)", category: "Drinkware", unitPrice: 310, brandingTechnique: "Laser Engraved", iconLabel: "Sipper" },
      { id: "item-sticker-pack", name: "Die-Cut Vinyl Developer Laptop Sticker Pack (6 Pcs)", category: "Merch", unitPrice: 90, brandingTechnique: "UV Full Color", iconLabel: "Stickers" },
      { id: "item-webcam-cover", name: "Ultra-Thin Sliding Privacy Webcam Blocker", category: "Accessory", unitPrice: 45, brandingTechnique: "UV Full Color", iconLabel: "Webcam" }
    ]
  },
  {
    id: "kit-eco-sustainable",
    title: "Eco-Green Sustainable Welcome Hamper",
    tagline: "100% Biodegradable, Bamboo & Recycled Organic Materials",
    badge: "ZERO WASTE",
    boxStyle: "Earth-Friendly Recycled Jute & Kraft Hamper Basket",
    boxPrice: 180,
    samplePrice: 1250,
    defaultQty: 30,
    items: [
      { id: "item-bamboo-flask", name: "Real Natural Bamboo Outer Vacuum Flask (500ml)", category: "Drinkware", unitPrice: 460, brandingTechnique: "Laser Engraved", iconLabel: "Bamboo" },
      { id: "item-seed-diary", name: "Plantable Seed Paper Notepad with Marigold Seeds", category: "Stationery", unitPrice: 190, brandingTechnique: "Screen Printed", iconLabel: "Seed Diary" },
      { id: "item-cork-pen", name: "Natural Cork Barrel Eco Ballpoint Pen", category: "Writing", unitPrice: 75, brandingTechnique: "Laser Engraved", iconLabel: "Cork Pen" },
      { id: "item-canvas-tote", name: "100% Unbleached Heavy Canvas Tote Bag", category: "Apparel", unitPrice: 195, brandingTechnique: "Screen Printed", iconLabel: "Tote" },
      { id: "item-seed-tag", name: "Seed-Embedded Thank You Bookmark", category: "Card", unitPrice: 30, brandingTechnique: "UV Full Color", iconLabel: "Seed Tag" }
    ]
  }
];

export const AVAILABLE_CATALOG_ITEMS: HamperItem[] = [
  { id: "cat-mug-magic", name: "Magic Temperature Color-Reveal Ceramic Mug", category: "Drinkware", unitPrice: 195, brandingTechnique: "UV Full Color", iconLabel: "Mug" },
  { id: "cat-wireless-charger", name: "15W Fast Qi Wireless Charging Wood Stand", category: "Tech", unitPrice: 490, brandingTechnique: "Laser Engraved", iconLabel: "Charger" },
  { id: "cat-hoodie", name: "320 GSM Heavy Brushed Fleece Cotton Hoodie", category: "Apparel", unitPrice: 650, brandingTechnique: "Embroidered", iconLabel: "Hoodie" },
  { id: "cat-sipper-copper", name: "Pure Ayurvedic Hammered Copper Water Bottle (900ml)", category: "Drinkware", unitPrice: 580, brandingTechnique: "Laser Engraved", iconLabel: "Copper" },
  { id: "cat-keychain-leather", name: "Handcrafted Vegan Leather Loop Keychain", category: "Accessory", unitPrice: 85, brandingTechnique: "Blind Debossed", iconLabel: "Keychain" },
  { id: "cat-canvas-pouch", name: "Natural Jute & Canvas Cosmetic / Tech Pouch", category: "Accessory", unitPrice: 120, brandingTechnique: "Screen Printed", iconLabel: "Jute Pouch" }
];

export interface EpogHubCorporateGiftsHubProps {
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

export function EpogHubCorporateGiftsHub({
  onSpoolJob,
  selectedStoreName = "ePOG Hub Koramangala Hub"
}: EpogHubCorporateGiftsHubProps) {
  const [selectedKit, setSelectedKit] = useState<CuratedKit>(PRESET_CURATED_KITS[0]);
  const [activeItems, setActiveItems] = useState<HamperItem[]>(PRESET_CURATED_KITS[0].items);
  const [orderQty, setOrderQty] = useState<number>(25);
  const [companyName, setCompanyName] = useState<string>("INFOSYS TECHNOLOGIES");
  const [welcomeHeading, setWelcomeHeading] = useState<string>("WELCOME TO THE CREW");
  const [founderNote, setFounderNote] = useState<string>(
    "We are thrilled to have you join our team. Let us build the future together."
  );
  const [boxColor, setBoxColor] = useState<"matte_black" | "kraft_brown" | "royal_navy" | "pure_white">("matte_black");
  const [distributionMode, setDistributionMode] = useState<"single_store_pickup" | "multi_address_csv">("single_store_pickup");

  // Calculations
  const itemsSum = activeItems.reduce((acc, curr) => acc + curr.unitPrice, 0);
  const unitKitPrice = itemsSum + selectedKit.boxPrice;

  // Volume discount calculation
  const volumeDiscount =
    orderQty >= 250 ? 25 : orderQty >= 100 ? 18 : orderQty >= 50 ? 12 : orderQty >= 25 ? 7 : 0;

  const discountedUnitRate = Math.round(unitKitPrice * (1 - volumeDiscount / 100));
  const totalOrderAmount = discountedUnitRate * orderQty;

  const handleSelectKitPreset = (kit: CuratedKit) => {
    setSelectedKit(kit);
    setActiveItems([...kit.items]);
    setOrderQty(kit.defaultQty);
    confetti({ particleCount: 20, spread: 50 });
  };

  const handleAddItem = (item: HamperItem) => {
    if (activeItems.some(i => i.id === item.id)) return;
    setActiveItems(prev => [...prev, item]);
    confetti({ particleCount: 15, spread: 40 });
  };

  const handleRemoveItem = (itemId: string) => {
    if (activeItems.length <= 1) return;
    setActiveItems(prev => prev.filter(i => i.id !== itemId));
  };

  const handleSpoolHamperOrder = () => {
    const jobId = `CORP-${Math.floor(1000 + Math.random() * 9000)}`;
    if (onSpoolJob) {
      onSpoolJob({
        id: jobId,
        source: "ePOG Hub Corporate Gifts Hub",
        file: `${companyName} Welcome Kits (${orderQty} Units)`,
        pages: activeItems.length,
        copies: orderQty,
        color: "Custom Laser & Screen Print",
        type: `Corporate Hamper: ${selectedKit.title}`,
        status: "Production Spool Initiated",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      });
    }
    confetti({ particleCount: 50, spread: 80 });
  };

  const boxStyles: Record<string, string> = {
    matte_black: "bg-slate-900 border-slate-700 text-white",
    kraft_brown: "bg-[#785128] border-[#966736] text-amber-100",
    royal_navy: "bg-[#0b1d44] border-[#1e3b82] text-white",
    pure_white: "bg-slate-100 border-gray-300 text-slate-900"
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c132f] via-[#09102b] to-[#060a1d] border border-[#202e64] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-bold mb-2">
              <Gift className="w-3.5 h-3.5" />
              <span>ePOG Hub for Business • Corporate Gifting & Welcome Kits</span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              Employee Onboarding & Corporate Gifting Studio
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl mt-1">
              Curate high-impact branded employee welcome kits, executive hampers, and client appreciation packages.
              Laser engraved, blind debossed, screen printed, and packaged in rigid presentation boxes with in-store pickup across 40+ locations.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#091230] border border-cyan-500/40 text-xs space-y-1">
            <div className="text-gray-400 font-mono text-[10px]">IN-STORE FULFILLMENT:</div>
            <div className="font-black text-white flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>{selectedStoreName}</span>
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold">Bulk Production SLA: 24 to 48 Hours</div>
          </div>
        </div>
      </div>

      {/* Preset Curated Kit Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
            PRE-CURATED ONBOARDING THEMES (CHOOSE OR CUSTOMIZE):
          </span>
          <span className="text-[11px] text-cyan-300">4 Signature Hampers</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESET_CURATED_KITS.map(kit => {
            const isSelected = selectedKit.id === kit.id;
            return (
              <button
                key={kit.id}
                onClick={() => handleSelectKitPreset(kit)}
                className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#0f1d47] border-cyan-400 ring-2 ring-cyan-400/40 shadow-xl"
                    : "bg-[#080d24] border-[#1b2652] hover:border-[#2f407a]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {kit.badge}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </div>

                  <h4 className="text-sm font-black text-white leading-tight">{kit.title}</h4>
                  <p className="text-[11px] text-gray-400 line-clamp-2">{kit.tagline}</p>

                  <div className="text-[11px] text-gray-300 space-y-0.5 pt-1">
                    <div className="font-semibold text-cyan-300">{kit.items.length} Included Items</div>
                    <div className="text-[10px] text-gray-400 truncate">{kit.boxStyle}</div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#17234a] flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400">Starting from</span>
                    <div className="font-mono font-black text-emerald-400 text-sm">
                      ₹{kit.samplePrice} / Kit
                    </div>
                  </div>
                  <span className={`text-[11px] font-bold ${isSelected ? "text-cyan-300" : "text-gray-400"}`}>
                    {isSelected ? "Configuring →" : "Select"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio: Left Hamper Customizer & Item List, Right 3D Box Simulator & Price Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Columns: Items in Box & Corporate Personalization */}
        <div className="lg:col-span-7 space-y-5">
          {/* Active Items in Hamper Box */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2652]">
              <div className="font-bold text-white text-sm flex items-center gap-2">
                <Package className="w-4 h-4 text-cyan-400" />
                <span>Items Inside Your Hamper ({activeItems.length})</span>
              </div>
              <span className="text-xs font-mono text-cyan-300">
                Packaging: {selectedKit.boxStyle} (₹{selectedKit.boxPrice})
              </span>
            </div>

            <div className="space-y-2">
              {activeItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-[#070b1c] border border-[#18234e] flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono font-black text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-bold text-white">{item.name}</div>
                      <div className="text-[10px] text-gray-400 flex items-center gap-2 mt-0.5">
                        <span className="text-amber-300 font-mono">{item.brandingTechnique}</span>
                        <span>•</span>
                        <span>Category: {item.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-emerald-400">₹{item.unitPrice}</span>
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-1 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition"
                      title="Remove item from box"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add More Items from Catalog */}
            <div className="pt-3 border-t border-[#18234e] space-y-2">
              <span className="text-xs font-semibold text-gray-300">Add Complementary Items to Hamper:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AVAILABLE_CATALOG_ITEMS.filter(cat => !activeItems.some(i => i.id === cat.id)).map(addon => (
                  <button
                    key={addon.id}
                    onClick={() => handleAddItem(addon)}
                    className="p-2.5 rounded-xl bg-[#09102b] hover:bg-[#0e1942] border border-[#1e2d63] text-left flex items-center justify-between text-xs transition"
                  >
                    <div>
                      <div className="font-semibold text-white truncate max-w-[170px]">{addon.name}</div>
                      <div className="text-[10px] text-cyan-300 font-mono">+₹{addon.unitPrice} • {addon.brandingTechnique}</div>
                    </div>
                    <span className="p-1 rounded-md bg-cyan-500/20 text-cyan-300">
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Corporate Personalization & Founder Letter Card */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Branding Details & Welcome Note Letter</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Company / Brand Name:</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={e => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-white font-bold uppercase"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Hamper Box Outer Finish:</label>
                <select
                  value={boxColor}
                  onChange={e => setBoxColor(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-cyan-300 font-semibold"
                >
                  <option value="matte_black">Matte Black Luxury (Gold Foil Logo)</option>
                  <option value="royal_navy">Royal Navy Blue (Silver Foil Logo)</option>
                  <option value="kraft_brown">Eco Kraft Brown (Screen Print)</option>
                  <option value="pure_white">Pristine White (UV Raised Gloss)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="block text-gray-400 font-semibold">Personalized Founder's Welcome Note (Inside Card):</label>
              <textarea
                rows={3}
                value={founderNote}
                onChange={e => setFounderNote(e.target.value)}
                className="w-full p-3 rounded-xl bg-[#070b1c] border border-[#22336d] text-xs text-gray-200 resize-none focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Distribution Mode */}
            <div className="pt-2 border-t border-[#18234e] flex items-center justify-between text-xs">
              <span className="text-gray-300 font-semibold">Fulfillment Logistics:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setDistributionMode("single_store_pickup")}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition ${
                    distributionMode === "single_store_pickup"
                      ? "bg-cyan-500/20 border-cyan-400 text-white"
                      : "bg-[#070b1c] border-[#1d2b5e] text-gray-400"
                  }`}
                >
                  Single Store Pickup (Free)
                </button>
                <button
                  onClick={() => setDistributionMode("multi_address_csv")}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition ${
                    distributionMode === "multi_address_csv"
                      ? "bg-cyan-500/20 border-cyan-400 text-white"
                      : "bg-[#070b1c] border-[#1d2b5e] text-gray-400"
                  }`}
                >
                  Multi-Address Remote Drop
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Columns: 3D Box Simulator & Volume Price Card */}
        <div className="lg:col-span-5 space-y-5">
          {/* 3D Hamper Box Simulator */}
          <div className="p-6 rounded-2xl bg-[#0a0f26] border border-[#202d63] shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
              <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>ISOMETRIC HAMPER PACKAGING VISUALIZER</span>
              </span>
              <span className="text-[10px] font-mono text-gray-400 uppercase">{boxColor.replace("_", " ")}</span>
            </div>

            {/* Isometric Box Canvas */}
            <div className="py-8 flex items-center justify-center">
              <div className="relative">
                {/* Main Hamper Rigid Box */}
                <div
                  className={`w-72 h-72 rounded-2xl border-2 p-5 shadow-2xl relative flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                    boxStyles[boxColor]
                  }`}
                >
                  {/* Top Branding Foil Area */}
                  <div className="border-b border-white/20 pb-3 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-mono tracking-widest uppercase text-amber-300 font-black">
                        {companyName}
                      </div>
                      <div className="text-[9px] opacity-75">{welcomeHeading}</div>
                    </div>
                    <Award className="w-4 h-4 text-amber-400" />
                  </div>

                  {/* Interior Items Tray Grid (Mockup Icons) */}
                  <div className="grid grid-cols-3 gap-2 my-auto py-2">
                    {activeItems.slice(0, 6).map((item, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-xl bg-black/40 border border-white/10 text-center flex flex-col items-center justify-center space-y-1"
                      >
                        <div className="w-7 h-7 rounded-lg bg-white/10 text-amber-300 flex items-center justify-center font-bold text-[10px]">
                          {item.iconLabel}
                        </div>
                        <div className="text-[8px] font-medium truncate w-full text-gray-200">
                          {item.name.split(" ")[0]}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Welcome Note Bottom Card Overlay */}
                  <div className="p-2.5 rounded-lg bg-white/10 border border-white/20 text-[9px] italic leading-tight text-gray-200">
                    "{founderNote.slice(0, 55)}..."
                  </div>
                </div>

                {/* Badge Indicator */}
                <div className="text-center mt-3 text-[10.5px] font-mono text-gray-400">
                  Custom Laser Engraved • Ready in <span className="text-cyan-400 font-bold">{selectedStoreName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quantity Slabs & Corporate Checkout Card */}
          <div className="p-5 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
              <span className="font-bold text-white text-sm">Corporate Batch Quotation</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                B2B GST ITC READY
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-semibold">Order Quantity (Kits):</span>
                <span className="font-mono font-black text-cyan-300">{orderQty} Hampers</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {[10, 25, 50, 100].map(q => (
                  <button
                    key={q}
                    onClick={() => setOrderQty(q)}
                    className={`py-1.5 rounded-lg text-xs font-bold font-mono transition ${
                      orderQty === q
                        ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20"
                        : "bg-[#070b1a] border border-[#1e2a56] text-gray-300"
                    }`}
                  >
                    {q} Kits
                  </button>
                ))}
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-1.5 text-xs font-mono text-gray-300 border-t border-[#162148] pt-3">
              <div className="flex justify-between">
                <span>Base Kit Rate ({activeItems.length} Items + Rigid Box):</span>
                <span>₹{unitKitPrice}</span>
              </div>
              {volumeDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Corporate Volume Slab Discount ({volumeDiscount}%):</span>
                  <span>-₹{Math.round(unitKitPrice * (volumeDiscount / 100))} / kit</span>
                </div>
              )}
              <div className="flex justify-between text-cyan-300 font-bold">
                <span>Net Discounted Price per Hamper:</span>
                <span>₹{discountedUnitRate}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Store Pickup Fee ({selectedStoreName}):</span>
                <span className="text-emerald-400 font-bold">₹0 (FREE)</span>
              </div>
            </div>

            {/* Grand Total */}
            <div className="p-3.5 rounded-xl bg-[#070b1a] border border-[#1e2a56] flex items-center justify-between">
              <div>
                <div className="text-[10px] text-gray-400 font-mono">TOTAL B2B ESTIMATE:</div>
                <div className="text-2xl font-black text-emerald-400 font-mono">
                  ₹{totalOrderAmount.toLocaleString("en-IN")}
                </div>
              </div>
              <div className="text-right text-[11px] text-gray-400">
                <div>Includes 18% GST with ITC</div>
                <div className="text-amber-300 font-semibold">{orderQty} Complete Kits</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={handleSpoolHamperOrder}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition"
              >
                <Gift className="w-4 h-4" />
                <span>Spool Corporate Gifting Order to {selectedStoreName}</span>
              </button>

              <div className="text-center text-[10.5px] text-gray-400 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Physical production sample available at store counter prior to bulk run.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
