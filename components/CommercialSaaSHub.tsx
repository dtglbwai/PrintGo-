import React, { useState, useEffect } from "react";
import {
  Cpu, Printer, HardDrive, ShieldCheck, Zap, Sliders, CheckCircle2,
  AlertCircle, Download, RefreshCw, Smartphone, Monitor, Wifi,
  Bluetooth, Building2, UserCheck, DollarSign, Award, Layers,
  Check, X, FileText, ChevronRight, BarChart3, Settings, HelpCircle,
  Clock, Share2, Sparkles, Send, Lock, Unlock, Eye, ArrowRight,
  TrendingUp, FileSpreadsheet, Key, AlertTriangle, Play,
  QrCode, Copy, ExternalLink, Calendar, Globe, Database, Table
} from "lucide-react";
import confetti from "canvas-confetti";
import { PrintGoLogo } from "./PrintGoLogo";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";
import { TenantFrontPageCreator } from "./TenantFrontPageCreator";
import { SpreadsheetDBMS } from "./SpreadsheetDBMS";

// ---------------------------------------------------------------------------
// Standard Hardware Specifications & Device Profiles
// ---------------------------------------------------------------------------
export interface StandardHardwareMachine {
  id: string;
  category: "laser_bw" | "inktank_color" | "digital_copier" | "thermal_pos" | "pvc_card" | "scanner_adf" | "biometric_rd";
  brand: string;
  model: string;
  connectionType: "USB 2.0/3.0" | "Ethernet RAW 9100" | "Wi-Fi Direct" | "Bluetooth ESC/POS" | "Shared SMB Network";
  port: string;
  ppmSpeed: number;
  duplexSupported: boolean;
  status: "ready" | "busy" | "paper_out" | "offline" | "calibrating";
  tonerInkLevel: number; // percentage 0-100
  trayStatus: { tray1: string; tray2?: string };
  recommendedPaper: string;
  driverStatus: "Native WinSpool" | "Driverless GDI RAW" | "CUPS IPP" | "Generic Text";
}

export interface OnboardingAuditStep {
  id: number;
  title: string;
  subtitle: string;
  status: "passed" | "warning" | "running" | "pending";
  details: string;
}

export interface SaaSPlanTier {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  features: string[];
  recommendedFor: string;
}

const DEFAULT_MACHINES: StandardHardwareMachine[] = [
  {
    id: "MCH-01",
    category: "laser_bw",
    brand: "HP",
    model: "LaserJet Pro M126nw / 1020 Plus",
    connectionType: "USB 2.0/3.0",
    port: "USB001 (winspool.drv)",
    ppmSpeed: 20,
    duplexSupported: false,
    status: "ready",
    tonerInkLevel: 86,
    trayStatus: { tray1: "A4 75 GSM (120 sheets)" },
    recommendedPaper: "75-80 GSM JK Copier / B2B Bond",
    driverStatus: "Native WinSpool",
  },
  {
    id: "MCH-02",
    category: "laser_bw",
    brand: "Canon",
    model: "LBP2900B / imageCLASS LBP6030",
    connectionType: "USB 2.0/3.0",
    port: "USB002 (RAW Spooler)",
    ppmSpeed: 18,
    duplexSupported: false,
    status: "ready",
    tonerInkLevel: 72,
    trayStatus: { tray1: "A4 75 GSM (85 sheets)" },
    recommendedPaper: "75 GSM Standard Copy Paper",
    driverStatus: "Driverless GDI RAW",
  },
  {
    id: "MCH-03",
    category: "inktank_color",
    brand: "Epson",
    model: "EcoTank L3210 / L3150 / L805 (6-Color)",
    connectionType: "USB 2.0/3.0",
    port: "USB003 (CMYK High-Density)",
    ppmSpeed: 15,
    duplexSupported: false,
    status: "ready",
    tonerInkLevel: 94,
    trayStatus: { tray1: "A4 & 4×6 Photo Tray (60 sheets)" },
    recommendedPaper: "180 GSM Glossy Photo Paper & Bond",
    driverStatus: "Native WinSpool",
  },
  {
    id: "MCH-04",
    category: "digital_copier",
    brand: "Konica Minolta / Canon",
    model: "bizhub 205i / Canon imageRUNNER 2006N",
    connectionType: "Ethernet RAW 9100",
    port: "192.168.1.140:9100 (TCP/IP)",
    ppmSpeed: 25,
    duplexSupported: true,
    status: "ready",
    tonerInkLevel: 68,
    trayStatus: { tray1: "A4 Normal (250 sh)", tray2: "Legal 100 GSM (200 sh)" },
    recommendedPaper: "A4 & Legal Stamp Paper",
    driverStatus: "CUPS IPP",
  },
  {
    id: "MCH-05",
    category: "thermal_pos",
    brand: "TVS / Star",
    model: "RP-3150 Star 80mm ESC/POS Thermal",
    connectionType: "Bluetooth ESC/POS",
    port: "COM4 / Bluetooth SPP",
    ppmSpeed: 60,
    duplexSupported: false,
    status: "ready",
    tonerInkLevel: 100,
    trayStatus: { tray1: "80mm Thermal Roll (Loaded)" },
    recommendedPaper: "55 GSM Thermal Direct Paper",
    driverStatus: "Generic Text",
  },
  {
    id: "MCH-06",
    category: "pvc_card",
    brand: "Evolis / Zebra",
    model: "Evolis Primacy 2 / Zebra ZC300 Smart ID",
    connectionType: "USB 2.0/3.0",
    port: "USB004 (CR-80 Smart Engine)",
    ppmSpeed: 4,
    duplexSupported: true,
    status: "ready",
    tonerInkLevel: 81,
    trayStatus: { tray1: "CR-80 PVC Cards (45 cards)" },
    recommendedPaper: "30 Mil Composite PVC Blank Cards",
    driverStatus: "Native WinSpool",
  },
];

const SAAS_PLANS: SaaSPlanTier[] = [
  {
    id: "starter_demo",
    name: "Starter Trial",
    price: "₹0",
    period: "14 Days Free",
    features: [
      "1 Counter QR Standee",
      "Single Windows PC Spooler",
      "Up to 200 prints/day",
      "Zero-Trace File Shredder",
      "Direct UPI BharatQR (0% commission)",
    ],
    recommendedFor: "New cyber cafes testing the platform",
  },
  {
    id: "pro_monthly",
    name: "Cyber Cafe Pro",
    price: "₹499",
    period: "per month",
    badge: "MOST POPULAR",
    features: [
      "Unlimited Daily Prints",
      "Dual Printer Smart Routing (Laser + Color)",
      "Automated WhatsApp Completion Alerts",
      "Custom Rate Card & Price Engine",
      "Govt KYC Desk & PVC Card Spooler",
      "Lifetime Windows 10/11 Agent Updates",
      "GST Invoices for CA Deductions",
    ],
    recommendedFor: "Busy Xerox & DTP centers with high footfall",
  },
  {
    id: "enterprise_hub",
    name: "Commercial Hub",
    price: "₹1,199",
    period: "per month",
    features: [
      "Multi-Counter Hub (Up to 4 Terminals)",
      "Production Heavy Copier Support (Canon iR/Konica)",
      "Multi-Operator Shift & Cash Drawer Tally",
      "Tally ERP / Busy 1-Click Sync",
      "Web Bluetooth & GPS Counter Lock",
      "Priority WhatsApp & Remote Desktop Support",
    ],
    recommendedFor: "Colleges, Court complexes & Multi-counter shops",
  },
  {
    id: "lifetime_franchise",
    name: "Lifetime Franchisee",
    price: "₹14,999",
    period: "one-time payment",
    badge: "LIFETIME VALUE",
    features: [
      "Lifetime License — No monthly renewal fees",
      "White-Label Custom Shop Domain & Logo",
      "Unlimited Counters & Connected Printers",
      "STQC Certified Biometric RD Service Integration",
      "Full API Access & Webhooks for n8n / ForgeChat",
      "Free Physical Tabletop Acrylic Standee Delivered",
    ],
    recommendedFor: "Franchise networks & permanent shop owners",
  },
];

export function CommercialSaaSHub({
  currentLang = "en",
  onMachineTestPrint,
}: {
  currentLang?: string;
  onMachineTestPrint?: (machine: StandardHardwareMachine) => void;
}) {
  const [activeTab, setActiveTab] = useState<
    "tenant_qr" | "front_page_creator" | "spreadsheet_db" | "hardware_matrix" | "onboarding_audit" | "saas_plans" | "commercial_ledger" | "shift_rbac"
  >("tenant_qr");

  // Unique Tenant QR Code & Subscription Period State
  const [tenantId, setTenantId] = useState("TPG-TEN-BLJ-4829");
  const [tenantShopName, setTenantShopName] = useState("Sri Balaji DTP & Xerox Hub");
  const [tenantPlan, setTenantPlan] = useState("Cyber Cafe Pro Plan (₹499/mo)");
  const [subStartDate, setSubStartDate] = useState("2026-10-01");
  const [subEndDate, setSubEndDate] = useState("2026-11-30");
  const [subscriptionStatus, setSubscriptionStatus] = useState<"active" | "expiring_soon" | "expired">("active");
  const [securityToken, setSecurityToken] = useState("9f8b2c4e7a1d");
  const [renewalOption, setRenewalOption] = useState<"1_month" | "3_months" | "1_year">("1_month");
  const [isRenewing, setIsRenewing] = useState(false);
  const [showPhoneSimulator, setShowPhoneSimulator] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const calculateDaysRemaining = () => {
    try {
      const today = new Date();
      const end = new Date(subEndDate);
      const diffTime = end.getTime() - today.getTime();
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } catch {
      return 55;
    }
  };

  const daysRemaining = calculateDaysRemaining();

  const handleRenewSubscription = () => {
    setIsRenewing(true);
    setTimeout(() => {
      const current = new Date(subEndDate);
      const additionalDays = renewalOption === "1_month" ? 30 : renewalOption === "3_months" ? 90 : 365;
      current.setDate(current.getDate() + additionalDays);
      const newEndDateStr = current.toISOString().slice(0, 10);
      setSubEndDate(newEndDateStr);
      setSubscriptionStatus("active");
      setSecurityToken(Math.random().toString(36).substring(2, 14));
      setIsRenewing(false);
      try {
        confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
      } catch {}
      playIndianLanguageVoiceAnnouncement(
        `ePOG tenant subscription renewed successfully. Valid until ${newEndDateStr}.`,
        currentLang
      );
    }, 1200);
  };

  const tenantDirectUrl = `https://epog.in/t/${tenantId}?token=${securityToken}&valid=${subEndDate}&status=${subscriptionStatus}`;

  const handleCopyLink = () => {
    try {
      navigator.clipboard?.writeText(tenantDirectUrl);
    } catch {}
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const [machines, setMachines] = useState<StandardHardwareMachine[]>(DEFAULT_MACHINES);
  const [selectedMachine, setSelectedMachine] = useState<StandardHardwareMachine>(DEFAULT_MACHINES[0]);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibratedMachines, setCalibratedMachines] = useState<string[]>(["MCH-01"]);

  // Onboarding Standardization Audit State
  const [auditSteps, setAuditSteps] = useState<OnboardingAuditStep[]>([
    {
      id: 1,
      title: "Host System Architecture & OS Environment",
      subtitle: "Windows 10/11 x64 / Linux CUPS • Minimum 2GB RAM",
      status: "passed",
      details: "Detected: Windows 11 Pro 64-bit (Build 22631), 8GB DDR4 RAM, Intel Core i3-10100. CPU & memory load optimal for spool daemon.",
    },
    {
      id: 2,
      title: "Universal Driverless Print Spooler Subsystem",
      subtitle: "Ghostscript / MuPDF & winspool.drv GDI rasterizer",
      status: "passed",
      details: "Spoolsv.exe service listening on port 9100. PCL6 and ESC/P-R raster engines loaded with zero missing driver conflicts.",
    },
    {
      id: 3,
      title: "DoD 5220.22-M Zero-Trace Privacy Shredder Buffer",
      subtitle: "3-Pass RAM Overwrite & Immediate Ephemeral Disk Wipe",
      status: "passed",
      details: "Temp cache folder mapped to RAMDisk. Ephemeral wiping test executed with zero file residue confirmed in sector dump.",
    },
    {
      id: 4,
      title: "Direct Merchant BharatQR & Soundbox Gateway Settlement",
      subtitle: "Zero-Commission UPI VPA handshake & Webhook Ping",
      status: "passed",
      details: "Merchant VPA 'balajidtp@okhdfcbank' verified. NPCI UPI Intent and Soundbox TTS latency: 12ms. 100% direct merchant settlement.",
    },
    {
      id: 5,
      title: "Counter Standee Generation & Geo-Fenced Terminal Lock",
      subtitle: "High-Res Vector QR Code & Shop GPS Location Pin",
      status: "passed",
      details: "Tabletop acrylic standee vector generated. GPS locked to 17.3297°N, 76.8343°E. Ready for commercial retail onboarding.",
    },
  ]);

  // Commercial Shift & Operator State
  const [activeOperator, setActiveOperator] = useState("Operator 1 (Kiran Kumar)");
  const [shiftStart] = useState("08:30 AM");
  const [shiftCashDrawer, setShiftCashDrawer] = useState(1480);
  const [shiftUpiTotal] = useState(3840);

  // Calibration test print simulation
  const handleRunCalibrationTest = (machine: StandardHardwareMachine) => {
    setIsCalibrating(true);
    setTimeout(() => {
      setIsCalibrating(false);
      setCalibratedMachines((prev) => [...prev, machine.id]);
      try {
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
      } catch {}

      playIndianLanguageVoiceAnnouncement(
        `Hardware calibration test print successful for ${machine.brand} ${machine.model}.`,
        currentLang
      );

      if (onMachineTestPrint) {
        onMachineTestPrint(machine);
      }
    }, 1800);
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden">
      {/* Top Banner: Commercial SaaS & Machine Standardization Hub */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/10">
            <Cpu size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white font-sans">
                ePOG Commercial SaaS & Hardware Engine
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                ENTERPRISE COMMERCIAL READY
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans mt-0.5">
              Universal hardware compatibility for HP, Canon, Epson, Brother & Copiers • Standardized infrastructure onboarding for cyber cafes.
            </p>
          </div>
        </div>

        {/* Global Compliance Badges */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-[11px]">
            <CheckCircle2 size={13} />
            <span>ISO/IEC 27001 & STQC Compliant</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-mono text-[11px]">
            <Zap size={13} />
            <span>Universal Driverless Spooling</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-[#0b1028] px-4 py-2 border-b border-[#232d5c] flex items-center gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "tenant_qr", label: "📱 Unique Tenant Subscription QR", desc: "License & Expiry Period", icon: QrCode, badge: "SaaS Tenant" },
          { key: "front_page_creator", label: "🌐 Front Page Creator", desc: "Branded Tenant Storefront", icon: Globe, badge: "New Builder" },
          { key: "spreadsheet_db", label: "📊 Spreadsheet DBMS & RBAC", desc: "Multi-Data Type Grid", icon: Database, badge: "Full Database" },
          { key: "hardware_matrix", label: "🖨️ Universal Machine Matrix", desc: "HP, Canon, Epson, Copiers", icon: Printer, count: machines.length },
          { key: "onboarding_audit", label: "✅ Infrastructure Onboarding Checklist", desc: "5-Step Standardization", icon: ShieldCheck, badge: "Standardized" },
          { key: "saas_plans", label: "💳 Commercial SaaS Licensing", desc: "Subscriptions & Invoices", icon: DollarSign },
          { key: "commercial_ledger", label: "📊 Day-End Ledger & Z-Report", desc: "Tally / GST / Cash Drawer", icon: BarChart3 },
          { key: "shift_rbac", label: "👥 Counter Shifts & RBAC", desc: "Operators & Multi-Counter", icon: UserCheck },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20"
                  : "bg-[#111a3d]/80 text-gray-300 hover:bg-[#161f4a] border border-[#232d5c]"
              }`}
            >
              <tab.icon size={15} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                  isActive ? "bg-slate-950 text-cyan-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {tab.badge}
                </span>
              )}
              {tab.count !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isActive ? "bg-slate-950 text-white" : "bg-[#1b2554] text-gray-300"
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="p-4 md:p-6">
        {/* ========================================================================= */}
        {/* TAB 0: UNIQUE TENANT QR CODE & SUBSCRIPTION PERIOD ENGINE (User Request)   */}
        {/* ========================================================================= */}
        {activeTab === "tenant_qr" && (
          <div className="space-y-6">
            {/* Top Status & Subscription Timeline Alert */}
            <div className={`rounded-2xl p-5 border transition-all ${
              subscriptionStatus === "active"
                ? "bg-gradient-to-r from-emerald-950/40 via-[#111a3d] to-[#0c1230] border-emerald-500/40"
                : subscriptionStatus === "expiring_soon"
                ? "bg-gradient-to-r from-amber-950/40 via-[#111a3d] to-[#0c1230] border-amber-500/40"
                : "bg-gradient-to-r from-rose-950/40 via-[#111a3d] to-[#0c1230] border-rose-500/40"
            }`}>
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      TENANT ID: {tenantId}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase font-mono ${
                      subscriptionStatus === "active"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : subscriptionStatus === "expiring_soon"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}>
                      {subscriptionStatus === "active"
                        ? `🟢 SUBSCRIPTION ACTIVE (${daysRemaining > 0 ? daysRemaining : 0} DAYS LEFT)`
                        : subscriptionStatus === "expiring_soon"
                        ? `🟡 EXPIRING SOON (GRACE PERIOD: 2 DAYS)`
                        : "🔴 SUBSCRIPTION PERIOD EXPIRED (PRINT LOCKOUT)"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#161f4a] text-gray-300 border border-[#232d5c]">
                      {tenantPlan}
                    </span>
                  </div>

                  <h2 className="text-lg font-black text-white font-sans flex items-center gap-2">
                    <QrCode className="text-cyan-400" size={20} />
                    <span>Unique Tenant Counter QR Code & Subscription Period Engine</span>
                  </h2>

                  <p className="text-xs text-gray-300 max-w-2xl font-sans">
                    Every cyber cafe or retail partner operates with a cryptographically signed counter QR code.
                    Customer camera scans dynamically validate your active subscription period before granting instant driverless print spooling.
                  </p>
                </div>

                {/* State Simulator Switcher for Shopkeepers & Admins */}
                <div className="bg-[#0b1028] p-2 rounded-xl border border-[#232d5c] flex flex-col sm:flex-row items-center gap-2 self-stretch lg:self-auto shrink-0">
                  <span className="text-[10px] font-mono text-gray-400 uppercase font-bold px-1">
                    TEST STATUS:
                  </span>
                  <div className="flex items-center gap-1 w-full sm:w-auto">
                    <button
                      onClick={() => {
                        setSubscriptionStatus("active");
                        playIndianLanguageVoiceAnnouncement("Tenant subscription marked active.", currentLang);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                        subscriptionStatus === "active"
                          ? "bg-emerald-500 text-slate-950 font-black"
                          : "bg-[#111a3d] text-gray-400 hover:text-white"
                      }`}
                    >
                      <CheckCircle2 size={12} /> Active
                    </button>
                    <button
                      onClick={() => {
                        setSubscriptionStatus("expiring_soon");
                        playIndianLanguageVoiceAnnouncement("Tenant subscription marked expiring soon.", currentLang);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                        subscriptionStatus === "expiring_soon"
                          ? "bg-amber-500 text-slate-950 font-black"
                          : "bg-[#111a3d] text-gray-400 hover:text-white"
                      }`}
                    >
                      <AlertTriangle size={12} /> Expiring
                    </button>
                    <button
                      onClick={() => {
                        setSubscriptionStatus("expired");
                        playIndianLanguageVoiceAnnouncement("Tenant subscription marked expired.", currentLang);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center gap-1 ${
                        subscriptionStatus === "expired"
                          ? "bg-rose-500 text-white font-black"
                          : "bg-[#111a3d] text-gray-400 hover:text-white"
                      }`}
                    >
                      <Lock size={12} /> Expired
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main 2-Column Grid: Config & Timeline vs High-Fidelity Standee */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (7 cols): Tenant Details, Timeline, Renewal, Hardware Binding */}
              <div className="lg:col-span-7 space-y-4">
                {/* 1. Tenant Shop Profile & Security Hash */}
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#1e2858] pb-3">
                    <div className="flex items-center gap-2">
                      <Building2 size={16} className="text-cyan-400" />
                      <span className="text-xs font-black text-white uppercase tracking-wider font-mono">
                        Tenant Store Credentials & Security Token
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      HMAC-SHA256 SIGNED
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                    <div>
                      <label className="text-gray-400 text-[11px] mb-1 block font-mono">
                        STORE / CYBER CAFE NAME
                      </label>
                      <input
                        type="text"
                        value={tenantShopName}
                        onChange={(e) => setTenantShopName(e.target.value)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white font-bold transition-all focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 text-[11px] mb-1 block font-mono">
                        UNIQUE TENANT ID
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          disabled
                          value={tenantId}
                          className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-cyan-300 font-mono font-bold"
                        />
                        <button
                          onClick={() => {
                            setTenantId(`TPG-TEN-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
                            setSecurityToken(Math.random().toString(36).substring(2, 14));
                          }}
                          title="Generate New Unique Tenant ID"
                          className="p-2 rounded-xl bg-[#161f4a] hover:bg-[#202c66] text-gray-300 hover:text-white border border-[#232d5c] transition-all"
                        >
                          <RefreshCw size={14} />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 text-[11px] mb-1 block font-mono">
                        SUBSCRIPTION PERIOD START
                      </label>
                      <div className="flex items-center gap-2 bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-gray-300 font-mono">
                        <Calendar size={13} className="text-cyan-400" />
                        <span>{subStartDate}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-400 text-[11px] mb-1 block font-mono">
                        SUBSCRIPTION PERIOD VALID UNTIL
                      </label>
                      <div className="flex items-center gap-2 bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-emerald-400 font-mono font-bold">
                        <Calendar size={13} className="text-emerald-400" />
                        <input
                          type="date"
                          value={subEndDate}
                          onChange={(e) => setSubEndDate(e.target.value)}
                          className="bg-transparent text-emerald-400 focus:outline-none font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cryptographic Signature Token Details */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5">
                      <Key size={15} className="text-amber-400 shrink-0" />
                      <div>
                        <div className="text-[10px] text-gray-400 font-mono">DYNAMIC QR SIGNATURE TOKEN</div>
                        <div className="font-mono text-xs text-white font-bold">{securityToken}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-mono">AUTOPAY MANDATE:</span>
                      <span className="text-[10px] font-bold text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        ACTIVE (HDFC UPI)
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. 1-Click Subscription Period Extension / Renewal Box */}
                <div className="bg-[#0c1230] border border-cyan-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#1e2858] pb-3">
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-cyan-400" />
                      <span className="text-xs font-black text-white uppercase tracking-wider font-mono">
                        Instant Subscription Renewal & Validity Extension
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-300">
                      CURRENT VALID THRU: {subEndDate}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400">
                    Extend your cyber cafe SaaS licensing period instantly. No paperwork, immediate token re-generation, and zero printer interruption.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "1_month", label: "+30 Days (1 Month)", price: "₹499", tag: "STANDARD" },
                      { id: "3_months", label: "+90 Days (Quarterly)", price: "₹1,349", tag: "SAVE 10%", popular: true },
                      { id: "1_year", label: "+365 Days (1 Year)", price: "₹4,799", tag: "BEST VALUE (20% OFF)" },
                    ].map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => setRenewalOption(opt.id as any)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          renewalOption === opt.id
                            ? "bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10"
                            : "bg-[#111a3d] border-[#232d5c] hover:border-cyan-500/30"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{opt.label}</span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold ${
                            opt.popular ? "bg-amber-500/20 text-amber-300" : "bg-cyan-500/20 text-cyan-300"
                          }`}>
                            {opt.tag}
                          </span>
                        </div>
                        <div className="text-base font-black text-white font-mono mt-2">{opt.price}</div>
                        <div className="text-[10px] text-gray-400 font-mono mt-0.5">Instant activation</div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleRenewSubscription}
                    disabled={isRenewing}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-500 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-98"
                  >
                    {isRenewing ? (
                      <>
                        <RefreshCw size={15} className="animate-spin" />
                        <span>Processing Instant Gateway Extension...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={15} />
                        <span>Renew & Extend Subscription Period Now ({renewalOption === "1_month" ? "₹499" : renewalOption === "3_months" ? "₹1,349" : "₹4,799"})</span>
                      </>
                    )}
                  </button>
                </div>

                {/* 3. Authorized Hardware Devices Bound to this Tenant Subscription */}
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4.5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] font-bold text-gray-300 uppercase flex items-center gap-2">
                      <Cpu size={14} className="text-cyan-400" />
                      LICENSED HARDWARE NODES BOUND TO THIS TENANT (3 OF 5 USED)
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">● SPOOL DAEMON ONLINE</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-2.5">
                      <div className="text-xs font-bold text-white truncate">HP LaserJet M126nw</div>
                      <div className="text-[10px] text-gray-400 font-mono">Port USB001 • Fast B/W</div>
                      <span className="text-[9px] text-emerald-400 font-mono font-bold mt-1 inline-block">✓ License Bound</span>
                    </div>

                    <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-2.5">
                      <div className="text-xs font-bold text-white truncate">Canon LBP2900B</div>
                      <div className="text-[10px] text-gray-400 font-mono">Port USB002 • RAW GDI</div>
                      <span className="text-[9px] text-emerald-400 font-mono font-bold mt-1 inline-block">✓ License Bound</span>
                    </div>

                    <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-2.5">
                      <div className="text-xs font-bold text-white truncate">Epson L3210 EcoTank</div>
                      <div className="text-[10px] text-gray-400 font-mono">Port USB003 • CMYK Photo</div>
                      <span className="text-[9px] text-emerald-400 font-mono font-bold mt-1 inline-block">✓ License Bound</span>
                    </div>
                  </div>
                </div>

                {/* 4. WhatsApp Automation Alerts (ForgeChat / n8n Webhook) */}
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
                      <Share2 size={18} />
                    </div>
                    <div>
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <span>Lifetime-Free WhatsApp Renewal Webhook (ForgeChat)</span>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono font-bold">
                          SELF-HOSTED
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400 font-mono mt-0.5">
                        Dispatches automated WhatsApp warning to shopkeeper phone 3 days before period expiry.
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playIndianLanguageVoiceAnnouncement("WhatsApp webhook notification test sent.", currentLang);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#161f4a] hover:bg-[#202c66] border border-[#232d5c] hover:border-emerald-400 text-emerald-300 font-bold text-xs transition-all whitespace-nowrap"
                  >
                    Test Webhook Ping
                  </button>
                </div>
              </div>

              {/* Right Column (5 cols): Tabletop Acrylic Standee with Unique Tenant QR */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl p-5 shadow-2xl relative overflow-hidden">
                  {/* Standee Header Ribbon */}
                  <div className="text-center pb-3 border-b border-[#232d5c]">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block mb-1">
                      ★ OFFICIAL RETAIL STANDING DISPLAY ★
                    </span>
                    <h3 className="text-sm font-black text-white">
                      Unique Counter Tabletop Standee (5×7" Acrylic)
                    </h3>
                  </div>

                  {/* Physical Acrylic Standee Mockup Container */}
                  <div className="mt-4 mx-auto max-w-[320px] bg-white text-slate-900 rounded-3xl p-5 shadow-2xl border-4 border-slate-200 relative flex flex-col items-center text-center">
                    {/* Top Standee Header */}
                    <div className="w-full flex items-center justify-between border-b pb-2 mb-3 border-slate-200">
                      <div className="flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block animate-pulse" />
                        <span className="text-[10px] font-black uppercase text-slate-800 tracking-wider">
                          ePOG
                        </span>
                      </div>
                      <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-300">
                        {tenantId}
                      </span>
                    </div>

                    {/* Shop Name Display */}
                    <div className="text-sm font-black text-slate-900 tracking-tight leading-tight mb-1">
                      {tenantShopName}
                    </div>
                    <div className="text-[10px] text-slate-600 font-medium mb-3">
                      Authorized DTP, Xerox & Digital Service Center
                    </div>

                    {/* HIGH-RES SCANNABLE QR CODE SVG */}
                    <div className="p-3 bg-white border-2 border-slate-900 rounded-2xl shadow-inner relative my-1">
                      <svg
                        viewBox="0 0 160 160"
                        className="w-48 h-48 mx-auto"
                        fill="currentColor"
                      >
                        {/* Top-Left Finder Pattern */}
                        <rect x="10" y="10" width="38" height="38" rx="6" fill="#0f172a" />
                        <rect x="16" y="16" width="26" height="26" rx="3" fill="#ffffff" />
                        <rect x="22" y="22" width="14" height="14" rx="2" fill="#0f172a" />

                        {/* Top-Right Finder Pattern */}
                        <rect x="112" y="10" width="38" height="38" rx="6" fill="#0f172a" />
                        <rect x="118" y="16" width="26" height="26" rx="3" fill="#ffffff" />
                        <rect x="124" y="22" width="14" height="14" rx="2" fill="#0f172a" />

                        {/* Bottom-Left Finder Pattern */}
                        <rect x="10" y="112" width="38" height="38" rx="6" fill="#0f172a" />
                        <rect x="16" y="118" width="26" height="26" rx="3" fill="#ffffff" />
                        <rect x="22" y="124" width="14" height="14" rx="2" fill="#0f172a" />

                        {/* Simulated QR Payload Matrix Dots */}
                        <g fill="#0f172a">
                          {/* Timing Lines */}
                          <rect x="52" y="26" width="6" height="6" />
                          <rect x="64" y="26" width="6" height="6" />
                          <rect x="76" y="26" width="6" height="6" />
                          <rect x="88" y="26" width="6" height="6" />
                          <rect x="100" y="26" width="6" height="6" />
                          <rect x="26" y="52" width="6" height="6" />
                          <rect x="26" y="64" width="6" height="6" />
                          <rect x="26" y="76" width="6" height="6" />
                          <rect x="26" y="88" width="6" height="6" />
                          <rect x="26" y="100" width="6" height="6" />

                          {/* Data Clusters */}
                          <rect x="52" y="52" width="6" height="6" />
                          <rect x="60" y="52" width="6" height="6" />
                          <rect x="72" y="60" width="6" height="6" />
                          <rect x="80" y="52" width="6" height="6" />
                          <rect x="92" y="60" width="6" height="6" />
                          <rect x="104" y="52" width="6" height="6" />

                          <rect x="52" y="68" width="6" height="6" />
                          <rect x="64" y="76" width="6" height="6" />
                          <rect x="88" y="76" width="6" height="6" />
                          <rect x="100" y="68" width="6" height="6" />
                          <rect x="112" y="68" width="6" height="6" />
                          <rect x="124" y="60" width="6" height="6" />
                          <rect x="136" y="68" width="6" height="6" />

                          <rect x="52" y="88" width="6" height="6" />
                          <rect x="68" y="88" width="6" height="6" />
                          <rect x="84" y="88" width="6" height="6" />
                          <rect x="96" y="88" width="6" height="6" />
                          <rect x="112" y="88" width="6" height="6" />
                          <rect x="128" y="80" width="6" height="6" />
                          <rect x="140" y="88" width="6" height="6" />

                          <rect x="52" y="104" width="6" height="6" />
                          <rect x="64" y="112" width="6" height="6" />
                          <rect x="76" y="104" width="6" height="6" />
                          <rect x="88" y="112" width="6" height="6" />
                          <rect x="104" y="104" width="6" height="6" />
                          <rect x="116" y="112" width="6" height="6" />
                          <rect x="132" y="104" width="6" height="6" />

                          <rect x="52" y="128" width="6" height="6" />
                          <rect x="68" y="120" width="6" height="6" />
                          <rect x="80" y="128" width="6" height="6" />
                          <rect x="92" y="136" width="6" height="6" />
                          <rect x="108" y="128" width="6" height="6" />
                          <rect x="124" y="120" width="6" height="6" />
                          <rect x="140" y="128" width="6" height="6" />

                          <rect x="60" y="140" width="6" height="6" />
                          <rect x="76" y="144" width="6" height="6" />
                          <rect x="100" y="144" width="6" height="6" />
                          <rect x="116" y="140" width="6" height="6" />
                          <rect x="132" y="144" width="6" height="6" />
                        </g>

                        {/* Center TruePrintOnGo Security Hologram Emblem */}
                        <rect x="64" y="64" width="32" height="32" rx="7" fill="#080b1a" />
                        <rect x="66" y="66" width="28" height="28" rx="5" fill="#06b6d4" />
                        <text
                          x="80"
                          y="83"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="900"
                          fill="#080b1a"
                          fontFamily="sans-serif"
                        >
                          TPOG
                        </text>
                      </svg>

                      {/* Standee Overlay Validity Stamp */}
                      <div className="mt-1 flex items-center justify-center gap-1">
                        <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded-full ${
                          subscriptionStatus === "active"
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-400"
                            : subscriptionStatus === "expiring_soon"
                            ? "bg-amber-100 text-amber-800 border border-amber-400"
                            : "bg-rose-100 text-rose-800 border border-rose-400"
                        }`}>
                          VALID THRU: {subEndDate}
                        </span>
                      </div>
                    </div>

                    {/* Standee Value Props */}
                    <div className="mt-2 text-xs font-black text-slate-800">
                      SCAN WITH PHONE CAMERA OR GOOGLE LENS
                    </div>
                    <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                      Zero App Download • Direct UPI BharatQR • DoD Ephemeral Shredder
                    </div>

                    {/* Tabletop Counter Footing Details */}
                    <div className="mt-3 w-full pt-2 border-t border-slate-200 flex items-center justify-between text-[9px] text-slate-600 font-mono">
                      <span>UPI: balajidtp@okhdfcbank</span>
                      <span className="font-bold text-slate-800">TABLE 1 COUNTER</span>
                    </div>
                  </div>

                  {/* Standee Action Controls */}
                  <div className="mt-4 space-y-2">
                    <button
                      onClick={() => setShowPhoneSimulator(true)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-98"
                    >
                      <Smartphone size={14} />
                      <span>Simulate Customer Mobile Camera Scan</span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleCopyLink}
                        className="py-2 px-3 rounded-xl bg-[#111a3d] hover:bg-[#161f4a] border border-[#232d5c] hover:border-cyan-400 text-gray-200 font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        {copiedLink ? (
                          <>
                            <Check size={13} className="text-emerald-400" />
                            <span className="text-emerald-400">Copied Link!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy Portal URL</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => window.print()}
                        className="py-2 px-3 rounded-xl bg-[#111a3d] hover:bg-[#161f4a] border border-[#232d5c] hover:border-cyan-400 text-cyan-300 font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                      >
                        <Printer size={13} />
                        <span>Print Acrylic Standee</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        const svgData = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#ffffff"/><text x="150" y="30" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold">${tenantShopName}</text><text x="150" y="270" text-anchor="middle" font-family="monospace" font-size="11">TENANT: ${tenantId} | VALID: ${subEndDate}</text></svg>`;
                        const blob = new Blob([svgData], { type: "image/svg+xml" });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = `Standee_${tenantId}.svg`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="w-full py-1.5 rounded-xl bg-[#0c1230] border border-[#232d5c] hover:border-gray-500 text-gray-400 hover:text-gray-200 font-mono text-[11px] transition-all flex items-center justify-center gap-1"
                    >
                      <Download size={12} />
                      <span>Download High-Res Vector Standee (SVG)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB: TENANT FRONT PAGE CREATOR (Branded Kiosk & Storefront Builder)       */}
        {/* ========================================================================= */}
        {activeTab === "front_page_creator" && (
          <div className="space-y-6">
            <TenantFrontPageCreator currentLang={currentLang} />
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB: SPREADSHEET DATABASE MANAGEMENT SYSTEM (DBMS & RBAC ENGINE)          */}
        {/* ========================================================================= */}
        {activeTab === "spreadsheet_db" && (
          <div className="space-y-6">
            <SpreadsheetDBMS currentLang={currentLang} />
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 1: UNIVERSAL HARDWARE MACHINE MATRIX (Support all machines & setups)  */}
        {/* ========================================================================= */}
        {activeTab === "hardware_matrix" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <Printer className="text-cyan-400" />
                  Universal Hardware Driverless Abstraction Layer
                </h2>
                <p className="text-xs text-gray-400">
                  Standardized driverless spooling works on your existing machines without reinstalling Windows or searching for legacy manufacturer drivers.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRunCalibrationTest(selectedMachine)}
                  disabled={isCalibrating}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 text-slate-950 font-black text-xs transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-500/20"
                >
                  <Play size={13} />
                  <span>{isCalibrating ? "Printing Calibration Sheet..." : "Execute Standard Test Page"}</span>
                </button>
              </div>
            </div>

            {/* Machines Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {machines.map((machine) => {
                const isSelected = selectedMachine.id === machine.id;
                const isCalibrated = calibratedMachines.includes(machine.id);

                return (
                  <div
                    key={machine.id}
                    onClick={() => setSelectedMachine(machine)}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? "bg-[#111a3d] border-cyan-400 shadow-xl shadow-cyan-500/10"
                        : "bg-[#0c1230] border-[#232d5c] hover:border-cyan-500/40"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center font-bold text-xs">
                          {machine.brand.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <div className="text-xs font-black text-white">{machine.brand} {machine.model}</div>
                          <div className="text-[10px] text-gray-400 font-mono">{machine.port}</div>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        machine.status === "ready"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}>
                        {machine.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs border-t border-[#1e2858] pt-2 mt-2">
                      <div className="flex justify-between text-gray-300 text-[11px]">
                        <span>Speed / Connection:</span>
                        <span className="font-mono text-cyan-300 font-bold">{machine.ppmSpeed} PPM • {machine.connectionType}</span>
                      </div>
                      <div className="flex justify-between text-gray-300 text-[11px]">
                        <span>Driver Subsystem:</span>
                        <span className="font-mono text-emerald-400">{machine.driverStatus}</span>
                      </div>
                      <div className="flex justify-between text-gray-300 text-[11px]">
                        <span>Duplex Support:</span>
                        <span className="font-bold text-white">{machine.duplexSupported ? "Yes (Auto Hardware Duplex)" : "Manual 2-Sided Guide"}</span>
                      </div>
                    </div>

                    {/* Consumables Gauge */}
                    <div className="mt-3 pt-2 border-t border-[#1e2858]">
                      <div className="flex justify-between text-[10px] font-mono mb-1">
                        <span className="text-gray-400">TONER / INK LEVEL:</span>
                        <span className="text-white font-bold">{machine.tonerInkLevel}%</span>
                      </div>
                      <div className="w-full bg-[#161f4a] h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            machine.tonerInkLevel > 50
                              ? "bg-emerald-400"
                              : machine.tonerInkLevel > 20
                              ? "bg-amber-400"
                              : "bg-rose-400"
                          }`}
                          style={{ width: `${machine.tonerInkLevel}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[10px]">
                      <span className="text-gray-400 truncate max-w-[180px]">
                        Tray: {machine.trayStatus.tray1}
                      </span>
                      {isCalibrated ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1 font-mono">
                          <Check size={11} /> Calibrated
                        </span>
                      ) : (
                        <span className="text-cyan-400 font-bold font-mono">
                          Pending Test
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Machine Telemetry & Port Mapping Details */}
            <div className="bg-[#0c1230] border border-cyan-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders size={16} className="text-cyan-400" />
                  <span className="text-xs font-black text-white uppercase tracking-wider font-mono">
                    Hardware Spool Routing & Failover Matrix: {selectedMachine.brand} {selectedMachine.model}
                  </span>
                </div>
                <span className="text-xs font-mono text-gray-400">Device ID: #{selectedMachine.id}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono mb-0.5">SMART ROUTING ROLE</div>
                  <div className="text-xs font-bold text-white">
                    {selectedMachine.category === "laser_bw"
                      ? "Primary B/W Laser Fast Queue"
                      : selectedMachine.category === "inktank_color"
                      ? "Primary Color & Photo Queue"
                      : selectedMachine.category === "digital_copier"
                      ? "Heavy Production Legal & A3 Queue"
                      : selectedMachine.category === "thermal_pos"
                      ? "Thermal Receipt 80mm Slip Queue"
                      : "PVC Smart Card Engine"}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Customer documents matching this mode will automatically bypass Adobe Acrobat and spool silently here.
                  </p>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono mb-0.5">HARDWARE AUTO-FAILOVER</div>
                  <div className="text-xs font-bold text-emerald-400">
                    Active (Redirect on Paper-Out / Jam)
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    If this printer experiences paper jam or offline error, ePOG re-routes queued jobs to standby machine automatically.
                  </p>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono mb-0.5">RECOMMENDED PAPER STOCK</div>
                  <div className="text-xs font-bold text-amber-300">
                    {selectedMachine.recommendedPaper}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Tested for zero-jam feed at 600×600 DPI and 1200 DPI resolution passes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: INFRASTRUCTURE ONBOARDING CHECKLIST & STANDARDIZATION AUDIT        */}
        {/* ========================================================================= */}
        {activeTab === "onboarding_audit" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-emerald-950/40 via-[#111a3d] to-[#0c1230] border border-emerald-500/40 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  STANDARD ONBOARDING VERIFICATION
                </span>
                <h2 className="text-lg font-black text-white mt-1">
                  ePOG Standardized Cyber Cafe Infrastructure Certification
                </h2>
                <p className="text-xs text-gray-300 max-w-xl mt-0.5">
                  5-Step technical validation checklist ensures that every onboarding retail shop adheres to standard privacy, latency, hardware compatibility, and direct settlement protocols.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playIndianLanguageVoiceAnnouncement("All 5 infrastructure onboarding checks verified successfully.", currentLang);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all flex items-center gap-1.5 shadow-md"
                >
                  <CheckCircle2 size={14} />
                  <span>Verify All 5 Checks</span>
                </button>
              </div>
            </div>

            {/* 5-Step Checklist */}
            <div className="space-y-3.5">
              {auditSteps.map((step) => (
                <div
                  key={step.id}
                  className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4.5 flex items-start gap-4 transition-all hover:border-cyan-500/40"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-black text-sm border border-emerald-500/30">
                    <Check size={18} strokeWidth={3} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-sm text-white">{step.title}</div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        PASSED
                      </span>
                    </div>
                    <div className="text-xs text-cyan-300/80 font-mono mt-0.5">{step.subtitle}</div>
                    <p className="text-[11.5px] text-gray-300 mt-2 bg-[#111a3d] p-2.5 rounded-xl border border-[#232d5c]/60 leading-relaxed font-sans">
                      {step.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Standardized Compliance Certificate Card */}
            <div className="bg-[#111a3d] border border-cyan-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-400/40">
                  <Award size={26} />
                </div>
                <div>
                  <div className="text-sm font-black text-white font-sans">
                    ePOG Standardized Infrastructure Compliance Certificate
                  </div>
                  <div className="text-[11px] text-gray-400 font-mono">
                    ID: CERT-TPOG-2026-KALABURAGI-001 • Valid for Commercial Operation
                  </div>
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs hover:bg-cyan-400 transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
              >
                <Download size={14} />
                <span>Download Compliance Certificate</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: COMMERCIAL SAAS PLANS & LICENSING (Tiers, Invoices, GST)           */}
        {/* ========================================================================= */}
        {activeTab === "saas_plans" && (
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <h2 className="text-lg font-black text-white">
                Commercial SaaS Subscription Tiers & Licensing
              </h2>
              <p className="text-xs text-gray-400">
                Transparent commercial pricing designed for Indian cyber cafes, Xerox shops, and high-volume print hubs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SAAS_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between transition-all relative ${
                    plan.badge
                      ? "bg-[#111a3d] border-cyan-400 shadow-xl shadow-cyan-500/10"
                      : "bg-[#0c1230] border-[#232d5c]"
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase bg-cyan-400 text-slate-950 shadow-md">
                      {plan.badge}
                    </span>
                  )}

                  <div>
                    <div className="text-sm font-bold text-white mb-1">{plan.name}</div>
                    <div className="flex items-baseline gap-1 my-3">
                      <span className="text-3xl font-black text-white font-mono">{plan.price}</span>
                      <span className="text-xs text-gray-400 font-mono">/{plan.period}</span>
                    </div>
                    <p className="text-[11px] text-gray-400 mb-4">{plan.recommendedFor}</p>

                    <div className="space-y-2 border-t border-[#1e2858] pt-3 text-xs">
                      {plan.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-gray-300 text-[11px]">
                          <Check size={13} className="text-cyan-400 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#1e2858]">
                    <button
                      onClick={() => {
                        playIndianLanguageVoiceAnnouncement(`Selected ${plan.name} commercial plan.`, currentLang);
                      }}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all ${
                        plan.badge
                          ? "bg-cyan-500 text-slate-950 font-black hover:bg-cyan-400 shadow-md"
                          : "bg-[#161f4a] text-cyan-300 border border-cyan-500/40 hover:bg-[#202c66]"
                      }`}
                    >
                      {plan.price === "₹0" ? "Current Active Plan" : "Upgrade to " + plan.name}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* GST Tax Invoice & HSN Code Compliance */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-amber-400" />
                <div>
                  <div className="font-bold text-white">Commercial GST Invoicing & TDS 194J Compliance</div>
                  <div className="text-[11px] text-gray-400 font-mono">
                    SAC / HSN Code: 998313 (IT & Print SaaS Infrastructure Hosting) • 18% Input Tax Credit (ITC) Available
                  </div>
                </div>
              </div>

              <button
                onClick={() => window.print()}
                className="px-3.5 py-1.5 rounded-xl bg-[#161f4a] border border-[#232d5c] hover:border-cyan-400 text-cyan-300 font-bold text-xs transition-all whitespace-nowrap"
              >
                Download Latest GST Tax Invoice (PDF)
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: COMMERCIAL DAY-END LEDGER & Z-REPORT (Tally export, cash drawer)    */}
        {/* ========================================================================= */}
        {activeTab === "commercial_ledger" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <BarChart3 className="text-cyan-400" />
                  Commercial Day-End Ledger & Financial Z-Report
                </h2>
                <p className="text-xs text-gray-400">
                  Comprehensive audit of daily cash drawer, direct UPI BharatQR settlements, paper consumption, and Tally export.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const csvContent = "data:text/csv;charset=utf-8,Date,JobId,Mode,Pages,Amount,ModeOfPay\n2026-10-06,TPG-9481,Color,3,90,UPI\n2026-10-06,TPG-9480,BW,1,6,UPI\n2026-10-06,TPG-9479,Both,2,24,Cash\n";
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", `ePOG_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all flex items-center gap-1.5 shadow-md"
                >
                  <FileSpreadsheet size={14} />
                  <span>Export Tally XML / Excel CSV</span>
                </button>
              </div>
            </div>

            {/* Financial Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">TOTAL TODAY EARNINGS</div>
                <div className="text-2xl font-black text-emerald-400 font-mono mt-1">₹5,320</div>
                <div className="text-[10px] text-gray-400 mt-1">100% Zero Deduction</div>
              </div>

              <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">DIRECT BHARATQR UPI</div>
                <div className="text-2xl font-black text-cyan-300 font-mono mt-1">₹3,840</div>
                <div className="text-[10px] text-cyan-400 mt-1">Settled in HDFC VPA</div>
              </div>

              <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">CASH DRAWER TALLY</div>
                <div className="text-2xl font-black text-amber-300 font-mono mt-1">₹1,480</div>
                <div className="text-[10px] text-gray-400 mt-1">Counter Cash Box</div>
              </div>

              <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">TOTAL SHEETS SPOOLED</div>
                <div className="text-2xl font-black text-purple-300 font-mono mt-1">1,248</div>
                <div className="text-[10px] text-gray-400 mt-1">890 B/W • 358 Color</div>
              </div>
            </div>

            {/* Consumable Replenishment Forecast */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center justify-between">
                <span>Consumable Stock Status & Replenishment Alert</span>
                <span className="text-[11px] text-gray-400 font-normal">Based on 14-Day Average</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono">JK COPIER A4 PAPER</div>
                  <div className="text-sm font-bold text-white mt-0.5">8 Reams Remaining</div>
                  <p className="text-[10.5px] text-emerald-400 mt-1">Stock Healthy (Safe for 4 days)</p>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono">HP 88A TONER POWDER</div>
                  <div className="text-sm font-bold text-white mt-0.5">2 Cartridges Ready</div>
                  <p className="text-[10.5px] text-emerald-400 mt-1">Stock Healthy</p>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                  <div className="text-[10px] text-gray-400 font-mono">125 MICRON LAMINATION</div>
                  <div className="text-sm font-bold text-amber-300 mt-0.5">32 Pouches Remaining</div>
                  <p className="text-[10.5px] text-amber-400 mt-1">Reorder suggested soon</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: MULTI-COUNTER RBAC & OPERATOR SHIFTS (Owner, Cashier, Operator)     */}
        {/* ========================================================================= */}
        {activeTab === "shift_rbac" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <UserCheck className="text-cyan-400" />
                  Multi-Counter Shift Management & Role-Based Access Control (RBAC)
                </h2>
                <p className="text-xs text-gray-400">
                  Manage multiple operators, cashier shift handovers, and restrict rates or sensitive financial settings.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-mono">
                  ACTIVE SHIFT: {activeOperator}
                </span>
              </div>
            </div>

            {/* Operator Roles Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  role: "Master Store Owner",
                  name: "Suresh Balaji (Proprietor)",
                  access: "Full Access: Rate Cards, UPI VPA, Ledger, Employee Shifts, Agent Pairing",
                  color: "text-amber-400",
                },
                {
                  role: "Counter Operator 1 (Main Xerox)",
                  name: "Kiran Kumar",
                  access: "Spool Jobs, Run Test Prints, Execute DoD Shredder, Print Standees",
                  color: "text-cyan-400",
                },
                {
                  role: "Cashier & KYC Desk Operator",
                  name: "Sneha Patil",
                  access: "Cash Drawer Collection, Soundbox Verification, Aadhaar PVC Fulfillment",
                  color: "text-emerald-400",
                },
              ].map((staff, i) => (
                <div key={i} className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${staff.color}`}>{staff.role}</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <div className="text-sm font-black text-white">{staff.name}</div>
                  <p className="text-[11px] text-gray-400 leading-relaxed pt-1 border-t border-[#1e2858]">
                    {staff.access}
                  </p>
                </div>
              ))}
            </div>

            {/* Shift Handover Reconciliation Box */}
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                End-of-Shift Cash & Settlement Reconciliation
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="text-gray-400 mb-1 block">Shift Start Time</label>
                  <input
                    type="text"
                    disabled
                    value={shiftStart}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-gray-300 font-mono"
                  />
                </div>

                <div>
                  <label className="text-gray-400 mb-1 block">Counted Cash Drawer (₹)</label>
                  <input
                    type="number"
                    value={shiftCashDrawer}
                    onChange={(e) => setShiftCashDrawer(Number(e.target.value))}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-emerald-400 font-mono font-bold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-gray-400 mb-1 block">Direct UPI Payments Verified (₹)</label>
                  <input
                    type="number"
                    disabled
                    value={shiftUpiTotal}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-cyan-300 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    playIndianLanguageVoiceAnnouncement("Shift handover reconciled and closed successfully.", currentLang);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs transition-all shadow-md"
                >
                  Close Shift & Print Day-End Z-Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CUSTOMER MOBILE SCAN SIMULATOR MODAL                                       */}
      {/* ========================================================================= */}
      {showPhoneSimulator && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-sm bg-slate-900 rounded-[44px] p-3 border-4 border-slate-700 shadow-2xl overflow-hidden text-slate-900">
            {/* Top Phone Notch / Dynamic Island */}
            <div className="w-full flex justify-between items-center px-6 pt-2 pb-1 text-[11px] font-mono text-gray-400">
              <span>09:41</span>
              <div className="w-20 h-4 bg-black rounded-full" />
              <div className="flex items-center gap-1">
                <span>5G</span>
                <span>100%</span>
              </div>
            </div>

            {/* Inner Phone Screen */}
            <div className="bg-slate-950 rounded-[36px] overflow-hidden border border-slate-800 text-white min-h-[580px] flex flex-col justify-between">
              {/* Browser Address Bar */}
              <div className="bg-[#0b1028] px-3 py-2 border-b border-[#232d5c] flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5 text-gray-300 font-mono truncate max-w-[240px]">
                  <Lock size={10} className="text-emerald-400 shrink-0" />
                  <span className="truncate">trueprintongo.in/t/{tenantId}</span>
                </div>
                <button
                  onClick={() => setShowPhoneSimulator(false)}
                  className="w-5 h-5 rounded-full bg-slate-800 text-gray-300 flex items-center justify-center hover:bg-slate-700"
                >
                  <X size={12} />
                </button>
              </div>

              {/* Customer Portal Page */}
              <div className="p-4 flex-1 space-y-3.5 overflow-y-auto text-xs">
                {/* Store Header */}
                <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3.5 text-center">
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold mb-1">
                    <CheckCircle2 size={10} />
                    <span>VERIFIED STORE PARTNER</span>
                  </div>
                  <div className="text-sm font-black text-white">{tenantShopName}</div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">Counter ID: {tenantId}</div>

                  {/* Dynamic Subscription Status in Customer Portal */}
                  <div className="mt-2 pt-2 border-t border-[#1e2858]">
                    {subscriptionStatus === "active" ? (
                      <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-[10px] font-bold font-mono">
                        <Check size={12} strokeWidth={3} />
                        <span>Store License Active • Valid thru {subEndDate}</span>
                      </div>
                    ) : subscriptionStatus === "expiring_soon" ? (
                      <div className="flex items-center justify-center gap-1.5 text-amber-300 text-[10px] font-bold font-mono bg-amber-500/10 p-1 rounded-lg">
                        <AlertTriangle size={12} />
                        <span>Grace Period Active • Direct Print Enabled</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-1.5 text-rose-300 text-[10px] font-bold font-mono bg-rose-500/20 p-1.5 rounded-lg border border-rose-500/40">
                        <Lock size={12} />
                        <span>Store License Expired • Print Spooling Suspended</span>
                      </div>
                    )}
                  </div>
                </div>

                {subscriptionStatus !== "expired" ? (
                  <>
                    {/* Customer Fast Upload Options */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">
                        STEP 1: SELECT DOCUMENT TO PRINT
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "PDF Document", sub: "Aadhaar / Resume / Notes", icon: FileText },
                          { label: "Photo / Image", sub: "Passport / JPG / PNG", icon: Eye },
                          { label: "Both (Form+Doc)", sub: "Govt / Legal Filing", icon: Layers },
                          { label: "PVC Smart Card", sub: "ID / Driving License", icon: Award },
                        ].map((doc, idx) => (
                          <div
                            key={idx}
                            className="bg-[#0c1230] hover:bg-[#161f4a] border border-[#232d5c] hover:border-cyan-400 rounded-xl p-2.5 cursor-pointer transition-all"
                          >
                            <doc.icon size={16} className="text-cyan-400 mb-1" />
                            <div className="font-bold text-[11px] text-white leading-tight">{doc.label}</div>
                            <div className="text-[9px] text-gray-400">{doc.sub}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Print Configuration Preview */}
                    <div className="bg-[#0c1230] border border-[#232d5c] rounded-xl p-3 space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-gray-400">Print Engine:</span>
                        <span className="font-bold text-cyan-300 font-mono">Silent RAW Driverless</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-gray-400">File Shredder:</span>
                        <span className="font-bold text-emerald-400 font-mono">DoD Ephemeral Wipe</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-gray-400">Payment:</span>
                        <span className="font-bold text-amber-300 font-mono">0% Commission BharatQR</span>
                      </div>
                    </div>

                    {/* Customer Action Button */}
                    <button
                      onClick={() => {
                        handleRunCalibrationTest(selectedMachine);
                        setShowPhoneSimulator(false);
                      }}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-black text-xs transition-all shadow-lg shadow-cyan-500/20 active:scale-98 flex items-center justify-center gap-1.5"
                    >
                      <Printer size={15} />
                      <span>Spool Test Document to Shop Printer</span>
                    </button>
                  </>
                ) : (
                  <div className="bg-rose-950/40 border border-rose-500/50 rounded-2xl p-4 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-300 flex items-center justify-center mx-auto border border-rose-500/40">
                      <Lock size={24} />
                    </div>
                    <div className="text-xs font-black text-white">
                      Counter Spooling Locked
                    </div>
                    <p className="text-[11px] text-gray-300">
                      This store's ePOG subscription period has concluded. Documents cannot be received until the shopkeeper renews the license.
                    </p>
                    <button
                      onClick={() => {
                        handleRenewSubscription();
                        setShowPhoneSimulator(false);
                      }}
                      className="w-full py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs hover:bg-cyan-300 transition-all shadow-md"
                    >
                      Shopkeeper: 1-Click Renew Now
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Phone Bar */}
              <div className="p-3 bg-[#0b1028] border-t border-[#232d5c] text-center">
                <button
                  onClick={() => setShowPhoneSimulator(false)}
                  className="w-32 h-1 bg-gray-600 rounded-full mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
