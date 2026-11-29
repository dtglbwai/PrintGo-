import React, { useState, useEffect, useRef } from "react";
import {
  Store, Building2, User, Phone, Mail, MapPin, CheckCircle2,
  Zap, Sliders, DollarSign, IndianRupee, Landmark, FileText,
  Layers, ShieldCheck, Check, Copy, Download, Search, Filter,
  Clock, Plus, Trash2, Edit3, Save, RefreshCw, Power, Volume2,
  Percent, CreditCard, Package, Boxes, FileCheck, Eye, Share2,
  Key, Lock, Award, Sparkles, ChevronRight, Monitor, Tag,
  ChevronDown, ExternalLink, QrCode, Printer, Shield, ArrowRight,
  HelpCircle, AlertCircle, Smartphone, Radio, HardDrive, Cpu,
  Star, CheckSquare
} from "lucide-react";
import confetti from "canvas-confetti";
import QRCode from "qrcode";
import { KYCFulfillmentHub } from "./KYCFulfillmentHub";
import { UPIPaymentGatewayModal } from "./UPIPaymentGatewayModal";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export interface PartnerProfile {
  partnerId: string;
  terminalId: string;
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  regNumber: string; // e.g. KA-SUVIDHA-2026-8912
  gstin: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  classification: "dtp_print_hub" | "citizen_suvidha_kendra" | "composite_mega_kiosk";
  operatingHours: string;
  verifiedSaaSBadge: string;
}

export interface PartnerServiceItem {
  id: string;
  code: string;
  name: string;
  category: "print_copy" | "govt_kyc" | "binding_finishing" | "apparel_merch" | "banking_utility" | "educational";
  iconName: string;
  sellingPrice: number;
  costPrice: number;
  isActive: boolean;
  todayCount: number;
  todayRevenue: number;
  description: string;
  turnaroundTime: string;
}

const DEFAULT_PARTNER_PROFILE: PartnerProfile = {
  partnerId: "PID-8842",
  terminalId: "TERM-BLR-01",
  businessName: "Sri Balaji DTP, Xerox & Digital Suvidha Kendra",
  ownerName: "Rahul Patil",
  phone: "+91 98450 12345",
  email: "balajidtp.blr@epog.network",
  regNumber: "KA-SUVIDHA-2026-8912",
  gstin: "29AABCU9639R1ZM",
  address: "#42, Ground Floor, Opposite Bus Stand, MG Road",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560001",
  classification: "composite_mega_kiosk",
  operatingHours: "08:00 AM - 10:00 PM (7 Days)",
  verifiedSaaSBadge: "ePOG Verified Retail Partner Node"
};

const INITIAL_SERVICES: PartnerServiceItem[] = [
  // 1. Print & Copy
  {
    id: "srv-1",
    code: "XER-BW",
    name: "Black & White Xerox / Document Print",
    category: "print_copy",
    iconName: "Printer",
    sellingPrice: 2.0,
    costPrice: 0.4,
    isActive: true,
    todayCount: 142,
    todayRevenue: 284,
    description: "75 GSM high-speed laser monochrome printing (A4/Legal)",
    turnaroundTime: "Instant <30s"
  },
  {
    id: "srv-2",
    code: "XER-CLR",
    name: "Full Color High-Density Document Print",
    category: "print_copy",
    iconName: "Zap",
    sellingPrice: 8.0,
    costPrice: 2.2,
    isActive: true,
    todayCount: 68,
    todayRevenue: 544,
    description: "100 GSM Canon imagePRESS vibrant color laser print",
    turnaroundTime: "Instant <1 min"
  },
  {
    id: "srv-3",
    code: "PLOT-CAD",
    name: "CAD Architectural Plotter Blueprint (A1/A0)",
    category: "print_copy",
    iconName: "Sliders",
    sellingPrice: 65.0,
    costPrice: 18.0,
    isActive: true,
    todayCount: 12,
    todayRevenue: 780,
    description: "Large format monochrome & color line drawing plotter",
    turnaroundTime: "2-3 mins"
  },
  {
    id: "srv-4",
    code: "PHOTO-GLOSS",
    name: "High-Gloss Studio Photo Print (4x6 / A4)",
    category: "print_copy",
    iconName: "Sparkles",
    sellingPrice: 35.0,
    costPrice: 8.0,
    isActive: true,
    todayCount: 24,
    todayRevenue: 840,
    description: "250 GSM premium lustre photo paper with UV protection",
    turnaroundTime: "1-2 mins"
  },

  // 2. Govt Citizen KYC
  {
    id: "srv-5",
    code: "KYC-AADHAAR-PVC",
    name: "e-Aadhaar PVC Smart Card UV Print",
    category: "govt_kyc",
    iconName: "Landmark",
    sellingPrice: 70.0,
    costPrice: 18.0,
    isActive: true,
    todayCount: 31,
    todayRevenue: 2170,
    description: "CR80 ISO 7810 waterproof UV laminated smart card with QR code",
    turnaroundTime: "2 mins"
  },
  {
    id: "srv-6",
    code: "KYC-PAN-NEW",
    name: "PAN Card Instant Application / Correction",
    category: "govt_kyc",
    iconName: "FileCheck",
    sellingPrice: 120.0,
    costPrice: 30.0,
    isActive: true,
    todayCount: 14,
    todayRevenue: 1680,
    description: "NSDL / UTIITSL paperless biometric Aadhaar PAN processing",
    turnaroundTime: "10 mins"
  },
  {
    id: "srv-7",
    code: "KYC-BHOOMI-RTC",
    name: "Bhoomi RTC / 7-12 Land Pahani Extract",
    category: "govt_kyc",
    iconName: "FileText",
    sellingPrice: 65.0,
    costPrice: 15.0,
    isActive: true,
    todayCount: 22,
    todayRevenue: 1430,
    description: "Official state revenue department signed land ownership document",
    turnaroundTime: "2 mins"
  },
  {
    id: "srv-8",
    code: "KYC-AYUSHMAN",
    name: "Ayushman Bharat PM-JAY Health PVC Card",
    category: "govt_kyc",
    iconName: "ShieldCheck",
    sellingPrice: 60.0,
    costPrice: 15.0,
    isActive: true,
    todayCount: 18,
    todayRevenue: 1080,
    description: "₹5 Lakh health coverage official government PVC smart card",
    turnaroundTime: "3 mins"
  },

  // 3. Binding & Finishing
  {
    id: "srv-9",
    code: "BIND-THESIS",
    name: "University Thesis Hardcover Gold Foil Binding",
    category: "binding_finishing",
    iconName: "Layers",
    sellingPrice: 280.0,
    costPrice: 75.0,
    isActive: true,
    todayCount: 6,
    todayRevenue: 1680,
    description: "Royal leatherette hardcover with hot foil embossing and spine text",
    turnaroundTime: "15-20 mins"
  },
  {
    id: "srv-10",
    code: "BIND-WIRO",
    name: "Twin-Loop Metal Wiro / Spiral Ring Binding",
    category: "binding_finishing",
    iconName: "Package",
    sellingPrice: 45.0,
    costPrice: 10.0,
    isActive: true,
    todayCount: 19,
    todayRevenue: 855,
    description: "Clear plastic front cover, heavy card back, metal wiro ring",
    turnaroundTime: "3 mins"
  },
  {
    id: "srv-11",
    code: "LAM-A4",
    name: "Thermal Lamination (A4 / Document)",
    category: "binding_finishing",
    iconName: "Shield",
    sellingPrice: 25.0,
    costPrice: 5.0,
    isActive: true,
    todayCount: 38,
    todayRevenue: 950,
    description: "125 Micron dual-roller hot thermal film protective lamination",
    turnaroundTime: "1 min"
  },

  // 4. Apparel & Merch
  {
    id: "srv-12",
    code: "DTF-TSHIRT",
    name: "Direct-To-Film (DTF) Apparel Transfer Print",
    category: "apparel_merch",
    iconName: "Zap",
    sellingPrice: 299.0,
    costPrice: 90.0,
    isActive: true,
    todayCount: 8,
    todayRevenue: 2392,
    description: "Full-color TPU powder cured heat transfer for t-shirts & hoodies",
    turnaroundTime: "5 mins"
  },
  {
    id: "srv-13",
    code: "MUG-SUB",
    name: "Customized Sublimation Ceramic Photo Mug",
    category: "apparel_merch",
    iconName: "Sparkles",
    sellingPrice: 180.0,
    costPrice: 55.0,
    isActive: true,
    todayCount: 11,
    todayRevenue: 1980,
    description: "11 Oz AAA ceramic mug with heat-activated photo transfer",
    turnaroundTime: "5 mins"
  },

  // 5. Banking & Utility Services
  {
    id: "srv-14",
    code: "BANK-AEPS",
    name: "AEPS Biometric Aadhaar Cash Withdrawal & Balance",
    category: "banking_utility",
    iconName: "IndianRupee",
    sellingPrice: 0.0,
    costPrice: -10.0,
    isActive: true,
    todayCount: 29,
    todayRevenue: 290,
    description: "Morpho / Mantra Aadhaar fingerprint Cash Out & Mini Statement",
    turnaroundTime: "1 min"
  },
  {
    id: "srv-15",
    code: "UTIL-BBPS",
    name: "BBPS Utility Bill Payments (Electricity/Water/Gas)",
    category: "banking_utility",
    iconName: "CreditCard",
    sellingPrice: 0.0,
    costPrice: -5.0,
    isActive: true,
    todayCount: 45,
    todayRevenue: 225,
    description: "Bharat Bill Payment System instant receipt with Soundbox chime",
    turnaroundTime: "1 min"
  }
];

export interface StorePartnerDashboardProps {
  onSpoolJob?: (job: any) => void;
  onOpenGatewaySetup?: () => void;
  onOpenInstaller?: () => void;
  onOpenPosDesk?: () => void;
}

export const StorePartnerDashboard: React.FC<StorePartnerDashboardProps> = ({
  onSpoolJob,
  onOpenGatewaySetup,
  onOpenInstaller,
  onOpenPosDesk
}) => {
  // SaaS Partner Login & Profile State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginPartnerIdInput, setLoginPartnerIdInput] = useState("PID-8842");
  const [loginPinInput, setLoginPinInput] = useState("8842");
  const [profile, setProfile] = useState<PartnerProfile>(DEFAULT_PARTNER_PROFILE);

  // Edit Store Name State
  const [isEditingStoreName, setIsEditingStoreName] = useState(false);
  const [editedStoreName, setEditedStoreName] = useState(profile.businessName);

  // QR Code Banner & Print Standee Modal State
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [showQrPrintModal, setShowQrPrintModal] = useState(false);
  const [qrStandeeFormat, setQrStandeeFormat] = useState<"a5_standee" | "a4_poster" | "tent_card">("a5_standee");
  const [qrSimulateScanned, setQrSimulateScanned] = useState(false);

  // Services Directory State
  const [services, setServices] = useState<PartnerServiceItem[]>(INITIAL_SERVICES);
  const [serviceCategoryFilter, setServiceCategoryFilter] = useState<string>("all");
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);

  // New Custom Service Form State
  const [newServiceName, setNewServiceName] = useState("");
  const [newServiceCode, setNewServiceCode] = useState("");
  const [newServiceCategory, setNewServiceCategory] = useState<PartnerServiceItem["category"]>("print_copy");
  const [newServicePrice, setNewServicePrice] = useState(50);
  const [newServiceCost, setNewServiceCost] = useState(15);
  const [newServiceDesc, setNewServiceDesc] = useState("");

  // Tab State
  const [activeTab, setActiveTab] = useState<"overview_services" | "orders" | "kyc_desk" | "pos" | "ledger" | "spooler">("overview_services");

  // Orders State
  const [orders, setOrders] = useState([
    { id: "#PG-8921", customer: "Rahul Patil", item: "e-Aadhaar PVC Card", amount: 70, status: "Preparing", mode: "Counter Pickup", isKyc: true, time: "2 mins ago" },
    { id: "#PG-8920", customer: "Ananya Rao", item: "Project Report (42 pgs Color)", amount: 320, status: "Ready", mode: "15-Min Delivery", isKyc: false, time: "8 mins ago" },
    { id: "#PG-8919", customer: "Suresh Gowda", item: "Bhoomi RTC & 7-12 Extract", amount: 65, status: "Completed", mode: "Counter Pickup", isKyc: true, time: "25 mins ago" },
  ]);

  // Quick POS State
  const [isPosUpiOpen, setIsPosUpiOpen] = useState(false);
  const [posBillAmount, setPosBillAmount] = useState(150);

  // Generate Store Counter QR Code Payload
  useEffect(() => {
    const storePayload = JSON.stringify({
      type: "EPOG_STORE_COUNTER_NODE",
      pid: profile.partnerId,
      tid: profile.terminalId,
      store: profile.businessName,
      url: `https://epog.network/store/${profile.terminalId}`,
      upi: `epog.${profile.partnerId.toLowerCase()}@axisbank`
    });

    QRCode.toDataURL(storePayload, {
      width: 480,
      margin: 1,
      color: {
        dark: "#0a0a0a",
        light: "#ffffff"
      }
    }).then(url => {
      setQrCodeDataUrl(url);
    }).catch(err => {
      console.error("QR Code generation error:", err);
    });
  }, [profile]);

  // Handle Partner Login Submit
  const handlePartnerLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setShowLoginModal(false);
    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.6 }
    });
  };

  // Handle Store Name Save
  const handleSaveStoreName = () => {
    if (editedStoreName.trim()) {
      setProfile(prev => ({ ...prev, businessName: editedStoreName.trim() }));
      setIsEditingStoreName(false);
    }
  };

  // Toggle Service Active Status
  const handleToggleService = (id: string) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  // Update Service Price
  const handleUpdateServicePrice = (id: string, newPrice: number) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, sellingPrice: Math.max(0, newPrice) } : s));
  };

  // Add Custom Service
  const handleCreateCustomService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;

    const created: PartnerServiceItem = {
      id: `srv-custom-${Date.now()}`,
      code: newServiceCode.toUpperCase() || `SRV-${Math.floor(100 + Math.random() * 900)}`,
      name: newServiceName.trim(),
      category: newServiceCategory,
      iconName: "Zap",
      sellingPrice: newServicePrice,
      costPrice: newServiceCost,
      isActive: true,
      todayCount: 0,
      todayRevenue: 0,
      description: newServiceDesc.trim() || "Custom partner service",
      turnaroundTime: "Instant"
    };

    setServices(prev => [created, ...prev]);
    setShowAddServiceModal(false);
    setNewServiceName("");
    setNewServiceCode("");
    setNewServiceDesc("");

    confetti({
      particleCount: 50,
      spread: 40,
      origin: { y: 0.6 }
    });
  };

  // Trigger Browser Print for QR Standee Poster
  const handlePrintQrStandee = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
    window.print();
  };

  // Simulate Customer Scanning QR Code
  const handleSimulateCustomerScan = () => {
    setQrSimulateScanned(true);
    playIndianLanguageVoiceAnnouncement("Thank you! Welcome to " + profile.businessName + ". Please select your document or service.", "hi");
    setTimeout(() => {
      setQrSimulateScanned(false);
    }, 4000);
  };

  // Advance Order Status
  const advanceOrder = (id: string) => {
    setOrders(orders.map(o => {
      if (o.id !== id) return o;
      const next = o.status === "New" ? "Preparing" : o.status === "Preparing" ? "Ready" : "Completed";
      return { ...o, status: next };
    }));
  };

  // Filtered Services
  const filteredServices = services.filter(s => {
    if (serviceCategoryFilter !== "all" && s.category !== serviceCategoryFilter) return false;
    if (serviceSearchQuery.trim()) {
      const q = serviceSearchQuery.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Aggregate Stats
  const totalServicesCount = services.length;
  const activeServicesCount = services.filter(s => s.isActive).length;
  const todayTotalRevenue = services.reduce((acc, s) => acc + s.todayRevenue, 0);
  const todayTotalTransactions = services.reduce((acc, s) => acc + s.todayCount, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6 print:m-0 print:p-0">
      
      {/* --------------------------------------------------------------------- */}
      {/* HERO SECTION 1: PROMINENT RETAIL PARTNER STORE NAME HIGHLIGHT (TOP)   */}
      {/* --------------------------------------------------------------------- */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#0d1c44] via-[#091333] to-[#050b21] border-2 border-amber-400 shadow-2xl relative overflow-hidden print:hidden">
        {/* Ambient Glow */}
        <div className="absolute -right-10 -top-10 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          {/* Status Badge & Credential Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-amber-500/30">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                <Star className="w-3.5 h-3.5 fill-slate-950" />
                VERIFIED RETAIL STORE PARTNER
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold font-mono bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                LIVE ONLINE COUNTER NODE
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              {onOpenInstaller && (
                <button
                  onClick={onOpenInstaller}
                  className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 border border-cyan-400/40 font-bold flex items-center gap-1.5 transition-all"
                >
                  <Boxes className="w-3.5 h-3.5" />
                  Self-Install Package
                </button>
              )}
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-3 py-1.5 rounded-xl bg-[#182854] hover:bg-[#223977] text-amber-300 border border-amber-400/40 font-bold flex items-center gap-1.5 transition-all"
              >
                <Key className="w-3.5 h-3.5 text-amber-400" />
                Switch Partner Login
              </button>
            </div>
          </div>

          {/* LARGE GLOWING RETAIL STORE NAME */}
          <div>
            {isEditingStoreName ? (
              <div className="flex items-center gap-2 max-w-2xl my-1">
                <input
                  type="text"
                  value={editedStoreName}
                  onChange={e => setEditedStoreName(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-[#050b1d] border-2 border-amber-400 rounded-2xl text-xl font-black text-white focus:outline-none"
                  placeholder="Enter Store Name..."
                />
                <button
                  onClick={handleSaveStoreName}
                  className="px-4 py-2.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-xs hover:bg-amber-300 flex items-center gap-1.5 shadow"
                >
                  <Save className="w-4 h-4" /> Save
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 my-1">
                <Store className="w-8 h-8 text-amber-400 flex-shrink-0" />
                <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight text-amber-300 drop-shadow">
                  {profile.businessName}
                </h1>
                <button
                  onClick={() => {
                    setEditedStoreName(profile.businessName);
                    setIsEditingStoreName(true);
                  }}
                  className="p-2 rounded-xl bg-[#172754] hover:bg-[#233a7d] text-amber-300 transition-colors border border-amber-400/30"
                  title="Edit Retail Store Name"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Key Partner Info Pills */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="flex items-center gap-1.5 font-mono text-amber-300 font-extrabold bg-[#060c21] px-3 py-1.5 rounded-xl border border-amber-400/50">
              <Key className="w-3.5 h-3.5 text-amber-400" /> ID: {profile.partnerId}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-cyan-300 font-extrabold bg-[#060c21] px-3 py-1.5 rounded-xl border border-cyan-400/50">
              <Monitor className="w-3.5 h-3.5 text-cyan-400" /> Terminal: {profile.terminalId}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-emerald-300 font-extrabold bg-[#060c21] px-3 py-1.5 rounded-xl border border-emerald-400/50">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> License: {profile.regNumber}
            </span>
            <span className="flex items-center gap-1.5 text-gray-200 bg-[#060c21] px-3 py-1.5 rounded-xl border border-[#1d2f5e]">
              <MapPin className="w-3.5 h-3.5 text-rose-400" /> {profile.address}, {profile.city}
            </span>
            <span className="flex items-center gap-1.5 text-gray-200 bg-[#060c21] px-3 py-1.5 rounded-xl border border-[#1d2f5e]">
              <User className="w-3.5 h-3.5 text-cyan-400" /> {profile.ownerName} ({profile.phone})
            </span>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* HERO SECTION 2: PROMINENT STORE COUNTER QR CODE STANDEE (HIGH VIS)     */}
      {/* --------------------------------------------------------------------- */}
      <div className="p-6 md:p-8 rounded-3xl bg-[#09112a] border-2 border-cyan-400 shadow-2xl relative overflow-hidden print:hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Column: Large High-Contrast Store Counter QR Code */}
          <div className="lg:col-span-5 p-5 rounded-2xl bg-white text-slate-950 border-4 border-amber-400 text-center space-y-3 shadow-2xl relative">
            <div className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider inline-block">
              OFFICIAL STORE COUNTER QR CODE
            </div>

            {/* QR Image Box */}
            <div className="bg-slate-950 p-3 rounded-2xl inline-block shadow-lg mx-auto">
              {qrCodeDataUrl ? (
                <img src={qrCodeDataUrl} alt="Store Counter QR Code" className="w-48 h-48 md:w-56 md:h-56 mx-auto rounded-xl bg-white p-2" />
              ) : (
                <div className="w-56 h-56 bg-gray-800 animate-pulse rounded-xl flex items-center justify-center text-xs text-gray-400">
                  Generating QR...
                </div>
              )}
            </div>

            <div className="font-mono text-xs font-black text-slate-950 bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-300 inline-block">
              Partner ID: {profile.partnerId} • {profile.terminalId}
            </div>

            <div className="text-xs font-extrabold text-slate-900 leading-snug">
              SCAN WITH PHONE CAMERA TO UPLOAD &amp; PRINT DOCUMENTS OR PAY VIA UPI
            </div>

            {qrSimulateScanned && (
              <div className="absolute inset-0 bg-emerald-950/95 text-emerald-300 flex flex-col items-center justify-center p-4 space-y-2 animate-fade-in rounded-xl">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
                <div className="font-black text-base text-white">Customer Connected!</div>
                <div className="text-xs text-gray-200">Customer scanned QR code at counter...</div>
              </div>
            )}
          </div>

          {/* Right Column: Print Actions & Standee Information */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/40 mb-2">
                <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                SHOP COUNTER QR STANDEE &amp; POSTER GENERATOR
              </div>
              <h2 className="text-2xl font-black text-white">
                Print Your Shop Counter Standee Poster
              </h2>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Display this official QR code at your shop counter. Walk-in citizens scan with their smartphone camera to upload documents for 60-second instant printing or complete UPI payments with instant Soundbox voice confirmation.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowQrPrintModal(true)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-xs shadow-xl shadow-amber-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Printer className="w-5 h-5 text-slate-950" />
                <span>Print Counter Standee (A5 / A4)</span>
              </button>

              <button
                onClick={handleSimulateCustomerScan}
                className="px-4 py-3.5 rounded-2xl bg-[#14234c] hover:bg-[#1f3570] border border-cyan-400/40 text-cyan-200 text-xs font-extrabold flex items-center gap-2 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-cyan-400" />
                <span>Test Customer Scan</span>
              </button>
            </div>

            {/* Key Benefits Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-300 pt-2">
              <div className="p-3 rounded-xl bg-[#050b1d] border border-[#182959] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Zero queue delays at counter</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050b1d] border border-[#182959] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>GPay, PhonePe &amp; Paytm UPI</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050b1d] border border-[#182959] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Automated preflight file parsing</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050b1d] border border-[#182959] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>0% Commission retention</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Telemetry Stats Bar */}
      <div className="p-4 rounded-2xl bg-[#091129] border border-[#1a2c59] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs print:hidden">
        <div className="flex items-center gap-3 text-gray-300">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
            <IndianRupee className="w-4 h-4" />
          </div>
          <div>
            <div className="font-extrabold text-white text-sm font-mono">₹{todayTotalRevenue.toLocaleString("en-IN")}</div>
            <div className="text-[11px] text-gray-400">Today's Revenue</div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-300">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <div className="font-extrabold text-white text-sm font-mono">{todayTotalTransactions} Jobs</div>
            <div className="text-[11px] text-gray-400">Fulfillments</div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-300">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
            <Boxes className="w-4 h-4" />
          </div>
          <div>
            <div className="font-extrabold text-white text-sm font-mono">{activeServicesCount} / {totalServicesCount}</div>
            <div className="text-[11px] text-gray-400">Offered Services</div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-300">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
            <Percent className="w-4 h-4" />
          </div>
          <div>
            <div className="font-extrabold text-emerald-400 text-sm font-mono">0% Commission</div>
            <div className="text-[11px] text-gray-400">Store Keep</div>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* DASHBOARD TAB NAVIGATION BAR                                         */}
      {/* --------------------------------------------------------------------- */}
      <div className="p-1.5 rounded-2xl bg-[#09112a] border border-[#1b2b57] flex items-center gap-1 overflow-x-auto no-scrollbar print:hidden">
        {[
          { key: "overview_services", label: "🏪 Offered Services Directory", icon: Boxes, badge: `${activeServicesCount} Active` },
          { key: "orders", label: "📋 Live Counter Queue", icon: Package, badge: `${orders.length} Active` },
          { key: "kyc_desk", label: "🏛️ Govt Citizen KYC Desk", icon: Landmark, badge: "Aadhaar/PAN" },
          { key: "pos", label: "💳 Quick Counter POS", icon: CreditCard, badge: "Soundbox UPI" },
          { key: "ledger", label: "📊 Daily Ledger", icon: IndianRupee, badge: "0% Surcharge" },
          { key: "spooler", label: "🖨️ Hardware Daemon", icon: Monitor, badge: "Ready" }
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === t.key
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 font-black"
                : "text-gray-400 hover:text-white hover:bg-[#121f47]"
            }`}
          >
            <t.icon className="w-4 h-4" />
            <span>{t.label}</span>
            {t.badge && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeTab === t.key ? "bg-slate-950/30 text-slate-950 font-black" : "bg-[#16254f] text-gray-300"
              }`}>
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* --------------------------------------------------------------------- */}
      {/* TAB 1: ALL SERVICES PROVIDED BY PARTNER DIRECTORY ("ALL SERVICES")     */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "overview_services" && (
        <div className="space-y-5 print:hidden">
          {/* Services Category Filter & Search Bar */}
          <div className="p-4 rounded-2xl bg-[#091129] border border-[#1b2b57] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-gray-400 font-semibold mr-1">Sector:</span>
              {[
                { id: "all", label: "All Services" },
                { id: "print_copy", label: "🖨️ Print & Copy" },
                { id: "govt_kyc", label: "🏛️ Govt Citizen KYC" },
                { id: "binding_finishing", label: "📚 Binding & Lamination" },
                { id: "apparel_merch", label: "👕 DTF & Custom Apparel" },
                { id: "banking_utility", label: "💳 AEPS & Utility" }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setServiceCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                    serviceCategoryFilter === cat.id
                      ? "bg-cyan-400 text-slate-950 font-extrabold shadow"
                      : "bg-[#101c40] text-gray-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search offered services..."
                  value={serviceSearchQuery}
                  onChange={e => setServiceSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 bg-[#050b1d] border border-[#203163] rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                onClick={() => setShowAddServiceModal(true)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1 whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" /> + Custom Service
              </button>
            </div>
          </div>

          {/* Services Matrix Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredServices.map(srv => {
              const margin = srv.sellingPrice - srv.costPrice;
              const marginPercent = srv.sellingPrice > 0 ? Math.round((margin / srv.sellingPrice) * 100) : 100;

              return (
                <div
                  key={srv.id}
                  className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between relative ${
                    srv.isActive
                      ? "bg-[#091129] border-[#1d2d5e] hover:border-cyan-500/50 shadow-lg"
                      : "bg-[#060a17] border-gray-800 opacity-60"
                  }`}
                >
                  <div>
                    {/* Header Code & Active Toggle */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#101b3f] text-cyan-300 border border-[#203266]">
                        {srv.code}
                      </span>

                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold ${srv.isActive ? "text-emerald-400" : "text-gray-500"}`}>
                          {srv.isActive ? "ACTIVE" : "DISABLED"}
                        </span>
                        <button
                          onClick={() => handleToggleService(srv.id)}
                          className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                            srv.isActive ? "bg-emerald-500" : "bg-gray-700"
                          }`}
                          title="Toggle service availability at your counter"
                        >
                          <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${
                            srv.isActive ? "translate-x-4" : "translate-x-0"
                          }`} />
                        </button>
                      </div>
                    </div>

                    <h4 className="text-sm font-extrabold text-white leading-snug">{srv.name}</h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{srv.description}</p>

                    {/* Price & Margin Card */}
                    <div className="mt-4 p-3 rounded-xl bg-[#050b1c] border border-[#16254e] space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Partner Selling Rate:</span>
                        <div className="flex items-center gap-1 font-mono">
                          <span className="text-gray-400 text-[11px]">₹</span>
                          <input
                            type="number"
                            min="0"
                            value={srv.sellingPrice}
                            onChange={e => handleUpdateServicePrice(srv.id, parseFloat(e.target.value) || 0)}
                            className="w-16 px-1.5 py-0.5 bg-[#0a122e] border border-[#213366] rounded text-cyan-300 font-extrabold text-right focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-gray-400">
                        <span>Unit Supply Cost:</span>
                        <span className="font-mono text-gray-300">₹{srv.costPrice}</span>
                      </div>

                      <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-[#132042]">
                        <span className="text-gray-400">Store Profit Margin:</span>
                        <span className="font-mono font-bold text-emerald-400">
                          ₹{margin.toFixed(1)} ({marginPercent}% Margin)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Today's Metrics & Action */}
                  <div className="mt-4 pt-3 border-t border-[#182650] flex items-center justify-between text-xs">
                    <div>
                      <div className="text-[10px] text-gray-400 uppercase font-semibold">Today Fulfillments</div>
                      <div className="font-mono font-bold text-white">
                        {srv.todayCount} Jobs • <span className="text-emerald-400">₹{srv.todayRevenue}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (onSpoolJob) {
                          onSpoolJob({
                            id: `${srv.code}-${Math.floor(100 + Math.random() * 900)}`,
                            source: "Offered Services Desk",
                            file: `${srv.name}.pdf`,
                            pages: 1,
                            copies: 1,
                            color: "Color",
                            type: srv.name,
                            status: "Queued",
                            time: "Just now"
                          });
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition flex items-center gap-1"
                    >
                      <Zap className="w-3.5 h-3.5 text-cyan-400" /> Process
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* TAB 2: LIVE STORE ORDERS QUEUE                                        */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "orders" && (
        <div className="p-6 rounded-3xl bg-[#091129] border border-[#1b2b57] shadow-xl space-y-5 print:hidden">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white font-mono uppercase">
              LIVE STORE COUNTER INTAKE QUEUE ({orders.length} ACTIVE)
            </h3>
            <span className="text-xs text-gray-400">Auto-refreshing live stream</span>
          </div>

          <div className="space-y-3">
            {orders.map(o => (
              <div key={o.id} className="bg-[#101b3f] border border-[#233363] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-white font-mono">{o.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${
                      o.status === "New" ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                      o.status === "Preparing" ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" :
                      o.status === "Ready" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" :
                      "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    }`}>
                      {o.status}
                    </span>
                    {o.isKyc && <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10.5px] font-bold border border-amber-500/40">🏛️ Govt KYC</span>}
                    <span className="text-gray-400 text-[11px] font-mono">{o.time}</span>
                  </div>
                  <div className="text-sm font-bold text-cyan-200">{o.item}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    Customer: <b className="text-white">{o.customer}</b> • Mode: {o.mode} • Bill: <b className="text-emerald-400">₹{o.amount}</b>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {o.status !== "Completed" && (
                    <button
                      onClick={() => advanceOrder(o.id)}
                      className="px-4 py-2 rounded-xl text-xs font-black bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-all"
                    >
                      {o.status === "New" ? "Accept & Print" : o.status === "Preparing" ? "Mark Ready" : "Dispatch / Collect"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* TAB 3: GOVT CITIZEN KYC DESK                                          */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "kyc_desk" && (
        <div className="p-6 rounded-3xl bg-[#091129] border border-[#1b2b57] shadow-xl space-y-4 print:hidden">
          <div>
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>Store Partner Government KYC Desk (Central &amp; State Citizen Fulfillment)</span>
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Process walk-in citizen requests directly. Generate verified PVC Smart Cards and official state stamped certificates.
            </p>
          </div>

          <KYCFulfillmentHub
            onInstantSpool={(service, data) => {
              if (onSpoolJob) {
                onSpoolJob({
                  id: `KYC-${Math.floor(100 + Math.random() * 900)}`,
                  source: "KYC Desk",
                  file: `${service.code}_${data.fullName || "Citizen"}.pdf`,
                  pages: 1,
                  copies: 1,
                  color: "Color",
                  type: service.outputFormat === "pvc_smart_card" ? "CR80 PVC UV" : "100 GSM Bond",
                  status: "Queued",
                  time: "Just now",
                  isKyc: true,
                });
              }
            }}
          />
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* TAB 4: QUICK COUNTER POS BILLING                                      */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "pos" && (
        <div className="max-w-xl mx-auto p-6 rounded-3xl bg-[#091129] border border-[#1b2b57] shadow-2xl space-y-5 print:hidden">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Quick Counter POS Billing</h3>
              <p className="text-xs text-gray-400">Instant UPI QR generation with live Soundbox chime</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 font-mono">BILL AMOUNT:</span>
              <div className="text-2xl font-black text-cyan-300 font-mono">₹{posBillAmount}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "B/W Xerox (25 pgs)", price: 50 },
              { label: "Color Prints (20 pgs)", price: 140 },
              { label: "PVC Smart Card UV Print", price: 70 },
              { label: "Thesis Hardcover Binding", price: 250 }
            ].map(preset => (
              <button
                key={preset.label}
                onClick={() => setPosBillAmount(preset.price)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  posBillAmount === preset.price ? "bg-cyan-500/20 border-cyan-400" : "bg-[#101b3f] border-[#203263]"
                }`}
              >
                <div className="text-xs font-bold text-white">{preset.label}</div>
                <div className="text-xs font-extrabold text-cyan-400 font-mono">₹{preset.price}</div>
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsPosUpiOpen(true)}
            className="w-full py-3.5 rounded-2xl bg-cyan-400 text-slate-950 font-black text-xs hover:bg-cyan-300 shadow-lg flex items-center justify-center gap-2 active:scale-95"
          >
            <Volume2 className="w-4 h-4" />
            <span>Generate Soundbox UPI QR (₹{posBillAmount}) →</span>
          </button>

          <UPIPaymentGatewayModal
            isOpen={isPosUpiOpen}
            onClose={() => setIsPosUpiOpen(false)}
            onPaymentSuccess={() => setIsPosUpiOpen(false)}
            amount={posBillAmount}
            orderDescription="Counter POS Bill"
            onOpenGatewaySetup={onOpenGatewaySetup}
          />
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* TAB 5: DAILY LEDGER & SETTLEMENT                                      */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "ledger" && (
        <div className="p-6 rounded-3xl bg-[#091129] border border-[#1b2b57] shadow-xl space-y-4 print:hidden">
          <div className="text-xs font-extrabold text-white font-mono uppercase">
            DAILY SETTLEMENT &amp; COMMISSION (0% SURCHARGE ON COUNTER)
          </div>
          <div className="bg-[#101b3f] border border-[#233363] rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <div>
              <div className="text-gray-400">Total Settled via UPI to Bank:</div>
              <div className="text-xl font-black text-white font-mono">₹4,290.00</div>
            </div>
            <div>
              <div className="text-gray-400">Cash in Drawer:</div>
              <div className="text-xl font-black text-emerald-400 font-mono">₹1,190.00</div>
            </div>
            <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs">
              Export Tally / CSV Report
            </button>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* TAB 6: HARDWARE SPOOLER CONSOLE                                       */}
      {/* --------------------------------------------------------------------- */}
      {activeTab === "spooler" && (
        <div className="p-6 rounded-3xl bg-[#091129] border border-[#1b2b57] shadow-xl space-y-4 print:hidden">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                <Monitor className="w-4 h-4 text-cyan-400" />
                <span>Shop Windows PC Hardware Spooler Daemon</span>
              </h3>
              <p className="text-xs text-gray-400">Connected thermal receipt printers, PVC card printers, and Soundbox</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
              🟢 Spooler Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#101b3f] border border-[#233363]">
              <div className="text-gray-400 font-bold mb-1">Laser Printer</div>
              <div className="font-extrabold text-white">HP LaserJet M126 (USB)</div>
              <div className="text-emerald-400 text-[10.5px] mt-1">Ready • Paper Loaded</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#101b3f] border border-[#233363]">
              <div className="text-gray-400 font-bold mb-1">PVC Card Printer</div>
              <div className="font-extrabold text-white">Evolis Primacy 2 (CR80 UV)</div>
              <div className="text-emerald-400 text-[10.5px] mt-1">Ready • Ribbon 88%</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#101b3f] border border-[#233363]">
              <div className="text-gray-400 font-bold mb-1">UPI Soundbox</div>
              <div className="font-extrabold text-white">Paytm / Axis Soundbox 4G</div>
              <div className="text-emerald-400 text-[10.5px] mt-1">Online • Voice Chime Active</div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* PRINTABLE QR STANDEE / POSTER OVERLAY MODAL                          */}
      {/* --------------------------------------------------------------------- */}
      {showQrPrintModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:static">
          <div className="bg-[#0b132e] border-2 border-amber-400 rounded-3xl max-w-2xl w-full p-6 md:p-8 space-y-6 shadow-2xl relative print:bg-white print:text-black print:border-none print:shadow-none print:max-w-none print:w-full print:p-0">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#1f2e5c] print:hidden">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300 flex items-center justify-center">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">Print Store Counter QR Standee / Poster</h3>
                  <p className="text-xs text-gray-400">High-resolution vector printout for shop counter display</p>
                </div>
              </div>

              <button
                onClick={() => setShowQrPrintModal(false)}
                className="w-8 h-8 rounded-full bg-gray-800 text-gray-300 hover:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Standee Format Switcher */}
            <div className="flex items-center gap-2 text-xs print:hidden">
              <span className="text-gray-400 font-semibold">Print Size:</span>
              <button
                onClick={() => setQrStandeeFormat("a5_standee")}
                className={`px-3 py-1.5 rounded-lg font-bold ${qrStandeeFormat === "a5_standee" ? "bg-amber-400 text-slate-950" : "bg-[#132047] text-gray-300"}`}
              >
                A5 Desk Standee (148 × 210 mm)
              </button>
              <button
                onClick={() => setQrStandeeFormat("a4_poster")}
                className={`px-3 py-1.5 rounded-lg font-bold ${qrStandeeFormat === "a4_poster" ? "bg-amber-400 text-slate-950" : "bg-[#132047] text-gray-300"}`}
              >
                A4 Wall Poster (210 × 297 mm)
              </button>
              <button
                onClick={() => setQrStandeeFormat("tent_card")}
                className={`px-3 py-1.5 rounded-lg font-bold ${qrStandeeFormat === "tent_card" ? "bg-amber-400 text-slate-950" : "bg-[#132047] text-gray-300"}`}
              >
                Table Tent Card (100 × 150 mm)
              </button>
            </div>

            {/* HIGH-RESOLUTION PRINTABLE STANDEE SHEET */}
            <div className="p-8 rounded-2xl bg-white text-slate-950 border-4 border-amber-400 shadow-2xl text-center space-y-6 mx-auto print:border-2 print:border-black print:shadow-none print:w-full print:m-0">
              {/* Header Logo & Store Name */}
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-amber-700" />
                  VERIFIED STORE COUNTER NODE
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 leading-tight">
                  {profile.businessName}
                </h2>
                <div className="text-xs text-gray-600 font-bold">
                  {profile.address}, {profile.city} • Contact: {profile.phone}
                </div>
              </div>

              {/* QR Code Center Box */}
              <div className="p-6 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-400 inline-block shadow-inner mx-auto">
                {qrCodeDataUrl ? (
                  <img src={qrCodeDataUrl} alt="Store Counter QR Code" className="w-56 h-56 mx-auto rounded-xl border-2 border-slate-950 shadow-md" />
                ) : (
                  <div className="w-56 h-56 bg-gray-200 animate-pulse rounded-xl flex items-center justify-center text-xs">
                    Generating...
                  </div>
                )}
                <div className="mt-3 font-mono text-sm font-black text-slate-900 bg-amber-200 px-4 py-1.5 rounded-lg border border-amber-400 inline-block">
                  Partner ID: {profile.partnerId} • {profile.terminalId}
                </div>
              </div>

              {/* Instructions */}
              <div className="space-y-2 max-w-md mx-auto">
                <div className="text-base font-black text-slate-900 uppercase tracking-wide">
                  SCAN WITH PHONE CAMERA
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-800 font-bold">
                  <div className="p-2 rounded bg-gray-100 border border-gray-300">
                    📄 Upload Documents to Print in 60s
                  </div>
                  <div className="p-2 rounded bg-gray-100 border border-gray-300">
                    💳 Pay Instantly via PhonePe / GPay UPI
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t-2 border-gray-200 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                <span>ePOG Universal Retail &amp; Digital Suvidha Network</span>
                <span>License: {profile.regNumber}</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-2 print:hidden">
              <button
                onClick={() => setShowQrPrintModal(false)}
                className="px-4 py-2.5 rounded-xl bg-[#142247] text-gray-300 hover:text-white text-xs font-bold"
              >
                Cancel
              </button>

              <button
                onClick={handlePrintQrStandee}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-xl flex items-center gap-2 hover:from-amber-300"
              >
                <Printer className="w-4 h-4" />
                <span>Print Standee Poster Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* PARTNER CREDENTIAL SWITCHER MODAL                                    */}
      {/* --------------------------------------------------------------------- */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1433] border-2 border-cyan-400 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-[#213363]">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-extrabold text-white">Partner SaaS Portal Authentication</h3>
              </div>
              <button
                onClick={() => setShowLoginModal(false)}
                className="w-7 h-7 rounded-full bg-gray-800 text-gray-300 hover:text-white flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePartnerLogin} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-300 font-bold mb-1 block">Partner ID / Terminal ID</label>
                <input
                  type="text"
                  value={loginPartnerIdInput}
                  onChange={e => setLoginPartnerIdInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <div>
                <label className="text-gray-300 font-bold mb-1 block">Security Secret PIN / OTP</label>
                <input
                  type="password"
                  value={loginPinInput}
                  onChange={e => setLoginPinInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-[#071029] border border-[#1b2b54] text-[11px] text-gray-300">
                Authorized counter credentials grant access to hardware spoolers, 0% commission POS billing, and government KYC fulfillment desks.
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs shadow-lg transition-all"
              >
                Authenticate &amp; Launch Dashboard →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --------------------------------------------------------------------- */}
      {/* ADD CUSTOM SERVICE MODAL                                             */}
      {/* --------------------------------------------------------------------- */}
      {showAddServiceModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1433] border-2 border-emerald-400 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-[#213363]">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-extrabold text-white">Add Custom Service to Offered Directory</h3>
              </div>
              <button
                onClick={() => setShowAddServiceModal(false)}
                className="w-7 h-7 rounded-full bg-gray-800 text-gray-300 hover:text-white flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustomService} className="space-y-3.5 text-xs">
              <div>
                <label className="text-gray-300 font-bold mb-1 block">Service Name</label>
                <input
                  type="text"
                  value={newServiceName}
                  onChange={e => setNewServiceName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-bold focus:outline-none focus:border-emerald-400"
                  placeholder="e.g. Passport Size Photo (Set of 8)"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 font-bold mb-1 block">Service Code</label>
                  <input
                    type="text"
                    value={newServiceCode}
                    onChange={e => setNewServiceCode(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-mono font-bold focus:outline-none focus:border-emerald-400"
                    placeholder="e.g. PASSPORT-8"
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-bold mb-1 block">Category Sector</label>
                  <select
                    value={newServiceCategory}
                    onChange={e => setNewServiceCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-bold focus:outline-none focus:border-emerald-400"
                  >
                    <option value="print_copy">🖨️ Print &amp; Copy</option>
                    <option value="govt_kyc">🏛️ Govt Citizen KYC</option>
                    <option value="binding_finishing">📚 Binding &amp; Lamination</option>
                    <option value="apparel_merch">👕 DTF &amp; Apparel</option>
                    <option value="banking_utility">💳 AEPS &amp; Utility</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 font-bold mb-1 block">Partner Selling Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={newServicePrice}
                    onChange={e => setNewServicePrice(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-mono font-extrabold focus:outline-none focus:border-emerald-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-bold mb-1 block">Unit Cost Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={newServiceCost}
                    onChange={e => setNewServiceCost(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white font-mono font-extrabold focus:outline-none focus:border-emerald-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-300 font-bold mb-1 block">Short Description</label>
                <input
                  type="text"
                  value={newServiceDesc}
                  onChange={e => setNewServiceDesc(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#050b1d] border border-[#213363] rounded-xl text-white focus:outline-none focus:border-emerald-400"
                  placeholder="e.g. Studio 8 passport photo sheet on glossy card"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg transition-all"
              >
                Add Service to Offered Directory →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
