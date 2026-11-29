import React, { useState, useEffect, useRef } from "react";
import {
  Car, Bike, Truck, ShieldAlert, Phone, MessageSquare, AlertTriangle,
  QrCode, Printer, Download, Share2, Sparkles, Check, Copy, RefreshCw,
  Eye, Smartphone, Heart, User, MapPin, Sliders, ExternalLink, ShieldCheck,
  ChevronRight, Layers, FileText, Lock, Unlock, HelpCircle, CheckCircle2,
  Volume2, Shield, Info, ArrowRight, RotateCcw, Zap, Tag
} from "lucide-react";
import QRCode from "qrcode";
import confetti from "canvas-confetti";
import { EPOGLogo } from "./PrintGoLogo";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export interface VehicleParkingDetails {
  vehicleNumber: string;
  vehicleType: "car" | "suv" | "bike" | "auto" | "truck" | "ev";
  vehicleModel: string;
  vehicleColor: string;
  ownerName: string;
  ownerPhone: string;
  alternatePhone?: string;
  bloodGroup?: string;
  customMessage?: string;
  privacyMode: "direct" | "smart_portal";
  themeColor: "hazard_yellow" | "police_blue" | "carbon_black" | "emergency_red" | "ev_green";
  printFormat: "windshield_square" | "dashboard_placard" | "pvc_id_card" | "bike_tank_decal" | "a4_quad_sheet" | "thermal_80mm_slip";
  storeNameTag?: string;
}

export const DEFAULT_VEHICLE_DETAILS: VehicleParkingDetails = {
  vehicleNumber: "MH 02 AB 1234",
  vehicleType: "car",
  vehicleModel: "Hyundai Creta SX (White)",
  vehicleColor: "Polar White",
  ownerName: "Rahul S. Patil",
  ownerPhone: "9876543210",
  alternatePhone: "9820011223",
  bloodGroup: "O+",
  customMessage: "Please call if vehicle is blocking or in an emergency. Thank you!",
  privacyMode: "direct",
  themeColor: "hazard_yellow",
  printFormat: "windshield_square",
  storeNameTag: "Sri Balaji DTP & Xerox Center • ePOG Smart QR",
};

export const RTO_STATE_CODES: Record<string, string> = {
  AN: "Andaman & Nicobar",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman & Diu",
  DL: "Delhi NCR",
  DN: "Dadra & Nagar Haveli",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu & Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};

export const POPULAR_VEHICLE_PRESETS = [
  {
    name: "Creta SUV",
    plate: "MH 02 AB 1234",
    type: "suv" as const,
    model: "Hyundai Creta SX (White)",
    color: "Polar White",
    owner: "Rahul S. Patil",
    phone: "9876543210",
    altPhone: "9820011223",
    blood: "O+",
    theme: "hazard_yellow" as const,
    format: "windshield_square" as const,
  },
  {
    name: "Swift Dzire",
    plate: "DL 01 CX 9988",
    type: "car" as const,
    model: "Maruti Dzire ZXI",
    color: "Magma Grey",
    owner: "Vikram Malhotra",
    phone: "9811223344",
    altPhone: "9811002211",
    blood: "B+",
    theme: "police_blue" as const,
    format: "dashboard_placard" as const,
  },
  {
    name: "Nexon EV (Electric)",
    plate: "KA 04 EV 7766",
    type: "ev" as const,
    model: "Tata Nexon EV Max",
    color: "Teal Blue (EV)",
    owner: "Ananya Sharma",
    phone: "9900112233",
    altPhone: "9900887766",
    blood: "AB+",
    theme: "ev_green" as const,
    format: "windshield_square" as const,
  },
  {
    name: "Splendor+ Bike",
    plate: "UP 32 BK 4521",
    type: "bike" as const,
    model: "Hero Splendor+ i3S",
    color: "Black & Silver",
    owner: "Amitesh Kumar",
    phone: "9792001122",
    altPhone: "9792334455",
    blood: "A+",
    theme: "emergency_red" as const,
    format: "bike_tank_decal" as const,
  },
  {
    name: "Thar 4x4",
    plate: "HR 26 DQ 0007",
    type: "suv" as const,
    model: "Mahindra Thar LX Hardtop",
    color: "Napoli Black",
    owner: "Randeep Singh",
    phone: "9899112233",
    altPhone: "9899445566",
    blood: "O+",
    theme: "carbon_black" as const,
    format: "windshield_square" as const,
  },
  {
    name: "Commercial Taxi",
    plate: "DL 1Z TC 5510",
    type: "car" as const,
    model: "Ertiga Tour M (Yellow Plate)",
    color: "Commercial White",
    owner: "Surender Yadav (Fleet #4)",
    phone: "9818776655",
    altPhone: "9818001122",
    blood: "B+",
    theme: "hazard_yellow" as const,
    format: "thermal_80mm_slip" as const,
  },
];

interface Props {
  currentLang?: string;
  onSpoolReport?: (job: any) => void;
  onClose?: () => void;
}

export const VehicleParkingQRStudio: React.FC<Props> = ({
  currentLang = "en",
  onSpoolReport,
  onClose,
}) => {
  const [details, setDetails] = useState<VehicleParkingDetails>(() => {
    try {
      const saved = localStorage.getItem("epog_vehicle_parking_qr_v1");
      if (saved) return { ...DEFAULT_VEHICLE_DETAILS, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Failed to load vehicle parking QR state", e);
    }
    return DEFAULT_VEHICLE_DETAILS;
  });

  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [activePreviewTab, setActivePreviewTab] = useState<"physical_print" | "mobile_scanner">("physical_print");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mobile scanner simulator state
  const [simulatedIssue, setSimulatedIssue] = useState<string>("blocking");
  const [simulatedScannerPhone, setSimulatedScannerPhone] = useState<string>("");

  const printAreaRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const updateField = <K extends keyof VehicleParkingDetails>(
    key: K,
    val: VehicleParkingDetails[K]
  ) => {
    setDetails((prev) => {
      const next = { ...prev, [key]: val };
      try {
        localStorage.setItem("epog_vehicle_parking_qr_v1", JSON.stringify(next));
      } catch (e) {
        // ignore
      }
      return next;
    });
  };

  // Generate Scannable QR Payload
  const qrPayload = React.useMemo(() => {
    const cleanPlate = details.vehicleNumber.trim().toUpperCase() || "VEHICLE";
    const phone = details.ownerPhone.replace(/\D/g, "");
    
    if (details.privacyMode === "direct") {
      // Direct WhatsApp link with prefilled emergency text
      const prefilledText = encodeURIComponent(
        `🚨 Parking Alert for Vehicle [${cleanPlate}]:\n` +
        `Hello ${details.ownerName || "Vehicle Owner"},\n` +
        `Your vehicle is currently parked and requires your immediate attention.\n` +
        `Reason: Please move your vehicle or check for safety.\n` +
        `Location: Nearby.\n` +
        `- Sent via ePOG Smart Vehicle QR`
      );
      return `https://wa.me/91${phone}?text=${prefilledText}`;
    } else {
      // Smart Web Portal / Dial bridge
      return `tel:+91${phone}`;
    }
  }, [details]);

  // Generate QR Code image
  useEffect(() => {
    let isCurrent = true;
    setIsGenerating(true);

    const darkColor =
      details.themeColor === "carbon_black"
        ? "#000000"
        : details.themeColor === "police_blue"
        ? "#0f172a"
        : details.themeColor === "emergency_red"
        ? "#7f1d1d"
        : "#111827";

    QRCode.toDataURL(qrPayload, {
      width: 480,
      margin: 1,
      errorCorrectionLevel: "H",
      color: {
        dark: darkColor,
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (isCurrent) {
          setQrDataUrl(url);
          setIsGenerating(false);
        }
      })
      .catch((err) => {
        console.error("QR Code Generation failed", err);
        setIsGenerating(false);
      });

    return () => {
      isCurrent = false;
    };
  }, [qrPayload, details.themeColor]);

  // Formatted Vehicle Plate (e.g. MH 02 AB 1234)
  const formattedPlate = details.vehicleNumber.trim().toUpperCase() || "MH 02 AB 1234";
  const detectedStateCode = (formattedPlate.match(/^[A-Z]{2}/) || [""])[0];
  const detectedStateName = RTO_STATE_CODES[detectedStateCode] || null;

  // Pre-configured Parking Issues for scanner
  const PARKING_ISSUES = [
    { id: "blocking", label: "Blocking Gate / Way", hindi: "रास्ता रोक रही है", icon: AlertTriangle, defaultMsg: "Your vehicle is blocking the gate/driveway. Please move it immediately." },
    { id: "lights_on", label: "Headlights Left ON", hindi: "लाइट जल रही है", icon: Zap, defaultMsg: "Your vehicle headlights are left ON. Battery might drain out." },
    { id: "window_open", label: "Window Left Open", hindi: "खिड़की खुली है", icon: ShieldAlert, defaultMsg: "Your vehicle window is rolled down. Please check for rain or security." },
    { id: "alarm", label: "Car Alarm Ringing", hindi: "सायरन बज रहा है", icon: Volume2, defaultMsg: "Your vehicle security alarm has been ringing for several minutes." },
    { id: "towing", label: "Towing / Police Warning", hindi: "टोइंग गाड़ी आई है", icon: Truck, defaultMsg: "Traffic police / tow truck is here. Please move your car quickly." },
    { id: "emergency", label: "Accident / Emergency", hindi: "आपातकालीन स्थिति", icon: Heart, defaultMsg: "Emergency alert regarding your vehicle. Please contact urgently." },
  ];

  // Theme styling definitions
  const THEME_STYLES = {
    hazard_yellow: {
      id: "hazard_yellow",
      name: "Hazard Caution Yellow",
      bgClass: "bg-[#fffbeb] text-slate-950",
      accentBorder: "border-[#f59e0b]",
      headerBg: "bg-[#f59e0b] text-slate-950",
      badgeClass: "bg-[#fef3c7] text-[#92400e] border-[#f59e0b]",
      hazardStripes: "from-amber-400 via-amber-300 to-amber-500",
      tagline: "HIGH VISIBILITY CAUTION TAG",
    },
    police_blue: {
      id: "police_blue",
      name: "Security Navy & Cyan",
      bgClass: "bg-[#f0f9ff] text-slate-950",
      accentBorder: "border-[#0284c7]",
      headerBg: "bg-[#0369a1] text-white",
      badgeClass: "bg-[#e0f2fe] text-[#075985] border-[#0284c7]",
      hazardStripes: "from-cyan-500 via-sky-400 to-blue-600",
      tagline: "AUTHORIZED PARKING PASS",
    },
    carbon_black: {
      id: "carbon_black",
      name: "Obsidian Carbon & Gold",
      bgClass: "bg-[#18181b] text-white",
      accentBorder: "border-[#eab308]",
      headerBg: "bg-[#27272a] text-[#fef08a] border-b border-[#eab308]",
      badgeClass: "bg-[#3f3f46] text-[#fef08a] border-[#eab308]",
      hazardStripes: "from-zinc-800 via-zinc-700 to-zinc-900",
      tagline: "PREMIUM MOTOR CLUB PASS",
    },
    emergency_red: {
      id: "emergency_red",
      name: "Emergency First Responder",
      bgClass: "bg-[#fff1f2] text-slate-950",
      accentBorder: "border-[#e11d48]",
      headerBg: "bg-[#e11d48] text-white",
      badgeClass: "bg-[#ffe4e6] text-[#9f1239] border-[#e11d48]",
      hazardStripes: "from-rose-500 via-red-400 to-rose-600",
      tagline: "EMERGENCY VEHICLE ASSIST",
    },
    ev_green: {
      id: "ev_green",
      name: "Eco Clean EV Green",
      bgClass: "bg-[#f0fdf4] text-slate-950",
      accentBorder: "border-[#16a34a]",
      headerBg: "bg-[#15803d] text-white",
      badgeClass: "bg-[#dcfce7] text-[#166534] border-[#16a34a]",
      hazardStripes: "from-emerald-500 via-green-400 to-teal-600",
      tagline: "GREEN MOBILITY PARKING PASS",
    },
  };

  const currentTheme = THEME_STYLES[details.themeColor] || THEME_STYLES.hazard_yellow;

  // Handle Spool to Driverless Printer
  const handleSpoolToPrinter = () => {
    if (onSpoolReport) {
      onSpoolReport({
        id: `VEH-${Math.floor(100 + Math.random() * 900)}`,
        source: "Vehicle Parking QR Studio",
        file: `Parking_QR_${formattedPlate.replace(/\s+/g, "_")}.pdf`,
        pages: 1,
        copies: 1,
        color: details.printFormat === "thermal_80mm_slip" ? "B/W" : "Color",
        type: details.printFormat === "pvc_id_card"
          ? "CR80 PVC Laminated Card"
          : details.printFormat === "thermal_80mm_slip"
          ? "80mm POS Thermal Roll Slip"
          : "Weatherproof Glossy Sticker",
        status: "Printed",
        time: "Just now",
        isKyc: false,
      });
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
      playIndianLanguageVoiceAnnouncement(`Vehicle Parking QR Sticker for ${formattedPlate} spooled successfully.`, currentLang.slice(0, 2));
      showToast(`🖨️ Spooled ${formattedPlate} Parking QR Tag to production printer!`);
    } else {
      window.print();
    }
  };

  // Direct Browser Print
  const handleDirectPrint = () => {
    window.print();
  };

  // Download high-resolution PNG
  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = `ePOG_Parking_QR_${formattedPlate.replace(/\s+/g, "_")}.png`;
    link.href = qrDataUrl;
    link.click();
    showToast(`✓ Downloaded High-Res QR code for ${formattedPlate}`);
  };

  // Copy WhatsApp Share Link
  const handleCopyWhatsAppLink = () => {
    const waUrl = `https://wa.me/91${details.ownerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
      `Hello! Here is your official ePOG Vehicle Parking QR Code Tag for ${formattedPlate}. Please print and place on your vehicle windshield.`
    )}`;
    navigator.clipboard?.writeText?.(waUrl);
    setCopiedLink(true);
    showToast(`✓ Copied customer WhatsApp share link!`);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="w-full bg-[#080b1e] border border-[#232d5c] rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Decorative Glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. HEADER & SERVICE BRANDING                                              */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 flex items-center justify-center text-slate-950 font-black shadow-xl shadow-amber-500/20 border border-white/20">
              <Car size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Vehicle Parked Owner Finding QR Code Print Out
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                  <ShieldCheck size={11} /> SMART PARKING QR DECAL
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  WEATHERPROOF PRINT READY
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Generate high-resolution, privacy-protected vehicle windshield stickers and dashboard placards. Anyone scanning the QR can instantly contact the vehicle owner to move the car or report emergencies.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleCopyWhatsAppLink}
            className="px-3.5 py-2 rounded-xl bg-[#141d44] hover:bg-[#1f2a63] border border-[#2a3875] text-cyan-300 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            title="Share ready sticker link directly to customer WhatsApp"
          >
            <Share2 size={13} />
            <span>{copiedLink ? "Link Copied!" : "Send to Customer WhatsApp"}</span>
          </button>

          <button
            onClick={handleDownloadPng}
            className="px-3.5 py-2 rounded-xl bg-[#162252] hover:bg-[#202f70] border border-[#2c3d82] text-white font-bold text-xs flex items-center gap-1.5 transition-all"
            title="Download vector / high-res PNG for vinyl sticker cutter"
          >
            <Download size={13} />
            <span>Save PNG</span>
          </button>

          <button
            onClick={handleSpoolToPrinter}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Printer size={14} />
            <span>Spool Sticker Print</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#141b3d] hover:bg-[#1f2858] border border-[#232d5c] text-gray-300 hover:text-white"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN 2-COLUMN STUDIO WORKBENCH                                         */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* ======================================================================= */}
        {/* LEFT COLUMN: VEHICLE & OWNER CONFIGURATOR (5 Cols)                      */}
        {/* ======================================================================= */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2550]">
              <span className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                <Sliders size={14} className="text-cyan-400" />
                <span>1. Vehicle & Owner Credentials</span>
              </span>
              <span className="text-[10px] font-mono text-cyan-400">RTO Auto-Format</span>
            </div>

            {/* Quick 1-Click Vehicle Presets Bar */}
            <div className="space-y-1.5 pb-2.5 border-b border-[#1b2550]">
              <div className="flex items-center justify-between text-[10.5px] font-mono text-gray-400">
                <span className="flex items-center gap-1 text-amber-300 font-bold">
                  <Zap size={12} className="text-amber-400" />
                  <span>1-Click Popular Vehicle Presets:</span>
                </span>
                <span className="text-[9.5px] text-gray-500">Auto-fill config</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                {POPULAR_VEHICLE_PRESETS.map((pst) => (
                  <button
                    key={pst.name}
                    type="button"
                    onClick={() => {
                      setDetails((prev) => ({
                        ...prev,
                        vehicleNumber: pst.plate,
                        vehicleType: pst.type,
                        vehicleModel: pst.model,
                        vehicleColor: pst.color,
                        ownerName: pst.owner,
                        ownerPhone: pst.phone,
                        alternatePhone: pst.altPhone,
                        bloodGroup: pst.blood,
                        themeColor: pst.theme,
                        printFormat: pst.format,
                      }));
                      showToast(`✓ Loaded ${pst.name} (${pst.plate}) Preset!`);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#0e163b] hover:bg-[#1a2558] border border-[#232d5c] hover:border-amber-400/60 text-[10.5px] font-bold text-gray-200 hover:text-white shrink-0 transition-all flex items-center gap-1 active:scale-95"
                  >
                    <span>{pst.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Number (License Plate) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-mono font-bold text-gray-300">
                  Vehicle Registration Number (गाड़ी नंबर) *
                </label>
                {detectedStateName && (
                  <span className="text-[9.5px] font-mono font-bold px-2 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    🏛️ {detectedStateName}
                  </span>
                )}
              </div>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 bg-[#1a2350] px-1.5 py-0.5 rounded text-[10px] font-mono font-black text-cyan-300 border border-cyan-500/40">
                  <span>IND</span>
                </div>
                <input
                  type="text"
                  value={details.vehicleNumber}
                  onChange={(e) => updateField("vehicleNumber", e.target.value.toUpperCase())}
                  placeholder="e.g. MH 02 AB 1234"
                  maxLength={16}
                  className="w-full bg-[#070c24] border border-[#232d5c] focus:border-amber-400 rounded-xl pl-14 pr-3 py-2 text-amber-300 font-mono font-black text-sm tracking-widest placeholder-gray-600"
                />
              </div>
              <span className="text-[10px] text-gray-400 mt-1 block">
                Standard Indian RTO format (State Code + District Code + Series + 4 Digits)
              </span>
            </div>

            {/* Vehicle Type Selector */}
            <div>
              <label className="block text-[11px] font-mono font-bold text-gray-300 mb-1.5">
                Vehicle Category (वाहन प्रकार)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "car", label: "Car / Sedan", icon: Car },
                  { id: "suv", label: "SUV / 4x4", icon: Car },
                  { id: "bike", label: "Bike / Scooter", icon: Bike },
                  { id: "auto", label: "Auto 3-Wheeler", icon: Truck },
                  { id: "truck", label: "Van / Commercial", icon: Truck },
                  { id: "ev", label: "Electric EV", icon: Zap },
                ].map((type) => {
                  const Icon = type.icon;
                  const isSelected = details.vehicleType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => updateField("vehicleType", type.id as any)}
                      className={`p-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                        isSelected
                          ? "bg-amber-400/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/20 font-black"
                          : "bg-[#080d26] border-[#1d2754] text-gray-400 hover:text-white hover:bg-[#0e163b]"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="text-[10px]">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vehicle Model & Color */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Make & Model</label>
                <input
                  type="text"
                  value={details.vehicleModel}
                  onChange={(e) => updateField("vehicleModel", e.target.value)}
                  placeholder="e.g. Creta / Swift / Activa"
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-white font-mono text-xs focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Vehicle Color</label>
                <input
                  type="text"
                  value={details.vehicleColor}
                  onChange={(e) => updateField("vehicleColor", e.target.value)}
                  placeholder="e.g. White / Silver / Black"
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-white font-mono text-xs focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Owner Name & Phone */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Owner Name *</label>
                <input
                  type="text"
                  value={details.ownerName}
                  onChange={(e) => updateField("ownerName", e.target.value)}
                  placeholder="e.g. Rahul S. Patil"
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-white font-mono text-xs focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Primary Mobile (Calling/WhatsApp) *</label>
                <input
                  type="tel"
                  value={details.ownerPhone}
                  onChange={(e) => updateField("ownerPhone", e.target.value)}
                  placeholder="e.g. 9876543210"
                  maxLength={13}
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-cyan-300 font-mono font-bold text-xs focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Alternate Emergency Phone & Blood Group */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Alternate / Family Emergency No.</label>
                <input
                  type="tel"
                  value={details.alternatePhone}
                  onChange={(e) => updateField("alternatePhone", e.target.value)}
                  placeholder="e.g. 9820011223"
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-gray-300 font-mono text-xs focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-gray-300 mb-1">Owner Blood Group (Optional)</label>
                <select
                  value={details.bloodGroup}
                  onChange={(e) => updateField("bloodGroup", e.target.value)}
                  className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-rose-300 font-mono font-bold text-xs focus:border-cyan-400"
                >
                  <option value="">None / Not specified</option>
                  <option value="A+">A+ Positive</option>
                  <option value="A-">A- Negative</option>
                  <option value="B+">B+ Positive</option>
                  <option value="B-">B- Negative</option>
                  <option value="O+">O+ Positive (Universal)</option>
                  <option value="O-">O- Negative</option>
                  <option value="AB+">AB+ Positive</option>
                  <option value="AB-">AB- Negative</option>
                </select>
              </div>
            </div>

            {/* Print Shop Custom Branding Tag */}
            <div>
              <label className="block text-[11px] font-mono text-gray-300 mb-1">Print Center Footer Branding</label>
              <input
                type="text"
                value={details.storeNameTag}
                onChange={(e) => updateField("storeNameTag", e.target.value)}
                placeholder="e.g. Sri Balaji DTP & Xerox Center"
                className="w-full bg-[#070c24] border border-[#232d5c] rounded-xl px-3 py-2 text-gray-400 font-mono text-xs focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Format & Aesthetic Preset Deck */}
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2550]">
              <span className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                <Tag size={14} className="text-amber-400" />
                <span>2. Print Formats & Color Schemes</span>
              </span>
            </div>

            {/* Print Layout Formats */}
            <div>
              <label className="block text-[11px] font-mono text-gray-300 mb-1.5">Physical Printout Layout</label>
              <div className="space-y-1.5">
                {[
                  { id: "windshield_square", label: "Windshield Weatherproof Square (3.5\" x 3.5\")", desc: "Best for car front windshield / rear quarter glass" },
                  { id: "dashboard_placard", label: "Dashboard Laminated Placard (6\" x 4\" Landscape)", desc: "Placed on sun-visor or front dashboard tray" },
                  { id: "pvc_id_card", label: "CR80 PVC Laminated Smart Card (85.6 x 54 mm)", desc: "Standard wallet / keychain credit card format" },
                  { id: "bike_tank_decal", label: "Bike / Scooter Compact Decal (2.5\" x 2.5\")", desc: "Compact fuel-tank / helmet weatherproof sticker" },
                  { id: "a4_quad_sheet", label: "A4 Multi-Up Master Sheet (4 Pre-Cut Stickers)", desc: "Print 4 stickers on single A4 sheet with scissor lines" },
                  { id: "thermal_80mm_slip", label: "80mm POS Thermal Paper Roll Slip (3-inch)", desc: "Quick receipt printout for valet, society parking, or event slip" },
                ].map((fmt) => (
                  <div
                    key={fmt.id}
                    onClick={() => updateField("printFormat", fmt.id as any)}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between text-xs ${
                      details.printFormat === fmt.id
                        ? "bg-[#121c45] border-cyan-400 shadow-md"
                        : "bg-[#080d26] border-[#1d2754] hover:border-gray-500"
                    }`}
                  >
                    <div>
                      <div className="font-bold text-white text-[11.5px]">{fmt.label}</div>
                      <div className="text-[10px] text-gray-400">{fmt.desc}</div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                      details.printFormat === fmt.id ? "border-cyan-400 bg-cyan-400" : "border-gray-600"
                    }`}>
                      {details.printFormat === fmt.id && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Color Themes */}
            <div>
              <label className="block text-[11px] font-mono text-gray-300 mb-1.5">Visual Color Scheme</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.values(THEME_STYLES).map((th) => {
                  const isSelected = details.themeColor === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => updateField("themeColor", th.id as any)}
                      className={`p-2 rounded-xl text-left border transition-all flex items-center gap-2 ${
                        isSelected
                          ? "bg-[#141f4d] border-amber-400 shadow-md"
                          : "bg-[#080d26] border-[#1d2754] hover:border-gray-500"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                        th.id === "hazard_yellow" ? "bg-amber-400" :
                        th.id === "police_blue" ? "bg-sky-500" :
                        th.id === "carbon_black" ? "bg-zinc-800 border border-amber-400" :
                        th.id === "emergency_red" ? "bg-rose-500" : "bg-emerald-500"
                      }`} />
                      <div className="text-[10.5px] font-bold text-gray-200 line-clamp-1">{th.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================================= */}
        {/* RIGHT COLUMN: DUAL PREVIEW DECK (PRINT PREVIEW vs SCANNER) (7 Cols)     */}
        {/* ======================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* Preview Mode Switcher */}
          <div className="flex items-center justify-between bg-[#0b102b] p-1.5 rounded-2xl border border-[#232d5c]">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActivePreviewTab("physical_print")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activePreviewTab === "physical_print"
                    ? "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Printer size={13} />
                <span>Physical Printout Preview</span>
              </button>

              <button
                onClick={() => setActivePreviewTab("mobile_scanner")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activePreviewTab === "mobile_scanner"
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Smartphone size={13} />
                <span>Mobile Scan Simulation</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-gray-400 hidden sm:flex items-center gap-1.5 pr-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Scannable Vector QR Active</span>
            </div>
          </div>

          {/* ===================================================================== */}
          {/* VIEW 1: PHYSICAL STICKER PRINTOUT PREVIEW                             */}
          {/* ===================================================================== */}
          {activePreviewTab === "physical_print" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#050818] border-2 border-dashed border-[#232d5c] rounded-3xl p-5 sm:p-8 flex flex-col items-center justify-center relative min-h-[480px]">
                {/* Crop & Scissor Cutting Guides Indicator */}
                <div className="absolute top-3 left-4 text-[10px] font-mono text-gray-500 flex items-center gap-1">
                  <span>✂️ Align crop marks for vinyl plotter or rotary paper cutter</span>
                </div>

                <div className="absolute top-3 right-4 text-[10px] font-mono text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded border border-amber-400/20">
                  {details.printFormat === "windshield_square" ? "3.5 x 3.5 in Square Sticker" :
                   details.printFormat === "dashboard_placard" ? "6.0 x 4.0 in Dashboard Card" :
                   details.printFormat === "pvc_id_card" ? "85.6 x 54 mm CR80 Card" :
                   details.printFormat === "bike_tank_decal" ? "2.5 x 2.5 in Bike Tank Decal" :
                   details.printFormat === "thermal_80mm_slip" ? "80mm POS Thermal Paper Roll Slip" : "A4 Multi-Up (4x Stickers)"}
                </div>

                {/* Printable Render Component (also targets window.print()) */}
                <div ref={printAreaRef} className="print-vehicle-qr-container w-full max-w-md my-4">
                  {details.printFormat === "thermal_80mm_slip" ? (
                    /* 80mm POS Thermal Receipt Paper Slip */
                    <div className="bg-white text-black p-5 rounded-md border-2 border-dashed border-gray-600 shadow-2xl max-w-[310px] mx-auto font-mono text-center">
                      <div className="text-[10px] font-black border-b border-black pb-1 mb-2 uppercase">
                        {details.storeNameTag || "ePOG SMART MOBILITY PARKING DESK"}
                      </div>
                      <div className="text-xs font-black tracking-wider uppercase mb-0.5">
                        PARKED VEHICLE CONTACT SLIP
                      </div>
                      <div className="text-[9px] text-gray-700 mb-2">
                        आपातकालीन वाहन संपर्क पर्ची
                      </div>

                      {/* Boxed License Plate */}
                      <div className="border-2 border-black p-2 my-2 bg-gray-50">
                        <div className="text-[9px] font-bold text-gray-600">REGISTRATION NUMBER / वाहन क्र.</div>
                        <div className="text-lg font-black tracking-widest">{formattedPlate}</div>
                        <div className="text-[9px] font-bold text-gray-800">{details.vehicleModel}</div>
                      </div>

                      {/* Center QR Code */}
                      <div className="flex flex-col items-center justify-center my-2 p-1.5 border border-black bg-white">
                        {qrDataUrl && (
                          <img src={qrDataUrl} alt="QR" className="w-40 h-40 object-contain" />
                        )}
                        <div className="text-[8.5px] font-black mt-1 uppercase">
                          POINT PHONE CAMERA / GOOGLE LENS
                        </div>
                        <div className="text-[8px] text-gray-600">
                          गाड़ी हटाने हेतु स्कैन कर मालिक को कॉल करें
                        </div>
                      </div>

                      {/* Owner Credentials */}
                      <div className="text-[9.5px] border-t border-b border-black py-1.5 my-2 text-left space-y-0.5">
                        <div className="flex justify-between">
                          <span className="font-bold">Owner:</span>
                          <span>{details.ownerName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-bold">Mobile:</span>
                          <span>+91 {details.ownerPhone}</span>
                        </div>
                        {details.alternatePhone && (
                          <div className="flex justify-between text-[8.5px] text-gray-600">
                            <span>Alt Contact:</span>
                            <span>+91 {details.alternatePhone}</span>
                          </div>
                        )}
                        {details.bloodGroup && (
                          <div className="flex justify-between font-bold text-red-700">
                            <span>Blood Group:</span>
                            <span>{details.bloodGroup}</span>
                          </div>
                        )}
                      </div>

                      {/* Barcode line motif */}
                      <div className="my-2 flex justify-center">
                        <div className="text-[8px] tracking-widest font-mono text-gray-700">
                          ||| | ||||| |||| || ||||| ||| |||| |
                        </div>
                      </div>

                      {/* Cut line */}
                      <div className="text-[8px] text-gray-500 border-t border-dashed border-gray-400 pt-1 mt-2">
                        ✂️ ---------------- TEAR OFF ---------------- ✂️
                      </div>
                    </div>
                  ) : details.printFormat !== "a4_quad_sheet" ? (
                    <div
                      className={`relative rounded-3xl p-5 border-4 shadow-2xl overflow-hidden transition-all duration-200 ${currentTheme.bgClass} ${currentTheme.accentBorder}`}
                      style={{
                        boxShadow: "0 20px 40px -15px rgba(0,0,0,0.7), inset 0 0 0 1px rgba(255,255,255,0.4)",
                      }}
                    >
                      {/* Top Hazard Warning Chevron Header */}
                      <div className={`-mx-5 -mt-5 px-4 py-2 flex items-center justify-between font-mono font-black text-xs ${currentTheme.headerBg}`}>
                        <div className="flex items-center gap-1.5">
                          <Car size={16} />
                          <span className="tracking-wider">PARKED VEHICLE • आपातकालीन संपर्क</span>
                        </div>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20 font-bold">
                          SCAN TO CALL
                        </span>
                      </div>

                      {/* License Plate Display Banner */}
                      <div className="mt-3.5 mb-3 flex flex-col items-center">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border-2 border-black bg-white text-black shadow-md font-mono">
                          <span className="text-[11px] font-black text-blue-900 border-r-2 border-blue-900 pr-2">IND</span>
                          <span className="text-lg sm:text-xl font-black tracking-widest text-black">{formattedPlate}</span>
                        </div>
                        <div className="text-[10.5px] font-bold text-gray-700 mt-1">
                          {details.vehicleModel} • {details.vehicleColor}
                        </div>
                      </div>

                      {/* High-Resolution QR Code Container */}
                      <div className="flex flex-col items-center justify-center my-2">
                        <div className="p-2.5 bg-white rounded-2xl border-2 border-black shadow-lg relative group">
                          {qrDataUrl ? (
                            <img
                              src={qrDataUrl}
                              alt={`Parking QR for ${formattedPlate}`}
                              className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                            />
                          ) : (
                            <div className="w-48 h-48 flex items-center justify-center bg-gray-100 text-gray-400">
                              <RefreshCw size={24} className="animate-spin" />
                            </div>
                          )}

                          {/* Center Brand Badge on QR Code */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-10 h-10 rounded-full bg-black border-2 border-amber-400 flex items-center justify-center shadow-md">
                              <Phone size={16} className="text-amber-400" />
                            </div>
                          </div>
                        </div>

                        <div className="text-center mt-2 space-y-0.5">
                          <div className="text-[11px] font-black uppercase tracking-tight text-slate-900">
                            Scan with Google Lens / Phone Camera / Paytm
                          </div>
                          <div className="text-[10px] font-bold text-gray-600">
                            गाड़ी हटवाने या आपातकाल हेतु स्कैन कर मालिक को कॉल करें
                          </div>
                        </div>
                      </div>

                      {/* Emergency Helpline & Badges */}
                      <div className="mt-3 pt-2.5 border-t-2 border-dashed border-gray-400 flex items-center justify-between text-[10.5px] font-mono">
                        <div className="flex items-center gap-1.5">
                          <User size={13} className="text-gray-700" />
                          <span className="font-bold text-gray-900">{details.ownerName}</span>
                        </div>

                        {details.bloodGroup && (
                          <div className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300 font-black text-[9.5px]">
                            Blood: {details.bloodGroup}
                          </div>
                        )}

                        <div className="flex items-center gap-1 text-gray-700 font-bold">
                          <span>Verified Tag</span>
                          <Check size={12} className="text-emerald-700 font-black" />
                        </div>
                      </div>

                      {/* Print Shop Commercial Footer */}
                      {details.storeNameTag && (
                        <div className="mt-2 text-center text-[9px] font-mono text-gray-500 border-t border-gray-300 pt-1">
                          {details.storeNameTag}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* A4 Quad Multi-Up Sheet (4 Ready-To-Cut Stickers) */
                    <div className="bg-white text-black p-4 rounded-2xl border-4 border-gray-400 shadow-2xl grid grid-cols-2 gap-3">
                      {[1, 2, 3, 4].map((idx) => (
                        <div key={idx} className="border-2 border-dashed border-gray-600 p-2.5 rounded-xl flex flex-col items-center text-center relative">
                          <div className="text-[9px] font-mono font-black bg-amber-400 text-black px-1 rounded mb-1">
                            STICKER #{idx} • {idx === 1 ? "WINDSHIELD" : idx === 2 ? "REAR GLASS" : "DASHBOARD"}
                          </div>
                          <div className="text-xs font-black font-mono tracking-wider">{formattedPlate}</div>
                          {qrDataUrl && (
                            <img src={qrDataUrl} alt="QR" className="w-24 h-24 my-1 object-contain" />
                          )}
                          <div className="text-[8px] font-bold text-gray-700">SCAN TO CALL VEHICLE OWNER</div>
                          <div className="text-[7.5px] font-mono text-gray-500 mt-0.5">{details.ownerName}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Print Control Bar underneath preview */}
                <div className="flex items-center gap-3 mt-4 flex-wrap justify-center">
                  <button
                    onClick={handleDirectPrint}
                    className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 active:scale-95 cursor-pointer"
                  >
                    <Printer size={14} />
                    <span>Print Direct to Counter Printer</span>
                  </button>

                  <button
                    onClick={handleSpoolToPrinter}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer"
                  >
                    <Zap size={14} />
                    <span>Spool via Driverless RAW 9100</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* VIEW 2: INTERACTIVE MOBILE SCANNER SIMULATION                          */}
          {/* ===================================================================== */}
          {activePreviewTab === "mobile_scanner" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#050818] border border-[#1f2854] rounded-3xl p-5 flex flex-col items-center justify-center">
                <div className="text-xs text-gray-400 mb-3 text-center max-w-md">
                  <b>Live Mobile Scanner Experience:</b> This is exactly what anyone on the street sees on their smartphone when pointing their phone camera at your vehicle's QR code.
                </div>

                {/* Simulated Smartphone Frame */}
                <div className="w-full max-w-[340px] bg-slate-950 rounded-[40px] border-4 border-slate-700 shadow-2xl p-3.5 relative overflow-hidden font-sans">
                  {/* Phone Notch & Speaker */}
                  <div className="w-28 h-4 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <div className="w-8 h-1 bg-slate-600 rounded-full" />
                  </div>

                  {/* Browser URL Bar in simulation */}
                  <div className="bg-[#121832] rounded-xl px-2.5 py-1 text-[10px] font-mono text-gray-400 flex items-center justify-between mb-3 border border-[#232d5c]">
                    <div className="flex items-center gap-1.5">
                      <Lock size={10} className="text-emerald-400" />
                      <span className="text-cyan-300">epog.in/park/{formattedPlate.replace(/\s+/g, "")}</span>
                    </div>
                    <span className="text-[9px] text-gray-500">HTTPS Verified</span>
                  </div>

                  {/* Mobile Screen App Interface */}
                  <div className="bg-[#0b102b] rounded-2xl p-4 border border-[#1e2752] text-white space-y-3.5">
                    {/* Header */}
                    <div className="text-center">
                      <div className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 mb-1">
                        PARKED VEHICLE CONTACT DESK
                      </div>
                      <h3 className="text-base font-black text-white">{formattedPlate}</h3>
                      <div className="text-[11px] text-gray-300 font-medium">
                        {details.vehicleModel} • {details.ownerName}
                      </div>
                    </div>

                    {/* Fast Action 1: Call Owner Button */}
                    <a
                      href={`tel:+91${details.ownerPhone.replace(/\D/g, "")}`}
                      onClick={() => showToast(`Dialing owner phone: +91 ${details.ownerPhone}`)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-center"
                    >
                      <Phone size={15} />
                      <span>Call Vehicle Owner Now</span>
                    </a>

                    {/* Fast Action 2: Quick Issue Selector */}
                    <div>
                      <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1.5">
                        Select Parking Alert Reason:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {PARKING_ISSUES.map((iss) => {
                          const isSelected = simulatedIssue === iss.id;
                          return (
                            <button
                              key={iss.id}
                              type="button"
                              onClick={() => setSimulatedIssue(iss.id)}
                              className={`p-1.5 rounded-lg text-[10px] font-bold border transition-all text-left flex items-center gap-1.5 ${
                                isSelected
                                  ? "bg-amber-400/20 border-amber-400 text-amber-300 font-black"
                                  : "bg-[#070c24] border-[#1b2552] text-gray-400 hover:text-white"
                              }`}
                            >
                              <iss.icon size={12} className={isSelected ? "text-amber-400" : "text-gray-500"} />
                              <span className="line-clamp-1">{iss.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Fast Action 3: WhatsApp Dispatch Button */}
                    <a
                      href={`https://wa.me/91${details.ownerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(
                        `Urgent Parking Alert for ${formattedPlate}:\n` +
                        `Hello! ${PARKING_ISSUES.find((i) => i.id === simulatedIssue)?.defaultMsg || "Please check your parked vehicle."}\n` +
                        `- Sent via ePOG Vehicle QR`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-[#25d366] hover:bg-[#20ba59] text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-center"
                    >
                      <MessageSquare size={15} />
                      <span>Send WhatsApp Alert</span>
                    </a>

                    {/* Simulated Voice Loudspeaker Siren Alert */}
                    <button
                      type="button"
                      onClick={() => {
                        const issueObj = PARKING_ISSUES.find((i) => i.id === simulatedIssue);
                        playIndianLanguageVoiceAnnouncement(
                          `Attention: Vehicle ${formattedPlate}. ${issueObj?.defaultMsg || "Please check your parked vehicle immediately."}`,
                          currentLang.slice(0, 2)
                        );
                        showToast(`🔊 Broadcast voice parking alert for ${formattedPlate}`);
                      }}
                      className="w-full py-2 rounded-xl bg-[#151f4d] hover:bg-[#202d6b] border border-[#273875] text-amber-300 font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all text-center"
                    >
                      <Volume2 size={14} className="text-amber-400" />
                      <span>🔊 Broadcast Voice Alert</span>
                    </button>

                    {/* Alternate Emergency Contact If Available */}
                    {details.alternatePhone && (
                      <div className="pt-2 border-t border-[#1b2552] flex items-center justify-between text-[10px] text-gray-400">
                        <span>Alternate Family Contact:</span>
                        <a
                          href={`tel:+91${details.alternatePhone.replace(/\D/g, "")}`}
                          className="text-cyan-400 font-mono font-bold hover:underline"
                        >
                          +91 {details.alternatePhone}
                        </a>
                      </div>
                    )}

                    {/* Medical / Blood Group Alert */}
                    {details.bloodGroup && (
                      <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between text-[10px]">
                        <span className="text-rose-300 font-bold">Medical Blood Group:</span>
                        <span className="font-mono font-black text-rose-400">{details.bloodGroup}</span>
                      </div>
                    )}

                    <div className="text-center text-[9px] text-gray-500 font-mono pt-1">
                      Powered by ePOG Smart Mobility • Privacy Guard Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
