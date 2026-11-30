import React, { useState, useEffect, useRef } from "react";
import {
  QrCode, Printer, Smartphone, ShieldCheck, Zap, HardDrive, Wifi, CheckCircle2,
  AlertCircle, ArrowRight, Download, Share2, RefreshCw, Copy, Trash2, Play,
  Settings, Check, Eye, Clock, FileText, Sparkles, MessageCircle, Bluetooth,
  MapPin, Sliders, DollarSign, Layers, ChevronRight, Lock, Unlock, Monitor,
  Info, ExternalLink, Send, Volume2, FileCheck, ArrowDown, ChevronDown, CheckCircle
} from "lucide-react";
import confetti from "canvas-confetti";
import { EpogLogo } from "./EpogLogo";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";
import { holdFileInCache, purgeCachedFile, recordMinimalPrintLog } from "../utils/epogCacheMemory";

// ---------------------------------------------------------------------------
// Design Tokens & Color Palette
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

export interface EpogQRPrintJob {
  id: string;
  customerName: string;
  phone: string;
  fileName: string;
  fileSize: string;
  totalPages: number;
  selectedPages: string; // e.g. "All (1-8)" or "1-4"
  actualPagesToPrint: number;
  copies: number;
  colorMode: "bw" | "color";
  sides: "single" | "double";
  paperSize: "A4" | "Legal" | "A3" | "4x6 Photo";
  paperType: "75 GSM Regular" | "100 GSM Bond" | "180 GSM Glossy Photo";
  addons: string[];
  totalAmount: number;
  status: "uploaded" | "paid" | "spooling" | "printing" | "completed" | "shredded";
  timestamp: string;
  printerAssigned: string;
  shreddedAt?: string;
  shredVerificationHash?: string;
  upiTxnId?: string;
}

interface ShopRates {
  bwSingle: number;
  bwDouble: number;
  colorSingle: number;
  colorDouble: number;
  legalExtra: number;
  a3Extra: number;
  photoPaper: number;
  lamination: number;
  spiralBinding: number;
  cornerStaple: number;
  minOrder: number;
  shopName: string;
  shopAddress: string;
  shopPhone: string;
  upiVpa: string;
  merchantName: string;
}

const DEFAULT_RATES: ShopRates = {
  bwSingle: 2.0,
  bwDouble: 3.0, // ₹1.50 per side
  colorSingle: 10.0,
  colorDouble: 16.0, // ₹8 per side
  legalExtra: 1.0,
  a3Extra: 5.0,
  photoPaper: 15.0,
  lamination: 15.0,
  spiralBinding: 40.0,
  cornerStaple: 1.0,
  minOrder: 5.0,
  shopName: "Sri Balaji DTP & Xerox Hub",
  shopAddress: "Counter #2, Opp. Central Bus Stand, Kalaburagi",
  shopPhone: "+91 98452 11201",
  upiVpa: "balajidtp@okhdfcbank",
  merchantName: "SRI BALAJI ENTERPRISES",
};

const SAMPLE_DOCS = [
  { name: "Final_Engineering_Project_Report.pdf", size: "2.4 MB", pages: 12, type: "pdf" },
  { name: "Aadhaar_Card_Front_Back_Color.pdf", size: "840 KB", pages: 1, type: "id" },
  { name: "Resume_Rahul_Patil_SoftwareEngineer.docx", size: "450 KB", pages: 2, type: "doc" },
  { name: "Rental_Agreement_StampPaper_Legal.pdf", size: "1.1 MB", pages: 4, type: "legal" },
];

export function EpogQRPrintSuite({
  currentLang = "en",
  onExternalSpool,
}: {
  currentLang?: string;
  onExternalSpool?: (job: EpogQRPrintJob) => void;
}) {
  // Main Suite Navigation
  const [activeTab, setActiveTab] = useState<
    "customer_flow" | "standee_studio" | "shop_rates" | "live_spooler" | "desktop_agent" | "whatsapp_automation" | "hardware_iot"
  >("customer_flow");

  // Shop Rates Configuration State
  const [rates, setRates] = useState<ShopRates>(DEFAULT_RATES);

  // Active Job List
  const [jobs, setJobs] = useState<EpogQRPrintJob[]>([
    {
      id: "QSP-9481",
      customerName: "Vikram Kumar",
      phone: "+91 98450 12938",
      fileName: "Karnataka_Land_RTC_Survey_52.pdf",
      fileSize: "1.2 MB",
      totalPages: 3,
      selectedPages: "All (1-3)",
      actualPagesToPrint: 3,
      copies: 2,
      colorMode: "color",
      sides: "single",
      paperSize: "A4",
      paperType: "75 GSM Regular",
      addons: ["Lamination"],
      totalAmount: 90,
      status: "completed",
      timestamp: "5 mins ago",
      printerAssigned: "Epson EcoTank L3210 (Color)",
      shreddedAt: "Just now",
      shredVerificationHash: "SHA256: 7f8a9...0b32 [ZERO_TRACE_CONFIRMED]",
      upiTxnId: "UPI/260491823901/OKHDFC",
    },
    {
      id: "QSP-9480",
      customerName: "Pooja Sharma",
      phone: "+91 94481 99201",
      fileName: "GATE_Admit_Card_2026.pdf",
      fileSize: "680 KB",
      totalPages: 2,
      selectedPages: "Page 1 only",
      actualPagesToPrint: 1,
      copies: 3,
      colorMode: "bw",
      sides: "single",
      paperSize: "A4",
      paperType: "75 GSM Regular",
      addons: [],
      totalAmount: 6,
      status: "shredded",
      timestamp: "12 mins ago",
      printerAssigned: "HP LaserJet Pro M126 (B/W Laser)",
      shreddedAt: "11 mins ago",
      shredVerificationHash: "SHA256: e41b2...99cf [ZERO_TRACE_CONFIRMED]",
      upiTxnId: "UPI/260491822844/PAYTM",
    },
  ]);

  // Customer Scan & Print Wizard State (Multiple Documents Batch)
  const [uploadedFiles, setUploadedFiles] = useState<{
    id: string;
    name: string;
    size: string;
    pages: number;
    cacheId?: string;
  }[]>([{ id: "qsp-init-1", name: SAMPLE_DOCS[0].name, size: SAMPLE_DOCS[0].size, pages: SAMPLE_DOCS[0].pages }]);
  const [customerPhoneInput, setCustomerPhoneInput] = useState("9876543210");
  const uploadedFile = uploadedFiles.length > 0
    ? {
        name: uploadedFiles.length === 1 ? uploadedFiles[0].name : `${uploadedFiles[0].name} (+${uploadedFiles.length - 1} more)`,
        size: `${uploadedFiles.length} file${uploadedFiles.length !== 1 ? "s" : ""}`,
        pages: uploadedFiles.reduce((sum, f) => sum + f.pages, 0),
      }
    : null;
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw");
  const [sides, setSides] = useState<"single" | "double">("double");
  const [pageSelectionType, setPageSelectionType] = useState<"all" | "custom" | "odd" | "even">("all");
  const [customRange, setCustomRange] = useState("1-8");
  const [copies, setCopies] = useState(1);
  const [paperSize, setPaperSize] = useState<"A4" | "Legal" | "A3" | "4x6 Photo">("A4");
  const [paperType, setPaperType] = useState<"75 GSM Regular" | "100 GSM Bond" | "180 GSM Glossy Photo">("75 GSM Regular");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["Corner Staple"]);
  const [activeCustomerStep, setActiveCustomerStep] = useState<"configure" | "preview" | "payment" | "printing_tracker" | "receipt">("configure");
  
  // Printing Tracker State
  const [activeTrackingJob, setActiveTrackingJob] = useState<EpogQRPrintJob | null>(null);
  const [printProgressPhase, setPrintProgressPhase] = useState<number>(1);
  const [isSimulatingPayment, setIsSimulatingPayment] = useState(false);

  // Desktop Agent State
  const [agentDaemonOnline, setAgentDaemonOnline] = useState(true);
  const [autoShredSeconds, setAutoShredSeconds] = useState(3);
  const [agentLogs, setAgentLogs] = useState<string[]>([
    "[" + new Date().toLocaleTimeString() + "] [INFO] ePOG QR-Print Desktop Agent v3.4.1 (x64 Windows) started.",
    "[" + new Date().toLocaleTimeString() + "] [WS] Connected to wss://spooler.epog.print/v2/stream [Shop: " + rates.shopName + "]",
    "[" + new Date().toLocaleTimeString() + "] [PRINTER] HP LaserJet Pro M126 spooler mapped to PORT_RAW_9100 [ONLINE]",
    "[" + new Date().toLocaleTimeString() + "] [PRINTER] Epson EcoTank L3210 (Color) mapped to USB001 [ONLINE]",
    "[" + new Date().toLocaleTimeString() + "] [SECURITY] DoD 5220.22-M Zero-Trace Shredder Engine active.",
  ]);

  // Bluetooth & GPS State
  const [bluetoothStatus, setBluetoothStatus] = useState<"disconnected" | "scanning" | "connected">("disconnected");
  const [bluetoothDeviceName, setBluetoothDeviceName] = useState<string | null>(null);
  const [gpsLocation, setGpsLocation] = useState<{ lat: number; lng: number; accuracy: number; address: string } | null>({
    lat: 17.3297,
    lng: 76.8343,
    accuracy: 4.2,
    address: "Kalaburagi Station Road, Karnataka, India",
  });
  const [isGettingGps, setIsGettingGps] = useState(false);

  // WhatsApp Automation State
  const [waAutoReplyOn, setWaAutoReplyOn] = useState(true);
  const [waRecipientNumber, setWaRecipientNumber] = useState("+91 ");
  const [waCustomMessage, setWaCustomMessage] = useState(
    "Hello! Your print document is ready on Tray 1 at Sri Balaji DTP & Xerox Hub. Total amount paid: ₹18. Thank you for using ePOG QR-Print! 📄⚡"
  );
  const [waSentLogs, setWaSentLogs] = useState<{ time: string; to: string; text: string }[]>([
    {
      time: "10:14 AM",
      to: "+91 98450 12938",
      text: "⚡ ePOG QR-Print: Order #QSP-9481 (Karnataka_Land_RTC_Survey_52.pdf) printed & laminated! File securely shredded from server.",
    },
  ]);

  // Calculate pages to print
  const calculatePagesToPrint = () => {
    if (!uploadedFile) return 0;
    if (pageSelectionType === "all") return uploadedFile.pages;
    if (pageSelectionType === "odd") return Math.ceil(uploadedFile.pages / 2);
    if (pageSelectionType === "even") return Math.floor(uploadedFile.pages / 2);
    if (pageSelectionType === "custom") {
      // Simple parse of "1-4, 6"
      try {
        const parts = customRange.split(",");
        let count = 0;
        for (const p of parts) {
          const trimmed = p.trim();
          if (trimmed.includes("-")) {
            const [s, e] = trimmed.split("-").map(Number);
            if (!isNaN(s) && !isNaN(e) && e >= s) {
              count += Math.min(e, uploadedFile.pages) - Math.max(s, 1) + 1;
            }
          } else {
            const n = Number(trimmed);
            if (!isNaN(n) && n >= 1 && n <= uploadedFile.pages) count += 1;
          }
        }
        return count > 0 ? count : uploadedFile.pages;
      } catch {
        return uploadedFile.pages;
      }
    }
    return uploadedFile.pages;
  };

  const pagesToPrint = calculatePagesToPrint();

  // Calculate pricing breakdown
  const calculatePrice = () => {
    const singleRate = colorMode === "bw" ? rates.bwSingle : rates.colorSingle;
    const doubleRate = colorMode === "bw" ? rates.bwDouble : rates.colorDouble;

    let baseRate = 0;
    if (sides === "single") {
      baseRate = pagesToPrint * singleRate;
    } else {
      // Duplex: every 2 pages is one sheet
      const sheets = Math.ceil(pagesToPrint / 2);
      baseRate = sheets * doubleRate;
    }

    let extraPaper = 0;
    if (paperSize === "Legal") extraPaper += pagesToPrint * rates.legalExtra;
    if (paperSize === "A3") extraPaper += pagesToPrint * rates.a3Extra;
    if (paperType === "180 GSM Glossy Photo") extraPaper += pagesToPrint * rates.photoPaper;

    let addonCost = 0;
    if (selectedAddons.includes("Lamination")) addonCost += rates.lamination * Math.ceil(pagesToPrint / (sides === "double" ? 2 : 1));
    if (selectedAddons.includes("Spiral Binding")) addonCost += rates.spiralBinding;
    if (selectedAddons.includes("Corner Staple")) addonCost += rates.cornerStaple;

    const totalBeforeMin = (baseRate + extraPaper) * copies + addonCost;
    return Math.max(rates.minOrder, Math.round(totalBeforeMin));
  };

  const totalPrice = calculatePrice();

  // Trigger payment simulation
  const handleProceedToPayment = () => {
    setActiveCustomerStep("payment");
  };

  // Simulate Instant UPI payment confirmation
  const handleSimulatePaymentSuccess = () => {
    setIsSimulatingPayment(true);
    setTimeout(() => {
      setIsSimulatingPayment(false);
      try {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      } catch (e) {
        // Confetti fallback
      }

      // Voice notification
      playIndianLanguageVoiceAnnouncement(
        `₹${totalPrice} received on ePOG QR-Print. Sending document to printer.`,
        currentLang
      );

      const newJob: EpogQRPrintJob = {
        id: `QSP-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: "Mobile User (Tabletop QR)",
        phone: customerPhoneInput.trim() || "+91 98XXX X" + Math.floor(1000 + Math.random() * 9000),
        fileName: uploadedFile?.name || "Document.pdf",
        fileSize: uploadedFile?.size || "1.2 MB",
        totalPages: uploadedFile?.pages || 1,
        selectedPages: pageSelectionType === "all" ? `All (1-${uploadedFile?.pages})` : customRange,
        actualPagesToPrint: pagesToPrint,
        copies,
        colorMode,
        sides,
        paperSize,
        paperType,
        addons: selectedAddons,
        totalAmount: totalPrice,
        status: "spooling",
        timestamp: "Just now",
        printerAssigned: colorMode === "color" ? "Epson EcoTank L3210 (Color)" : "HP LaserJet Pro M126 (B/W)",
        upiTxnId: `UPI/${Date.now().toString().slice(-12)}/${rates.upiVpa.split("@")[0].toUpperCase()}`,
      };

      setActiveTrackingJob(newJob);
      setJobs((prev) => [newJob, ...prev]);
      setActiveCustomerStep("printing_tracker");

      // Advance tracking phases
      setPrintProgressPhase(1); // Payment Verified
      setTimeout(() => {
        setPrintProgressPhase(2); // Spooled to Desktop Agent
        setAgentLogs((logs) => [
          "[" + new Date().toLocaleTimeString() + "] [SPOOL] Job #" + newJob.id + " received from Cloud API.",
          "[" + new Date().toLocaleTimeString() + "] [ROUTING] Routed to " + newJob.printerAssigned + ".",
          ...logs,
        ]);
      }, 1500);

      setTimeout(() => {
        setPrintProgressPhase(3); // Printing on Physical Printer
      }, 3500);

      setTimeout(() => {
        setPrintProgressPhase(4); // Completed & Zero-Trace Shredded!
        recordMinimalPrintLog({
          mobileNumber: newJob.phone,
          bwPrints: colorMode === "bw" ? pagesToPrint * copies : 0,
          colorPrints: colorMode === "color" ? pagesToPrint * copies : 0,
          paperSize,
        });
        uploadedFiles.forEach((f) => {
          if (f.cacheId) purgeCachedFile(f.cacheId);
        });
        setJobs((prev) =>
          prev.map((j) =>
            j.id === newJob.id
              ? {
                  ...j,
                  status: "shredded",
                  shreddedAt: "Just now",
                  shredVerificationHash: "SHA256: " + Math.random().toString(36).substring(2, 10) + " [ZERO_TRACE_SHREDDED]",
                }
              : j
          )
        );
        setAgentLogs((logs) => [
          "[" + new Date().toLocaleTimeString() + "] [SHREDDER] DoD 5220.22-M: Ephemeral document #" + newJob.id + " permanently wiped from RAM & cache.",
          ...logs,
        ]);
      }, 6000);
    }, 1200);
  };

  // Handle Bluetooth Connect Simulation
  const handleBluetoothConnect = async () => {
    setBluetoothStatus("scanning");
    if (typeof navigator !== "undefined" && (navigator as any).bluetooth) {
      try {
        const device = await (navigator as any).bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ["000018f0-0000-1000-8000-00805f9b34fb"],
        });
        setBluetoothDeviceName(device.name || "Bluetooth Thermal Printer");
        setBluetoothStatus("connected");
      } catch (err) {
        // Fallback simulation for unsupported or cancelled browser dialogs
        setTimeout(() => {
          setBluetoothDeviceName("TVS RP-3150 Star Bluetooth (Paired)");
          setBluetoothStatus("connected");
        }, 1000);
      }
    } else {
      setTimeout(() => {
        setBluetoothDeviceName("POS-58 ESC/POS Thermal BT (Simulated)");
        setBluetoothStatus("connected");
      }, 1200);
    }
  };

  // Handle GPS Auto-detect
  const handleFetchGps = () => {
    setIsGettingGps(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setGpsLocation({
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
            accuracy: Math.round(pos.coords.accuracy),
            address: `Lat: ${pos.coords.latitude.toFixed(4)}, Lng: ${pos.coords.longitude.toFixed(4)} (Geo-Fenced Store)`,
          });
          setIsGettingGps(false);
        },
        () => {
          setIsGettingGps(false);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setIsGettingGps(false);
    }
  };

  // Send WhatsApp Notification Simulation
  const handleSendWhatsAppNotification = () => {
    if (!waRecipientNumber || waRecipientNumber.length < 5) return;
    setWaSentLogs((prev) => [
      {
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        to: waRecipientNumber,
        text: waCustomMessage,
      },
      ...prev,
    ]);
    playIndianLanguageVoiceAnnouncement("WhatsApp notification dispatched successfully.", currentLang);
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden">
      {/* Top Banner: ePOG QR-Print Official Header */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/10">
            <QrCode size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white font-sans">
                ePOG QR-Print <span className="text-cyan-400">⚡</span>
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                0% Commission • Zero-Trace Privacy
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans mt-0.5">
              The Standard SaaS Cloud & Windows Spooler Ecosystem for Indian Xerox Centers & Cyber Cafes
            </p>
          </div>
        </div>

        {/* Live System Badges */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#161f4a] border border-[#232d5c]">
            <span className={`w-2 h-2 rounded-full ${agentDaemonOnline ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`} />
            <span className="text-gray-300 font-mono text-[11px]">
              {agentDaemonOnline ? "Spooler Online (Win64)" : "Spooler Offline"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[11px]">
            <ShieldCheck size={13} />
            <span>DoD Ephemeral Wipe</span>
          </div>

          <button
            onClick={() => setActiveTab("standee_studio")}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold hover:bg-amber-500/30 transition-all flex items-center gap-1 text-[11px]"
          >
            <QrCode size={13} />
            <span>Counter Standee</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs of ePOG QR-Print */}
      <div className="bg-[#0b1028] px-4 py-2 border-b border-[#232d5c] flex items-center gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "customer_flow", label: "📱 Customer Zero-App Portal", icon: Smartphone, badge: "Live Flow" },
          { key: "standee_studio", label: "🪧 Counter QR Standee Studio", icon: QrCode },
          { key: "live_spooler", label: "📋 Live Spooler Queue", icon: Printer, count: jobs.length },
          { key: "desktop_agent", label: "🖥️ Windows PC Agent Daemon", icon: Monitor },
          { key: "shop_rates", label: "⚙️ Shop Rate Card & UPI", icon: Sliders },
          { key: "whatsapp_automation", label: "🤖 WhatsApp Automation", icon: MessageCircle, badge: "Lifetime Free" },
          { key: "hardware_iot", label: "📶 Bluetooth & GPS IoT", icon: Bluetooth },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? "bg-cyan-500 text-slate-950 shadow-md font-extrabold"
                  : "bg-[#111a3d]/70 text-gray-300 hover:bg-[#161f4a] border border-[#232d5c]"
              }`}
            >
              <tab.icon size={14} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                  isActive ? "bg-slate-950 text-cyan-300" : "bg-cyan-500/20 text-cyan-300"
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

      {/* Main Tab Content */}
      <div className="p-4 md:p-6">
        {/* ========================================================================= */}
        {/* TAB 1: CUSTOMER ZERO-APP WEB PORTAL (Scan Counter QR -> Upload -> Pay -> Auto-Print) */}
        {/* ========================================================================= */}
        {activeTab === "customer_flow" && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Shop Counter Info Bar */}
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <Printer size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-white">{rates.shopName}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-400 font-bold">
                      VERIFIED SHOP
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{rates.shopAddress}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right">
                  <div className="text-[10px] text-gray-400 font-mono">DIRECT UPI PAYEE</div>
                  <div className="text-xs font-bold text-cyan-300 font-mono">{rates.upiVpa}</div>
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle size={16} />
                </div>
              </div>
            </div>

            {/* Stepper Header */}
            <div className="flex items-center justify-between border-b border-[#232d5c] pb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 font-black flex items-center justify-center text-xs">
                  1
                </span>
                <span className="font-bold text-white">Upload & Configure</span>
              </div>
              <ChevronRight size={14} className="text-gray-600" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full font-black flex items-center justify-center text-xs ${
                  activeCustomerStep === "payment" || activeCustomerStep === "printing_tracker" || activeCustomerStep === "receipt"
                    ? "bg-cyan-500 text-slate-950"
                    : "bg-[#161f4a] text-gray-500"
                }`}>
                  2
                </span>
                <span className="font-bold text-gray-300">Direct BharatQR Pay</span>
              </div>
              <ChevronRight size={14} className="text-gray-600" />
              <div className="flex items-center gap-2">
                <span className={`w-6 h-6 rounded-full font-black flex items-center justify-center text-xs ${
                  activeCustomerStep === "printing_tracker" || activeCustomerStep === "receipt"
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-[#161f4a] text-gray-500"
                }`}>
                  3
                </span>
                <span className="font-bold text-gray-300">Auto-Print & Shred</span>
              </div>
            </div>

            {/* Step: Configure Document */}
            {activeCustomerStep === "configure" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols: File Upload & Print Settings */}
                <div className="lg:col-span-2 space-y-5">
                  {/* Document Uploader Area (Multiple Files + Temp Cache) */}
                  <div className="bg-[#0c1230] border-2 border-dashed border-[#2a3875] hover:border-cyan-400/60 rounded-2xl p-5 text-center transition-all space-y-3">
                    <label className="block cursor-pointer">
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.webp"
                        onChange={async (e) => {
                          const files = e.target.files;
                          if (!files || files.length === 0) return;
                          const added: { id: string; name: string; size: string; pages: number; cacheId?: string }[] = [];
                          for (const file of Array.from(files) as File[]) {
                            const isImg = /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);
                            const pages = isImg ? 1 : Math.floor(Math.random() * 7) + 2;
                            const cached = await holdFileInCache(file, { ttlSeconds: 300 });
                            added.push({
                              id: `QSPDOC-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
                              name: file.name,
                              size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
                              pages,
                              cacheId: cached.cacheId,
                            });
                          }
                          setUploadedFiles((prev) => [...prev, ...added]);
                          e.target.value = "";
                        }}
                        className="hidden"
                      />
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-3 text-cyan-400">
                        <FileText size={24} />
                      </div>
                      <div className="font-bold text-sm text-white mb-1">
                        Tap to Select Multiple Documents, PDFs, or Images
                      </div>
                      <p className="text-xs text-gray-400 mb-2">
                        Supports batch upload (PDF, DOCX, PPT, Excel, JPG, PNG) held temporarily in volatile RAM cache
                      </p>
                    </label>

                    <div className="flex items-center justify-center gap-2 text-xs">
                      <span className="text-gray-400">Customer Mobile:</span>
                      <input
                        type="tel"
                        value={customerPhoneInput}
                        onChange={(e) => setCustomerPhoneInput(e.target.value)}
                        placeholder="10-digit mobile"
                        className="bg-[#111a3d] border border-[#232d5c] rounded-lg px-2.5 py-1 text-white font-mono text-xs w-40 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    {/* Quick Demo Document Loader Chips (Multi-select) */}
                    <div className="flex items-center justify-center gap-2 flex-wrap">
                      <span className="text-[10px] text-gray-400 font-mono">ADD / TOGGLE SAMPLES:</span>
                      {SAMPLE_DOCS.map((doc, idx) => {
                        const isChosen = uploadedFiles.some((f) => f.name === doc.name);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setUploadedFiles((prev) => {
                                const exists = prev.some((f) => f.name === doc.name);
                                if (exists && prev.length > 1) {
                                  const target = prev.find((f) => f.name === doc.name);
                                  if (target?.cacheId) purgeCachedFile(target.cacheId);
                                  return prev.filter((f) => f.name !== doc.name);
                                }
                                if (!exists) {
                                  return [...prev, { id: `qsp-s-${idx}-${Date.now()}`, name: doc.name, size: doc.size, pages: doc.pages }];
                                }
                                return prev;
                              });
                            }}
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                              isChosen
                                ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                                : "bg-[#161f4a] text-gray-300 border-[#232d5c] hover:border-cyan-500/40"
                            }`}
                          >
                            {doc.name.split(".")[0].substring(0, 15)} ({doc.pages}p)
                          </button>
                        );
                      })}
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="space-y-1.5 text-left mt-2">
                        <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono px-1">
                          <span>Queued Documents ({uploadedFiles.length})</span>
                          <span className="text-cyan-300 font-bold">{uploadedFile?.pages} Total Pages</span>
                        </div>
                        {uploadedFiles.map((doc) => (
                          <div key={doc.id} className="bg-[#111a3d] border border-cyan-500/40 rounded-xl p-2.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-[10px] shrink-0">
                                DOC
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-white truncate">{doc.name}</div>
                                <div className="text-[11px] text-gray-400 font-mono">
                                  {doc.size} • {doc.pages} Pages
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                                READY
                              </span>
                              {uploadedFiles.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (doc.cacheId) purgeCachedFile(doc.cacheId);
                                    setUploadedFiles((prev) => prev.filter((f) => f.id !== doc.id));
                                  }}
                                  className="p-1 rounded hover:bg-rose-500/20 text-rose-300"
                                  title="Remove document"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Print Options Form */}
                  <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-wider text-cyan-300 font-mono flex items-center gap-1.5">
                      <Sliders size={14} /> Print Configuration Engine
                    </h3>

                    {/* Color Mode Selection */}
                    <div>
                      <label className="text-xs font-bold text-gray-300 mb-1.5 block">1. Color Mode</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setColorMode("bw")}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            colorMode === "bw"
                              ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs text-white">Black & White (B/W)</div>
                            <div className="text-[11px] text-gray-400">High speed HP LaserJet • ₹{rates.bwSingle}/pg</div>
                          </div>
                          {colorMode === "bw" && <CheckCircle2 size={16} className="text-cyan-400" />}
                        </button>

                        <button
                          onClick={() => setColorMode("color")}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            colorMode === "color"
                              ? "bg-purple-500/10 border-purple-400 text-purple-300"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs text-white">Full Color (CMYK)</div>
                            <div className="text-[11px] text-gray-400">Epson EcoTank Vibrant • ₹{rates.colorSingle}/pg</div>
                          </div>
                          {colorMode === "color" && <CheckCircle2 size={16} className="text-purple-400" />}
                        </button>
                      </div>
                    </div>

                    {/* Sides Selection (Duplex vs Simplex) */}
                    <div>
                      <label className="text-xs font-bold text-gray-300 mb-1.5 block">2. Print Sides</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setSides("double")}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            sides === "double"
                              ? "bg-emerald-500/10 border-emerald-400 text-emerald-300"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs text-white">Both Sides (Duplex Back-to-Back)</div>
                            <div className="text-[11px] text-emerald-400">Eco-Friendly • Save 25% on paper</div>
                          </div>
                          {sides === "double" && <CheckCircle2 size={16} className="text-emerald-400" />}
                        </button>

                        <button
                          onClick={() => setSides("single")}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                            sides === "single"
                              ? "bg-cyan-500/10 border-cyan-400 text-cyan-300"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400"
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs text-white">Single Sided (Simplex)</div>
                            <div className="text-[11px] text-gray-400">1 side per sheet • Official certs</div>
                          </div>
                          {sides === "single" && <CheckCircle2 size={16} className="text-cyan-400" />}
                        </button>
                      </div>
                    </div>

                    {/* Page Range Selector */}
                    <div>
                      <label className="text-xs font-bold text-gray-300 mb-1.5 block">3. Pages to Print</label>
                      <div className="grid grid-cols-4 gap-2 mb-2">
                        {[
                          { key: "all", label: "All Pages" },
                          { key: "custom", label: "Custom Range" },
                          { key: "odd", label: "Odd Only" },
                          { key: "even", label: "Even Only" },
                        ].map((m) => (
                          <button
                            key={m.key}
                            onClick={() => setPageSelectionType(m.key as any)}
                            className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                              pageSelectionType === m.key
                                ? "bg-cyan-500 text-slate-950"
                                : "bg-[#111a3d] text-gray-300 border border-[#232d5c]"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>

                      {pageSelectionType === "custom" && (
                        <div className="mt-2">
                          <input
                            type="text"
                            value={customRange}
                            onChange={(e) => setCustomRange(e.target.value)}
                            placeholder="e.g. 1-4, 7, 9-12"
                            className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                          />
                          <p className="text-[10.5px] text-gray-400 mt-1">
                            Specify comma-separated pages or hyphenated ranges.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Paper Size & Copies Controls */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div>
                        <label className="text-xs font-bold text-gray-300 mb-1 block">Paper Size</label>
                        <select
                          value={paperSize}
                          onChange={(e) => setPaperSize(e.target.value as any)}
                          className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                        >
                          <option value="A4">A4 Standard (210 × 297 mm)</option>
                          <option value="Legal">Legal (Agreements & Stamp paper +₹1)</option>
                          <option value="A3">A3 Large Drawing / Blueprint (+₹5)</option>
                          <option value="4x6 Photo">4 × 6 Glossy Photo Paper (+₹15)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-gray-300 mb-1 block">Number of Copies</label>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setCopies(Math.max(1, copies - 1))}
                            className="w-9 h-9 rounded-xl bg-[#111a3d] border border-[#232d5c] text-white font-bold flex items-center justify-center hover:bg-[#161f4a]"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-mono font-bold text-sm bg-[#111a3d] py-2 rounded-xl border border-[#232d5c] text-cyan-300">
                            {copies} {copies === 1 ? "Set" : "Sets"}
                          </span>
                          <button
                            onClick={() => setCopies(copies + 1)}
                            className="w-9 h-9 rounded-xl bg-cyan-500 text-slate-950 font-bold flex items-center justify-center hover:bg-cyan-400"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Addon Services Checkboxes */}
                    <div>
                      <label className="text-xs font-bold text-gray-300 mb-1.5 block">Finishing Add-ons</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { name: "Corner Staple", price: `₹${rates.cornerStaple}` },
                          { name: "Lamination", price: `₹${rates.lamination}/sh` },
                          { name: "Spiral Binding", price: `₹${rates.spiralBinding}` },
                        ].map((addon) => {
                          const isSelected = selectedAddons.includes(addon.name);
                          return (
                            <button
                              key={addon.name}
                              onClick={() => {
                                setSelectedAddons((prev) =>
                                  isSelected ? prev.filter((a) => a !== addon.name) : [...prev, addon.name]
                                );
                              }}
                              className={`p-2 rounded-xl border text-left transition-all ${
                                isSelected
                                  ? "bg-amber-500/15 border-amber-400 text-amber-300"
                                  : "bg-[#111a3d] border-[#232d5c] text-gray-400"
                              }`}
                            >
                              <div className="text-[11px] font-bold text-white flex items-center justify-between">
                                <span>{addon.name}</span>
                                {isSelected && <Check size={12} className="text-amber-400" />}
                              </div>
                              <div className="text-[10px] text-amber-300/80 font-mono mt-0.5">{addon.price}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 1 Col: Live Estimate Card & Privacy Guarantee */}
                <div className="space-y-4">
                  <div className="bg-[#0c1230] border border-cyan-500/30 rounded-2xl p-5 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl" />

                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
                      Live Cost Breakdown
                    </div>

                    <div className="space-y-2.5 text-xs border-b border-[#232d5c] pb-4 mb-4">
                      <div className="flex justify-between text-gray-300">
                        <span>Selected Pages:</span>
                        <span className="font-mono font-bold text-white">{pagesToPrint} Pages</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Sheets Required:</span>
                        <span className="font-mono text-cyan-300">
                          {sides === "double" ? Math.ceil(pagesToPrint / 2) : pagesToPrint} Sheets ({sides === "double" ? "Duplex" : "Single"})
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Color Mode:</span>
                        <span className="font-bold text-white">{colorMode === "bw" ? "B/W Laser" : "Full Color"}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Copies:</span>
                        <span className="font-mono text-white">× {copies}</span>
                      </div>
                      {selectedAddons.length > 0 && (
                        <div className="flex justify-between text-amber-300">
                          <span>Add-ons:</span>
                          <span className="font-bold text-xs">{selectedAddons.join(", ")}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-xs font-bold text-gray-300">Total to Pay (0% Comm):</span>
                      <span className="text-3xl font-black text-cyan-400 font-mono">₹{totalPrice}</span>
                    </div>

                    <button
                      onClick={handleProceedToPayment}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-black text-sm hover:from-cyan-300 hover:to-cyan-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-98"
                    >
                      <Zap size={16} />
                      <span>Proceed to Direct UPI Pay</span>
                    </button>

                    <p className="text-[10px] text-gray-400 text-center mt-2.5">
                      100% money goes straight to shopkeeper UPI.
                    </p>
                  </div>

                  {/* ePOG QR-Print Zero-Trace Privacy Pledge */}
                  <div className="bg-[#111a3d]/80 border border-emerald-500/30 rounded-2xl p-4 text-xs space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <ShieldCheck size={16} />
                      <span>Zero-Trace Privacy Assurance</span>
                    </div>
                    <p className="text-gray-300 text-[11px] leading-relaxed">
                      Unlike WhatsApp where cyber cafe operators retain your Aadhaar, bank statements, and photos on their computer forever, <strong>ePOG QR-Print</strong> uses DoD 5220.22-M memory overwrite to automatically shred and wipe your file the microsecond it finishes printing!
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-emerald-300/80 font-mono">
                      <span>✓ No File Left on Shop PC</span>
                      <span>•</span>
                      <span>✓ No Server Retention</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step: Direct BharatQR & UPI Intent Payment */}
            {activeCustomerStep === "payment" && (
              <div className="max-w-xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 text-center space-y-5 shadow-2xl">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    DIRECT SHOPKEEPER BHARATQR
                  </span>
                  <h3 className="text-lg font-black text-white mt-2">Scan & Pay ₹{totalPrice} via Any UPI App</h3>
                  <p className="text-xs text-gray-400">
                    Google Pay • PhonePe • Paytm • BHIM • Cred • WhatsApp Pay
                  </p>
                </div>

                {/* BharatQR Code Box */}
                <div className="bg-white p-4 rounded-2xl inline-block mx-auto shadow-2xl border-4 border-cyan-400">
                  <div className="w-52 h-52 bg-white flex flex-col justify-between p-2 relative">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center items-center my-auto">
                      <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-slate-950 font-black text-xs shadow-md">
                        ₹{totalPrice}
                      </div>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                      <div className="w-8 h-8 bg-black rounded-sm" />
                    </div>
                  </div>
                  <div className="text-[10px] text-gray-800 font-mono font-bold mt-1 tracking-wider">
                    UPI ID: {rates.upiVpa}
                  </div>
                </div>

                {/* Direct Mobile UPI Intent Buttons */}
                <div>
                  <div className="text-[11px] text-gray-400 mb-2">Or open UPI app directly on this phone:</div>
                  <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
                    {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                      <button
                        key={app}
                        onClick={handleSimulatePaymentSuccess}
                        className="py-2 px-3 rounded-xl bg-[#111a3d] border border-[#232d5c] hover:border-cyan-400 text-xs font-bold text-white transition-all active:scale-95"
                      >
                        {app}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Instant Verification Button */}
                <div className="pt-2">
                  <button
                    onClick={handleSimulatePaymentSuccess}
                    disabled={isSimulatingPayment}
                    className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    {isSimulatingPayment ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Verifying BharatQR Settlement...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={16} />
                        <span>I have paid ₹{totalPrice} (Verify & Auto-Print)</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveCustomerStep("configure")}
                    className="text-xs text-gray-400 hover:text-white mt-3 underline"
                  >
                    ← Back to edit print configuration
                  </button>
                </div>
              </div>
            )}

            {/* Step: Live Printing Hardware Spooler Progress Tracker */}
            {activeCustomerStep === "printing_tracker" && activeTrackingJob && (
              <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 space-y-6 shadow-2xl">
                <div className="text-center">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    PAYMENT CONFIRMED • JOB #{activeTrackingJob.id}
                  </span>
                  <h3 className="text-xl font-black text-white mt-2">
                    Automated Print Pipeline in Progress
                  </h3>
                  <p className="text-xs text-gray-400">
                    Directly spooled to {activeTrackingJob.printerAssigned}
                  </p>
                </div>

                {/* Live Pipeline Steps */}
                <div className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: "1. Direct BharatQR UPI Settlement",
                      desc: `₹${activeTrackingJob.totalAmount} received into ${rates.merchantName}.`,
                      done: printProgressPhase >= 1,
                      active: printProgressPhase === 1,
                    },
                    {
                      step: 2,
                      title: "2. Secure Cloud to Shop Desktop Spooler",
                      desc: "Dispatched over encrypted WebSocket to Windows agent daemon.",
                      done: printProgressPhase >= 2,
                      active: printProgressPhase === 2,
                    },
                    {
                      step: 3,
                      title: "3. Physical Hardware Printing",
                      desc: `Printing ${activeTrackingJob.actualPagesToPrint} pages (${activeTrackingJob.colorMode.toUpperCase()}) on ${activeTrackingJob.printerAssigned}.`,
                      done: printProgressPhase >= 3,
                      active: printProgressPhase === 3,
                    },
                    {
                      step: 4,
                      title: "4. Zero-Trace Privacy Shredder Executed",
                      desc: "DoD 5220.22-M crypto-overwrite: File permanently erased from shop PC & server cache.",
                      done: printProgressPhase >= 4,
                      active: printProgressPhase === 4,
                      highlight: true,
                    },
                  ].map((s) => (
                    <div
                      key={s.step}
                      className={`p-3.5 rounded-xl border flex items-start gap-3.5 transition-all ${
                        s.done
                          ? s.highlight
                            ? "bg-emerald-500/10 border-emerald-500/40"
                            : "bg-[#111a3d] border-cyan-500/30"
                          : "bg-[#0b1028] border-[#1d2754] opacity-50"
                      }`}
                    >
                      <div className="mt-0.5">
                        {s.done ? (
                          <CheckCircle2 size={18} className={s.highlight ? "text-emerald-400" : "text-cyan-400"} />
                        ) : (
                          <div className="w-4.5 h-4.5 rounded-full border border-gray-600 flex items-center justify-center text-[10px] font-mono text-gray-400">
                            {s.step}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-white flex items-center justify-between">
                          <span>{s.title}</span>
                          {s.active && (
                            <span className="text-[10px] text-cyan-400 font-mono animate-pulse">
                              Processing...
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-gray-400 mt-0.5">{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Completed Actions */}
                {printProgressPhase >= 4 && (
                  <div className="bg-[#111a3d] border border-emerald-500/40 rounded-xl p-4 text-center space-y-3">
                    <div className="text-emerald-400 font-black text-sm flex items-center justify-center gap-1.5">
                      <Sparkles size={16} />
                      <span>Your Documents are in the Printer Output Tray!</span>
                    </div>
                    <p className="text-xs text-gray-300">
                      Please collect your printed sheets from Counter Tray #1. The file was automatically deleted for your safety.
                    </p>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          const waUrl = `https://wa.me/?text=${encodeURIComponent(
                            `⚡ Print Invoice from ${rates.shopName}: Job #${activeTrackingJob.id} printed (${activeTrackingJob.actualPagesToPrint} pgs, ₹${activeTrackingJob.totalAmount}). File shredded safely via ePOG QR-Print.`
                          )}`;
                          window.open(waUrl, "_blank");
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                      >
                        <Share2 size={14} />
                        <span>Share Receipt on WhatsApp</span>
                      </button>

                      <button
                        onClick={() => {
                          setActiveCustomerStep("configure");
                          setUploadedFiles([
                            {
                              id: `qsp-next-${Date.now()}`,
                              name: SAMPLE_DOCS[1].name,
                              size: SAMPLE_DOCS[1].size,
                              pages: SAMPLE_DOCS[1].pages,
                            },
                          ]);
                        }}
                        className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold text-xs hover:bg-cyan-500/30"
                      >
                        Print Another Document
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: COUNTER QR STANDEE STUDIO (Generate Branded Tabletop Acrylic Standee) */}
        {/* ========================================================================= */}
        {activeTab === "standee_studio" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-white flex items-center gap-2">
                  <QrCode className="text-cyan-400" />
                  Counter QR Standee Studio (Tabletop Acrylic & Poster)
                </h2>
                <p className="text-xs text-gray-400">
                  Print and place this standee on your cyber cafe or Xerox shop counter for customers to scan and self-print.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all flex items-center gap-1.5 shadow-md"
                >
                  <Printer size={14} />
                  <span>Print Standee on A4</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Standee Live Visual Card (Printable Sheet) */}
              <div className="md:col-span-2 bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-950 rounded-3xl p-6 shadow-2xl border-4 border-cyan-400 relative overflow-hidden flex flex-col items-center text-center">
                {/* Official Branding Header */}
                <div className="w-full bg-[#080b1a] text-white py-3 px-4 rounded-2xl flex items-center justify-between mb-4 shadow-md">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-cyan-400 text-slate-950 flex items-center justify-center font-black text-base">
                      ⚡
                    </span>
                    <span className="font-black text-base tracking-wide text-cyan-300">
                      ePOG QR-Print
                    </span>
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase font-mono">
                    Zero-Touch Instant Print
                  </span>
                </div>

                {/* Shop Name Display */}
                <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-1 font-sans">
                  {rates.shopName}
                </h1>
                <p className="text-xs text-slate-600 mb-4 max-w-sm">
                  {rates.shopAddress} • Tel: {rates.shopPhone}
                </p>

                {/* Main QR Code Centerpiece */}
                <div className="p-4 bg-white rounded-2xl border-4 border-slate-900 shadow-xl mb-4 relative">
                  <div className="w-48 h-48 bg-white flex flex-col justify-between p-2">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center items-center my-auto">
                      <div className="px-3 py-1 bg-cyan-500 text-slate-950 font-black text-[11px] rounded-lg shadow-sm">
                        SCAN TO PRINT
                      </div>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="w-12 h-12 bg-black rounded-sm p-1">
                        <div className="w-full h-full bg-white p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>
                      <div className="w-10 h-10 bg-black rounded-sm" />
                    </div>
                  </div>
                  <div className="text-[11px] font-mono font-bold text-slate-900 mt-1">
                    Direct UPI: {rates.upiVpa}
                  </div>
                </div>

                {/* 3 Step Visual Guide in Hindi & English */}
                <div className="grid grid-cols-3 gap-2 w-full max-w-md my-2">
                  <div className="bg-slate-200/80 p-2.5 rounded-xl text-center">
                    <div className="w-7 h-7 rounded-full bg-cyan-500 text-slate-950 font-black text-xs flex items-center justify-center mx-auto mb-1">
                      1
                    </div>
                    <div className="text-xs font-black text-slate-900">QR स्कैन करें</div>
                    <div className="text-[10px] text-slate-600 font-medium">Scan Camera</div>
                  </div>

                  <div className="bg-slate-200/80 p-2.5 rounded-xl text-center">
                    <div className="w-7 h-7 rounded-full bg-cyan-500 text-slate-950 font-black text-xs flex items-center justify-center mx-auto mb-1">
                      2
                    </div>
                    <div className="text-xs font-black text-slate-900">फाइल चुनें</div>
                    <div className="text-[10px] text-slate-600 font-medium">Select PDF/Doc</div>
                  </div>

                  <div className="bg-slate-200/80 p-2.5 rounded-xl text-center">
                    <div className="w-7 h-7 rounded-full bg-cyan-500 text-slate-950 font-black text-xs flex items-center justify-center mx-auto mb-1">
                      3
                    </div>
                    <div className="text-xs font-black text-slate-900">प्रिंट लें</div>
                    <div className="text-[10px] text-slate-600 font-medium">Auto-Print & Shred</div>
                  </div>
                </div>

                {/* Rate Card Highlights on Standee */}
                <div className="w-full max-w-md bg-slate-900 text-white rounded-2xl p-3 mt-3 flex items-center justify-around text-xs">
                  <div>
                    <div className="text-[10px] text-gray-400">B/W Xerox / Print</div>
                    <div className="text-sm font-black text-cyan-400 font-mono">₹{rates.bwSingle}/page</div>
                  </div>
                  <div className="w-px h-8 bg-slate-700" />
                  <div>
                    <div className="text-[10px] text-gray-400">Color Photo / Print</div>
                    <div className="text-sm font-black text-purple-400 font-mono">₹{rates.colorSingle}/page</div>
                  </div>
                  <div className="w-px h-8 bg-slate-700" />
                  <div>
                    <div className="text-[10px] text-gray-400">Lamination</div>
                    <div className="text-sm font-black text-amber-400 font-mono">₹{rates.lamination}/sheet</div>
                  </div>
                </div>

                <div className="text-[10px] text-slate-500 font-medium mt-3">
                  🔒 100% Confidential: Your files are automatically deleted after printing. Powered by epog.print
                </div>
              </div>

              {/* Standee Customizer Controls */}
              <div className="space-y-4">
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-3.5">
                  <h3 className="text-xs font-black uppercase text-cyan-300 font-mono flex items-center gap-1.5">
                    <Sliders size={14} /> Standee Customizer
                  </h3>

                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Shop Name on Standee</label>
                    <input
                      type="text"
                      value={rates.shopName}
                      onChange={(e) => setRates({ ...rates, shopName: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Shop Address & Landmark</label>
                    <input
                      type="text"
                      value={rates.shopAddress}
                      onChange={(e) => setRates({ ...rates, shopAddress: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Shopkeeper Phone</label>
                    <input
                      type="text"
                      value={rates.shopPhone}
                      onChange={(e) => setRates({ ...rates, shopPhone: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Direct UPI VPA</label>
                    <input
                      type="text"
                      value={rates.upiVpa}
                      onChange={(e) => setRates({ ...rates, upiVpa: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono text-cyan-300"
                    />
                  </div>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 text-xs space-y-2">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <Info size={14} className="text-cyan-400" />
                    <span>Recommended Acrylic Standee Sizes</span>
                  </div>
                  <ul className="text-gray-400 space-y-1 list-disc list-inside text-[11px]">
                    <li><strong>A5 Vertical (148 × 210 mm)</strong>: Best for tabletop acrylic counter stands.</li>
                    <li><strong>A4 Poster (210 × 297 mm)</strong>: Best for pasting near shop entrance & Xerox machine.</li>
                    <li><strong>Mini Sticker (100 × 100 mm)</strong>: Best for sticking onto scanner cover.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: LIVE HARDWARE SPOOLER QUEUE (Monitor jobs, reprint, force shred) */}
        {/* ========================================================================= */}
        {activeTab === "live_spooler" && (
          <div className="max-w-5xl mx-auto space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-white flex items-center gap-2">
                  <Printer className="text-cyan-400" />
                  Live Print Queue & Spooler Telemetry
                </h2>
                <p className="text-xs text-gray-400">
                  Real-time feed of jobs submitted via Counter QR, Webhook, and WhatsApp bridge.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const testJob: EpogQRPrintJob = {
                      id: `QSP-${Math.floor(1000 + Math.random() * 9000)}`,
                      customerName: "Walk-in Customer",
                      phone: "+91 94481 " + Math.floor(10000 + Math.random() * 90000),
                      fileName: "Income_Certificate_A4.pdf",
                      fileSize: "920 KB",
                      totalPages: 1,
                      selectedPages: "All (1)",
                      actualPagesToPrint: 1,
                      copies: 2,
                      colorMode: "color",
                      sides: "single",
                      paperSize: "A4",
                      paperType: "75 GSM Regular",
                      addons: ["Lamination"],
                      totalAmount: 35,
                      status: "spooling",
                      timestamp: "Just now",
                      printerAssigned: "Epson EcoTank L3210 (Color)",
                      upiTxnId: `UPI/${Date.now().toString().slice(-12)}/DIRECT`,
                    };
                    setJobs((prev) => [testJob, ...prev]);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold text-xs hover:bg-cyan-500/30 transition-all flex items-center gap-1.5"
                >
                  <Sparkles size={13} />
                  <span>Simulate Walk-in Job</span>
                </button>
              </div>
            </div>

            {/* Queue Table */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111a3d] text-gray-400 font-mono text-[11px] uppercase border-b border-[#232d5c]">
                    <tr>
                      <th className="py-3 px-4">Job ID</th>
                      <th className="py-3 px-4">Customer & Doc</th>
                      <th className="py-3 px-4">Config</th>
                      <th className="py-3 px-4">Amount (UPI)</th>
                      <th className="py-3 px-4">Target Printer</th>
                      <th className="py-3 px-4">Status & Shred</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1c2654]">
                    {jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-[#111a3d]/50 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-cyan-300">
                          {job.id}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-bold text-white text-xs">{job.fileName}</div>
                          <div className="text-[11px] text-gray-400 font-mono">
                            {job.customerName} • {job.totalPages} pgs ({job.fileSize})
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1 flex-wrap">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              job.colorMode === "color"
                                ? "bg-purple-500/20 text-purple-300"
                                : "bg-cyan-500/20 text-cyan-300"
                            }`}>
                              {job.colorMode.toUpperCase()}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#161f4a] text-gray-300">
                              {job.sides === "double" ? "Duplex" : "Simplex"}
                            </span>
                            <span className="px-1.5 py-0.5 text-[10px] font-mono text-gray-400">
                              ×{job.copies}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                          ₹{job.totalAmount}
                          <div className="text-[9px] text-gray-500">{job.upiTxnId?.split("/")[0] || "DIRECT"}</div>
                        </td>
                        <td className="py-3 px-4 text-[11px] text-gray-300">
                          {job.printerAssigned}
                        </td>
                        <td className="py-3 px-4">
                          {job.status === "shredded" || job.status === "completed" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              <ShieldCheck size={11} /> Shredded & Done
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse">
                              <RefreshCw size={11} className="animate-spin" /> Spooling...
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => {
                              playIndianLanguageVoiceAnnouncement(`Reprinting job ${job.id}`, currentLang);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#161f4a] hover:bg-[#202c66] text-gray-200 text-[11px] font-bold border border-[#232d5c]"
                          >
                            Reprint
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: WINDOWS PC PRINT AGENT DAEMON (Hardware Spooler & Crypto-Shredder) */}
        {/* ========================================================================= */}
        {activeTab === "desktop_agent" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl overflow-hidden shadow-2xl">
              {/* Agent Window Bar */}
              <div className="bg-[#111a3d] border-b border-[#232d5c] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <Monitor size={15} className="text-cyan-400" />
                  <span className="font-bold text-xs text-white font-mono">
                    ePOG-QRPrint-Agent.exe (Windows 10/11 x64 Spooler Service)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAgentDaemonOnline(!agentDaemonOnline)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      agentDaemonOnline
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${agentDaemonOnline ? "bg-emerald-400" : "bg-rose-400"}`} />
                    <span>{agentDaemonOnline ? "Agent Running" : "Agent Stopped"}</span>
                  </button>
                </div>
              </div>

              {/* Agent Status Grid */}
              <div className="p-5 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Card 1: Cloud WebSocket Status */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4">
                    <div className="text-[10px] font-mono text-gray-400 uppercase font-bold mb-1">
                      Cloud Gateway Link
                    </div>
                    <div className="text-sm font-black text-emerald-400 flex items-center gap-1.5 font-mono">
                      <Wifi size={14} /> wss://spooler.epog.print
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      Latency: 14ms • Ping: OK • Shop ID: #BLJ-984
                    </p>
                  </div>

                  {/* Card 2: B/W Spooler */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4">
                    <div className="text-[10px] font-mono text-gray-400 uppercase font-bold mb-1">
                      Primary B/W Laser
                    </div>
                    <div className="text-sm font-black text-cyan-300 flex items-center gap-1.5">
                      <Printer size={14} /> HP LaserJet Pro M126
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 font-mono">
                      Toner: 84% • Tray: 120/150 • Ready
                    </p>
                  </div>

                  {/* Card 3: Color Spooler */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4">
                    <div className="text-[10px] font-mono text-gray-400 uppercase font-bold mb-1">
                      Primary Color InkTank
                    </div>
                    <div className="text-sm font-black text-purple-300 flex items-center gap-1.5">
                      <Printer size={14} /> Epson EcoTank L3210
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 font-mono">
                      CMYK: 92% • Status: Ready
                    </p>
                  </div>
                </div>

                {/* DoD 5220.22-M Zero-Trace Shredder Telemetry */}
                <div className="bg-[#080b1a] border border-emerald-500/30 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                      <ShieldCheck size={15} /> DoD 5220.22-M Ephemeral Crypto-Shredder Active
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">
                      Auto-Wipe TTL: {autoShredSeconds}s
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    Customer documents are rendered directly into Windows raw print memory (`GDI/RAW spool`) and deleted immediately after the spooler signals completion. No temporary PDF or image remains on the shop PC disk.
                  </p>
                </div>

                {/* Live Daemon Logs Console */}
                <div>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5 font-mono">
                    <span>LIVE AGENT EVENT CONSOLE</span>
                    <button
                      onClick={() => setAgentLogs([])}
                      className="text-[10px] text-gray-500 hover:text-white"
                    >
                      Clear Logs
                    </button>
                  </div>
                  <div className="bg-[#060814] border border-[#232d5c] rounded-xl p-3 h-44 overflow-y-auto font-mono text-[11px] space-y-1 text-emerald-400/90" style={{ scrollbarWidth: "none" }}>
                    {agentLogs.map((log, i) => (
                      <div key={i}>{log}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: SHOP RATE CARD & UPI SETTINGS (Custom pricing engine) */}
        {/* ========================================================================= */}
        {activeTab === "shop_rates" && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Sliders className="text-cyan-400" />
                Shop Pricing Engine & UPI Settlement Account
              </h2>
              <p className="text-xs text-gray-400">
                Set your exact shop rates. All payments go directly into your merchant UPI ID with 0% platform deductions.
              </p>
            </div>

            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 space-y-6 shadow-xl">
              {/* UPI Merchant Details */}
              <div className="space-y-4 border-b border-[#232d5c] pb-6">
                <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  Direct UPI Payee Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Shop UPI VPA (e.g. GooglePay/PhonePe)</label>
                    <input
                      type="text"
                      value={rates.upiVpa}
                      onChange={(e) => setRates({ ...rates, upiVpa: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Merchant Official Legal Name</label>
                    <input
                      type="text"
                      value={rates.merchantName}
                      onChange={(e) => setRates({ ...rates, merchantName: e.target.value })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              {/* Rate Card Grid */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  Print & Xerox Rate Card (in INR ₹)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">B/W Single Sided (₹)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={rates.bwSingle}
                      onChange={(e) => setRates({ ...rates, bwSingle: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">B/W Both Sides Duplex (₹)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={rates.bwDouble}
                      onChange={(e) => setRates({ ...rates, bwDouble: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Color Single Sided (₹)</label>
                    <input
                      type="number"
                      step="1"
                      value={rates.colorSingle}
                      onChange={(e) => setRates({ ...rates, colorSingle: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Color Both Sides (₹)</label>
                    <input
                      type="number"
                      step="1"
                      value={rates.colorDouble}
                      onChange={(e) => setRates({ ...rates, colorDouble: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Lamination Sheet (₹)</label>
                    <input
                      type="number"
                      step="1"
                      value={rates.lamination}
                      onChange={(e) => setRates({ ...rates, lamination: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 mb-1 block">Spiral Binding Book (₹)</label>
                    <input
                      type="number"
                      step="5"
                      value={rates.spiralBinding}
                      onChange={(e) => setRates({ ...rates, spiralBinding: Number(e.target.value) })}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    playIndianLanguageVoiceAnnouncement("Shop rate card updated successfully.", currentLang);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs transition-all shadow-md"
                >
                  Save & Apply to Counter Standee
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: WHATSAPP AUTOMATION & FORGE CHAT INTEGRATION (Prompt 2 request) */}
        {/* ========================================================================= */}
        {activeTab === "whatsapp_automation" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-emerald-950/40 via-[#111a3d] to-[#0c1230] border border-emerald-500/40 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  🚀 LIFETIME-FREE WHATSAPP AUTOMATION
                </span>
                <h2 className="text-lg font-black text-white mt-1">
                  Built-in Forge Chat & n8n Automation Engine
                </h2>
                <p className="text-xs text-gray-300 max-w-xl mt-0.5">
                  No monthly subscriptions. No extra tool cost. Self-hosted WhatsApp automation for customer print orders, status updates, and digital invitation sharing.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setWaAutoReplyOn(!waAutoReplyOn)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    waAutoReplyOn
                      ? "bg-emerald-500 text-slate-950 font-black"
                      : "bg-[#161f4a] text-gray-300 border border-[#232d5c]"
                  }`}
                >
                  <MessageCircle size={14} />
                  <span>{waAutoReplyOn ? "Bot Active" : "Bot Paused"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* WhatsApp Message Dispatcher & Invitation Sender */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Send size={14} /> Send WhatsApp Alert / Invitation
                </h3>

                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Customer WhatsApp Mobile Number</label>
                  <input
                    type="text"
                    value={waRecipientNumber}
                    onChange={(e) => setWaRecipientNumber(e.target.value)}
                    placeholder="+91 98450 XXXXX"
                    className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Message Template</label>
                  <textarea
                    rows={4}
                    value={waCustomMessage}
                    onChange={(e) => setWaCustomMessage(e.target.value)}
                    className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400 leading-relaxed font-sans"
                  />
                </div>

                {/* Quick Templates */}
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-mono">QUICK TEMPLATES:</span>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() =>
                        setWaCustomMessage(
                          `⚡ Print Ready: Your document is ready at ${rates.shopName}. Please collect from Tray 1.`
                        )
                      }
                      className="text-[10px] bg-[#161f4a] text-cyan-300 px-2.5 py-1 rounded-lg border border-[#232d5c]"
                    >
                      Print Ready Alert
                    </button>
                    <button
                      onClick={() =>
                        setWaCustomMessage(
                          `💌 You are cordially invited to our Wedding & Reception ceremony! Designed via ePOG. Tap to view invitation: https://epog.in/invite/7812`
                        )
                      }
                      className="text-[10px] bg-[#161f4a] text-purple-300 px-2.5 py-1 rounded-lg border border-[#232d5c]"
                    >
                      Invitation Share (ePOG)
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleSendWhatsAppNotification}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Send size={13} />
                  <span>Send via Free WhatsApp Gateway</span>
                </button>
              </div>

              {/* Automation Dispatch Log & Webhook Settings */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Zap size={14} /> Live Dispatch Logs & Webhooks
                </h3>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs space-y-1 font-mono">
                  <div className="text-gray-400 text-[10px]">WEBHOOK URL (n8n / ForgeChat):</div>
                  <div className="text-cyan-300 font-bold truncate">https://api.epog.print/v1/webhook/notify</div>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-gray-400">RECENT DISPATCHED MESSAGES:</span>
                  <div className="space-y-2 max-h-52 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
                    {waSentLogs.map((log, i) => (
                      <div key={i} className="bg-[#111a3d]/60 border border-[#232d5c] rounded-xl p-3 text-xs">
                        <div className="flex items-center justify-between text-gray-400 text-[10px] font-mono mb-1">
                          <span>TO: {log.to}</span>
                          <span>{log.time}</span>
                        </div>
                        <p className="text-gray-200 text-[11px] leading-relaxed">{log.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: HARDWARE IOT (BLUETOOTH & GPS - Prompt 3 request) */}
        {/* ========================================================================= */}
        {activeTab === "hardware_iot" && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Bluetooth className="text-cyan-400" />
                Bluetooth Thermal & GPS Location Verification
              </h2>
              <p className="text-xs text-gray-400">
                Pair portable ESC/POS Bluetooth printers and lock counter prints to the shop's physical GPS coordinates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bluetooth Printer Pairing Card */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Bluetooth size={14} /> Web Bluetooth Printer Hub
                  </h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    bluetoothStatus === "connected"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                      : "bg-[#161f4a] text-gray-400"
                  }`}>
                    {bluetoothStatus.toUpperCase()}
                  </span>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
                    <Bluetooth size={24} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      {bluetoothDeviceName || "No Bluetooth Device Paired"}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Compatible with TVS, Star, Epson, and Chinese 58mm/80mm ESC/POS portable thermal printers.
                    </p>
                  </div>

                  <button
                    onClick={handleBluetoothConnect}
                    disabled={bluetoothStatus === "scanning"}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center justify-center gap-1.5 mx-auto shadow-md"
                  >
                    {bluetoothStatus === "scanning" ? (
                      <>
                        <RefreshCw size={13} className="animate-spin" />
                        <span>Scanning BT Devices...</span>
                      </>
                    ) : (
                      <>
                        <Bluetooth size={13} />
                        <span>Pair Nearby Bluetooth Printer</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* GPS Geofence Verification Card */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin size={14} /> Store GPS Geofence & Location
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    GPS LOCKED
                  </span>
                </div>

                <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-4 space-y-3 text-xs">
                  <div className="space-y-1.5 font-mono">
                    <div className="flex justify-between text-gray-300">
                      <span>Latitude:</span>
                      <span className="font-bold text-white">{gpsLocation?.lat || "17.3297° N"}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Longitude:</span>
                      <span className="font-bold text-white">{gpsLocation?.lng || "76.8343° E"}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Accuracy:</span>
                      <span className="font-bold text-emerald-400">{gpsLocation?.accuracy || 4.2} meters</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#161f4a] text-gray-300 text-[11px]">
                    📍 {gpsLocation?.address}
                  </div>

                  <button
                    onClick={handleFetchGps}
                    disabled={isGettingGps}
                    className="w-full py-2 rounded-xl bg-[#161f4a] hover:bg-[#202c66] text-cyan-300 border border-cyan-500/30 font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw size={12} className={isGettingGps ? "animate-spin" : ""} />
                    <span>Recalibrate Store GPS Coordinates</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
