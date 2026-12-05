import React, { useState, useEffect, useMemo } from "react";
import {
  Printer, Layers, BookOpen, Package, Book, FileText, Contact, Mail, Stamp,
  CreditCard, Image, Gift, MapPin, Search, Clock, Star, ChevronRight, ChevronDown,
  ChevronLeft, Upload, Plus, Minus, Check, Truck, Home, ShoppingCart, User, Users,
  Building2, TrendingUp, DollarSign, AlertCircle, ArrowLeft, X, Phone, CheckCircle2,
  Circle, Bike, Store, Bell, Wallet, ShieldCheck, Zap, QrCode, MessageCircle,
  RefreshCw, Power, ScanLine, Lock, Percent, Send, Cpu, Wifi, Monitor, IndianRupee,
  Sparkles, Sliders, PlayCircle, Settings, HelpCircle, HardDrive, Share2, Landmark,
  Award, Eye, FileCheck, ArrowRight, Camera, Fingerprint, Volume2, Smartphone,
  Globe, Database, LayoutGrid, Maximize2, Minimize2, Columns, Terminal, Activity, BarChart3, ClipboardCheck, Car, Atom, Boxes
} from "lucide-react";
import { KYCFulfillmentHub } from "./components/KYCFulfillmentHub";
import { DocumentRenderer } from "./components/DocumentRenderer";
import { CameraCaptureModal } from "./components/CameraCaptureModal";
import { BiometricAuthModal, BiometricAuthResult } from "./components/BiometricAuthModal";
import { UPIPaymentGatewayModal, PaymentResult } from "./components/UPIPaymentGatewayModal";
import { DigiPayMerchantHub } from "./components/DigiPayMerchantHub";
import { LAMINATION_OPTIONS } from "./data/laminationOptions";
import { CENTRAL_KYC_SERVICES, STATE_KYC_SERVICES, ALL_KYC_SERVICES } from "./data/kycServices";
import { KYCServiceItem, LaminationType } from "./types";
import { EPOGLogo, ePOGLogo, EpogLogo } from "./components/EpogLogo";
import { LanguageSelector } from "./components/LanguageSelector";
import { INDIAN_LANGUAGES, getTranslation, playIndianLanguageVoiceAnnouncement } from "./data/languages";
import { EpogQRPrintSuite, EpogQRPrintJob } from "./components/EpogQRPrintSuite";
import { CustomerFillingForm } from "./components/CustomerFillingForm";
import { CommercialSaaSHub } from "./components/CommercialSaaSHub";
import { TenantFrontPageCreator } from "./components/TenantFrontPageCreator";
import { SpreadsheetDBMS } from "./components/SpreadsheetDBMS";
import { GovernmentSchemesComplianceHub } from "./components/GovernmentSchemesComplianceHub";
import { ModulesGridTiles } from "./components/ModulesGridTiles";
import { PlatformSettingsHub } from "./components/PlatformSettingsHub";
import FrontViewPreviewPanel from "./components/FrontViewPreviewPanel";
import { PaymentGatewayIntegrationSuite } from "./components/PaymentGatewayIntegrationSuite";
import { SOPSystemImplementationMonitor } from "./components/SOPSystemImplementationMonitor";
import { VehicleParkingQRStudio } from "./components/VehicleParkingQRStudio";
import { CitizenSuvidhaKendraGSTHub } from "./components/CitizenSuvidhaKendraGSTHub";
import { QuantumPhysicsComputingStudio } from "./components/QuantumPhysicsComputingStudio";
import { PartnerSelfInstallationPackage } from "./components/PartnerSelfInstallationPackage";
import { StorePartnerDashboard } from "./components/StorePartnerDashboard";
import { ThePrintingHubSuite } from "./components/ThePrintingHubSuite";
import EPOGkidzWorksheetGenerator from "./components/ePOGkidzWorksheetGenerator";
import { MerchPODHub } from "./components/epog_merch/MerchPODHub";
import AgenticAIDocumentInspectorModal from "./components/AgenticAIDocumentInspectorModal";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { PrintQR } from "./components/PrintQR";
import { CustomerQREntryGate } from "./components/CustomerQREntryGate";
import { CustomerPhoneLoginPrint } from "./components/CustomerPhoneLoginPrint";
import { EpogPressHubSuite } from "./components/epog_press/EpogPressHubSuite";
import { EPOGDemoStation } from "./components/epog_station/ePOGDemoStation";
import { TempCacheAndLogHub } from "./components/TempCacheAndLogHub";
import { EpogEstampGovernmentHub } from "./components/epog_estamp/EpogEstampGovernmentHub";





// ---------------------------------------------------------------------------
// Design Tokens & Colors
// ---------------------------------------------------------------------------
const C = {
  bg: "#080b1a",
  navy: "#0c1230",
  navy2: "#111a3d",
  navy3: "#161f4a",
  border: "#232d5c",
  cyan: "#22d3ee",
  violet: "#8b5cf6",
  amber: "#f59e0b",
  emerald: "#10b981",
  rose: "#f43f5e",
  text: "#e8ecfb",
  muted: "#8a92c2",
  faint: "#5a6294",
};

const fDisplay = { fontFamily: "'Space Grotesk', sans-serif" };
const fBody = { fontFamily: "'Inter', sans-serif" };
const fMono = { fontFamily: "'JetBrains Mono', monospace" };

// ---------------------------------------------------------------------------
// Retail DTP Core Categories
// ---------------------------------------------------------------------------
const CATEGORIES = [
  { id: "xerox", name: "Xerox & Prints", icon: Printer, unit: "per page", price: 2, color: C.cyan, popular: true },
  { id: "kyc_desk", name: "Govt KYC & ID Cards", icon: Landmark, unit: "per document", price: 50, color: C.amber, popular: true, isKyc: true },
  { id: "lamination", name: "Lamination", icon: Layers, unit: "per sheet", price: 15, color: C.violet, popular: true },
  { id: "spiral", name: "Spiral Binding", icon: BookOpen, unit: "per book", price: 40, color: C.amber, popular: true },
  { id: "stationery", name: "Stationery", icon: Package, unit: "per item", price: 10, color: C.emerald },
  { id: "bookbinding", name: "Hardcover Binding", icon: Book, unit: "per book", price: 120, color: C.cyan },
  { id: "project", name: "Project / Thesis Work", icon: FileText, unit: "per set", price: 250, color: C.violet, popular: true },
  { id: "visiting", name: "Visiting Cards", icon: Contact, unit: "per 100 pcs", price: 199, color: C.amber },
  { id: "invitation", name: "Invitation Cards", icon: Mail, unit: "per 50 pcs", price: 499, color: C.emerald },
  { id: "stamps", name: "Rubber Stamps & Seals", icon: Stamp, unit: "per piece", price: 149, color: C.cyan },
  { id: "idcards", name: "PVC Smart ID Cards", icon: CreditCard, unit: "per piece", price: 60, color: C.violet, popular: true },
  { id: "posters", name: "Posters & Banners", icon: Image, unit: "per poster", price: 89, color: C.amber },
];

const STORES = [
  { id: 1, name: "Sri Balaji DTP & Xerox Center", rating: 4.8, eta: "12 min", distance: "1.2 km", tags: ["Xerox", "Govt KYC", "Binding", "Visiting Cards"], address: "Near City Bus Stand, SVP Nagar" },
  { id: 2, name: "Quick Print & Xerox Studio", rating: 4.6, eta: "15 min", distance: "1.8 km", tags: ["Posters", "Lamination", "Gifts"], address: "Shop 4, Anand Complex, Sedam Rd" },
  { id: 3, name: "Gulbarga Fast Copy Point", rating: 4.9, eta: "8 min", distance: "0.8 km", tags: ["Central KYC", "State Schemes", "Stamps"], address: "Opp. Govt College, Station Rd" },
];

const INITIAL_JOBS = [
  { id: "A482", source: "KYC Desk", file: "eAadhaar_PVC_SmartCard.pdf", pages: 1, copies: 1, color: "Color", type: "CR80 PVC UV", status: "Printing", time: "Just now", isKyc: true },
  { id: "B217", source: "WhatsApp", file: "Bhoomi_RTC_Survey_142.pdf", pages: 2, copies: 2, color: "Color", type: "100 GSM Bond", status: "Queued", time: "1 min ago", isKyc: true },
  { id: "A481", source: "QR Scan", file: "Project_Thesis_Report.pdf", pages: 24, copies: 2, color: "B/W", type: "Double-sided Spiral", status: "Done", time: "4 mins ago" },
  { id: "B216", source: "Delivery App", file: "Income_Caste_Certificate.pdf", pages: 1, copies: 3, color: "Color", type: "Laminated Certificate", status: "Done", time: "7 mins ago", isKyc: true },
];

const STATUS_STEPS = [
  { key: "placed", label: "Order Received", icon: Check },
  { key: "confirmed", label: "Store Print Queued", icon: Store },
  { key: "preparing", label: "Printing & PVC Lamination", icon: Printer },
  { key: "pickup", label: "Rider Picked Up", icon: Bike },
  { key: "delivered", label: "Delivered to Doorstep", icon: Package },
];

const ADMIN_STORES_PENDING = [
  { id: 101, name: "Modern Graphic & DTP House", area: "Sedam Road, Kalaburagi", docs: 4, phone: "+91 98452 11201" },
  { id: 102, name: "Akshara Xerox & CSC Point", area: "Station Road, Kalaburagi", docs: 3, phone: "+91 94481 44520" },
  { id: 103, name: "Campus Multi-Prints & KYC", area: "University Campus Road", docs: 5, phone: "+91 81472 99014" },
];

// ---------------------------------------------------------------------------
// Shared UI Primitives
// ---------------------------------------------------------------------------
function Chip({ children, color = C.cyan }: { children: React.ReactNode; color?: string }) {
  return (
    <span
      className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
      style={{ background: `${color}20`, color, border: `1px solid ${color}40`, ...fBody }}
    >
      {children}
    </span>
  );
}

function Stepper({ value, onChange, min = 1 }: { value: number; onChange: (v: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors active:scale-95"
        style={{ background: C.navy3, border: `1px solid ${C.border}`, color: C.text }}
      >
        <Minus size={13} />
      </button>
      <span className="w-7 text-center font-bold text-xs" style={{ ...fMono, color: C.text }}>{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors active:scale-95 font-bold"
        style={{ background: C.cyan, color: "#04121a" }}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}

function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative w-full max-w-sm mx-auto rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border-4"
      style={{ height: "760px", background: C.bg, borderColor: "#1e293b", boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.7)" }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 rounded-b-xl z-20" style={{ background: "#050711" }} />
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[11px]" style={{ color: C.faint, ...fMono }}>
      <span>10:30</span>
      <span className="font-bold tracking-wider text-[10px]" style={{ color: C.cyan }}>EPOG 5G 5G</span>
      <span>98%</span>
    </div>
  );
}

function BottomNav({ screen, setScreen, cartCount }: { screen: string; setScreen: (s: string) => void; cartCount: number }) {
  const items = [
    { key: "home", label: "Explore", icon: Home },
    { key: "kyc", label: "Govt KYC", icon: Landmark },
    { key: "cart", label: "Cart", icon: ShoppingCart, badge: cartCount },
    { key: "orders", label: "Track", icon: Package },
  ];
  return (
    <div className="flex items-center justify-around py-2 border-t sticky bottom-0 z-10 backdrop-blur-md" style={{ background: `${C.navy}ee`, borderColor: C.border }}>
      {items.map((it) => {
        const active = screen === it.key || (it.key === "home" && ["home", "category", "configure"].includes(screen));
        return (
          <button key={it.key} onClick={() => setScreen(it.key)} className="flex flex-col items-center gap-0.5 relative px-2.5 py-1">
            <it.icon size={17} color={active ? C.cyan : C.faint} strokeWidth={active ? 2.5 : 1.8} />
            {it.badge > 0 && (
              <span className="absolute -top-0.5 right-1 w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold" style={{ background: C.rose, color: "#fff" }}>
                {it.badge}
              </span>
            )}
            <span className="text-[10px] font-semibold" style={{ color: active ? C.cyan : C.faint, ...fBody }}>
              {it.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function QRPattern({ size = 110 }: { size?: number }) {
  return (
    <div className="rounded-xl p-2 bg-white flex items-center justify-center shadow-lg" style={{ width: size, height: size }}>
      <div className="w-full h-full border-2 border-black p-1 flex flex-col justify-between">
        <div className="flex justify-between">
          <div className="w-5 h-5 bg-black" />
          <div className="w-5 h-5 bg-black" />
        </div>
        <div className="flex justify-center items-center">
          <div className="w-3 h-3 bg-black rounded-full animate-ping" />
        </div>
        <div className="flex justify-between items-end">
          <div className="w-5 h-5 bg-black" />
          <div className="w-3 h-3 bg-black" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer: Home Screen
// ---------------------------------------------------------------------------
function HomeScreen({
  onPickCategory,
  onScanCounter,
  onOpenKYC,
  onOpenLiveCamera,
  onOpenBiometric,
  onOpenSoundbox,
  onOpenEpogQRPrint,
  onOpenFillingForm,
  onOpenSaaSHub,
}: {
  onPickCategory: (cat: any) => void;
  onScanCounter: () => void;
  onOpenKYC: () => void;
  onOpenLiveCamera: () => void;
  onOpenBiometric: () => void;
  onOpenSoundbox: () => void;
  onOpenEpogQRPrint?: () => void;
  onOpenFillingForm?: () => void;
  onOpenSaaSHub?: () => void;
}) {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("Kalaburagi (SVP Nagar)");

  const filteredCategories = CATEGORIES.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="px-4 pb-20 pt-2">
      {/* Location Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5 cursor-pointer">
          <MapPin size={15} color={C.cyan} />
          <div>
            <div className="text-[10px] text-gray-400 font-mono">DELIVER TO / CURRENT STORE</div>
            <div className="text-xs font-bold text-white flex items-center gap-1">
              <span>{selectedCity}</span>
              <ChevronDown size={12} />
            </div>
          </div>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#111a3d] border border-[#232d5c]">
          <Bell size={15} color={C.muted} />
        </div>
      </div>

      {/* Quick Search */}
      <div className="relative mb-3">
        <Search size={15} className="absolute left-3 top-2.5 text-gray-400" />
        <input
          type="text"
          placeholder="Search Xerox, Aadhaar PVC, Thesis, Stamps..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* 3-in-1 Hardware Actions Row: Camera, Biometrics & UPI Soundbox */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <button
          onClick={onOpenLiveCamera}
          className="bg-[#111a3d] border border-[#232d5c] hover:border-cyan-400 rounded-xl p-2.5 text-center flex flex-col items-center gap-1 transition-all active:scale-95"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
            <Camera size={16} />
          </div>
          <span className="text-[10px] font-bold text-white">Live Camera</span>
          <span className="text-[8px] text-cyan-300 font-mono">Photo & Doc</span>
        </button>

        <button
          onClick={onOpenBiometric}
          className="bg-[#111a3d] border border-[#232d5c] hover:border-amber-400 rounded-xl p-2.5 text-center flex flex-col items-center gap-1 transition-all active:scale-95"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center">
            <Fingerprint size={16} />
          </div>
          <span className="text-[10px] font-bold text-white">RD Biometrics</span>
          <span className="text-[8px] text-amber-300 font-mono">UIDAI & AePS</span>
        </button>

        <button
          onClick={onOpenSoundbox}
          className="bg-[#111a3d] border border-[#232d5c] hover:border-emerald-400 rounded-xl p-2.5 text-center flex flex-col items-center gap-1 transition-all active:scale-95"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
            <Volume2 size={16} />
          </div>
          <span className="text-[10px] font-bold text-white">UPI Soundbox</span>
          <span className="text-[8px] text-emerald-300 font-mono">All Wallets</span>
        </button>
      </div>

      {/* Hero Banner: 15-Min Delivery */}
      <div
        className="rounded-2xl p-4 mb-3 relative overflow-hidden shadow-lg"
        style={{ background: `linear-gradient(135deg, ${C.navy2} 0%, #1e1145 100%)`, border: `1px solid ${C.border}` }}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1 mb-1">
              <span className="w-2 h-2 rounded-full animate-ping" style={{ background: C.emerald }} />
              <span className="text-[10px] font-bold tracking-wider" style={{ color: C.emerald, ...fMono }}>15-MIN QUICK PRINT & DTP</span>
            </div>
            <div className="text-sm font-bold leading-tight" style={{ ...fDisplay, color: C.text }}>Prints & Govt KYC at Doorstep</div>
            <div className="text-[10.5px] mt-1" style={{ color: C.muted, ...fBody }}>Xerox, thesis, PVC cards, and state certs delivered in 15 mins.</div>
          </div>
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ml-2" style={{ background: `${C.cyan}20`, border: `1px solid ${C.cyan}50` }}>
            <Zap size={22} color={C.cyan} />
          </div>
        </div>
      </div>

      {/* Featured Feature: Govt KYC & ID Card Fast Fulfillment */}
      <div
        onClick={onOpenKYC}
        className="flex items-center gap-3 rounded-2xl p-3 mb-3 cursor-pointer active:scale-98 transition-transform"
        style={{ background: `linear-gradient(90deg, #f59e0b1c, ${C.navy2})`, border: `1px solid ${C.amber}50` }}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${C.amber}25` }}>
          <Landmark size={20} color={C.amber} />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold flex items-center gap-1.5" style={{ color: C.text, ...fBody }}>
            <span>Central & State Govt KYC Desk</span>
            <Chip color={C.amber}>Instant PVC</Chip>
          </div>
          <div className="text-[10px]" style={{ color: C.muted, ...fBody }}>
            Aadhaar, PAN, Voter, Bhoomi RTC, Caste/Income & Guarantee schemes
          </div>
        </div>
        <ChevronRight size={15} color={C.muted} />
      </div>

      {/* In-Store Counter Scan Feature */}
      <div
        onClick={onScanCounter}
        className="flex items-center gap-3 rounded-2xl p-3 mb-2 cursor-pointer active:scale-98 transition-transform"
        style={{ background: `linear-gradient(90deg, #10b98118, ${C.navy2})`, border: `1px solid ${C.emerald}44` }}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${C.emerald}25` }}>
          <ScanLine size={20} color={C.emerald} />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold flex items-center gap-1.5" style={{ color: C.text, ...fBody }}>
            <span>Scan & Print at Shop Counter</span>
            <Chip color={C.emerald}>0 wait</Chip>
          </div>
          <div className="text-[10px]" style={{ color: C.muted, ...fBody }}>At DTP store? Send files via QR or WhatsApp instantly</div>
        </div>
        <ChevronRight size={15} color={C.muted} />
      </div>

      {/* ePOG Customer Smart Filling Form Banner */}
      {onOpenFillingForm && (
        <div
          onClick={onOpenFillingForm}
          className="flex items-center gap-3 rounded-2xl p-3 mb-2.5 cursor-pointer active:scale-98 transition-transform"
          style={{ background: `linear-gradient(90deg, #10b98125, #0c1230)`, border: `1px solid #10b98160` }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-emerald-500/20 text-emerald-300">
            <FileText size={20} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold flex items-center gap-1.5 text-white">
              <span>Customer Smart Filling Form</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-emerald-400 text-black">
                6 SELECTION MODES
              </span>
            </div>
            <div className="text-[10px] text-emerald-300/85">
              Text • Image • Both • PDF • Docs • Others (Stamp/Scan/PVC)
            </div>
          </div>
          <ChevronRight size={15} color={C.emerald} />
        </div>
      )}

      {/* ePOG QR-Print Flagship Banner (epog.print) */}
      {onOpenEpogQRPrint && (
        <div
          onClick={onOpenEpogQRPrint}
          className="flex items-center gap-3 rounded-2xl p-3 mb-2 cursor-pointer active:scale-98 transition-transform"
          style={{ background: `linear-gradient(90deg, #22d3ee18, #0c1230)`, border: `1px solid #22d3ee50` }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-cyan-500/20 text-cyan-300">
            <QrCode size={20} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold flex items-center gap-1.5 text-white">
              <span>ePOG QR-Print (epog.print)</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-cyan-400 text-black">
                ZERO-TRACE
              </span>
            </div>
            <div className="text-[10px] text-cyan-300/80">
              Zero-App Scan & Print • Direct UPI • Ephemeral File Shredding
            </div>
          </div>
          <ChevronRight size={15} color={C.cyan} />
        </div>
      )}

      {/* Universal Machine Setup & Standardization Hub Banner */}
      {onOpenSaaSHub && (
        <div
          onClick={onOpenSaaSHub}
          className="flex items-center gap-3 rounded-2xl p-3 mb-4 cursor-pointer active:scale-98 transition-transform"
          style={{ background: `linear-gradient(90deg, #38bdf820, #0c1230)`, border: `1px solid #38bdf855` }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-sky-500/20 text-sky-300">
            <Cpu size={20} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold flex items-center gap-1.5 text-white">
              <span>Machine Specs & Setup Standardization</span>
              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-sky-400 text-black">
                ISO/STQC
              </span>
            </div>
            <div className="text-[10px] text-sky-300/85">
              HP • Canon • Epson • Copiers • Driverless Spooling
            </div>
          </div>
          <ChevronRight size={15} color="#38bdf8" />
        </div>
      )}

      {/* Services Grid */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-bold" style={{ ...fDisplay, color: C.text }}>All Print & DTP Services</span>
        <span className="text-[10px] font-semibold" style={{ color: C.cyan, ...fBody }}>{filteredCategories.length} available</span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {filteredCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              if (cat.isKyc) {
                onOpenKYC();
              } else {
                onPickCategory(cat);
              }
            }}
            className="flex flex-col items-center gap-1.5 rounded-xl py-2 px-1 text-center transition-all hover:border-cyan-500 active:scale-95"
            style={{ background: C.navy2, border: `1px solid ${C.border}` }}
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${cat.color}20` }}>
              <cat.icon size={16} color={cat.color} />
            </div>
            <span className="text-[10px] font-bold leading-tight" style={{ color: C.text, ...fBody }}>{cat.name}</span>
            <span className="text-[9px]" style={{ color: C.muted, ...fMono }}>From ₹{cat.price}</span>
          </button>
        ))}
      </div>

      {/* Nearby DTP Centers */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold" style={{ ...fDisplay, color: C.text }}>Verified DTP Centers Nearby</span>
        <span className="text-[10px] font-semibold" style={{ color: C.cyan, ...fBody }}>View map</span>
      </div>
      <div className="flex flex-col gap-2">
        {STORES.map((s) => (
          <div
            key={s.id}
            onClick={() => onPickCategory(CATEGORIES[0])}
            className="rounded-xl p-2.5 flex items-center justify-between cursor-pointer transition-all hover:bg-opacity-80"
            style={{ background: C.navy2, border: `1px solid ${C.border}` }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: C.navy3 }}>
                <Store size={16} color={C.cyan} />
              </div>
              <div>
                <div className="text-xs font-bold" style={{ color: C.text, ...fBody }}>{s.name}</div>
                <div className="text-[10px]" style={{ color: C.muted, ...fBody }}>{s.distance} • {s.eta} delivery</div>
              </div>
            </div>
            <ChevronRight size={14} color={C.faint} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer: Service Configurator
// ---------------------------------------------------------------------------
function ConfigureScreen({ category, onBack, onAddToCart }: { category: any; onBack: () => void; onAddToCart: (item: any) => void }) {
  const [qty, setQty] = useState(category.id === "xerox" ? 10 : 1);
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw");
  const [sides, setSides] = useState<"single" | "double">("double");
  const [paperType, setPaperType] = useState("75 GSM Normal");
  const [binding, setBinding] = useState("None");
  const [lamination, setLamination] = useState<LaminationType>(category.id === "lamination" ? "a4_125_glossy" : "none");
  const [files, setFiles] = useState<string[]>(["Final_Document_V2.pdf"]);
  const [notes, setNotes] = useState("");

  const isPrintType = ["xerox", "project", "posters", "lamination", "visiting", "idcards"].includes(category.id);

  let baseUnit = category.price;
  if (colorMode === "color") baseUnit = category.id === "xerox" ? 7 : baseUnit * 1.8;
  if (sides === "double" && category.id === "xerox") baseUnit = colorMode === "color" ? 12 : 3;
  if (paperType.includes("100 GSM")) baseUnit += 1.5;
  if (paperType.includes("Glossy")) baseUnit += 5;

  let extraBindingCost = binding === "Spiral" ? 35 : binding === "Hardcover" ? 150 : 0;
  const selectedLamOption = LAMINATION_OPTIONS.find(l => l.id === lamination);
  const laminationCostPerUnit = selectedLamOption ? selectedLamOption.price : 0;
  
  const total = Math.max(1, Math.round((baseUnit + laminationCostPerUnit) * qty + extraBindingCost));

  return (
    <div className="px-4 pb-20 pt-2">
      <div className="flex items-center gap-3 pb-3">
        <button onClick={onBack} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
          <ArrowLeft size={15} color={C.text} />
        </button>
        <div>
          <span className="text-xs font-bold" style={{ ...fDisplay, color: C.text }}>Configure {category.name}</span>
          <div className="text-[10px]" style={{ color: C.muted, ...fBody }}>Base price: ₹{category.price} {category.unit}</div>
        </div>
      </div>

      <div
        className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-5 px-3 mb-3.5 cursor-pointer text-center"
        style={{ borderColor: C.cyan, background: `${C.cyan}0c` }}
        onClick={() => setFiles(f => [...f, `Upload_File_${f.length + 1}.pdf`])}
      >
        <Upload size={20} color={C.cyan} />
        <span className="text-xs font-bold mt-1.5" style={{ color: C.text, ...fBody }}>Tap to upload PDF, DOCX, Images</span>
        <span className="text-[10px]" style={{ color: C.muted, ...fBody }}>Auto page count detection • Max 100MB</span>
      </div>

      {files.length > 0 && (
        <div className="flex flex-col gap-1.5 mb-3.5">
          {files.map((f, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2">
                <FileText size={13} color={C.cyan} />
                <span className="font-medium truncate max-w-[190px]" style={{ color: C.text, ...fBody }}>{f}</span>
              </div>
              <X size={13} color={C.faint} className="cursor-pointer" onClick={() => setFiles(files.filter((_, i) => i !== idx))} />
            </div>
          ))}
        </div>
      )}

      {isPrintType && (
        <>
          <div className="text-[10.5px] font-bold mb-1.5" style={{ color: C.muted, ...fBody }}>COLOR MODE</div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              { id: "bw", label: "Black & White", price: "₹2/pg" },
              { id: "color", label: "Full Color", price: "₹7/pg" },
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setColorMode(m.id as any)}
                className="py-2 px-2.5 rounded-lg text-left flex justify-between items-center"
                style={{
                  background: colorMode === m.id ? `${C.cyan}25` : C.navy2,
                  border: `1px solid ${colorMode === m.id ? C.cyan : C.border}`,
                  color: colorMode === m.id ? C.cyan : C.text,
                  ...fBody
                }}
              >
                <span className="text-xs font-bold">{m.label}</span>
                <span className="text-[10px]" style={fMono}>{m.price}</span>
              </button>
            ))}
          </div>

          <div className="text-[10.5px] font-bold mb-1.5" style={{ color: C.muted, ...fBody }}>PRINT SIDES</div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              { id: "single", label: "Single-sided" },
              { id: "double", label: "Back to Back" },
            ].map(s => (
              <button
                key={s.id}
                onClick={() => setSides(s.id as any)}
                className="py-2 px-2.5 rounded-lg text-left text-xs font-bold"
                style={{
                  background: sides === s.id ? `${C.cyan}25` : C.navy2,
                  border: `1px solid ${sides === s.id ? C.cyan : C.border}`,
                  color: sides === s.id ? C.cyan : C.text,
                  ...fBody
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Lamination Options */}
      <div className="text-[10.5px] font-bold mb-1.5 flex items-center justify-between" style={{ color: C.muted, ...fBody }}>
        <span className="flex items-center gap-1.5 text-cyan-300">
          <Layers size={13} /> LAMINATION & PROTECTIVE SEAL
        </span>
        <span className="text-[9.5px] text-emerald-400 font-mono">MOISTURE & UV PROOF</span>
      </div>

      <div className="grid grid-cols-1 gap-1.5 mb-3.5">
        {LAMINATION_OPTIONS.map(opt => {
          const isSelected = lamination === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setLamination(opt.id)}
              className="py-2 px-2.5 rounded-xl text-left flex items-center justify-between transition-all"
              style={{
                background: isSelected ? `${C.cyan}18` : C.navy2,
                border: `1px solid ${isSelected ? C.cyan : C.border}`,
                color: isSelected ? C.cyan : C.text,
              }}
            >
              <div className="flex-1 min-w-0 pr-2">
                <div className="text-xs font-bold flex items-center gap-1.5">
                  <span>{opt.name}</span>
                  <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-[#0c1230] text-gray-400 border border-[#232d5c]">
                    {opt.thickness}
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 truncate">{opt.description}</div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {opt.price === 0 ? "Free" : `+₹${opt.price}/pg`}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between mb-3 py-2 border-y" style={{ borderColor: C.border }}>
        <span className="text-xs font-bold" style={{ color: C.text, ...fBody }}>Copies / Quantity</span>
        <Stepper value={qty} onChange={setQty} />
      </div>

      <div className="flex items-center justify-between pt-2">
        <div>
          <div className="text-[10px] uppercase font-bold" style={{ color: C.muted, ...fMono }}>Estimated Total</div>
          <div className="text-base font-bold" style={{ ...fMono, color: C.text }}>₹{total}</div>
        </div>
        <button
          onClick={() => onAddToCart({
            id: Date.now(),
            category,
            qty,
            colorMode,
            sides,
            paperType,
            binding,
            lamination: selectedLamOption?.name || "None",
            filesCount: files.length,
            total,
            notes: `${qty} copies • ${colorMode === "color" ? "Color" : "B/W"} • ${selectedLamOption?.name || "No Lamination"}`
          })}
          className="px-5 py-2 rounded-xl text-xs font-bold shadow-lg transition-transform active:scale-95"
          style={{ background: C.cyan, color: "#04121a", ...fBody }}
        >
          Add to Cart →
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer: In-Store Counter Scan Print
// ---------------------------------------------------------------------------
function QuickCounterPrint({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [mode, setMode] = useState<"qr" | "whatsapp">("qr");
  const [code, setCode] = useState("4827");
  const [seconds, setSeconds] = useState(25);
  const [step, setStep] = useState<"connect" | "upload" | "pay" | "success">("connect");
  const [pages, setPages] = useState(6);
  const [copies, setCopies] = useState(2);
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw");
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isUpiGatewayOpen, setIsUpiGatewayOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          setCode(String(Math.floor(1000 + Math.random() * 9000)));
          return 30;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const totalCost = pages * copies * (colorMode === "color" ? 7 : 2);

  return (
    <div className="px-4 pb-6 pt-2">
      <div className="flex items-center gap-3 pb-3">
        <button onClick={onBack} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
          <ArrowLeft size={15} color={C.text} />
        </button>
        <div>
          <span className="text-xs font-bold" style={{ ...fDisplay, color: C.text }}>Counter Instant Print</span>
          <div className="text-[10px] text-emerald-400" style={fBody}>Connected to Sri Balaji DTP Counter #1</div>
        </div>
      </div>

      {step === "connect" && (
        <div className="flex flex-col gap-3">
          <div className="flex rounded-xl p-1" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
            <button
              onClick={() => setMode("qr")}
              className="flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
              style={{ background: mode === "qr" ? C.navy3 : "transparent", color: mode === "qr" ? C.cyan : C.muted, ...fBody }}
            >
              <QrCode size={14} /> Scan Shop QR
            </button>
            <button
              onClick={() => setMode("whatsapp")}
              className="flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
              style={{ background: mode === "whatsapp" ? C.navy3 : "transparent", color: mode === "whatsapp" ? C.emerald : C.muted, ...fBody }}
            >
              <MessageCircle size={14} /> WhatsApp Bot
            </button>
          </div>

          {mode === "qr" ? (
            <div className="rounded-2xl p-4 flex flex-col items-center text-center" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
              <div className="text-[10.5px] font-bold mb-1.5" style={{ color: C.muted, ...fMono }}>LIVE COUNTER PASSCODE</div>
              <div className="text-3xl font-bold tracking-widest mb-2" style={{ ...fMono, color: C.cyan }}>{code}</div>
              <QRPattern size={120} />
              
              <button
                onClick={() => setIsCameraOpen(true)}
                className="mt-3 px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-bold flex items-center gap-1.5 active:scale-95"
              >
                <Camera size={13} />
                <span>Scan with Phone Camera</span>
              </button>

              <div className="text-[10px] mt-2 flex items-center gap-1" style={{ color: C.faint, ...fMono }}>
                <RefreshCw size={11} className="animate-spin" /> Syncing with shop PC in {seconds}s
              </div>
            </div>
          ) : (
            <div className="rounded-2xl p-4 flex flex-col gap-2 text-center" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
              <div className="w-11 h-11 rounded-full mx-auto flex items-center justify-center" style={{ background: `${C.emerald}20` }}>
                <MessageCircle size={22} color={C.emerald} />
              </div>
              <div className="text-xs font-bold" style={{ color: C.text, ...fBody }}>Send PDF to +91 90338 94119</div>
              <div className="text-[10.5px]" style={{ color: C.muted, ...fBody }}>
                Send your files on WhatsApp with message <b>"PRINT"</b>. The AI shop bot will process it immediately.
              </div>
            </div>
          )}

          <button
            onClick={() => setStep("upload")}
            className="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 mt-1"
            style={{ background: C.cyan, color: "#04121a", ...fBody }}
          >
            I'm at the Counter → Configure Files
          </button>
        </div>
      )}

      {step === "upload" && (
        <div className="flex flex-col gap-3">
          <div className="rounded-xl p-3" style={{ background: `${C.emerald}15`, border: `1px solid ${C.emerald}44` }}>
            <div className="text-xs font-bold text-emerald-300 mb-1 flex items-center gap-1.5">
              <Check size={14} /> Paired to Counter Terminal
            </div>
            <div className="text-[10.5px] text-gray-300">6 pages detected from your counter spool session.</div>
          </div>

          <div className="rounded-xl p-3 bg-[#111a3d] border border-[#232d5c] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">Total Pages:</span>
              <span className="text-white font-mono font-bold">{pages}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">Number of Copies:</span>
              <Stepper value={copies} onChange={setCopies} />
            </div>
          </div>

          <button
            onClick={() => setStep("pay")}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-black shadow-lg"
          >
            Proceed to Counter Pay (₹{totalCost}) →
          </button>
        </div>
      )}

      {step === "pay" && (
        <div className="space-y-3">
          <div className="rounded-2xl p-4 bg-[#111a3d] border border-[#232d5c] text-center">
            <div className="text-xs font-bold text-white mb-1">Pay at Counter or UPI</div>
            <div className="text-3xl font-black text-cyan-300 font-mono my-2">₹{totalCost}</div>
            
            <div className="grid grid-cols-2 gap-2 mt-3">
              <button
                onClick={() => setIsUpiGatewayOpen(true)}
                className="py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-black flex items-center justify-center gap-1.5 shadow"
              >
                <Smartphone size={14} />
                <span>UPI / Soundbox</span>
              </button>
              <button
                onClick={() => setStep("success")}
                className="py-2.5 rounded-xl text-xs font-bold bg-[#161f4a] text-cyan-300 border border-cyan-500/40"
              >
                Cash at Desk
              </button>
            </div>
          </div>
        </div>
      )}

      {step === "success" && (
        <div className="rounded-2xl p-5 flex flex-col items-center text-center gap-2" style={{ background: `${C.emerald}15`, border: `1px solid ${C.emerald}50` }}>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-500 text-black mb-1">
            <Check size={26} strokeWidth={3} />
          </div>
          <div className="text-sm font-bold text-white" style={fDisplay}>Job Sent to Printer!</div>
          <div className="text-xs text-gray-300" style={fBody}>The printer is spooling your {pages} pages ({copies} copies). Collect from tray.</div>
          
          <div className="rounded-lg p-2 w-full mt-2 bg-[#0c1230] border border-[#232d5c] text-[10.5px] text-gray-400 flex items-center justify-center gap-1.5">
            <Lock size={12} color={C.cyan} /> Files automatically shredded from memory.
          </div>

          <button
            onClick={onDone}
            className="w-full py-2.5 rounded-xl text-xs font-bold mt-2"
            style={{ background: C.cyan, color: "#04121a", ...fBody }}
          >
            Done & Return Home
          </button>
        </div>
      )}

      {/* Camera Capture Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={() => setStep("upload")}
        defaultMode="qr_scanner"
        title="Scan Counter Display QR"
      />

      {/* UPI Payment Gateway */}
      <UPIPaymentGatewayModal
        isOpen={isUpiGatewayOpen}
        onClose={() => setIsUpiGatewayOpen(false)}
        onPaymentSuccess={() => {
          setIsUpiGatewayOpen(false);
          setStep("success");
        }}
        amount={totalCost}
        orderDescription="Counter Instant Print"
        onOpenGatewaySetup={() => {
          window.dispatchEvent(new CustomEvent("open-payment-gateway-setup"));
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer: Cart Screen
// ---------------------------------------------------------------------------
function CartScreen({ cart, onRemove, onCheckout }: { cart: any[]; onRemove: (id: number) => void; onCheckout: (mode: string, total: number) => void }) {
  const [deliveryMode, setDeliveryMode] = useState<"delivery" | "pickup">("delivery");
  const [isUpiGatewayOpen, setIsUpiGatewayOpen] = useState(false);
  
  const subtotal = cart.reduce((s, i) => s + i.total, 0);
  const deliveryFee = deliveryMode === "delivery" ? (subtotal > 299 ? 0 : 25) : 0;
  const platformFee = cart.length > 0 ? 5 : 0;
  const total = subtotal + deliveryFee + platformFee;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[500px] px-6 text-center">
        <div className="w-14 h-14 rounded-full flex items-center justify-center mb-3" style={{ background: C.navy2 }}>
          <ShoppingCart size={24} color={C.faint} />
        </div>
        <div className="text-sm font-bold" style={{ color: C.text, ...fDisplay }}>Your print cart is empty</div>
        <div className="text-xs mt-1 max-w-[200px]" style={{ color: C.muted, ...fBody }}>Browse Xerox, Govt KYC, PVC cards, or posters to add items.</div>
      </div>
    );
  }

  return (
    <div className="px-4 pb-20 pt-2">
      <div className="text-sm font-bold mb-3" style={{ ...fDisplay, color: C.text }}>Your Print Cart ({cart.length})</div>

      <div className="flex rounded-xl p-1 mb-3" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
        <button
          onClick={() => setDeliveryMode("delivery")}
          className="flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
          style={{ background: deliveryMode === "delivery" ? C.navy3 : "transparent", color: deliveryMode === "delivery" ? C.cyan : C.muted, ...fBody }}
        >
          <Truck size={13} /> 15-Min Delivery
        </button>
        <button
          onClick={() => setDeliveryMode("pickup")}
          className="flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
          style={{ background: deliveryMode === "pickup" ? C.navy3 : "transparent", color: deliveryMode === "pickup" ? C.cyan : C.muted, ...fBody }}
        >
          <Store size={13} /> Self Pickup
        </button>
      </div>

      <div className="flex flex-col gap-2 mb-3.5">
        {cart.map((item) => (
          <div key={item.id} className="rounded-xl p-3 flex items-start justify-between" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
            <div className="flex gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${item.category.color}20` }}>
                <item.category.icon size={16} color={item.category.color} />
              </div>
              <div>
                <div className="text-xs font-bold" style={{ color: C.text, ...fBody }}>{item.category.name}</div>
                <div className="text-[10px]" style={{ color: C.muted, ...fBody }}>
                  {item.notes || `Qty: ${item.qty} • ${item.colorMode === "color" ? "Color" : "B/W"}`}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs font-bold" style={{ ...fMono, color: C.text }}>₹{item.total}</span>
              <X size={13} color={C.faint} className="cursor-pointer hover:text-red-400" onClick={() => onRemove(item.id)} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-3.5 mb-3" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
        <div className="text-xs font-bold mb-2" style={{ color: C.text, ...fBody }}>Bill Breakdown</div>
        <div className="flex justify-between text-xs mb-1 text-gray-400" style={fBody}>
          <span>Item Total</span>
          <span style={fMono} className="text-gray-200">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-xs mb-1 text-gray-400" style={fBody}>
          <span>Delivery Partner Fee</span>
          <span style={fMono} className={deliveryFee === 0 ? "text-emerald-400" : "text-gray-200"}>
            {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
          </span>
        </div>
        <div className="flex justify-between text-xs mb-2 text-gray-400" style={fBody}>
          <span>Platform & Safety Fee</span>
          <span style={fMono} className="text-gray-200">₹{platformFee}</span>
        </div>
        <div className="h-px my-1.5" style={{ background: C.border }} />
        <div className="flex justify-between text-sm font-bold" style={{ color: C.text }}>
          <span style={fBody}>Grand Total</span>
          <span style={{ ...fMono, color: C.cyan }}>₹{total}</span>
        </div>
      </div>

      <button
        onClick={() => setIsUpiGatewayOpen(true)}
        className="w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95"
        style={{ background: C.cyan, color: "#04121a", ...fBody }}
      >
        <Smartphone size={15} />
        <span>Pay ₹{total} via UPI / Wallets Soundbox →</span>
      </button>

      {/* Universal UPI Gateway */}
      <UPIPaymentGatewayModal
        isOpen={isUpiGatewayOpen}
        onClose={() => setIsUpiGatewayOpen(false)}
        onPaymentSuccess={() => {
          setIsUpiGatewayOpen(false);
          onCheckout(deliveryMode, total);
        }}
        amount={total}
        orderDescription={`ePOG Order (${cart.length} items)`}
        onOpenGatewaySetup={() => {
          window.dispatchEvent(new CustomEvent("open-payment-gateway-setup"));
        }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer: Live Order Tracking
// ---------------------------------------------------------------------------
function TrackingScreen({ mode, total, onBackHome }: { mode: string; total: number; onBackHome: () => void }) {
  const [stepIdx, setStepIdx] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIdx(i => (i < STATUS_STEPS.length - 1 ? i + 1 : i));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const isDelivered = stepIdx === STATUS_STEPS.length - 1;

  return (
    <div className="px-4 pb-6 pt-2">
      <div className="flex items-center justify-between pb-2">
        <div>
          <span className="text-xs font-bold" style={{ ...fDisplay, color: C.text }}>Live Order Tracking</span>
          <div className="text-[10px]" style={{ color: C.muted, ...fMono }}>Order #PG-{Math.floor(100000 + Math.random() * 90000)}</div>
        </div>
        <Chip color={isDelivered ? C.emerald : C.cyan}>{isDelivered ? "Delivered" : "In Progress"}</Chip>
      </div>

      <div className="rounded-2xl p-3 mb-4 relative overflow-hidden" style={{ background: `${C.cyan}12`, border: `1px solid ${C.cyan}40` }}>
        <div className="flex items-center gap-2">
          <Clock size={16} color={C.cyan} />
          <div>
            <div className="text-xs font-bold" style={{ color: C.cyan, ...fBody }}>
              {isDelivered ? "Delivered at your doorstep!" : `Estimated Delivery: ${Math.max(3, (4 - stepIdx) * 3)} mins`}
            </div>
            <div className="text-[10.5px] text-gray-300" style={fBody}>
              Store: Sri Balaji DTP & Xerox (SVP Nagar)
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl p-4 mb-4 flex flex-col gap-0" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
        {STATUS_STEPS.map((step, idx) => {
          const isDone = idx <= stepIdx;
          const isCurrent = idx === stepIdx;
          const isLast = idx === STATUS_STEPS.length - 1;

          return (
            <div key={step.key} className="flex gap-3">
              <div className="flex flex-col items-center">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                  style={{
                    background: isDone ? (isCurrent ? C.cyan : C.emerald) : C.navy3,
                    color: isDone ? "#04121a" : C.muted,
                    border: `1px solid ${isDone ? (isCurrent ? C.cyan : C.emerald) : C.border}`
                  }}
                >
                  {isDone ? <Check size={12} strokeWidth={3} /> : <Circle size={8} fill={C.faint} />}
                </div>
                {!isLast && (
                  <div className="w-0.5 my-1" style={{ height: "22px", background: idx < stepIdx ? C.emerald : C.border }} />
                )}
              </div>
              <div>
                <div className="text-xs font-bold" style={{ color: isDone ? C.text : C.muted, ...fBody }}>
                  {step.label}
                </div>
                {isCurrent && !isDelivered && (
                  <div className="text-[10px] text-cyan-400 animate-pulse" style={fBody}>Active step right now...</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {mode === "delivery" && (
        <div className="rounded-xl p-3 flex items-center justify-between mb-4" style={{ background: C.navy2, border: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full flex items-center justify-center bg-amber-500/20">
              <Bike size={17} color={C.amber} />
            </div>
            <div>
              <div className="text-xs font-bold text-gray-200" style={fBody}>Rider: Basavaraj K.</div>
              <div className="text-[10px] text-emerald-400" style={fBody}>Electric Quick-EV • 4.9★</div>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full flex items-center justify-center bg-emerald-500/20 text-emerald-400">
            <Phone size={14} />
          </button>
        </div>
      )}

      <button
        onClick={onBackHome}
        className="w-full py-2.5 rounded-xl text-xs font-bold"
        style={{ background: C.navy2, border: `1px solid ${C.border}`, color: C.text, ...fBody }}
      >
        Back to Explore
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Customer App Shell
// ---------------------------------------------------------------------------
function CustomerApp({
  onInstantSpoolToAgent,
  onOpenLiveCamera,
  onOpenBiometric,
  onOpenSoundbox,
  onOpenEpogQRPrint,
  onOpenFillingForm,
  onOpenSaaSHub,
}: {
  onInstantSpoolToAgent?: (service: any, data: any) => void;
  onOpenLiveCamera: () => void;
  onOpenBiometric: () => void;
  onOpenSoundbox: () => void;
  onOpenEpogQRPrint?: () => void;
  onOpenFillingForm?: () => void;
  onOpenSaaSHub?: () => void;
}) {
  const [screen, setScreen] = useState("home");
  const [selectedCat, setSelectedCat] = useState<any>(null);
  const [cart, setCart] = useState<any[]>([]);
  const [orderMode, setOrderMode] = useState("delivery");
  const [orderTotal, setOrderTotal] = useState(0);

  return (
    <PhoneShell>
      <StatusBar />
      {screen === "home" && (
        <HomeScreen
          onPickCategory={(c) => { setSelectedCat(c); setScreen("configure"); }}
          onScanCounter={() => setScreen("counter")}
          onOpenKYC={() => setScreen("kyc")}
          onOpenLiveCamera={onOpenLiveCamera}
          onOpenBiometric={onOpenBiometric}
          onOpenSoundbox={onOpenSoundbox}
          onOpenEpogQRPrint={onOpenEpogQRPrint}
          onOpenFillingForm={() => {
            if (onOpenFillingForm) {
              onOpenFillingForm();
            } else {
              setScreen("filling_form");
            }
          }}
          onOpenSaaSHub={onOpenSaaSHub}
        />
      )}
      {screen === "filling_form" && (
        <div className="px-2 pb-20 pt-2">
          <div className="flex items-center gap-2 pb-2 px-2">
            <button onClick={() => setScreen("home")} className="w-7 h-7 rounded-full flex items-center justify-center bg-[#111a3d]">
              <ArrowLeft size={14} />
            </button>
            <span className="text-xs font-bold">Smart Filling Form</span>
          </div>
          <CustomerFillingForm
            onClose={() => setScreen("home")}
            onSpoolJob={(job) => {
              if (onInstantSpoolToAgent) {
                onInstantSpoolToAgent({ code: job.mode, outputFormat: "a4_certificate" }, { fullName: job.customerName });
              }
            }}
          />
        </div>
      )}
      {screen === "kyc" && (
        <div className="px-3 pb-20 pt-2">
          <div className="flex items-center gap-2 pb-2">
            <button onClick={() => setScreen("home")} className="w-7 h-7 rounded-full flex items-center justify-center bg-[#111a3d]">
              <ArrowLeft size={14} />
            </button>
            <span className="text-xs font-bold">Govt KYC Desk</span>
          </div>
          <KYCFulfillmentHub
            onAddToCart={(item) => {
              setCart([...cart, item]);
              setScreen("cart");
            }}
            onInstantSpool={(service, data) => {
              if (onInstantSpoolToAgent) onInstantSpoolToAgent(service, data);
            }}
          />
        </div>
      )}
      {screen === "configure" && selectedCat && (
        <ConfigureScreen
          category={selectedCat}
          onBack={() => setScreen("home")}
          onAddToCart={(item) => {
            setCart([...cart, item]);
            setScreen("cart");
          }}
        />
      )}
      {screen === "counter" && (
        <QuickCounterPrint
          onBack={() => setScreen("home")}
          onDone={() => setScreen("home")}
        />
      )}
      {screen === "cart" && (
        <CartScreen
          cart={cart}
          onRemove={(id) => setCart(cart.filter(i => i.id !== id))}
          onCheckout={(mode, tot) => {
            setOrderMode(mode);
            setOrderTotal(tot);
            setCart([]);
            setScreen("tracking");
          }}
        />
      )}
      {screen === "tracking" && (
        <TrackingScreen
          mode={orderMode}
          total={orderTotal}
          onBackHome={() => setScreen("home")}
        />
      )}
      {screen === "orders" && (
        <div className="p-5 text-center">
          <div className="text-sm font-bold mb-1" style={{ ...fDisplay, color: C.text }}>Recent Orders</div>
          <p className="text-xs text-gray-400">All your completed KYC and print downloads are stored securely.</p>
        </div>
      )}

      <BottomNav screen={screen} setScreen={setScreen} cartCount={cart.length} />
    </PhoneShell>
  );
}

// ---------------------------------------------------------------------------
// Store Partner Portal (POS & KYC Desk)
// ---------------------------------------------------------------------------
function StorePartnerApp({
  onSpoolJob,
  onOpenGatewaySetup,
  onOpenInstaller,
}: {
  onSpoolJob?: (job: any) => void;
  onOpenGatewaySetup?: () => void;
  onOpenInstaller?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"orders" | "kyc_desk" | "pos" | "ledger">("orders");
  const [isPosUpiOpen, setIsPosUpiOpen] = useState(false);
  const [posBillAmount, setPosBillAmount] = useState(150);

  const [orders, setOrders] = useState([
    { id: "#PG-8921", customer: "Rahul Patil", item: "e-Aadhaar PVC Card", amount: 70, status: "Preparing", mode: "Counter Pickup", isKyc: true },
    { id: "#PG-8920", customer: "Ananya Rao", item: "Project Report (42 pgs Color)", amount: 320, status: "Ready", mode: "15-Min Delivery", isKyc: false },
    { id: "#PG-8919", customer: "Suresh Gowda", item: "Bhoomi RTC & 7-12 Extract", amount: 65, status: "Completed", mode: "Counter Pickup", isKyc: true },
  ]);

  const advance = (id: string) => {
    setOrders(orders.map(o => {
      if (o.id !== id) return o;
      const next = o.status === "New" ? "Preparing" : o.status === "Preparing" ? "Ready" : "Completed";
      return { ...o, status: next };
    }));
  };

  const statusColor: Record<string, string> = { New: C.rose, Preparing: C.amber, Ready: C.cyan, Completed: C.emerald };

  return (
    <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-[#0c1230] border border-[#232d5c] shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#111a3d] border-b border-[#232d5c] gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
            <Store size={20} />
          </div>
          <div>
            <div className="text-xs font-bold text-white font-sans">Sri Balaji DTP & Xerox Center</div>
            <div className="text-[11px] text-gray-400 flex items-center gap-2">
              <span className="text-emerald-400 font-bold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Counter Online</span>
              <span>•</span>
              <span className="font-mono">POS Terminal #1</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onOpenInstaller && (
            <button
              onClick={onOpenInstaller}
              className="px-2.5 py-1.5 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 text-cyan-300 border border-cyan-400/40 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
              title="Launch Partner Hardware Self-Installation Wizard"
            >
              <Boxes size={13} className="text-cyan-400" />
              <span>Self-Install Package</span>
            </button>
          )}

          {/* Tab switch */}
          <div className="flex bg-[#080b1a] p-1 rounded-xl border border-[#232d5c] text-xs">
            {[
              { key: "orders", label: "Orders (3)", icon: Package },
              { key: "kyc_desk", label: "Govt KYC Counter", icon: Landmark },
              { key: "pos", label: "Quick POS", icon: CreditCard },
              { key: "ledger", label: "Daily Ledger", icon: IndianRupee },
            ].map(t => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key as any)}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${activeTab === t.key ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
              >
                <t.icon size={13} /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5">
        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {[
                { label: "Today's Revenue", val: "₹5,480", icon: DollarSign, color: C.emerald },
                { label: "Orders Printed", val: "38", icon: Printer, color: C.cyan },
                { label: "Govt KYC Fulfillments", val: "19 Docs", icon: Landmark, color: C.amber },
              ].map((s, idx) => (
                <div key={idx} className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}20` }}>
                    <s.icon size={18} color={s.color} />
                  </div>
                  <div>
                    <div className="text-base font-black text-white font-mono">{s.val}</div>
                    <div className="text-[10.5px] text-gray-400">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-xs font-bold text-gray-200 mb-3 font-mono">LIVE STORE INTAKE QUEUE</div>
            <div className="space-y-3">
              {orders.map(o => (
                <div key={o.id} className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white font-mono">{o.id}</span>
                      <Chip color={statusColor[o.status]}>{o.status}</Chip>
                      {o.isKyc && <Chip color={C.amber}>🏛️ Govt KYC</Chip>}
                    </div>
                    <div className="text-xs font-bold text-cyan-200">{o.item}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      Customer: <b>{o.customer}</b> • {o.mode} • Amount: <b className="text-emerald-400">₹{o.amount}</b>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {o.status !== "Completed" && (
                      <button
                        onClick={() => advance(o.id)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 transition-all font-sans"
                      >
                        {o.status === "New" ? "Accept & Print" : o.status === "Preparing" ? "Mark Ready" : "Dispatch to Rider"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Govt KYC Counter Tab */}
        {activeTab === "kyc_desk" && (
          <div>
            <div className="mb-4">
              <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2">
                <Landmark size={16} className="text-amber-400" />
                <span>Store Partner Government KYC Desk (Central & State Fulfillment)</span>
              </h3>
              <p className="text-xs text-gray-400">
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

        {/* POS Tab */}
        {activeTab === "pos" && (
          <div className="max-w-xl mx-auto bg-[#111a3d] border border-[#232d5c] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Quick Counter POS Billing</h3>
                <p className="text-xs text-gray-400">Instant UPI QR generation with live Soundbox chime</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-400 font-mono">BILL AMOUNT:</span>
                <div className="text-xl font-black text-cyan-300 font-mono">₹{posBillAmount}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => setPosBillAmount(50)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  posBillAmount === 50 ? "bg-cyan-500/20 border-cyan-400" : "bg-[#161f4a] border-[#232d5c]"
                }`}
              >
                <div className="text-xs font-bold text-white">B/W Xerox (25 pgs)</div>
                <div className="text-[11px] text-cyan-400 font-mono">₹50</div>
              </button>

              <button
                onClick={() => setPosBillAmount(140)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  posBillAmount === 140 ? "bg-cyan-500/20 border-cyan-400" : "bg-[#161f4a] border-[#232d5c]"
                }`}
              >
                <div className="text-xs font-bold text-white">Color Prints (20 pgs)</div>
                <div className="text-[11px] text-cyan-400 font-mono">₹140</div>
              </button>

              <button
                onClick={() => setPosBillAmount(70)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  posBillAmount === 70 ? "bg-cyan-500/20 border-cyan-400" : "bg-[#161f4a] border-[#232d5c]"
                }`}
              >
                <div className="text-xs font-bold text-white">PVC Smart Card UV Print</div>
                <div className="text-[11px] text-cyan-400 font-mono">₹70</div>
              </button>

              <button
                onClick={() => setPosBillAmount(250)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  posBillAmount === 250 ? "bg-cyan-500/20 border-cyan-400" : "bg-[#161f4a] border-[#232d5c]"
                }`}
              >
                <div className="text-xs font-bold text-white">Thesis Hardcover Binding</div>
                <div className="text-[11px] text-cyan-400 font-mono">₹250</div>
              </button>
            </div>

            <button
              onClick={() => setIsPosUpiOpen(true)}
              className="w-full py-3 rounded-xl bg-cyan-400 text-black font-black text-xs hover:bg-cyan-300 shadow-lg flex items-center justify-center gap-2 active:scale-95"
            >
              <Volume2 size={16} />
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

        {/* Ledger Tab */}
        {activeTab === "ledger" && (
          <div className="space-y-3">
            <div className="text-xs font-bold text-gray-200 font-mono">DAILY SETTLEMENT & COMMISSION (0% COMMISSION ON COUNTER)</div>
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 flex justify-between items-center text-xs">
              <div>
                <div className="text-gray-400">Total Settled via UPI to Bank:</div>
                <div className="text-base font-bold text-white font-mono">₹4,290.00</div>
              </div>
              <div>
                <div className="text-gray-400">Cash in Drawer:</div>
                <div className="text-base font-bold text-emerald-400 font-mono">₹1,190.00</div>
              </div>
              <button className="px-3 py-1.5 bg-emerald-500 text-black font-bold rounded-lg text-xs">
                Export Tally / CSV
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shop PC Print Agent Console (Hardware Spooler)
// ---------------------------------------------------------------------------
function PrintAgentConsole({ jobs, setJobs }: { jobs: any[]; setJobs: React.Dispatch<React.SetStateAction<any[]>> }) {
  const [agentOn, setAgentOn] = useState(true);
  const [waOn, setWaOn] = useState(true);
  const [printer, setPrinter] = useState("HP LaserJet M126 (Laser)");
  const [pvcPrinter, setPvcPrinter] = useState("Evolis Primacy 2 (PVC Smart Card)");
  const [laminator, setLaminator] = useState("Excelam 355 Dual-Roller Thermal Laminator (135°C Ready)");
  const [code, setCode] = useState("4827");
  const [seconds, setSeconds] = useState(25);

  useEffect(() => {
    if (!agentOn) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setCode(String(Math.floor(1000 + Math.random() * 9000)));
          return 30;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [agentOn]);

  const advanceJob = (id: string) => {
    setJobs((js) => js.map((j) => {
      if (j.id !== id) return j;
      const flow = ["Queued", "Printing", "Done"];
      return { ...j, status: flow[Math.min(flow.indexOf(j.status) + 1, flow.length - 1)] };
    }));
  };

  const statusColor: Record<string, string> = { Queued: C.amber, Printing: C.cyan, Done: C.emerald };

  return (
    <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-[#0c1230] border border-[#232d5c] shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#111a3d] border-b border-[#232d5c]">
        <div className="flex items-center gap-2">
          <Monitor size={15} className="text-gray-400" />
          <span className="text-xs font-bold text-white font-sans">ePOG Desktop Agent — Shop Windows PC</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: agentOn ? C.emerald : C.faint }} />
          <span className="text-[10.5px] font-bold" style={{ color: agentOn ? C.emerald : C.faint, ...fBody }}>
            {agentOn ? "Hardware Spooler Online" : "Spooler Paused"}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between mb-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <Percent size={15} className="text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300">0% Commission • Native Hardware Spooling & PVC Card Engine</span>
          </div>
          <button
            onClick={() => setAgentOn(!agentOn)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#161f4a] text-cyan-300 border border-cyan-500/30"
          >
            <Power size={12} /> {agentOn ? "Stop Agent" : "Start Agent"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-5">
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 flex flex-col items-center text-center">
            <div className="text-[10.5px] font-mono text-gray-400 font-bold mb-1">LIVE COUNTER CODE</div>
            <div className="text-3xl font-black text-cyan-300 font-mono tracking-widest mb-2">{code}</div>
            <QRPattern size={96} />
            <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-1 font-mono">
              <RefreshCw size={10} /> Auto-rotates in {seconds}s
            </div>
          </div>

          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <MessageCircle size={14} className="text-emerald-400" /> WhatsApp Bridge
                </span>
                <button onClick={() => setWaOn(!waOn)} className={`w-8 h-4.5 rounded-full relative ${waOn ? "bg-emerald-500" : "bg-gray-600"}`}>
                  <span className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-all ${waOn ? "left-4" : "left-0.5"}`} />
                </button>
              </div>
              <div className="text-[11px] text-gray-300 font-mono">+91 90338 94119</div>
              <p className="text-[10.5px] text-gray-400 mt-1">
                Customers send "PRINT" on WhatsApp. Files automatically download into spool directory.
              </p>
            </div>
            <div className="mt-3 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <Wifi size={12} /> Webhook Connected
            </div>
          </div>

          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                <Printer size={14} className="text-cyan-400" /> Connected Hardware
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="p-1.5 rounded bg-[#161f4a] border border-[#232d5c]">
                  <div className="text-[9px] text-gray-400 font-mono">LASER PRINTER</div>
                  <div className="text-white font-bold truncate">{printer}</div>
                </div>
                <div className="p-1.5 rounded bg-[#161f4a] border border-[#232d5c]">
                  <div className="text-[9px] text-amber-300 font-mono">PVC SMART CARD PRINTER</div>
                  <div className="text-white font-bold truncate">{pvcPrinter}</div>
                </div>
                <div className="p-1.5 rounded bg-[#161f4a] border border-[#232d5c]">
                  <div className="text-[9px] text-cyan-300 font-mono">HOT THERMAL LAMINATOR</div>
                  <div className="text-white font-bold truncate">{laminator}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Spool Table */}
        <div className="text-xs font-bold text-gray-200 mb-2 font-mono flex items-center justify-between">
          <span>HARDWARE SPOOL QUEUE (ZERO FILE RETENTION GUARANTEE)</span>
          <span className="text-[10.5px] text-cyan-300">{jobs.length} items in memory</span>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#232d5c] text-xs">
          <table className="w-full">
            <thead className="bg-[#161f4a] text-gray-400 font-mono text-[10px]">
              <tr>
                <th className="text-left p-2.5">Job ID</th>
                <th className="text-left p-2.5">Source</th>
                <th className="text-left p-2.5">Document File</th>
                <th className="text-left p-2.5">Media / Format</th>
                <th className="text-left p-2.5">Status</th>
                <th className="text-right p-2.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id} className="border-t border-[#232d5c] bg-[#0c1230]">
                  <td className="p-2.5 font-mono font-bold text-cyan-300">#{j.id}</td>
                  <td className="p-2.5 text-gray-300">{j.source}</td>
                  <td className="p-2.5 text-white font-medium max-w-[180px] truncate">{j.file}</td>
                  <td className="p-2.5 font-mono text-[11px] text-gray-300">{j.type}</td>
                  <td className="p-2.5"><Chip color={statusColor[j.status]}>{j.status}</Chip></td>
                  <td className="p-2.5 text-right">
                    {j.status !== "Done" && (
                      <button onClick={() => advanceJob(j.id)} className="text-cyan-400 font-bold text-[11px] hover:underline">
                        Advance →
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Admin Dashboard
// ---------------------------------------------------------------------------
function AdminPanel() {
  const [pending, setPending] = useState(ADMIN_STORES_PENDING);

  return (
    <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden bg-[#0c1230] border border-[#232d5c] p-5 shadow-2xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-white">ePOG Platform Admin Engine</h2>
          <p className="text-xs text-gray-400">Kalaburagi City Cluster Operations & Central/State KYC Network</p>
        </div>
        <Chip color={C.emerald}>Network Healthy</Chip>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active DTP Centers", val: "312", icon: Store, color: C.cyan },
          { label: "Orders Today", val: "2,481", icon: Package, color: C.violet },
          { label: "Govt KYC Issued", val: "940 Docs", icon: Landmark, color: C.amber },
          { label: "Total GMV", val: "₹7.4 Lakhs", icon: DollarSign, color: C.emerald },
        ].map((s, idx) => (
          <div key={idx} className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
            <s.icon size={16} color={s.color} />
            <div className="text-base font-black text-white font-mono mt-1.5">{s.val}</div>
            <div className="text-[10px] text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4">
          <div className="text-xs font-bold text-white mb-3">Govt KYC Breakdown</div>
          <div className="space-y-2 text-xs">
            {[
              { name: "e-Aadhaar PVC Smart Cards", pct: 45, color: C.cyan },
              { name: "State Caste & Income Certs (Nadakacheri)", pct: 28, color: C.amber },
              { name: "Bhoomi RTC & Land Records", pct: 15, color: C.emerald },
              { name: "Voter ID & Driving License", pct: 12, color: C.violet },
            ].map((k, i) => (
              <div key={i}>
                <div className="flex justify-between text-[11px] text-gray-300 mb-1">
                  <span>{k.name}</span>
                  <span className="font-mono">{k.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#161f4a] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${k.pct}%`, background: k.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4">
          <div className="text-xs font-bold text-white mb-3">Pending DTP Center Approvals</div>
          <div className="space-y-2.5">
            {pending.map(s => (
              <div key={s.id} className="p-2.5 rounded-lg bg-[#161f4a] border border-[#232d5c] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{s.name}</div>
                  <div className="text-[10.5px] text-gray-400">{s.area}</div>
                </div>
                <button
                  onClick={() => setPending(pending.filter(p => p.id !== s.id))}
                  className="px-2.5 py-1 rounded bg-emerald-500 text-black font-bold text-[11px]"
                >
                  Approve
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Root App Component with Live Role Switcher Bar
// ---------------------------------------------------------------------------
export default function App() {
  const [activeRole, setActiveRole] = useState<
    "saas_hub" | "estamp_govt" | "demo_station" | "cache_memory" | "epogkidz" | "epog_press" | "printing_hub" | "merch_pod" | "suvidha_kendra" | "quantum_computing" | "partner_installer" | "govt_schemes" | "front_page_creator" | "spreadsheet_db" | "filling_form" | "epog_qrprint" | "customer" | "kyc_hub" | "digipay" | "payment_gateway" | "partner" | "agent" | "admin" | "sop_monitor" | "vehicle_parking_qr" | "settings"
  >("saas_hub");
  const [viewLayout, setViewLayout] = useState<"grid_in_front" | "workspace_in_front" | "split_view">("grid_in_front");
  const [currentLang, setCurrentLang] = useState<string>("en");
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [currentTime, setCurrentTime] = useState("");
  const [isBackgroundTasksModalOpen, setIsBackgroundTasksModalOpen] = useState(false);
  const [showBeginningPreview, setShowBeginningPreview] = useState(true);
  const [qrEntry, setQrEntry] = useState(false);
  const [sessionInfo, setSessionInfo] = useState<{
    sessionId: string;
    kioskId: string;
    kioskName: string;
    timestamp: number;
  } | null>(null);

  // Mobile customer QR scan route detection
  const [isMobileCustomerRoute, setIsMobileCustomerRoute] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("mode") === "mobile_customer";
    }
    return false;
  });
  const [mobileRouteDetails, setMobileRouteDetails] = useState<{
    session: string;
    kiosk: string;
    name: string;
  }>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "mobile_customer") {
        return {
          session: params.get("session") || "EPOG-SCAN",
          kiosk: params.get("kiosk") || "kiosk-01",
          name: params.get("name") || "Counter #01 - Front Desk Express Xerox",
        };
      }
    }
    return {
      session: "EPOG-482914",
      kiosk: "kiosk-01",
      name: "Counter #01 - Front Desk Express Xerox",
    };
  });
  const [isPhoneSimulatorOpen, setIsPhoneSimulatorOpen] = useState(false);
  const [phoneSimulatorDetails, setPhoneSimulatorDetails] = useState<{
    sessionId: string;
    kioskId: string;
    kioskName: string;
  } | null>(null);

  // Sync print jobs from mobile phone scans (cross-tab / localStorage / window events)
  useEffect(() => {
    const handleRemotePrintJob = (e: any) => {
      if (e.detail) {
        setJobs((prev) => [e.detail, ...prev]);
      }
    };
    window.addEventListener("epog-remote-print-job", handleRemotePrintJob);
    return () => window.removeEventListener("epog-remote-print-job", handleRemotePrintJob);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }) +
        " • " +
        now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCloseBiometric = () => setIsGlobalBiometricOpen(false);
  const handleCloseSoundbox = () => setIsGlobalSoundboxOpen(false);

  useEffect(() => {
    const handleOpenPG = () => {
      setActiveRole("payment_gateway");
      setViewLayout("workspace_in_front");
    };
    window.addEventListener("open-payment-gateway-setup", handleOpenPG);
    return () => window.removeEventListener("open-payment-gateway-setup", handleOpenPG);
  }, []);

  const backgroundServices = useMemo(() => [
    { pid: "PID-101", key: "saas_hub", name: "Universal Spooler Daemon", port: "RAW 9100", status: "Active", cpu: "1.2%", memory: "38 MB", event: "Auto-detected HP, Canon, Epson" },
    { pid: "PID-102", key: "govt_schemes", name: "36 States DBT PFMS Sync", port: "HTTPS 443", status: "Syncing", cpu: "2.4%", memory: "54 MB", event: "Tehsildar Class-3 DSC token ready" },
    { pid: "PID-103", key: "front_page_creator", name: "Dynamic Storefront Engine", port: "VFS Cache", status: "Standby", cpu: "0.1%", memory: "22 MB", event: "Tenant banner templates cached" },
    { pid: "PID-104", key: "spreadsheet_db", name: "Spreadsheet DBMS & RBAC", port: "IndexedDB", status: "Ready", cpu: "0.8%", memory: "32 MB", event: "Multi-format CSV/XLSX parser loaded" },
    { pid: "PID-105", key: "filling_form", name: "Smart Form OCR Pre-Parser", port: "Tesseract", status: "Ready", cpu: "0.4%", memory: "28 MB", event: "DoD 7-pass temp wipe primed" },
    { pid: "PID-106", key: "epog_qrprint", name: "ePOG QR-Print Kiosk Listener", port: "WSS 8443", status: "Listening", cpu: "1.1%", memory: "29 MB", event: "Zero-app QR polling active" },
    { pid: "PID-107", key: "customer", name: "Customer Order Dispatcher", port: "REST API", status: "Active", cpu: "0.9%", memory: "25 MB", event: "15-minute delivery radius synced" },
    { pid: "PID-108", key: "kyc_hub", name: "UIDAI L1 RD Service Bridge", port: "USB / HID", status: "Ready", cpu: "0.5%", memory: "19 MB", event: "Mantra/Morpho STQC biometric paired" },
    { pid: "PID-109", key: "digipay", name: "ePOGpay NPCI AePS Switch", port: "ISO 8583", status: "Online", cpu: "1.8%", memory: "42 MB", event: "Soundbox audio driver heartbeat OK" },
    { pid: "PID-110", key: "payment_gateway", name: "ePOG Payment Gateway Engine", port: "WSS / HTTPS", status: "Active", cpu: "0.6%", memory: "26 MB", event: "Razorpay / PhonePe webhook listener ready" },
    { pid: "PID-111", key: "partner", name: "Store Partner POS Database", port: "SQLite WAL", status: "Online", cpu: "0.7%", memory: "30 MB", event: "Thermal receipt 58/80mm printer ready" },
    { pid: "PID-112", key: "agent", name: "Windows Shop PC Agent Daemon", port: "TCP 127.0.0.1", status: "Polling", cpu: "1.0%", memory: "24 MB", event: "Ghostscript PDF to raster engine ready" },
    { pid: "PID-113", key: "admin", name: "DoD 5220.22-M Audit Shredder", port: "Kernel IO", status: "Secured", cpu: "0.2%", memory: "18 MB", event: "124 temp jobs wiped safely" },
    { pid: "PID-114", key: "sop_monitor", name: "SOP Compliance & Audit Sentinel", port: "IPC Daemon", status: "Active", cpu: "0.4%", memory: "21 MB", event: "STQC & DoD checklist monitor healthy" },
    { pid: "PID-115", key: "settings", name: "Platform Settings Sync Broker", port: "Local Store", status: "Synced", cpu: "0.1%", memory: "15 MB", event: "Persistent state synchronized" },
    { pid: "PID-116", key: "vehicle_parking_qr", name: "Vehicle Parking QR Decal Engine", port: "Vector 480dpi", status: "Active", cpu: "0.3%", memory: "18 MB", event: "All-India RTO plates & WhatsApp bridge ready" },
    { pid: "PID-117", key: "suvidha_kendra", name: "Suvidha Kendra & GST Switch", port: "GSTN / BBPS", status: "Active", cpu: "0.5%", memory: "28 MB", event: "G2C & Tax compliance queue online" },
    { pid: "PID-118", key: "quantum_computing", name: "Quantum Physics Statevector Daemon", port: "Qubit Matrix", status: "Active", cpu: "1.4%", memory: "36 MB", event: "Bloch sphere 3D & QKD BB84 ready" },
    { pid: "PID-119", key: "epog_press", name: "ePOG BrandPress Fogra 39 Color Daemon", port: "ICC Engine", status: "Active", cpu: "0.8%", memory: "31 MB", event: "Bleed & Pre-flight pipeline online" },
    { pid: "PID-120", key: "demo_station", name: "ePOG Demo Station Cloud Daemon", port: "IPP / WSS", status: "Active", cpu: "0.7%", memory: "27 MB", event: "Walk-up PIN & auto-color spooler online" },
    { pid: "PID-121", key: "cache_memory", name: "Ephemeral File Cache & Print Log", port: "RAM / CacheAPI", status: "Active", cpu: "0.3%", memory: "Volatile", event: "Temp hold for images/docs/PDFs & 4-field log" },
    { pid: "PID-122", key: "estamp_govt", name: "CRA e-Stamping & C-SDAS Gateway", port: "CRA / HSM", status: "Active", cpu: "0.5%", memory: "24 MB", event: "22 states treasury & 20-digit UIN signer online" },
  ], []);

  // Global Quick Launch Modals
  const [isGlobalCameraOpen, setIsGlobalCameraOpen] = useState(false);
  const [isGlobalBiometricOpen, setIsGlobalBiometricOpen] = useState(false);
  const [isGlobalSoundboxOpen, setIsGlobalSoundboxOpen] = useState(false);
  const [isAgenticAIModalOpen, setIsAgenticAIModalOpen] = useState(false);

  const roles = [
    { key: "saas_hub", label: "🏭 Hardware & SaaS Hub", icon: Cpu },
    { key: "estamp_govt", label: "📜 ePOG e-Stamp & Govt Business", icon: Stamp },
    { key: "demo_station", label: "🖨️ ePOG Instant Demo Print Station", icon: QrCode },
    { key: "cache_memory", label: "💾 Temp File Cache & Minimal Print Log", icon: Database },
    { key: "epog_press", label: "📇 ePOG BrandPress Commercial Print & Merch Suite", icon: Sparkles },
    { key: "epogkidz", label: "✏️ ePOGkidz Worksheet Generator Studio", icon: BookOpen },
    { key: "suvidha_kendra", label: "🏛️ Digital Suvidha Kendra & GST Hub", icon: Landmark },
    { key: "quantum_computing", label: "⚛️ Quantum Physics Computing Studio", icon: Atom },
    { key: "vehicle_parking_qr", label: "🚗 Vehicle Parked Owner QR Printout", icon: Car },
    { key: "govt_schemes", label: "🇮🇳 All States Govt Schemes & Compliance Desk", icon: Landmark },
    { key: "front_page_creator", label: "🌐 Front Page Creator", icon: Globe },
    { key: "spreadsheet_db", label: "📊 Spreadsheet DBMS & RBAC", icon: Database },
    { key: "filling_form", label: "📝 Smart Filling Form", icon: FileText },
    { key: "epog_qrprint", label: "⚡ ePOG QR-Print (epog.print SaaS)", icon: QrCode },
    { key: "customer", label: "📱 Customer App (15-Min Delivery)", icon: ShoppingCart },
    { key: "kyc_hub", label: "🏛️ Central & State KYC Desk", icon: Landmark },
    { key: "digipay", label: "💳 ePOGpay Banking & CSP Desk", icon: CreditCard },
    { key: "payment_gateway", label: "⚡ Payment Gateway Integration & Setup", icon: CreditCard },
    { key: "partner", label: "🏪 Store Partner Portal (POS)", icon: Store },
    { key: "agent", label: "🖥️ Windows Shop PC Print Agent", icon: Monitor },
    { key: "admin", label: "🛡️ SaaS Admin Engine", icon: ShieldCheck },
    { key: "sop_monitor", label: "📋 SOP System & Live Monitoring", icon: ClipboardCheck },
    { key: "settings", label: "⚙️ Platform & Standard Settings", icon: Settings },
  ];

  const handleInstantSpoolFromAnywhere = (service: any, data: any) => {
    setJobs(prev => [
      {
        id: `KYC-${Math.floor(100 + Math.random() * 900)}`,
        source: "KYC Desk",
        file: `${service.code || "DOC"}_${data.fullName || "Citizen"}.pdf`,
        pages: 1,
        copies: 1,
        color: "Color",
        type: service.outputFormat === "pvc_smart_card" ? "CR80 PVC UV" : "100 GSM Bond",
        status: "Queued",
        time: "Just now",
        isKyc: true,
      },
      ...prev,
    ]);
  };

  const handleSpoolDigiPaySlip = (job: any) => {
    setJobs(prev => [job, ...prev]);
  };

  const handleTriggerCalibrationTestPrint = () => {
    setJobs(prev => [
      {
        id: `TST-${Math.floor(100 + Math.random() * 900)}`,
        source: "GUI Tile Matrix",
        file: "Calibration_Test_Universal_Matrix.pdf",
        pages: 1,
        copies: 1,
        color: "Color",
        type: "100 GSM Bond",
        status: "Printing",
        time: "Just now",
      },
      ...prev,
    ]);
  };

  const renderHardwareToolbar = () => (
    <div className="flex items-center gap-2 flex-wrap">
      <button
        onClick={() => setIsGlobalCameraOpen(true)}
        className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
      >
        <Camera size={13} />
        <span>HD Camera</span>
      </button>

      <button
        onClick={() => setIsGlobalBiometricOpen(true)}
        className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-amber-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
      >
        <Fingerprint size={13} />
        <span>Biometric L1</span>
      </button>

      <button
        onClick={() => setIsGlobalSoundboxOpen(true)}
        className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
      >
        <Volume2 size={13} />
        <span>Soundbox</span>
      </button>

      <button
        onClick={() => setActiveRole("settings")}
        className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm active:scale-95 ${
          activeRole === "settings"
            ? "bg-purple-600 text-white border-purple-400"
            : "bg-[#12193b] hover:bg-[#1a2350] border-[#232d5c] text-purple-300"
        }`}
      >
        <Settings size={13} />
        <span>Platform Settings</span>
      </button>

      <div className="border-l border-[#232d5c] pl-2">
        <LanguageSelector
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          compact={true}
        />
      </div>
    </div>
  );

  const renderActiveRoleContent = () => (
    <div className="w-full">
      {activeRole === "saas_hub" && (
        <div className="max-w-7xl mx-auto">
          <CommercialSaaSHub
            currentLang={currentLang}
            onMachineTestPrint={(m) => {
              setJobs((prev) => [
                {
                  id: `TST-${Math.floor(100 + Math.random() * 900)}`,
                  source: "QR Scan",
                  file: `Calibration_Test_${m.brand}_${m.model}.pdf`,
                  pages: 1,
                  copies: 1,
                  color: m.category === "inktank_color" ? "Color" : "B/W",
                  type: m.recommendedPaper,
                  status: "Printing",
                  time: "Just now",
                },
                ...prev,
              ]);
            }}
          />
        </div>
      )}
      {activeRole === "estamp_govt" && (
        <div className="max-w-7xl mx-auto">
          <EpogEstampGovernmentHub
            onSpoolJob={(job) => setJobs((prev) => [job, ...prev])}
            onClose={() => setViewLayout("grid_in_front")}
            currentLang={currentLang}
          />
        </div>
      )}
      {activeRole === "demo_station" && (
        <div className="max-w-7xl mx-auto">
          <EPOGDemoStation
            onSpoolJob={(job) => setJobs((prev) => [job, ...prev])}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "cache_memory" && (
        <div className="max-w-7xl mx-auto">
          <TempCacheAndLogHub
            onSpoolJob={(job) => setJobs((prev) => [job, ...prev])}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "epogkidz" && (
        <div className="max-w-7xl mx-auto">
          <EPOGkidzWorksheetGenerator
            currentLang={currentLang}
            onSpoolJob={(job) => setJobs((prev) => [job, ...prev])}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "epog_press" && (
        <div className="max-w-7xl mx-auto">
          <EpogPressHubSuite
            onSpoolJob={(job) => setJobs((prev) => [job, ...prev])}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "merch_pod" && (
        <div className="max-w-7xl mx-auto">
          <MerchPODHub />
        </div>
      )}
      {activeRole === "printing_hub" && (
        <div className="max-w-7xl mx-auto">
          <ThePrintingHubSuite
            currentLang={currentLang}
            onSpoolJob={(job) => {
              setJobs((prev) => [
                {
                  id: job.id,
                  source: job.source,
                  file: job.file,
                  pages: job.pages,
                  copies: job.copies,
                  color: job.color,
                  type: job.type,
                  status: job.status,
                  time: job.time,
                },
                ...prev,
              ]);
            }}
            onClose={() => setViewLayout("grid_in_front")}
            onOpenStorePos={() => {
              setActiveRole("partner");
              setViewLayout("workspace_in_front");
            }}
          />
        </div>
      )}
      {activeRole === "suvidha_kendra" && (
        <div className="max-w-7xl mx-auto">
          <CitizenSuvidhaKendraGSTHub
            currentLang={currentLang}
            onSpoolJob={handleSpoolDigiPaySlip}
            onOpenBiometricModal={() => setIsGlobalBiometricOpen(true)}
            onOpenSoundboxTest={() => setIsGlobalSoundboxOpen(true)}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "quantum_computing" && (
        <div className="max-w-7xl mx-auto">
          <QuantumPhysicsComputingStudio
            currentLang={currentLang}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "partner_installer" && (
        <div className="max-w-7xl mx-auto">
          <PartnerSelfInstallationPackage
            currentLang={currentLang}
            onLaunchStorePos={() => {
              setActiveRole("partner");
              setViewLayout("workspace_in_front");
            }}
            onLaunchDigiPay={() => {
              setActiveRole("digipay");
              setViewLayout("workspace_in_front");
            }}
            onLaunchSuvidhaHub={() => {
              setActiveRole("suvidha_kendra");
              setViewLayout("workspace_in_front");
            }}
          />
        </div>
      )}
      {activeRole === "govt_schemes" && (
        <div className="max-w-7xl mx-auto">
          <GovernmentSchemesComplianceHub
            currentLang={currentLang}
            onSpoolSanctionOrder={handleInstantSpoolFromAnywhere}
            onOpenKYCHub={() => setActiveRole("kyc_hub")}
          />
        </div>
      )}
      {activeRole === "front_page_creator" && (
        <div className="max-w-7xl mx-auto">
          <TenantFrontPageCreator
            currentLang={currentLang}
            onOpenSmartForm={() => setActiveRole("filling_form")}
          />
        </div>
      )}
      {activeRole === "spreadsheet_db" && (
        <div className="max-w-7xl mx-auto">
          <SpreadsheetDBMS
            currentLang={currentLang}
          />
        </div>
      )}
      {activeRole === "filling_form" && (
        <div className="max-w-7xl mx-auto">
          <CustomerFillingForm
            currentLang={currentLang}
            onSpoolJob={(job) => {
              setJobs((prev) => [
                {
                  id: job.id,
                  source: "Smart Form",
                  file: job.title,
                  pages: job.pages,
                  copies: job.copies,
                  color: job.color,
                  type: job.paperSize,
                  status: "Printing",
                  time: "Just now",
                },
                ...prev,
              ]);
            }}
          />
        </div>
      )}
      {activeRole === "epog_qrprint" && (
        <div className="max-w-7xl mx-auto">
          <EpogQRPrintSuite
            currentLang={currentLang}
            onExternalSpool={(job: EpogQRPrintJob) => {
              setJobs((prev) => [
                {
                  id: job.id,
                  source: "QR Scan",
                  file: job.fileName,
                  pages: job.actualPagesToPrint,
                  copies: job.copies,
                  color: job.colorMode === "color" ? "Color" : "B/W",
                  type: job.paperType,
                  status: "Printing",
                  time: "Just now",
                },
                ...prev,
              ]);
            }}
          />
        </div>
      )}
      {activeRole === "customer" && (
        <CustomerApp
          onInstantSpoolToAgent={handleInstantSpoolFromAnywhere}
          onOpenLiveCamera={() => setIsGlobalCameraOpen(true)}
          onOpenBiometric={() => setIsGlobalBiometricOpen(true)}
          onOpenSoundbox={() => setIsGlobalSoundboxOpen(true)}
          onOpenEpogQRPrint={() => setActiveRole("epog_qrprint")}
          onOpenFillingForm={() => setActiveRole("filling_form")}
          onOpenSaaSHub={() => setActiveRole("saas_hub")}
        />
      )}
      {activeRole === "kyc_hub" && (
        <div className="max-w-7xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 shadow-2xl">
          <KYCFulfillmentHub
            currentLang={currentLang}
            onLanguageChange={setCurrentLang}
            onInstantSpool={handleInstantSpoolFromAnywhere}
          />
        </div>
      )}
      {activeRole === "digipay" && (
        <div className="max-w-7xl mx-auto">
          <DigiPayMerchantHub
            onSpoolJobToPrinter={handleSpoolDigiPaySlip}
          />
        </div>
      )}
      {activeRole === "payment_gateway" && (
        <div className="max-w-7xl mx-auto">
          <PaymentGatewayIntegrationSuite
            currentLang={currentLang}
            onSpoolReceipt={handleSpoolDigiPaySlip}
          />
        </div>
      )}
      {activeRole === "partner" && (
        <StorePartnerDashboard
          onSpoolJob={(job) => setJobs(prev => [job, ...prev])}
          onOpenGatewaySetup={() => {
            setActiveRole("payment_gateway");
            setViewLayout("workspace_in_front");
          }}
          onOpenInstaller={() => {
            setActiveRole("partner_installer");
            setViewLayout("workspace_in_front");
          }}
        />
      )}
      {activeRole === "agent" && (
        <PrintAgentConsole jobs={jobs} setJobs={setJobs} />
      )}
      {activeRole === "admin" && (
        <AdminPanel />
      )}
      {activeRole === "sop_monitor" && (
        <div className="max-w-7xl mx-auto">
          <SOPSystemImplementationMonitor
            currentLang={currentLang}
            onSpoolReport={handleSpoolDigiPaySlip}
            onOpenCameraModal={() => setIsGlobalCameraOpen(true)}
            onOpenBiometricModal={() => setIsGlobalBiometricOpen(true)}
          />
        </div>
      )}
      {activeRole === "vehicle_parking_qr" && (
        <div className="max-w-7xl mx-auto">
          <VehicleParkingQRStudio
            currentLang={currentLang}
            onSpoolReport={handleSpoolDigiPaySlip}
            onClose={() => setViewLayout("grid_in_front")}
          />
        </div>
      )}
      {activeRole === "settings" && (
        <div className="max-w-7xl mx-auto">
          <PlatformSettingsHub
            currentLang={currentLang}
            onOpenSopMonitor={() => {
              setActiveRole("sop_monitor");
              setViewLayout("workspace_in_front");
            }}
            onOpenVehicleQr={() => {
              setActiveRole("vehicle_parking_qr");
              setViewLayout("workspace_in_front");
            }}
          />
        </div>
      )}
    </div>
  );

  if (isMobileCustomerRoute) {
    return (
      <div className="min-h-screen w-full bg-[#050713] p-3 sm:p-6 flex flex-col items-center justify-center text-slate-100 selection:bg-cyan-500 selection:text-black">
        <div className="w-full max-w-md">
          <CustomerPhoneLoginPrint
            initialSessionId={mobileRouteDetails.session}
            initialKioskId={mobileRouteDetails.kiosk}
            initialKioskName={mobileRouteDetails.name}
            isStandaloneMobile={true}
            onJobSpoolComplete={(job) => {
              setJobs((prev) => [job, ...prev]);
            }}
            onExitToKiosk={() => {
              setIsMobileCustomerRoute(false);
              if (typeof window !== "undefined") {
                const url = new URL(window.location.href);
                url.searchParams.delete("mode");
                window.history.pushState({}, "", url.toString());
              }
            }}
          />
          <div className="text-center mt-3">
            <button
              onClick={() => {
                setIsMobileCustomerRoute(false);
                if (typeof window !== "undefined") {
                  const url = new URL(window.location.href);
                  url.searchParams.delete("mode");
                  window.history.pushState({}, "", url.toString());
                }
              }}
              className="text-xs text-gray-400 hover:text-cyan-300 underline font-mono"
            >
              ← Switch to Kiosk Counter Desktop View
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full pt-16 sm:pt-20 pb-24 px-3 sm:px-5 text-slate-100 selection:bg-cyan-500 selection:text-black" style={{ background: `radial-gradient(circle at 50% 0%, #0f1738 0%, ${C.bg} 60%)` }}>
      {!qrEntry ? (
        <CustomerQREntryGate
          onAuthorized={(details) => {
            setQrEntry(true);
            setSessionInfo(details);
          }}
          onOpenLiveCameraScanner={() => setIsGlobalCameraOpen(true)}
          onOpenPhoneLoginView={(details) => {
            setPhoneSimulatorDetails(details);
            setIsPhoneSimulatorOpen(true);
          }}
        />
      ) : (
        <>
          {/* FIXED TOP HORIZONTAL ICON MENU BAR */}
          <Header
            activeRole={activeRole}
            onSelectRole={(roleKey) => {
              setActiveRole(roleKey as any);
              if (viewLayout === "grid_in_front") {
                setViewLayout("workspace_in_front");
              }
            }}
            viewLayout={viewLayout}
            onSelectViewLayout={(layout) => setViewLayout(layout as any)}
            onOpenAIInspector={() => setIsAgenticAIModalOpen(true)}
          />

          {/* ========================================================================= */}
          {/* GUI FRONT VIEW VS WORKSPACE STAGE CONTROLLER                              */}
          {/* ========================================================================= */}
          <div className="max-w-7xl mx-auto mb-5 bg-[#0b102e]/90 border border-[#232d5c] rounded-2xl p-2.5 sm:p-3 flex items-center justify-between flex-wrap gap-3 shadow-xl backdrop-blur-md relative z-30">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold uppercase tracking-wider">
                GUI VIEW MODE
              </span>
              <span className="text-xs font-bold text-gray-200">
                {viewLayout === "grid_in_front" && "🎛️ Front View Grid (Primary Desktop) • 12 Daemons Running in Background"}
                {viewLayout === "workspace_in_front" && `🖥️ Foreground Workspace • ${roles.find(r => r.key === activeRole)?.label || activeRole}`}
                {viewLayout === "split_view" && "🪟 Side-by-Side Dual View • Front Grid on Left Deck & Workspace on Right"}
              </span>

              {/* ACTIVE KIOSK & LOCK QR ENTRY BUTTON & PHONE TEST BUTTON */}
              <div className="flex items-center gap-1.5 ml-1 flex-wrap">
                <span className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>{sessionInfo?.kioskName ? sessionInfo.kioskName.split(' - ')[0] : 'Kiosk #01 Active'}</span>
                </span>

                <button
                  onClick={() => {
                    setPhoneSimulatorDetails({
                      sessionId: sessionInfo?.sessionId || "EPOG-LIVE",
                      kioskId: sessionInfo?.kioskId || "kiosk-01",
                      kioskName: sessionInfo?.kioskName || "Counter #01 - Front Desk Express Xerox",
                    });
                    setIsPhoneSimulatorOpen(true);
                  }}
                  className="px-2 py-0.5 rounded-md bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 hover:from-emerald-500/30 hover:to-cyan-500/30 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold flex items-center gap-1 transition-all"
                  title="Open Customer Phone Login & Print Simulator"
                >
                  <Smartphone size={11} className="text-cyan-400" />
                  <span>📱 Phone View</span>
                </button>

                <button
                  onClick={() => setQrEntry(false)}
                  className="px-2 py-0.5 rounded-md bg-[#131b44] hover:bg-[#1a255a] border border-[#232d5c] text-gray-400 hover:text-white text-[10px] font-mono font-bold"
                  title="Return to QR Entry Gate"
                >
                  Exit / Lock QR
                </button>
              </div>
            </div>

            {/* 3 Layout Switcher Buttons + Preview Panel Toggle */}
            <div className="flex items-center bg-[#070c24] p-1 rounded-xl border border-[#1b2552] text-xs gap-1 flex-wrap">
              <button
                onClick={() => {
                  setViewLayout("grid_in_front");
                  setShowBeginningPreview(true);
                }}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  viewLayout === "grid_in_front"
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <LayoutGrid size={13} />
                <span>Grid Icons Front View</span>
              </button>

              <button
                onClick={() => setShowBeginningPreview(!showBeginningPreview)}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  showBeginningPreview
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-black shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
                title="Toggle Live Preview Panel in the Beginning"
              >
                <Eye size={13} className={showBeginningPreview ? "text-cyan-400 animate-pulse" : ""} />
                <span>Preview Panel: {showBeginningPreview ? "ON" : "OFF"}</span>
              </button>

              <button
                onClick={() => setViewLayout("workspace_in_front")}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  viewLayout === "workspace_in_front"
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Maximize2 size={13} />
                <span>Workspace in Front</span>
              </button>

              <button
                onClick={() => setViewLayout("split_view")}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  viewLayout === "split_view"
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Columns size={13} />
                <span>Split Dual Screen</span>
              </button>
            </div>
          </div>
          
          {/* ========================================================================= */}
          {/* MODE 1: GRID ICONS AS FRONT VIEW (PRIMARY DESKTOP GUI INTERFACE)           */}
          {/* "Grid icons in front & others in background"                               */}
          {/* ========================================================================= */}
          {viewLayout === "grid_in_front" && (
            <div className="space-y-6 animate-fadeIn">
              {/* EPOG CLOUD CLOUD PRINT HERO & 4-STEP SELF-SERVICE WIDGET */}
              <Hero
                onSpoolJobToApp={(job) => setJobs((prev) => [job, ...prev])}
                onOpenKidzStudio={() => {
                  setActiveRole("epogkidz");
                  setViewLayout("workspace_in_front");
                }}
              />
              {/* ===================================================================== */}
              {/* 💎 PREVIEW PANEL IN THE BEGINNING                                      */}
              {/* ===================================================================== */}
              {showBeginningPreview && (
                <FrontViewPreviewPanel
                  activeRole={activeRole}
                  onSelectRole={(r) => setActiveRole(r)}
                  onOpenWorkspace={(r) => {
                    setActiveRole(r);
                    setViewLayout("workspace_in_front");
                  }}
                  jobsCount={jobs.length}
                  currentTime={currentTime}
                  onTriggerTestPrint={handleTriggerCalibrationTestPrint}
                  onTriggerBiometric={() => setIsGlobalBiometricOpen(true)}
                  onTriggerSoundbox={() => setIsGlobalSoundboxOpen(true)}
                  currentLang={currentLang}
                />
              )}

              {/* FRONT VIEW LIVE GUI TELEMETRY WIDGETS ROW */}
              <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Widget 1: Universal Spooler & Hardware Matrix */}
                <div className="bg-[#0b102e] border border-[#232d5c] hover:border-cyan-400/50 rounded-2xl p-3.5 transition-all shadow-lg flex flex-col justify-between group">
                  <div className="flex items-center justify-between pb-2 border-b border-[#182350]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                        <Printer size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-black text-white">Spooler Matrix</div>
                        <div className="text-[10px] font-mono text-cyan-400">RAW 9100 • 12 Models</div>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="my-2.5 flex items-baseline justify-between">
                    <span className="text-[11px] text-gray-400 font-mono">Spool Cache</span>
                    <span className="text-sm font-black font-mono text-emerald-300">0.2s / Page</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#182350] text-[10px] font-mono text-gray-400">
                    <span>HP • Canon • Epson</span>
                    <button
                      onClick={handleTriggerCalibrationTestPrint}
                      className="px-2 py-0.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                    >
                      Test Print
                    </button>
                  </div>
                </div>

                {/* Widget 2: 36 States DBT PFMS Clearing */}
                <div className="bg-[#0b102e] border border-[#232d5c] hover:border-amber-400/50 rounded-2xl p-3.5 transition-all shadow-lg flex flex-col justify-between group">
                  <div className="flex items-center justify-between pb-2 border-b border-[#182350]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                        <Landmark size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-black text-white">36 States DBT Schemes</div>
                        <div className="text-[10px] font-mono text-amber-400">Class-3 DSC Token</div>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  </div>
                  <div className="my-2.5 flex items-baseline justify-between">
                    <span className="text-[11px] text-gray-400 font-mono">Cleared DBT</span>
                    <span className="text-sm font-black font-mono text-amber-300">₹2,48,500</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#182350] text-[10px] font-mono text-gray-400">
                    <span>STQC Audited</span>
                    <button
                      onClick={() => { setActiveRole("govt_schemes"); setViewLayout("workspace_in_front"); }}
                      className="px-2 py-0.5 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30"
                    >
                      Open Desk
                    </button>
                  </div>
                </div>

                {/* Widget 3: ePOGpay AePS Cash & Micro-ATM */}
                <div className="bg-[#0b102e] border border-[#232d5c] hover:border-emerald-400/50 rounded-2xl p-3.5 transition-all shadow-lg flex flex-col justify-between group">
                  <div className="flex items-center justify-between pb-2 border-b border-[#182350]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
                        <CreditCard size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-black text-white">ePOGpay CSP Terminal</div>
                        <div className="text-[10px] font-mono text-emerald-400">AePS • Micro-ATM</div>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="my-2.5 flex items-baseline justify-between">
                    <span className="text-[11px] text-gray-400 font-mono">Today's Balance</span>
                    <span className="text-sm font-black font-mono text-emerald-300">₹48,200</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#182350] text-[10px] font-mono text-gray-400">
                    <span>Soundbox Alert OK</span>
                    <button
                      onClick={() => setIsGlobalSoundboxOpen(true)}
                      className="px-2 py-0.5 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                    >
                      Pay Sound
                    </button>
                  </div>
                </div>

                {/* Widget 4: ePOG QR-Print Express Queue */}
                <div className="bg-[#0b102e] border border-[#232d5c] hover:border-indigo-400/50 rounded-2xl p-3.5 transition-all shadow-lg flex flex-col justify-between group">
                  <div className="flex items-center justify-between pb-2 border-b border-[#182350]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                        <QrCode size={16} />
                      </div>
                      <div>
                        <div className="text-xs font-black text-white">ePOG QR-Print SaaS</div>
                        <div className="text-[10px] font-mono text-indigo-400">15-Min Delivery</div>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                  </div>
                  <div className="my-2.5 flex items-baseline justify-between">
                    <span className="text-[11px] text-gray-400 font-mono">Active Spool Jobs</span>
                    <span className="text-sm font-black font-mono text-indigo-300">{jobs.length} in Queue</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#182350] text-[10px] font-mono text-gray-400">
                    <span>Kiosk Standby</span>
                    <button
                      onClick={() => { setActiveRole("epog_qrprint"); setViewLayout("workspace_in_front"); }}
                      className="px-2 py-0.5 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30"
                    >
                      Kiosk View
                    </button>
                  </div>
                </div>
              </div>

              {/* THE 13 MODULES GRID OF TILES (PRIMARY FRONT VIEW DESKTOP) */}
              <div className="max-w-7xl mx-auto">
                <ModulesGridTiles
                  activeRole={activeRole}
                  onSelectModule={(key) => {
                    setActiveRole(key);
                  }}
                  onOpenModule={(key) => {
                    setActiveRole(key);
                    setViewLayout("workspace_in_front");
                  }}
                  currentLang={currentLang}
                  onTriggerTestPrint={handleTriggerCalibrationTestPrint}
                  onTriggerBiometric={() => setIsGlobalBiometricOpen(true)}
                  onTriggerCamera={() => setIsGlobalCameraOpen(true)}
                  onTriggerSoundbox={() => setIsGlobalSoundboxOpen(true)}
                />
              </div>

              {/* DEDICATED BACKGROUND SERVICES & DAEMONS STATUS BAR */}
              <div className="max-w-7xl mx-auto bg-[#0a0f2b]/95 border border-[#232d5c] rounded-2xl p-4 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-black border border-emerald-500/40 shrink-0">
                    <Activity size={20} className="animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black text-white">ePOG Background Services Daemon</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        🟢 12 SERVICES RUNNING IN BACKGROUND
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Universal Spooler, PFMS 36 States DBT, AePS Switch, Shop PC Agent & DoD Wiping executing live in background.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button
                    onClick={() => setIsBackgroundTasksModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#131b45] hover:bg-[#1a255e] border border-[#232d5c] text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <Terminal size={13} />
                    <span>Background Tasks Manager</span>
                  </button>

                  <button
                    onClick={() => setViewLayout("workspace_in_front")}
                    className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 hover:brightness-110 active:scale-95 transition-all"
                  >
                    <Maximize2 size={13} />
                    <span>Launch {roles.find(r => r.key === activeRole)?.label || "Workspace"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

      {/* ========================================================================= */}
      {/* MODE 2: WORKSPACE IN FRONT (FULL WORKSPACE FOCUS WITH TOP RETURN HEADER)    */}
      {/* ========================================================================= */}
      {viewLayout === "workspace_in_front" && (
        <div className="space-y-5 animate-fadeIn">
          {/* TOP GUI WINDOW HEADER FOR ACTIVE WORKSPACE */}
          <div className="max-w-7xl mx-auto bg-[#0a0f2b] border border-[#232d5c] rounded-2xl p-3 sm:p-4 flex items-center justify-between flex-wrap gap-3 shadow-2xl relative z-20">
            <div className="flex items-center gap-3 flex-wrap">
              {/* BIG GLOWING RETURN TO FRONT VIEW GRID BUTTON */}
              <button
                onClick={() => setViewLayout("grid_in_front")}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all border border-cyan-200"
              >
                <ArrowLeft size={15} />
                <LayoutGrid size={15} />
                <span>← Return to Front View Grid</span>
              </button>

              <div className="h-6 w-[1px] bg-[#1e2752] hidden sm:block" />

              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-sm font-black text-white">
                  {roles.find(r => r.key === activeRole)?.label}
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hidden md:inline">
                  FOREGROUND DESK
                </span>
              </div>
            </div>

            {/* Quick Switcher & Window Controls */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  setViewLayout("grid_in_front");
                  setShowBeginningPreview(true);
                }}
                className="px-2.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                title="Go to Live Preview Panel at Beginning"
              >
                <Eye size={13} className="text-cyan-400" />
                <span>Preview Panel</span>
              </button>

              <button
                onClick={() => setIsBackgroundTasksModalOpen(true)}
                className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-emerald-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
              >
                <Activity size={13} className="text-emerald-400 animate-pulse" />
                <span>12 in Background</span>
              </button>

              <button
                onClick={() => setViewLayout("split_view")}
                className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-gray-300 hover:text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                title="Split Dual Screen"
              >
                <Columns size={13} />
                <span className="hidden sm:inline">Split Screen</span>
              </button>

              <button
                onClick={() => setViewLayout("grid_in_front")}
                className="px-2.5 py-1.5 rounded-xl bg-[#12193b] hover:bg-rose-500/20 border border-[#232d5c] hover:border-rose-400 text-gray-400 hover:text-rose-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                title="Minimize to Background & Show Front View Grid"
              >
                <Minimize2 size={13} />
                <span className="hidden sm:inline">Minimize</span>
              </button>

              {renderHardwareToolbar()}
            </div>
          </div>

          {/* ACTIVE WORKSPACE CONTENT */}
          <div className="max-w-7xl mx-auto">
            {renderActiveRoleContent()}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODE 3: SPLIT DUAL SCREEN (GRID ICONS & WORKSPACE SIDE-BY-SIDE)           */}
      {/* ========================================================================= */}
      {viewLayout === "split_view" && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-fadeIn">
          {/* Left Column (5/12): Grid Icons in Front Deck */}
          <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-4">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-mono font-black text-cyan-300 uppercase flex items-center gap-1.5">
                <LayoutGrid size={13} />
                <span>FRONT TILES MATRIX</span>
              </span>
              <span className="text-[10px] font-mono text-gray-400">13 Modules</span>
            </div>

            <ModulesGridTiles
              activeRole={activeRole}
              onSelectModule={setActiveRole}
              onOpenModule={(key) => {
                setActiveRole(key);
              }}
              currentLang={currentLang}
              onTriggerTestPrint={handleTriggerCalibrationTestPrint}
              onTriggerBiometric={() => setIsGlobalBiometricOpen(true)}
              onTriggerCamera={() => setIsGlobalCameraOpen(true)}
              onTriggerSoundbox={() => setIsGlobalSoundboxOpen(true)}
            />
          </div>

          {/* Right Column (7/12): Background Workspace Running Alongside */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-[#0a0f2b] border border-[#232d5c] rounded-2xl p-3 flex items-center justify-between flex-wrap gap-2 text-xs shadow-lg">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-bold text-white">
                  {roles.find((r) => r.key === activeRole)?.label}
                </span>
              </div>
              {renderHardwareToolbar()}
            </div>

            <div className="rounded-2xl border border-[#1e2752] bg-[#070b22]/90 p-1 sm:p-2 shadow-2xl">
              {renderActiveRoleContent()}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* FLOATING GUI DOCK AT THE BOTTOM                                           */}
      {/* ========================================================================= */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-full px-2">
        <div className="bg-[#090e29]/95 border border-[#2a3770] rounded-2xl px-3 py-2 shadow-2xl backdrop-blur-xl flex items-center gap-1.5 sm:gap-2 text-xs">
          <button
            onClick={() => setViewLayout("grid_in_front")}
            title="Front View Grid (Home)"
            className={`px-3 py-1.5 rounded-xl font-black flex items-center gap-1.5 transition-all ${
              viewLayout === "grid_in_front"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md shadow-cyan-500/30 scale-105"
                : "bg-[#141d45] text-cyan-300 hover:bg-[#1d2960]"
            }`}
          >
            <LayoutGrid size={15} />
            <span className="hidden sm:inline">Front View</span>
          </button>

          <div className="h-5 w-[1px] bg-[#1e2854]" />

          {/* Quick Module Icons in Dock with active dots */}
          <div className="flex items-center gap-1 overflow-x-auto max-w-[280px] sm:max-w-[420px] md:max-w-none py-0.5" style={{ scrollbarWidth: "none" }}>
            {roles.map((r) => {
              const RIcon = r.icon;
              const isCurrent = activeRole === r.key;
              return (
                <button
                  key={r.key}
                  onClick={() => {
                    setActiveRole(r.key as any);
                    if (viewLayout === "grid_in_front") {
                      setViewLayout("workspace_in_front");
                    }
                  }}
                  title={r.label}
                  className={`relative p-2 rounded-xl transition-all group ${
                    isCurrent
                      ? "bg-cyan-400 text-slate-950 scale-110 shadow-lg shadow-cyan-500/30 font-bold"
                      : "bg-[#11183d] text-gray-300 hover:text-white hover:bg-[#182352]"
                  }`}
                >
                  <RIcon size={14} />
                  {/* Glowing background dot indicating running service */}
                  <span className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                    isCurrent ? "bg-slate-950" : "bg-emerald-400"
                  }`} />
                </button>
              );
            })}
          </div>

          <div className="h-5 w-[1px] bg-[#1e2854]" />

          <button
            onClick={() => setIsBackgroundTasksModalOpen(true)}
            title="Background Tasks & Daemons"
            className="p-2 rounded-xl bg-[#11183d] hover:bg-[#182352] text-emerald-300"
          >
            <Activity size={14} className="animate-pulse" />
          </button>

          <button
            onClick={() => setActiveRole("settings")}
            title="Platform Settings"
            className={`p-2 rounded-xl transition-all ${
              activeRole === "settings"
                ? "bg-purple-600 text-white"
                : "bg-[#11183d] hover:bg-[#182352] text-purple-300"
            }`}
          >
            <Settings size={14} />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* BACKGROUND TASKS & DAEMONS MANAGER MODAL                                  */}
      {/* ========================================================================= */}
      {isBackgroundTasksModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-3xl max-w-4xl w-full p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#1c2654]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-black border border-emerald-500/40">
                  <Terminal size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white flex items-center gap-2">
                    <span>ePOG Background Daemons Manager</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      13 ENGINES CONCURRENT
                    </span>
                  </h3>
                  <p className="text-xs text-gray-400">
                    Real-time status of all modules executing in background while Front View is active.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsBackgroundTasksModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-[#141d45] hover:bg-[#1f2c68] text-gray-400 hover:text-white flex items-center justify-center"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {backgroundServices.map((srv) => {
                const isCurrent = activeRole === srv.key;
                return (
                  <div
                    key={srv.pid}
                    className={`p-3 rounded-2xl border transition-all ${
                      isCurrent
                        ? "bg-[#121c45] border-cyan-400 ring-1 ring-cyan-400"
                        : "bg-[#070b22] border-[#1a2350] hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#101738] text-gray-400 font-bold">
                            {srv.pid}
                          </span>
                          <span className="text-xs font-black text-white">{srv.name}</span>
                        </div>
                        <div className="text-[10.5px] font-mono text-cyan-400 mt-0.5">
                          Port: {srv.port} • CPU: {srv.cpu} • RAM: {srv.memory}
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        isCurrent
                          ? "bg-cyan-400 text-slate-950"
                          : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      }`}>
                        {isCurrent ? "FOREGROUND" : srv.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="mt-2 text-[11px] text-gray-400 bg-[#040717] p-2 rounded-xl border border-[#141c40] font-mono flex items-center justify-between">
                      <span className="truncate">{srv.event}</span>
                      <button
                        onClick={() => {
                          setActiveRole(srv.key as any);
                          setViewLayout("workspace_in_front");
                          setIsBackgroundTasksModalOpen(false);
                        }}
                        className="ml-2 px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-400 hover:text-slate-950 text-cyan-300 font-sans font-bold text-[10px] shrink-0 transition-colors"
                      >
                        Bring to Front →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#1c2654] flex items-center justify-between flex-wrap gap-2 text-xs">
              <span className="text-gray-400 font-mono text-[11px]">
                Memory: 395 MB Allocated • Threads: 26 Workers • Scheduler: Event Loop RAW
              </span>
              <button
                onClick={() => setIsBackgroundTasksModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-cyan-400 text-slate-950 font-black"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
        </>
      )}

      {/* Global Modals accessible anywhere */}
      <CameraCaptureModal
        isOpen={isGlobalCameraOpen}
        onClose={() => setIsGlobalCameraOpen(false)}
        onCapture={(img) => {
          setIsGlobalCameraOpen(false);
        }}
        defaultMode="passport_photo"
      />

      <BiometricAuthModal
        isOpen={isGlobalBiometricOpen}
        onClose={handleCloseBiometric}
        onSuccess={handleCloseBiometric}
        citizenName="Rahul Patil"
        aadhaarNumber="9482 0192 8472"
        purpose="kyc_verification"
      />

      <UPIPaymentGatewayModal
        isOpen={isGlobalSoundboxOpen}
        onClose={handleCloseSoundbox}
        onPaymentSuccess={handleCloseSoundbox}
        amount={150}
        orderDescription="ePOG DTP Store Counter Settlement"
        onOpenGatewaySetup={() => {
          setActiveRole("payment_gateway");
          setViewLayout("workspace_in_front");
        }}
      />

      <AgenticAIDocumentInspectorModal
        isOpen={isAgenticAIModalOpen}
        onClose={() => setIsAgenticAIModalOpen(false)}
        onSpoolApprovedJob={(job) => setJobs((prev) => [job, ...prev])}
      />

      {/* CUSTOMER PHONE LOGIN & CLOUD PRINT SIMULATOR MODAL */}
      {isPhoneSimulatorOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
          <div className="relative max-w-md w-full">
            <div className="flex items-center justify-between mb-2 px-2 text-xs font-mono text-gray-300">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-bold text-white uppercase text-[11px]">Smartphone Login & Print Simulator</span>
              </div>
              <button
                onClick={() => setIsPhoneSimulatorOpen(false)}
                className="px-2.5 py-1 rounded-lg bg-[#141b3e] hover:bg-[#1e2756] border border-[#232f62] text-gray-300 hover:text-white text-xs font-bold transition-all"
              >
                ✕ Close Simulator
              </button>
            </div>

            <CustomerPhoneLoginPrint
              initialSessionId={phoneSimulatorDetails?.sessionId || "EPOG-SIM"}
              initialKioskId={phoneSimulatorDetails?.kioskId || "kiosk-01"}
              initialKioskName={phoneSimulatorDetails?.kioskName || "Counter #01 - Front Desk Express Xerox"}
              onJobSpoolComplete={(job) => {
                setJobs((prev) => [job, ...prev]);
              }}
              onExitToKiosk={() => setIsPhoneSimulatorOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
