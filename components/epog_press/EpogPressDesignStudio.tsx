import React, { useState, useRef } from "react";
import {
  CreditCard, Coffee, Shirt, FileText, Stamp, Flag,
  Eye, RefreshCw, Upload, Download, CheckCircle2, ShieldCheck,
  Sparkles, Layers, Sliders, Type, Palette, QrCode,
  ArrowRight, Phone, Mail, MapPin, Globe, Award,
  Check, Copy, Maximize2, RotateCw, FileCheck, Printer
} from "lucide-react";
import confetti from "canvas-confetti";
import { PrintQR } from "../PrintQR";

export interface EpogPressDesignStudioProps {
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
  onOpenPreflight?: () => void;
}

export type EpogPressProductType = "visiting_card" | "coffee_mug" | "tshirt" | "letterhead" | "rubber_stamp" | "standee";

interface TemplateOption {
  id: string;
  title: string;
  category: string;
  primaryColor: string;
  bgColor: string;
  font: string;
  company: string;
  tagline: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  address: string;
  website: string;
  gstin: string;
  badge?: string;
}

const TEMPLATES: TemplateOption[] = [
  {
    id: "doctor",
    title: "Healthcare & Clinic",
    category: "Medical",
    primaryColor: "#06b6d4",
    bgColor: "#081329",
    font: "'Inter', sans-serif",
    company: "Aarogyam Multi-Speciality Clinic",
    tagline: "Compassionate Care • Advanced Diagnostics",
    name: "Dr. Arvind Kulkarni, MD, DM",
    role: "Senior Consultant Cardiologist (Reg: KMC-58291)",
    phone: "+91 98452 33100",
    email: "clinic@aarogyamhealth.in",
    address: "Op. District Hospital, Station Road, Kalaburagi",
    website: "www.aarogyamhealth.in",
    gstin: "29AABCA5821N1Z0",
    badge: "Rx",
  },
  {
    id: "advocate",
    title: "Legal Counsel & Advocate",
    category: "Legal",
    primaryColor: "#d97706",
    bgColor: "#0f0f17",
    font: "'Cinzel', serif",
    company: "Lex Juris Advocates & Solicitors",
    tagline: "High Court & Supreme Court Legal Practice",
    name: "Adv. Meenakshi Sundaram",
    role: "Bar Council Enrollment: KAR/1984/2012",
    phone: "+91 94481 77290",
    email: "meenakshi@lexjurislegal.in",
    address: "Chamber #42, High Court Complex, Bangalore",
    website: "www.lexjurislegal.in",
    gstin: "29AALCL9821K1ZZ",
    badge: "⚖️",
  },
  {
    id: "tech_startup",
    title: "Tech Startup & SaaS Founder",
    category: "Technology",
    primaryColor: "#8b5cf6",
    bgColor: "#09091f",
    font: "'Space Grotesk', sans-serif",
    company: "HyperCloud Stack Technologies",
    tagline: "Autonomous Agentic AI Infrastructure",
    name: "Vikramaditya Rao",
    role: "Co-Founder & Chief Technology Officer",
    phone: "+91 99001 88412",
    email: "vikram@hypercloudstack.io",
    address: "Indiranagar 100ft Rd, Bangalore 560038",
    website: "www.hypercloudstack.io",
    gstin: "29AAACH4120L1ZP",
    badge: "⚡",
  },
  {
    id: "chartered_accountant",
    title: "Chartered Accountant & Tax",
    category: "Finance",
    primaryColor: "#10b981",
    bgColor: "#0a141b",
    font: "'Inter', sans-serif",
    company: "M. Joshi & Associates, CAs",
    tagline: "Statutory Audit • Direct Tax • GST Advisory",
    name: "CA Manoj Joshi, FCA, DISA",
    role: "Senior Managing Partner (M.No: 048291)",
    phone: "+91 98230 44100",
    email: "manoj@mjoshica.com",
    address: "Commerce House, Fort, Mumbai 400001",
    website: "www.mjoshica.com",
    gstin: "27AABFM4829J1Z4",
    badge: "CA",
  },
  {
    id: "real_estate",
    title: "Real Estate & Builders",
    category: "Property",
    primaryColor: "#f59e0b",
    bgColor: "#141108",
    font: "'Space Grotesk', sans-serif",
    company: "Prestige Prime Realty & Homes",
    tagline: "Luxury Villas & Verified Clear-Title Plots",
    name: "Rajeshwar Patil",
    role: "Managing Director • RERA: PRM/KA/RERA/1251",
    phone: "+91 97412 55900",
    email: "sales@prestigeprimerealty.in",
    address: "Ring Road, Near Sedam Cross, Kalaburagi",
    website: "www.prestigeprimerealty.in",
    gstin: "29AARPP9920M1ZK",
    badge: "🏢",
  },
  {
    id: "retail_merchant",
    title: "Retail Merchant & Supermarket",
    category: "Commerce",
    primaryColor: "#22c55e",
    bgColor: "#0b1510",
    font: "'Inter', sans-serif",
    company: "Shree Ganesh Super Mart & DTP",
    tagline: "Wholesale Grocery • Instant Xerox & KYC",
    name: "Ganesh K. Varma",
    role: "Proprietor • Authorized CSC Center",
    phone: "+91 94810 22340",
    email: "ganeshsupermart@gmail.com",
    address: "Main Bazaar, SVP Nagar, Kalaburagi 585102",
    website: "wa.me/919481022340",
    gstin: "29AABPG2201F1Z8",
    badge: "🛍️",
  },
];

const QUANTITY_TIERS = [
  { qty: 100, pricePerUnit: 1.99, total: 199, label: "100 Cards (Starter)", savePercent: 0 },
  { qty: 250, pricePerUnit: 1.50, total: 375, label: "250 Cards (Popular)", savePercent: 25, popular: true },
  { qty: 500, pricePerUnit: 1.20, total: 599, label: "500 Cards (Best Value)", savePercent: 40 },
  { qty: 1000, pricePerUnit: 0.90, total: 899, label: "1,000 Cards (Wholesale)", savePercent: 55 },
];

const PAPER_FINISHES = [
  { id: "matte_350", name: "350 GSM Classic Matte", priceAdd: 0, desc: "Smooth non-reflective premium texture" },
  { id: "gloss_350", name: "350 GSM UV Glossy", priceAdd: 50, desc: "High sheen vivid color vibrancy" },
  { id: "velvet_400", name: "400 GSM Soft-Touch Velvet", priceAdd: 150, desc: "Ultra-luxurious velvety suede feel" },
  { id: "gold_foil", name: "Raised Metallic Gold Foil", priceAdd: 250, desc: "Embossed gleaming 24K gold luster" },
  { id: "pvc_waterproof", name: "CR80 PVC Tear-Proof Plastic", priceAdd: 300, desc: "100% waterproof durable smart plastic" },
];

export const EpogPressDesignStudio: React.FC<EpogPressDesignStudioProps> = ({
  onSpoolJob,
  onOpenPreflight,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<EpogPressProductType>("visiting_card");
  const [cardSide, setCardSide] = useState<"front" | "back">("front");
  const [showGuidelines, setShowGuidelines] = useState(true);
  const [previewMode3D, setPreviewMode3D] = useState(false);
  const [selectedFinish, setSelectedFinish] = useState(PAPER_FINISHES[0]);
  const [selectedTier, setSelectedTier] = useState(QUANTITY_TIERS[1]);
  const [cornerStyle, setCornerStyle] = useState<"standard" | "rounded">("standard");
  const [qrType, setQrType] = useState<"vcard" | "upi" | "website">("vcard");

  // Editable Design Data initialized from template
  const [template, setTemplate] = useState<TemplateOption>(TEMPLATES[0]);
  const [company, setCompany] = useState(template.company);
  const [tagline, setTagline] = useState(template.tagline);
  const [fullName, setFullName] = useState(template.name);
  const [role, setRole] = useState(template.role);
  const [phone, setPhone] = useState(template.phone);
  const [email, setEmail] = useState(template.email);
  const [address, setAddress] = useState(template.address);
  const [website, setWebsite] = useState(template.website);
  const [gstin, setGstin] = useState(template.gstin);
  const [accentColor, setAccentColor] = useState(template.primaryColor);
  const [bgColor, setBgColor] = useState(template.bgColor);
  const [fontFamily, setFontFamily] = useState(template.font);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);

  // Apply template preset
  const handleApplyTemplate = (tmpl: TemplateOption) => {
    setTemplate(tmpl);
    setCompany(tmpl.company);
    setTagline(tmpl.tagline);
    setFullName(tmpl.name);
    setRole(tmpl.role);
    setPhone(tmpl.phone);
    setEmail(tmpl.email);
    setAddress(tmpl.address);
    setWebsite(tmpl.website);
    setGstin(tmpl.gstin);
    setAccentColor(tmpl.primaryColor);
    setBgColor(tmpl.bgColor);
    setFontFamily(tmpl.font);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
  };

  // Logo upload simulator
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomLogoUrl(url);
    }
  };

  // Pricing calculation
  const totalCost = selectedTier.total + selectedFinish.priceAdd;

  // Spool to Kiosk
  const handleSpoolOrder = () => {
    const job = {
      id: `VP-${Math.floor(1000 + Math.random() * 9000)}`,
      source: "ePOG BrandPress Studio",
      file: `${company.replace(/\s+/g, "_")}_${selectedProduct.toUpperCase()}.pdf`,
      pages: cardSide === "front" ? 1 : 2,
      copies: selectedTier.qty,
      color: "Full Color Offset CMYK",
      type: `${selectedFinish.name} • ${cornerStyle === "rounded" ? "Rounded Corners" : "Standard 90° Cut"}`,
      status: "Queued",
      time: "Just now",
    };

    if (onSpoolJob) {
      onSpoolJob(job);
    }

    confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
    alert(`Order for ${selectedTier.qty} units submitted to ePOG Spooler! Spool ID: ${job.id}`);
  };

  const getQRPayload = () => {
    if (qrType === "upi") {
      return `upi://pay?pa=${phone.replace(/\D/g, "")}@okaxis&pn=${encodeURIComponent(fullName)}&cu=INR`;
    }
    if (qrType === "website") {
      return `https://${website.replace(/^https?:\/\//, "")}`;
    }
    return `BEGIN:VCARD\nVERSION:3.0\nN:${fullName}\nORG:${company}\nTITLE:${role}\nTEL:${phone}\nEMAIL:${email}\nURL:${website}\nEND:VCARD`;
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* TOP HEADER CONTROLS: PRODUCT SELECTOR */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40">
            EPOG BRANDPRESS STUDIO
          </span>
          <span className="text-sm font-bold text-white">Interactive WYSIWYG Print Customizer</span>
        </div>

        {/* 6 PRODUCT SELECTOR BUTTONS */}
        <div className="flex items-center gap-1.5 bg-[#060a1d] p-1 rounded-xl border border-[#1b2552] overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setSelectedProduct("visiting_card")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "visiting_card"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <CreditCard size={14} />
            <span>Visiting Cards</span>
          </button>

          <button
            onClick={() => setSelectedProduct("coffee_mug")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "coffee_mug"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Coffee size={14} />
            <span>Ceramic Mugs</span>
          </button>

          <button
            onClick={() => setSelectedProduct("tshirt")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "tshirt"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Shirt size={14} />
            <span>Custom Apparel</span>
          </button>

          <button
            onClick={() => setSelectedProduct("letterhead")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "letterhead"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FileText size={14} />
            <span>Letterheads</span>
          </button>

          <button
            onClick={() => setSelectedProduct("rubber_stamp")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "rubber_stamp"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Stamp size={14} />
            <span>Rubber Stamps</span>
          </button>

          <button
            onClick={() => setSelectedProduct("standee")}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              selectedProduct === "standee"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Flag size={14} />
            <span>Roll-up Standee</span>
          </button>
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE: LEFT CANVAS PREVIEW / RIGHT CUSTOMIZATION CONTROLS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: LIVE CANVAS / 3D PREVIEW & BLEED GUIDES (7 Cols)             */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* CANVAS TOOLBAR */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-3 flex items-center justify-between text-xs font-bold flex-wrap gap-2">
            {/* Front / Back Switcher */}
            <div className="flex items-center gap-1 bg-[#060a1e] p-1 rounded-xl border border-[#1d2754]">
              <button
                onClick={() => setCardSide("front")}
                className={`px-3 py-1 rounded-lg transition-all ${
                  cardSide === "front" ? "bg-cyan-400 text-slate-950 font-black" : "text-gray-400"
                }`}
              >
                Front Side
              </button>
              <button
                onClick={() => setCardSide("back")}
                className={`px-3 py-1 rounded-lg transition-all ${
                  cardSide === "back" ? "bg-cyan-400 text-slate-950 font-black" : "text-gray-400"
                }`}
              >
                Back Side
              </button>
            </div>

            {/* Bleed Guide Lines Toggle */}
            <button
              onClick={() => setShowGuidelines(!showGuidelines)}
              className={`px-3 py-1.5 rounded-xl border text-xs flex items-center gap-1.5 transition-all ${
                showGuidelines
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold"
                  : "bg-[#10183e] text-gray-400 border-[#1f2b5c]"
              }`}
            >
              <Layers size={13} />
              <span>Bleed & Trim Guides: {showGuidelines ? "ON" : "OFF"}</span>
            </button>

            {/* 3D Mockup Mode Toggle */}
            <button
              onClick={() => setPreviewMode3D(!previewMode3D)}
              className={`px-3 py-1.5 rounded-xl border text-xs flex items-center gap-1.5 transition-all ${
                previewMode3D
                  ? "bg-purple-600 text-white border-purple-400 font-bold shadow-md shadow-purple-500/20"
                  : "bg-[#10183e] text-purple-300 border-[#1f2b5c]"
              }`}
            >
              <Maximize2 size={13} />
              <span>{previewMode3D ? "Exit 3D View" : "3D Realistic Mockup"}</span>
            </button>
          </div>

          {/* CANVAS STAGE */}
          <div className="bg-gradient-to-b from-[#080d24] to-[#040714] border-2 border-[#1e2a58] rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[440px] relative overflow-hidden shadow-2xl">
            {/* Ambient Lighting */}
            <div
              className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: accentColor }}
            />

            {/* PRODUCT RENDERER 1: VISITING CARD */}
            {selectedProduct === "visiting_card" && (
              <div
                className={`relative w-full max-w-[480px] aspect-[1.75/1] transition-all duration-500 shadow-2xl ${
                  cornerStyle === "rounded" ? "rounded-3xl" : "rounded-xl"
                } ${
                  previewMode3D
                    ? "rotate-3 transform -skew-y-2 hover:rotate-0 hover:skew-y-0 transition-transform shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]"
                    : ""
                }`}
                style={{
                  background: cardSide === "front" ? bgColor : "#050917",
                  border: `2px solid ${accentColor}40`,
                  boxShadow: `0 20px 40px -10px ${accentColor}25, inset 0 0 40px rgba(0,0,0,0.6)`,
                }}
              >
                {/* 3 BLEED / TRIM / SAFETY PRINT GUIDELINES */}
                {showGuidelines && (
                  <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden z-20">
                    {/* Cyan 3mm Bleed Outset */}
                    <div className="absolute inset-0 border border-cyan-400/30 border-dashed m-1">
                      <span className="absolute top-1 left-2 text-[8px] font-mono text-cyan-400 bg-black/60 px-1 rounded">
                        Bleed Line (3mm)
                      </span>
                    </div>
                    {/* Red Trim Line (Actual Die Cut) */}
                    <div className="absolute inset-2 border border-rose-500/40">
                      <span className="absolute bottom-1 left-2 text-[8px] font-mono text-rose-400 bg-black/60 px-1 rounded">
                        Trim Cut Line
                      </span>
                    </div>
                    {/* Green Safe Zone (Keep Text Inside) */}
                    <div className="absolute inset-4 border border-emerald-400/30 border-dotted">
                      <span className="absolute top-1 right-2 text-[8px] font-mono text-emerald-400 bg-black/60 px-1 rounded">
                        Safe Zone
                      </span>
                    </div>
                  </div>
                )}

                {/* CARD CONTENT: FRONT SIDE */}
                {cardSide === "front" && (
                  <div className="h-full p-6 sm:p-7 flex flex-col justify-between relative z-10 font-sans">
                    {/* Top Row: Company & Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          {customLogoUrl ? (
                            <img src={customLogoUrl} alt="Logo" className="w-8 h-8 rounded object-contain" />
                          ) : (
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-md"
                              style={{ background: accentColor, color: "#000" }}
                            >
                              {template.badge || company.charAt(0)}
                            </div>
                          )}
                          <h2
                            className="text-base sm:text-lg font-black tracking-tight"
                            style={{ color: "#ffffff", fontFamily }}
                          >
                            {company}
                          </h2>
                        </div>
                        <p className="text-[10px] sm:text-[11px] font-medium text-gray-300 mt-0.5 ml-10">
                          {tagline}
                        </p>
                      </div>

                      {/* Embedded QR Code */}
                      <div className="p-1 bg-white rounded-lg shadow-md shrink-0">
                        <PrintQR value={getQRPayload()} size={52} />
                      </div>
                    </div>

                    {/* Middle Accent Divider */}
                    <div
                      className="h-0.5 w-full my-1 rounded-full opacity-60"
                      style={{ background: `linear-gradient(90deg, ${accentColor}, transparent)` }}
                    />

                    {/* Bottom Row: Person Name & Multi-field Contact Info */}
                    <div className="flex items-end justify-between text-xs">
                      <div>
                        <div className="text-sm sm:text-base font-bold text-white tracking-tight" style={{ fontFamily }}>
                          {fullName}
                        </div>
                        <div className="text-[10.5px] font-mono font-semibold" style={{ color: accentColor }}>
                          {role}
                        </div>
                        <div className="text-[9.5px] text-gray-300 mt-1 flex items-center gap-1.5 font-mono">
                          <Phone size={10} style={{ color: accentColor }} />
                          <span>{phone}</span>
                        </div>
                      </div>

                      <div className="text-right text-[9.5px] text-gray-300 space-y-0.5 font-mono">
                        <div className="flex items-center justify-end gap-1">
                          <span>{email}</span>
                          <Mail size={10} style={{ color: accentColor }} />
                        </div>
                        <div className="flex items-center justify-end gap-1">
                          <span>{website}</span>
                          <Globe size={10} style={{ color: accentColor }} />
                        </div>
                        <div className="text-[8.5px] text-gray-400 truncate max-w-[200px]">
                          {address}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* CARD CONTENT: BACK SIDE */}
                {cardSide === "back" && (
                  <div className="h-full p-6 flex flex-col items-center justify-center text-center relative z-10">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl mb-3"
                      style={{ background: accentColor, color: "#000" }}
                    >
                      {template.badge || company.charAt(0)}
                    </div>
                    <h3 className="text-lg font-black text-white" style={{ fontFamily }}>
                      {company}
                    </h3>
                    <p className="text-xs text-gray-400 max-w-xs mt-1">{tagline}</p>

                    <div className="mt-4 pt-3 border-t border-gray-700/60 w-full flex items-center justify-around text-[10px] font-mono text-gray-300">
                      <span>GSTIN: {gstin}</span>
                      <span>•</span>
                      <span>Verified Business</span>
                      <span>•</span>
                      <span>Made in India</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PRODUCT RENDERER 2: COFFEE MUG */}
            {selectedProduct === "coffee_mug" && (
              <div className="relative w-64 h-72 flex items-center justify-center">
                <div className="relative w-48 h-60 bg-gradient-to-r from-gray-200 via-white to-gray-300 rounded-3xl shadow-2xl border-4 border-gray-300 overflow-hidden flex flex-col items-center justify-center text-slate-900 p-4">
                  {/* Mug Handle */}
                  <div className="absolute -right-8 top-16 w-12 h-28 border-8 border-gray-300 rounded-r-3xl -z-10 shadow-lg" />
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg mb-2 shadow"
                    style={{ background: accentColor, color: "#fff" }}
                  >
                    {company.charAt(0)}
                  </div>
                  <div className="font-black text-sm text-center leading-tight">{company}</div>
                  <div className="text-[10px] text-gray-600 mt-1 text-center">{tagline}</div>
                  <div className="mt-3 p-1 bg-white border rounded">
                    <PrintQR value={getQRPayload()} size={45} />
                  </div>
                </div>
              </div>
            )}

            {/* PRODUCT RENDERER 3: APPAREL T-SHIRT */}
            {selectedProduct === "tshirt" && (
              <div className="relative w-72 h-80 flex items-center justify-center">
                <div className="relative w-64 h-72 bg-gradient-to-b from-[#182042] to-[#0c1228] rounded-t-[3rem] rounded-b-2xl border-2 border-cyan-500/40 shadow-2xl flex flex-col items-center justify-center p-6 text-center">
                  <div className="absolute top-2 w-16 h-8 border-b-4 border-gray-600 rounded-b-full" />
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl mb-2 shadow-lg"
                    style={{ background: accentColor, color: "#000" }}
                  >
                    {company.charAt(0)}
                  </div>
                  <h4 className="text-base font-black text-white">{company}</h4>
                  <div className="text-[10px] text-cyan-300 font-mono mt-1 uppercase tracking-wider">{fullName}</div>
                  <div className="text-[9px] text-gray-400 font-mono">{role}</div>
                </div>
              </div>
            )}

            {/* PRODUCT RENDERER 4: LETTERHEAD */}
            {selectedProduct === "letterhead" && (
              <div className="w-full max-w-sm aspect-[1/1.414] bg-white rounded-lg shadow-2xl p-5 text-slate-900 flex flex-col justify-between text-xs">
                <div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <div>
                      <div className="font-black text-sm text-slate-950">{company}</div>
                      <div className="text-[9px] text-gray-600">{tagline}</div>
                    </div>
                    <div className="text-right text-[8px] font-mono text-gray-500">
                      <div>{phone}</div>
                      <div>{email}</div>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 opacity-40">
                    <div className="h-2 bg-gray-300 rounded w-full" />
                    <div className="h-2 bg-gray-300 rounded w-11/12" />
                    <div className="h-2 bg-gray-300 rounded w-4/5" />
                  </div>
                </div>
                <div className="border-t pt-2 text-[8px] text-gray-500 flex justify-between font-mono">
                  <span>{address}</span>
                  <span>GSTIN: {gstin}</span>
                </div>
              </div>
            )}

            {/* PRODUCT RENDERER 5: RUBBER STAMP */}
            {selectedProduct === "rubber_stamp" && (
              <div className="w-56 h-56 rounded-full border-4 border-dashed p-3 flex flex-col items-center justify-center text-center relative shadow-2xl"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                <div className="absolute inset-2 rounded-full border-2" style={{ borderColor: accentColor }} />
                <div className="font-bold text-xs uppercase tracking-wider">{company}</div>
                <div className="text-[9px] font-mono my-1">★ KALABURAGI ★</div>
                <div className="text-[10px] font-bold">{fullName}</div>
                <div className="text-[8px] font-mono uppercase">{role}</div>
              </div>
            )}

            {/* PRODUCT RENDERER 6: ROLLER STANDEE */}
            {selectedProduct === "standee" && (
              <div className="w-48 h-80 bg-gradient-to-b from-[#0e163d] to-[#070b1e] border-2 border-cyan-400 rounded-lg p-3 text-center flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="text-sm font-black text-white">{company}</div>
                  <div className="text-[9px] text-cyan-300 mt-1">{tagline}</div>
                </div>
                <div className="my-auto py-2">
                  <div className="p-1 bg-white rounded inline-block shadow">
                    <PrintQR value={getQRPayload()} size={70} />
                  </div>
                  <div className="text-[10px] font-bold text-white mt-2">{fullName}</div>
                  <div className="text-[8px] text-gray-400">{phone}</div>
                </div>
                <div className="text-[8px] text-gray-400 border-t border-gray-700 pt-1">
                  Standard 6x3 ft Roll-up Standee
                </div>
              </div>
            )}

            {/* FOOTER SPECS BAR */}
            <div className="w-full mt-6 pt-3 border-t border-[#1a2550] flex items-center justify-between text-[10px] text-gray-400 font-mono flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-emerald-400" />
                <span>300 DPI High-Definition Vector Output</span>
              </div>
              <div>Offset Offset CMYK • Fogra 39 Certified</div>
            </div>
          </div>

          {/* INDUSTRY TEMPLATE GALLERY */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  ePOG BrandPressn Industry Templates
                </h4>
                <p className="text-[11px] text-gray-400">1-Tap apply curated layouts with relevant regulatory credentials</p>
              </div>
              <span className="text-[10px] text-cyan-300 font-mono font-bold">6 Curated Styles</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TEMPLATES.map((tmpl) => {
                const isSelected = template.id === tmpl.id;
                return (
                  <button
                    key={tmpl.id}
                    onClick={() => handleApplyTemplate(tmpl)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10"
                        : "bg-[#070b20] border-[#1c2752] hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base">{tmpl.badge}</span>
                      <span className="text-[9px] font-mono font-bold text-gray-400">{tmpl.category}</span>
                    </div>
                    <div className="text-xs font-bold text-white mt-1 truncate">{tmpl.title}</div>
                    <div className="text-[9.5px] text-gray-400 truncate">{tmpl.company}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: INTERACTIVE DESIGN CONTROLS & PRICING (5 Cols)             */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 space-y-4">
          {/* TABBED CONTROLS */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders size={14} className="text-cyan-400" />
              <span>Customize Card Text & Credentials</span>
            </h3>

            {/* FORM FIELDS */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Company / Practice Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Tagline / Speciality
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Designation / Reg No
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Official Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Physical Office Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Website / Portal
                  </label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    GSTIN / Tax ID
                  </label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-emerald-300 font-mono text-xs focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            {/* STYLING & PALETTE CONTROLS */}
            <div className="pt-3 border-t border-[#1c2854] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-300">Accent Brand Color:</span>
                <div className="flex items-center gap-1.5">
                  {["#06b6d4", "#8b5cf6", "#d97706", "#10b981", "#ef4444", "#ec4899", "#f59e0b"].map((col) => (
                    <button
                      key={col}
                      onClick={() => setAccentColor(col)}
                      className={`w-6 h-6 rounded-full border-2 transition-transform ${
                        accentColor === col ? "scale-125 border-white shadow-md" : "border-transparent"
                      }`}
                      style={{ background: col }}
                    />
                  ))}
                </div>
              </div>

              {/* QR TYPE SELECTOR */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-300">Embedded QR Code:</span>
                <div className="flex items-center gap-1 bg-[#070b20] p-1 rounded-xl border border-[#1d2754] text-[11px] font-bold">
                  <button
                    onClick={() => setQrType("vcard")}
                    className={`px-2 py-0.5 rounded-lg ${qrType === "vcard" ? "bg-cyan-400 text-black" : "text-gray-400"}`}
                  >
                    vCard Contact
                  </button>
                  <button
                    onClick={() => setQrType("upi")}
                    className={`px-2 py-0.5 rounded-lg ${qrType === "upi" ? "bg-cyan-400 text-black" : "text-gray-400"}`}
                  >
                    UPI Pay
                  </button>
                  <button
                    onClick={() => setQrType("website")}
                    className={`px-2 py-0.5 rounded-lg ${qrType === "website" ? "bg-cyan-400 text-black" : "text-gray-400"}`}
                  >
                    Website
                  </button>
                </div>
              </div>

              {/* CORNER STYLE SELECTOR */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-gray-300">Corner Cut:</span>
                <div className="flex items-center gap-1 bg-[#070b20] p-1 rounded-xl border border-[#1d2754] text-[11px] font-bold">
                  <button
                    onClick={() => setCornerStyle("standard")}
                    className={`px-2 py-0.5 rounded-lg ${cornerStyle === "standard" ? "bg-cyan-400 text-black" : "text-gray-400"}`}
                  >
                    Standard 90°
                  </button>
                  <button
                    onClick={() => setCornerStyle("rounded")}
                    className={`px-2 py-0.5 rounded-lg ${cornerStyle === "rounded" ? "bg-cyan-400 text-black" : "text-gray-400"}`}
                  >
                    Rounded Corners (+₹40)
                  </button>
                </div>
              </div>

              {/* LOGO UPLOAD BUTTON */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Upload Custom Logo
                </label>
                <div className="relative border border-dashed border-cyan-400/50 hover:border-cyan-400 rounded-xl p-2.5 text-center cursor-pointer transition-all">
                  <input
                    type="file"
                    onChange={handleLogoUpload}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  />
                  <div className="flex items-center justify-center gap-2 text-cyan-300 text-xs font-bold">
                    <Upload size={14} />
                    <span>{customLogoUrl ? "Logo Loaded • Tap to Change" : "Choose PNG / SVG Logo"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAPER FINISH SELECTOR */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Select ePOG BrandPress Paper Quality & Finish
            </h4>
            <div className="space-y-1.5">
              {PAPER_FINISHES.map((f) => {
                const isSelected = selectedFinish.id === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFinish(f)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-400 shadow-sm"
                        : "bg-[#070b20] border-[#1c2752] hover:border-gray-500"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{f.name}</div>
                      <div className="text-[10px] text-gray-400">{f.desc}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold font-mono text-cyan-300">
                        {f.priceAdd === 0 ? "Standard" : `+₹${f.priceAdd}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY TIER MATRIX & BULK SAVINGS */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Quantity & Bulk Volume Discounts
              </h4>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">Save up to 55%</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {QUANTITY_TIERS.map((tier) => {
                const isSelected = selectedTier.qty === tier.qty;
                return (
                  <button
                    key={tier.qty}
                    onClick={() => setSelectedTier(tier)}
                    className={`p-2.5 rounded-xl border text-left transition-all relative ${
                      isSelected
                        ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-400 shadow-md"
                        : "bg-[#070b20] border-[#1c2752] hover:border-gray-600"
                    }`}
                  >
                    {tier.popular && (
                      <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded bg-amber-400 text-black font-black text-[8px] uppercase">
                        POPULAR
                      </span>
                    )}
                    <div className="text-xs font-bold text-white">{tier.label}</div>
                    <div className="text-base font-black font-mono text-cyan-300 mt-1">₹{tier.total}</div>
                    <div className="text-[9.5px] text-gray-400 font-mono">
                      ₹{tier.pricePerUnit}/card • {tier.savePercent > 0 ? `Save ${tier.savePercent}%` : "Standard"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CHECKOUT SUMMARY & KIOSK SPOOL BUTTON */}
          <div className="bg-gradient-to-r from-[#0d173d] to-[#070b24] border-2 border-cyan-500/40 rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#1b2756]">
              <div>
                <div className="text-[10px] font-mono font-bold text-gray-400 uppercase">TOTAL ESTIMATE</div>
                <div className="text-2xl font-black text-cyan-300 font-mono">₹{totalCost}</div>
                <div className="text-[9.5px] text-gray-400">
                  {selectedTier.qty} Cards • {selectedFinish.name}
                </div>
              </div>

              {onOpenPreflight && (
                <button
                  onClick={onOpenPreflight}
                  className="px-3 py-1.5 rounded-xl bg-[#141d44] hover:bg-[#1a265c] border border-cyan-500/30 text-cyan-300 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <FileCheck size={14} />
                  <span>Preflight AI</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={handleSpoolOrder}
                className="py-3 px-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 font-black text-xs shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-1.5"
              >
                <Printer size={15} />
                <span>Spool to Kiosk</span>
              </button>

              <button
                onClick={() => {
                  confetti({ particleCount: 40, spread: 60 });
                  alert(`Vector Press PDF with Crop Marks and Fogra 39 Color Profile generated for ${company}!`);
                }}
                className="py-3 px-3 rounded-xl bg-[#12193b] hover:bg-[#1a2552] border border-[#232d5c] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Download size={14} />
                <span>PDF Vector Proof</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpogPressDesignStudio;
