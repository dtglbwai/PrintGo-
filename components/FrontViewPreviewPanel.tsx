import React, { useState } from "react";
import {
  Smartphone, Monitor, Tablet, Printer, Eye, Maximize2, Minimize2,
  RefreshCw, Sparkles, ShieldCheck, QrCode, CreditCard, Landmark,
  Cpu, FileText, CheckCircle2, ChevronDown, ChevronUp, Zap, Volume2,
  Fingerprint, ExternalLink, Sliders, Play, Layers, Car, Atom, Boxes, Award,
  FileCheck, Building2, BookOpen, Database
} from "lucide-react";
import { EPOGLogo } from "./EpogLogo";

interface Props {
  activeRole: string;
  onSelectRole: (role: any) => void;
  onOpenWorkspace: (role: any) => void;
  jobsCount: number;
  currentTime?: string;
  onTriggerTestPrint?: () => void;
  onTriggerBiometric?: () => void;
  onTriggerSoundbox?: () => void;
  currentLang?: string;
}

export default function FrontViewPreviewPanel({
  activeRole,
  onSelectRole,
  onOpenWorkspace,
  jobsCount,
  currentTime,
  onTriggerTestPrint,
  onTriggerBiometric,
  onTriggerSoundbox,
  currentLang = "en",
}: Props) {
  const [deviceViewport, setDeviceViewport] = useState<"desktop" | "mobile" | "kiosk" | "printout">("desktop");
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [activePreviewTab, setActivePreviewTab] = useState<
    "front_grid" | "printing_hub" | "schemes_dbt" | "suvidha_kendra" | "quantum_physics" | "partner_installer" | "digipay_csp" | "qr_kiosk" | "pvc_kyc" | "logo_branding" | "pg_suite" | "vehicle_qr"
  >("front_grid");
  const [testActionNotice, setTestActionNotice] = useState<string>("");

  const triggerNotice = (msg: string) => {
    setTestActionNotice(msg);
    setTimeout(() => setTestActionNotice(""), 3500);
  };

  const previewModules = [
    { key: "front_grid", roleKey: "saas_hub", label: "🎛️ ePOG OS Desktop Grid", desc: "Front View Modules Matrix & Hardware Spooler" },
    { key: "estamp_preview", roleKey: "estamp_govt", label: "📜 ePOG e-Stamp & Govt Business", desc: "CRA Non-Judicial Certificates, UIN Verification & e-Court Fees" },
    { key: "qr_kiosk", roleKey: "demo_station", label: "🖨️ ePOG Demo Print Station", desc: "Walk-Up QR, Smart Color Auto-Detect, PIN Release & Telemetry" },
    { key: "printing_hub", roleKey: "printing_hub", label: "🖨️ ThePrintingHub Commercial Web-to-Print", desc: "Dynamic Price Calculator, 300 DPI Preflight, 3D Mockup Studio & Instant On-Spot Production" },
    { key: "partner_installer", roleKey: "partner_installer", label: "📦 Partner Self-Install Package", desc: "Zero-Touch Drivers, Unattended PowerShell, mTLS Vault & Certificates" },
    { key: "quantum_physics", roleKey: "quantum_computing", label: "⚛️ Quantum Physics Studio", desc: "Bloch Sphere 3D Vector & Multi-Qubit Visual Circuit Engine" },
    { key: "suvidha_kendra", roleKey: "suvidha_kendra", label: "🏛️ Digital Suvidha Kendra & GST", desc: "GST Filing, Popcorn Infotech & Religare Digipay Citizen Services" },
    { key: "vehicle_qr", roleKey: "vehicle_parking_qr", label: "🚗 Vehicle Parked Owner QR", desc: "Windshield Weatherproof Sticker & Emergency Decal Studio" },
    { key: "pg_suite", roleKey: "payment_gateway", label: "⚡ Payment Gateway Integration", desc: "Razorpay, PhonePe PG, Paytm, Cashfree, UPI & Soundbox" },
    { key: "logo_branding", roleKey: "settings", label: "💎 ePOG 3D Logo Studio", desc: "Interactive 3D Embossed Logo & Unique Artistic Typography Engine" },
    { key: "schemes_dbt", roleKey: "govt_schemes", label: "🇮🇳 36 States DBT & DSC", desc: "Citizen Welfare Schemes & Tehsildar DSC Approval" },
    { key: "digipay_csp", roleKey: "digipay", label: "💳 ePOGpay AePS & Soundbox", desc: "NPCI Micro-ATM, Biometric Cashout & Voice Alerts" },
    { key: "qr_kiosk", roleKey: "epog_qrprint", label: "⚡ ePOG QR-Print Express Kiosk", desc: "Zero-App Mobile Scan-to-Print Kiosk Interface" },
    { key: "pvc_kyc", roleKey: "kyc_hub", label: "🪪 Central KYC Smart Cards", desc: "UIDAI L1 Aadhaar, PAN & Driving Licence PVC Print" },
  ];

  return (
    <div className="max-w-7xl mx-auto mb-6 bg-[#070b22] border-2 border-cyan-500/40 hover:border-cyan-400/70 rounded-3xl p-4 sm:p-5 shadow-2xl relative z-30 transition-all backdrop-blur-xl">
      {/* Glow highlight effect */}
      <div className="absolute -top-3 left-8 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 border border-cyan-300">
        <Sparkles size={13} className="animate-spin" />
        <span>PREVIEW PANEL • LIVE FRONT VIEW SYSTEM</span>
      </div>

      {/* Header Bar of the Preview Panel */}
      <div className="flex items-center justify-between flex-wrap gap-3 pt-2 pb-3 border-b border-[#1b2554]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 shadow-md shadow-cyan-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-[#080d2b] rounded-[14px] flex items-center justify-center text-cyan-300 font-black">
              <Eye size={20} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black text-white tracking-wide flex items-center gap-2">
                <span>ePOG Interactive Preview Panel</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  LIVE REAL-TIME
                </span>
              </h2>
            </div>
            <p className="text-xs text-gray-400">
              Interactive front view preview at the beginning of the workspace • Test citizen workflows, responsive viewports & hardware triggers
            </p>
          </div>
        </div>

        {/* Viewport & Expand Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Device Viewport Selector */}
          <div className="flex items-center bg-[#0d1438] p-1 rounded-xl border border-[#232f63] text-xs">
            <button
              onClick={() => setDeviceViewport("desktop")}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                deviceViewport === "desktop"
                  ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
              title="Desktop Viewport (1920x1080)"
            >
              <Monitor size={13} />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              onClick={() => setDeviceViewport("mobile")}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                deviceViewport === "mobile"
                  ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
              title="Mobile Smartphone Viewport (390x844)"
            >
              <Smartphone size={13} />
              <span className="hidden sm:inline">Mobile</span>
            </button>
            <button
              onClick={() => setDeviceViewport("kiosk")}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                deviceViewport === "kiosk"
                  ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
              title="Touch Kiosk Viewport"
            >
              <Tablet size={13} />
              <span className="hidden sm:inline">Kiosk</span>
            </button>
            <button
              onClick={() => setDeviceViewport("printout")}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                deviceViewport === "printout"
                  ? "bg-cyan-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
              title="Physical Printout / PVC Card Preview"
            >
              <Printer size={13} />
              <span className="hidden sm:inline">Printout / PVC</span>
            </button>
          </div>

          {/* Expand/Collapse Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-xl bg-[#0d1438] hover:bg-[#152054] border border-[#232f63] text-gray-300 hover:text-white transition-all"
            title={isExpanded ? "Collapse Preview Panel" : "Expand Preview Panel"}
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="pt-3 space-y-3">
          {/* Preview Navigation Tabs */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1" style={{ scrollbarWidth: "none" }}>
              {previewModules.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActivePreviewTab(tab.key as any);
                    onSelectRole(tab.roleKey);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                    activePreviewTab === tab.key
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/30 font-black"
                      : "bg-[#0b102b] hover:bg-[#131b45] text-gray-400 hover:text-gray-200 border border-[#1d2754]"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Quick Test Actions in Preview Panel */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  if (onTriggerTestPrint) onTriggerTestPrint();
                  triggerNotice("🖨️ Test Print Spooled: RAW 9100 Port Triggered (Calibration Page)");
                }}
                className="px-2.5 py-1 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
                title="Send Test Print to Spooler"
              >
                <Printer size={12} />
                <span>Test Spool</span>
              </button>

              <button
                onClick={() => {
                  if (onTriggerBiometric) onTriggerBiometric();
                  triggerNotice("🧬 STQC Biometric RD Service Connected: Sensor Warm & Ready");
                }}
                className="px-2.5 py-1 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
                title="Trigger UIDAI Biometric Sensor"
              >
                <Fingerprint size={12} />
                <span>Test Biometric</span>
              </button>

              <button
                onClick={() => {
                  if (onTriggerSoundbox) onTriggerSoundbox();
                  triggerNotice("🔊 Soundbox Test Voice Alert Dispatched: 'Payment Received ₹150'");
                }}
                className="px-2.5 py-1 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1 transition-all active:scale-95"
                title="Trigger Voice Soundbox"
              >
                <Volume2 size={12} />
                <span>Test Soundbox</span>
              </button>

              <button
                onClick={() => {
                  const targetRole = previewModules.find(m => m.key === activePreviewTab)?.roleKey || activeRole;
                  onOpenWorkspace(targetRole);
                }}
                className="px-3 py-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all active:scale-95"
                title="Open this previewed module in full workspace mode"
              >
                <Maximize2 size={12} />
                <span>Open Full Desk</span>
              </button>
            </div>
          </div>

          {/* Test Action Notice Toast */}
          {testActionNotice && (
            <div className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-200 px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center justify-between animate-fadeIn">
              <span>{testActionNotice}</span>
              <span className="text-[10px] opacity-75">Active</span>
            </div>
          )}

          {/* PREVIEW VIEWPORT FRAME CONTAINER */}
          <div className="bg-[#050817] border border-[#1a234e] rounded-2xl p-3 sm:p-4 flex flex-col items-center justify-center min-h-[460px] overflow-hidden relative shadow-inner">
            
            {/* Viewport 1: DESKTOP WORKSTATION FRAME */}
            {deviceViewport === "desktop" && (
              <div className="w-full max-w-5xl bg-[#090d28] border border-[#232f63] rounded-2xl shadow-2xl overflow-hidden transition-all flex flex-col">
                {/* Desktop Window Titlebar */}
                <div className="bg-[#070a20] px-4 py-2 border-b border-[#1b2554] flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="text-gray-300 font-mono text-[11px] font-bold ml-2">
                      ePOG OS v4.2 Desktop Preview • 1920×1080 • Citizen Terminal
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 font-bold">12 BACKGROUND DAEMONS ONLINE</span>
                  </div>
                </div>

                {/* Simulated Content inside Desktop Preview */}
                <div className="p-4 bg-radial from-[#0d163d] to-[#080d26] space-y-4">
                  {/* Miniature Top Bar with 3D Embossed Logo */}
                  <div className="flex items-center justify-between bg-[#0a0f30]/90 border border-[#232e60] p-3 rounded-xl">
                    <div className="flex items-center gap-3">
                      <EPOGLogo size="sm" showTagline={false} />
                      <div className="hidden sm:block">
                        <div className="text-xs font-black text-white">ePOG FRONT VIEW DESKTOP</div>
                        <div className="text-[10px] text-cyan-400 font-mono">Retail Print & Citizen Governance Matrix</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        RAW 9100 🟢
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        36 STATES PFMS 🟢
                      </span>
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        AePS CASH 🟢
                      </span>
                    </div>
                  </div>

                  {/* Dynamic Simulation based on activePreviewTab */}
                  {activePreviewTab === "front_grid" && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                      {[
                        { label: "Hardware & SaaS Hub", code: "RAW 9100", role: "saas_hub", color: "from-cyan-500/20 to-blue-500/20", border: "border-cyan-500/40", icon: Cpu },
                        { label: "Vehicle Parked Owner QR", code: "Windshield QR", role: "vehicle_parking_qr", color: "from-amber-500/20 to-orange-500/20", border: "border-amber-500/40", icon: Car },
                        { label: "36 States Govt Schemes", code: "PFMS DBT", role: "govt_schemes", color: "from-amber-500/20 to-orange-500/20", border: "border-amber-500/40", icon: Landmark },
                        { label: "Front Page Creator", code: "VFS Page", role: "front_page_creator", color: "from-teal-500/20 to-emerald-500/20", border: "border-teal-500/40", icon: Sparkles },
                        { label: "Spreadsheet DBMS", code: "CSV / XLSX", role: "spreadsheet_db", color: "from-blue-500/20 to-indigo-500/20", border: "border-blue-500/40", icon: FileText },
                        { label: "ePOG Demo Station", code: "Walk-Up PIN", role: "demo_station", color: "from-emerald-500/20 to-cyan-500/20", border: "border-emerald-500/40", icon: QrCode },
                        { label: "Temp Cache & Log", code: "Zero-Doc Log", role: "cache_memory", color: "from-sky-500/20 to-indigo-500/20", border: "border-sky-500/40", icon: Database },
                        { label: "ePOG QR-Print SaaS", code: "Zero App", role: "epog_qrprint", color: "from-indigo-500/20 to-purple-500/20", border: "border-indigo-500/40", icon: QrCode },
                        { label: "Central & State KYC", code: "PVC Smart", role: "kyc_hub", color: "from-rose-500/20 to-pink-500/20", border: "border-rose-500/40", icon: CheckCircle2 },
                        { label: "ePOGpay CSP & ATM", code: "AePS DMT", role: "digipay", color: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/40", icon: CreditCard },
                        { label: "Platform Settings", code: "Unified", role: "settings", color: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/40", icon: Sliders },
                      ].map((tile) => {
                        const TIcon = tile.icon;
                        return (
                          <div
                            key={tile.role}
                            onClick={() => onOpenWorkspace(tile.role)}
                            className={`p-3 rounded-xl border ${tile.border} bg-gradient-to-br ${tile.color} hover:scale-105 transition-all cursor-pointer shadow-md group flex flex-col justify-between`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <TIcon size={16} className="text-cyan-300 group-hover:scale-110 transition-transform" />
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-gray-300">
                                {tile.code}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-white leading-tight">{tile.label}</div>
                            <div className="text-[10px] text-cyan-400/80 font-mono mt-1 flex items-center justify-between">
                              <span>Click to Launch</span>
                              <ExternalLink size={10} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activePreviewTab === "schemes_dbt" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Landmark size={18} className="text-amber-400" />
                          <span className="text-sm font-bold text-white">36 States DBT Schemes Approval Sandbox</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          PFMS Direct Settlement Ready
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Active Scheme</div>
                          <div className="font-bold text-cyan-300">PM-Kisan 16th Tranche</div>
                          <div className="text-emerald-400 font-mono text-[10px] mt-1">₹2,000 / Citizen DBT</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Verification Desk</div>
                          <div className="font-bold text-amber-300">Tehsildar Class-3 DSC Token</div>
                          <div className="text-cyan-400 font-mono text-[10px] mt-1">STQC FIPS-140-2 Active</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Print Output Format</div>
                          <div className="font-bold text-purple-300">Sanction Order 100 GSM Bond</div>
                          <div className="text-gray-400 font-mono text-[10px] mt-1">Universal RAW 9100 Spool</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">36 States & UTs Catalog loaded with auto-fill validation rules.</span>
                        <button
                          onClick={() => onOpenWorkspace("govt_schemes")}
                          className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-bold border border-amber-500/40 text-xs flex items-center gap-1"
                        >
                          <span>Open 36 States Desk</span>
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "digipay_csp" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CreditCard size={18} className="text-emerald-400" />
                          <span className="text-sm font-bold text-white">ePOGpay NPCI AePS & Micro-ATM Terminal</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          NPCI Switch Connected
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Cash Withdrawal Terminal</div>
                          <div className="font-bold text-emerald-300">AePS Biometric Aadhaar Pay</div>
                          <div className="text-gray-400 font-mono text-[10px] mt-1">Mantra / Morpho L1 STQC</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Instant Voice Alert</div>
                          <div className="font-bold text-cyan-300">4G Smart Soundbox</div>
                          <div className="text-emerald-400 font-mono text-[10px] mt-1">Hindi, Tamil, Telugu, Bangla + 10</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Thermal Print Slip</div>
                          <div className="font-bold text-amber-300">ESC/POS 58mm / 80mm</div>
                          <div className="text-cyan-400 font-mono text-[10px] mt-1">NPCI RRN & Bank Ref Code</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Bank Commission Ledger updated in real-time with instant wallet settlement.</span>
                        <button
                          onClick={() => onOpenWorkspace("digipay")}
                          className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40 text-xs flex items-center gap-1"
                        >
                          <span>Open ePOGpay CSP Desk</span>
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "pg_suite" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CreditCard size={18} className="text-emerald-400" />
                          <span className="text-sm font-bold text-white">Payment Gateway Integration & Setup Suite</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          8 Gateway APIs • Sandbox & Live
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">Active Gateways</div>
                          <div className="font-bold text-cyan-300 text-xs mt-1">Razorpay & PhonePe</div>
                          <div className="text-[10px] text-gray-500 font-mono">Paytm • Cashfree • UPI</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">NPCI MDR Fee</div>
                          <div className="font-bold text-emerald-300 text-xs mt-1">0% Zero MDR</div>
                          <div className="text-[10px] text-gray-500 font-mono">RuPay & UPI Free</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">Soundbox Voice</div>
                          <div className="font-bold text-purple-300 text-xs mt-1">12+ Languages</div>
                          <div className="text-[10px] text-gray-500 font-mono">Instant Voice Audio</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">Webhook Relay</div>
                          <div className="font-bold text-amber-300 text-xs mt-1">HMAC SHA-256</div>
                          <div className="text-[10px] text-gray-500 font-mono">42ms Latency</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Configure API keys, test checkout simulation, and view webhook events.</span>
                        <button
                          onClick={() => onOpenWorkspace("payment_gateway")}
                          className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40 text-xs flex items-center gap-1"
                        >
                          <span>Open Gateway Suite</span>
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "qr_kiosk" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <QrCode size={18} className="text-indigo-400" />
                          <span className="text-sm font-bold text-white">ePOG QR-Print (epog.print SaaS) Kiosk</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                          Zero-App Mobile Kiosk
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">1. Citizen Scans QR</div>
                          <div className="font-mono text-cyan-300 text-xs mt-1 font-bold">epog.print/kiosk/992</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">2. Upload & Configure</div>
                          <div className="font-mono text-emerald-300 text-xs mt-1 font-bold">PDF, Photo, Xerox, PVC</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554] text-center">
                          <div className="text-gray-400 text-[10px]">3. Instant Shop Printout</div>
                          <div className="font-mono text-amber-300 text-xs mt-1 font-bold">0.2s Spool to Tray 1</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">15-minute hyper-local delivery or express self-pickup.</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onOpenWorkspace("demo_station")}
                            className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40 text-xs flex items-center gap-1"
                          >
                            <span>Open Demo Station</span>
                            <ExternalLink size={12} />
                          </button>
                          <button
                            onClick={() => onOpenWorkspace("epog_qrprint")}
                            className="px-3 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 font-bold border border-indigo-500/40 text-xs flex items-center gap-1"
                          >
                            <span>Open ePOG QR-Print Suite</span>
                            <ExternalLink size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "pvc_kyc" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={18} className="text-rose-400" />
                          <span className="text-sm font-bold text-white">Central & State KYC PVC Smart Card Desk</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40">
                          CR-80 Thermal UV Dye-Sublimation
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Supported Cards</div>
                          <div className="font-bold text-rose-300">Aadhaar, PAN, Voter, DL, Ayushman</div>
                          <div className="text-gray-400 font-mono text-[10px] mt-1">Edge-to-Edge CR-80 High Gloss</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Biometric Auth</div>
                          <div className="font-bold text-cyan-300">UIDAI L1 RD Service 2.0</div>
                          <div className="text-emerald-400 font-mono text-[10px] mt-1">FMR/FIR Biometric Token Pass</div>
                        </div>
                        <div className="bg-[#080d2b] p-2.5 rounded-lg border border-[#1b2554]">
                          <div className="text-gray-400 text-[10px]">Shredder Audit</div>
                          <div className="font-bold text-amber-300">DoD 5220.22-M 7-Pass Wipe</div>
                          <div className="text-cyan-400 font-mono text-[10px] mt-1">Zero citizen data stored locally</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Direct integration with Magicard, Evolis, Zebra & Hiti PVC Card Printers.</span>
                        <button
                          onClick={() => onOpenWorkspace("kyc_hub")}
                          className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold border border-rose-500/40 text-xs flex items-center gap-1"
                        >
                          <span>Open KYC PVC Desk</span>
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "logo_branding" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Sparkles size={18} className="text-amber-400" />
                          <span className="text-sm font-bold text-white">ePOG 3D Logo Studio & Artistic Font Engine</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                          OCTANE 3D + DYNAMIC CHROMA
                        </span>
                      </div>

                      {/* Side-by-side Dual Presentation: Octane 3D Render & Interactive Font Wordmark */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        {/* Box 1: Photorealistic 3D Embossed Render */}
                        <div className="p-3 bg-[#060a1f] border border-[#1e2a5a] rounded-2xl flex flex-col items-center justify-center text-center space-y-2 group">
                          <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest font-bold">
                            Photorealistic 3D Octane Render
                          </span>
                          <div className="rounded-xl overflow-hidden border border-cyan-500/30 p-2 bg-white shadow-lg w-full flex items-center justify-center">
                            <img
                              src="/assets/aistudio/file_00000000cd8081fda8ffa30fb0bb348b_50666766.png"
                              alt="ePOG Print on Go Logo"
                              className="w-full h-auto max-h-36 object-contain rounded-lg"
                            />
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono">
                            Thick Sharp 3D Extrusion • Chromatic Refraction
                          </span>
                        </div>

                        {/* Box 2: Unique Artistic Font Vector Typography */}
                        <div className="p-3 bg-[#060a1f] border border-[#1e2a5a] rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
                          <span className="text-[10px] font-mono text-emerald-300 uppercase tracking-widest font-bold">
                            Unique Artistic Font Vector Engine
                          </span>
                          <div className="py-2 scale-90 sm:scale-100 transition-transform">
                            <EPOGLogo
                              size="lg"
                              showTagline={true}
                              interactiveFontSwitch={true}
                            />
                          </div>
                          <span className="text-[10px] text-gray-400 font-mono">
                            Click Font Pills Above To Test Styles Live
                          </span>
                        </div>
                      </div>

                      {/* Color Palette & Specular Specs Bar */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono pt-2 border-t border-[#182352]">
                        <div className="bg-[#070c26] p-2 rounded-lg border border-emerald-500/30 text-emerald-300">
                          <strong className="block text-white">Letter 'e'</strong>
                          Mint & Cyan Crystal
                        </div>
                        <div className="bg-[#070c26] p-2 rounded-lg border border-blue-500/30 text-cyan-300">
                          <strong className="block text-white">Letter 'P'</strong>
                          Sapphire Diamond Cut
                        </div>
                        <div className="bg-[#070c26] p-2 rounded-lg border border-pink-500/30 text-pink-300">
                          <strong className="block text-white">Letter 'O'</strong>
                          Hot Magenta Prism Ring
                        </div>
                        <div className="bg-[#070c26] p-2 rounded-lg border border-amber-500/30 text-amber-300">
                          <strong className="block text-white">Letter 'G'</strong>
                          Molten Solar Gold Crest
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Fully customizable in Platform Settings Hub.</span>
                        <button
                          onClick={() => onOpenWorkspace("settings")}
                          className="px-3 py-1 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1 shadow-md"
                        >
                          <span>Open Logo Settings</span>
                          <ExternalLink size={12} />
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "vehicle_qr" && (
                    <div className="bg-[#0b1238] border border-[#23316e] rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Car size={18} className="text-amber-400" />
                          <span className="text-sm font-bold text-white">Vehicle Parked Owner Finding QR Printout Studio</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                          WEATHERPROOF VINYL • 80MM POS • CR80 PVC
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 bg-[#080d26] border border-amber-500/40 rounded-xl space-y-1">
                          <div className="font-bold text-amber-300 flex items-center gap-1.5">
                            <Car size={14} /> Windshield Decal (3.5x3.5")
                          </div>
                          <p className="text-[11px] text-gray-300">
                            High-visibility hazard yellow / police blue glossy sticker with Indian license plate format and scannable emergency QR.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-cyan-500/40 rounded-xl space-y-1">
                          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                            <Printer size={14} /> 80mm POS Thermal Slip
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Instant 2-second monochrome receipt printout for society visitor parking, mall valet, and event parking lots.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-emerald-500/40 rounded-xl space-y-1">
                          <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                            <Smartphone size={14} /> Mobile Scan Simulation
                          </div>
                          <p className="text-[11px] text-gray-300">
                            One-tap WhatsApp & phone dial bridge with quick issue reports (blocking driveway, headlights on, towing alert).
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Ready for counter print, RAW 9100 spooling, or PNG vector cutting.</span>
                        <button
                          onClick={() => onOpenWorkspace("vehicle_parking_qr")}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 active:scale-95"
                        >
                          <Car size={14} />
                          <span>Launch Vehicle QR Studio</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "quantum_physics" && (
                    <div className="bg-[#0b1238] border border-purple-500/40 rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Atom size={18} className="text-purple-400 animate-spin" />
                          <span className="text-sm font-bold text-white">Quantum Physics Computing Workbench</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold">
                          STATEVECTOR • 3D BLOCH • BB84 QKD
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 bg-[#080d26] border border-purple-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-purple-300 flex items-center gap-1.5">
                            <Atom size={14} /> 3D Bloch Sphere
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Geometrical visualization of single-qubit states on the unit sphere with live θ and φ angle manipulation and Pauli projection.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-indigo-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-indigo-300 flex items-center gap-1.5">
                            <Sliders size={14} /> Visual Circuit Composer
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Multi-qubit gate drag-and-drop circuit with Hadamard, Pauli-X/Y/Z, Phase, CNOT, CZ, and unitary matrix engine.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-pink-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-pink-300 flex items-center gap-1.5">
                            <ShieldCheck size={14} /> BB84 QKD Cryptography
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Interactive quantum key distribution protocol simulation with Alice polarization bases, eavesdropper Eve detection, and Bob key reconciliation.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Real unitary matrices, Bell state EPR pairs, Grover unstructured search.</span>
                        <button
                          onClick={() => onOpenWorkspace("quantum_computing")}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-purple-500/20 active:scale-95"
                        >
                          <Atom size={14} />
                          <span>Launch Quantum Studio</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "suvidha_kendra" && (
                    <div className="bg-[#0b1238] border border-emerald-500/40 rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Landmark size={18} className="text-emerald-400" />
                          <span className="text-sm font-bold text-white">Digital Suvidha Kendra & GST Network Hub</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                          GSTN • POPCORN INFOTECH • DIGIPAY STANDARD
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 bg-[#080d26] border border-emerald-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                            <FileText size={14} /> GST Registration & Return
                          </div>
                          <p className="text-[11px] text-gray-300">
                            New GSTIN registration, GSTR-1 & GSTR-3B filings, LUT filing, and GST revocation with real fee calculations.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-cyan-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                            <Landmark size={14} /> Direct Taxes & Corporate
                          </div>
                          <p className="text-[11px] text-gray-300">
                            ITR-1/2/4 e-Filing, instant UTIITSL/NSDL PAN generation, MSME Udyam registration & FSSAI food safety licenses.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-amber-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-amber-300 flex items-center gap-1.5">
                            <CreditCard size={14} /> Banking, BBPS & DMT
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Domestic Money Transfer 24x7 IMPS, Bharat BillPay electricity/water/gas utilities, and IRCTC rail ticketing.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Includes 30+ citizen service workflows with thermal acknowledgment receipts.</span>
                        <button
                          onClick={() => onOpenWorkspace("suvidha_kendra")}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95"
                        >
                          <Landmark size={14} />
                          <span>Launch Suvidha Kendra Desk</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === "partner_installer" && (
                    <div className="bg-[#0b1238] border border-cyan-500/40 rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Boxes size={18} className="text-cyan-400" />
                          <span className="text-sm font-bold text-white">Partner Self-Installation & Onboarding Provisioning Engine</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                          ZERO-TOUCH SETUP • WINDOWS / LINUX / ANDROID POS
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 bg-[#080d26] border border-cyan-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                            <Monitor size={14} /> 1-Click Windows & PowerShell
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Unattended PowerShell scripts opening ports 9100, 11100, 8080 and registering background Windows Service spoolers.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-violet-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-violet-300 flex items-center gap-1.5">
                            <Fingerprint size={14} /> STQC L1 Biometric RD Suite
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Pre-bundled Mantra MFS100/110, Morpho MSO1300 E3, Startek FM220 client drivers with live diagnostic capture test.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-amber-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-amber-300 flex items-center gap-1.5">
                            <Award size={14} /> Storefront Collateral & License
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Gold-embossed Store Authorization Certificate, 6x3 ft flex banner blueprints, and A4 laminated public rate cards.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Deploy hardware drivers and mTLS credentials in under 3 minutes.</span>
                        <button
                          onClick={() => onOpenWorkspace("partner_installer")}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 active:scale-95"
                        >
                          <Boxes size={14} />
                          <span>Launch Partner Self-Installation</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* PREVIEW: ThePrintingHub Commercial Web-to-Print OS */}
                  {activePreviewTab === "printing_hub" && (
                    <div className="bg-[#0b1238] border border-cyan-500/40 rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <Printer size={18} className="text-cyan-400" />
                          <span className="text-sm font-bold text-white">ePOG MerchPOD, ePOG PrepressPDF, ePOG AutoKiosk &amp; ePOG Hub Commercial Web-to-Print OS</span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                          24" DTF GANG ROLLS • EPOG PDF CTP • 24/7 KIOSKS • EPOG HUB 40+ HUBS • ZERO DROPSHIP
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                        <div className="p-3 bg-[#080d26] border border-orange-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-orange-400 flex items-center gap-1.5">
                            <Zap size={14} /> ePOG MerchPOD 24" DTF Roll
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Direct-to-Film textile gang rolls with white choke underbase &amp; TPU powder cure (160°C press), plus UV DTF 3D tactile varnish decals.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-blue-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-blue-300 flex items-center gap-1.5">
                            <FileCheck size={14} /> ePOG PrepressPDF Client-Side CTP
                          </div>
                          <p className="text-[11px] text-gray-300">
                            100% in-browser private PDF saddle-stitch booklet imposition, 3mm bleeds, printer crop marks, and 300 DPI image resampling.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-cyan-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                            <Sliders size={14} /> ePOG AutoKiosk 24/7 Kiosks (&lt;60s)
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Patented automated self-service kiosks with smart slot-sorting, servo-locked privacy bays, UPI QR payment, and auto-purge file security.
                          </p>
                        </div>

                        <div className="p-3 bg-[#080d26] border border-amber-500/30 rounded-xl space-y-1">
                          <div className="font-bold text-amber-300 flex items-center gap-1.5">
                            <BookOpen size={14} /> ePOG Hub &amp; ePOG EduPrint Hubs
                          </div>
                          <p className="text-[11px] text-gray-300">
                            Gold foil thesis binding, corporate hampers, acrylic fine art, "Hire a Designer (₹299)", and ePOG EduPrint educational printables.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#1b2554] text-xs">
                        <span className="text-gray-400 text-[11px]">Integrated with in-house Canon imagePRESS C810 digital press, Duplo auto slitter, DTF curing shakers, ePOG AutoKiosk kiosks, and ePOG Hub hubs.</span>
                        <button
                          onClick={() => onOpenWorkspace("printing_hub")}
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 active:scale-95"
                        >
                          <Printer size={14} />
                          <span>Launch Unified Web-to-Print OS</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Viewport 2: MOBILE SMARTPHONE FRAME */}
            {deviceViewport === "mobile" && (
              <div className="w-[360px] min-h-[600px] bg-[#070b22] border-4 border-[#252f5e] rounded-[36px] shadow-2xl overflow-hidden flex flex-col transition-all">
                {/* Mobile Top Dynamic Island & Status Bar */}
                <div className="bg-[#050716] px-5 py-2.5 flex items-center justify-between border-b border-[#1b2349] text-[11px] text-gray-400">
                  <span className="font-mono text-white font-bold">9:41 AM</span>
                  <div className="w-20 h-4 bg-black rounded-full mx-auto" />
                  <span className="text-[10px] text-emerald-400 font-bold">5G • ePOG</span>
                </div>

                {/* Mobile Simulated Web URL Bar */}
                <div className="bg-[#0c1236] px-3 py-1.5 border-b border-[#1c2756] flex items-center gap-2 text-[10px] text-cyan-300 font-mono">
                  <ShieldCheck size={12} className="text-emerald-400" />
                  <span className="truncate">epog.in/kiosk/store-9912</span>
                </div>

                {/* Mobile Viewport Body */}
                <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-gradient-to-b from-[#090e2b] to-[#040718]">
                  <div className="text-center py-2">
                    <EPOGLogo size="sm" showTagline={false} />
                    <div className="text-xs font-black text-white mt-1">ePOG Citizen Mobile Portal</div>
                    <div className="text-[10px] text-cyan-400">Tap service to upload or book delivery</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => onOpenWorkspace("epog_qrprint")}
                      className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-left hover:scale-105 transition-all"
                    >
                      <QrCode size={18} className="text-cyan-300 mb-1" />
                      <div className="font-bold text-white">ePOG QR-Print</div>
                      <div className="text-[10px] text-gray-400">Upload PDF Now</div>
                    </button>

                    <button
                      onClick={() => onOpenWorkspace("govt_schemes")}
                      className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-left hover:scale-105 transition-all"
                    >
                      <Landmark size={18} className="text-amber-300 mb-1" />
                      <div className="font-bold text-white">36 States Schemes</div>
                      <div className="text-[10px] text-gray-400">DBT Subsidy Desk</div>
                    </button>

                    <button
                      onClick={() => onOpenWorkspace("kyc_hub")}
                      className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-left hover:scale-105 transition-all"
                    >
                      <CheckCircle2 size={18} className="text-rose-300 mb-1" />
                      <div className="font-bold text-white">PVC Smart Card</div>
                      <div className="text-[10px] text-gray-400">Aadhaar & PAN</div>
                    </button>

                    <button
                      onClick={() => onOpenWorkspace("digipay")}
                      className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-left hover:scale-105 transition-all"
                    >
                      <CreditCard size={18} className="text-emerald-300 mb-1" />
                      <div className="font-bold text-white">ePOGpay CSP</div>
                      <div className="text-[10px] text-gray-400">AePS Cashout</div>
                    </button>
                  </div>

                  <div className="bg-[#0f173d] p-3 rounded-xl border border-[#232f63] text-center space-y-1">
                    <div className="text-[11px] font-bold text-white">⚡ 15-Minute Hyper-Local Delivery</div>
                    <div className="text-[10px] text-gray-400">Prints dispatched in tamper-evident waterproof pouches</div>
                    <button
                      onClick={() => onOpenWorkspace("customer")}
                      className="w-full mt-2 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs"
                    >
                      Track Order & Spool
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Viewport 3: CITIZEN TOUCH KIOSK FRAME */}
            {deviceViewport === "kiosk" && (
              <div className="w-[480px] min-h-[580px] bg-[#090d29] border-8 border-[#323d70] rounded-[28px] shadow-2xl overflow-hidden flex flex-col transition-all">
                {/* Kiosk Top Camera & Barcode Slot */}
                <div className="bg-[#050716] px-5 py-2 flex items-center justify-between border-b border-[#1b2349] text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="font-mono text-cyan-300 font-bold">TOUCH KIOSK TERMINAL #04</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
                    PAPER FEED READY
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-radial from-[#10173e] to-[#070b22]">
                  <div className="text-center space-y-2">
                    <EPOGLogo size="md" showTagline={false} />
                    <h3 className="text-lg font-black text-white">Welcome to ePOG Express Kiosk</h3>
                    <p className="text-xs text-cyan-300">Tap screen to print documents or apply for government welfare schemes</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 my-4">
                    <div
                      onClick={() => onOpenWorkspace("epog_qrprint")}
                      className="bg-[#0e1642] border-2 border-cyan-400 p-4 rounded-2xl text-center cursor-pointer hover:bg-cyan-500/20 transition-all flex flex-col items-center justify-center gap-2 shadow-lg"
                    >
                      <QrCode size={32} className="text-cyan-300" />
                      <div className="font-black text-white text-sm">Scan QR & Print</div>
                      <div className="text-[10px] text-gray-300">From Mobile (No App Needed)</div>
                    </div>

                    <div
                      onClick={() => onOpenWorkspace("govt_schemes")}
                      className="bg-[#0e1642] border-2 border-amber-400 p-4 rounded-2xl text-center cursor-pointer hover:bg-amber-500/20 transition-all flex flex-col items-center justify-center gap-2 shadow-lg"
                    >
                      <Landmark size={32} className="text-amber-300" />
                      <div className="font-black text-white text-sm">36 States Schemes</div>
                      <div className="text-[10px] text-gray-300">Online Application & DBT</div>
                    </div>
                  </div>

                  {/* Kiosk Bottom Thermal Paper Eject Slot Simulation */}
                  <div className="bg-[#050716] p-3 rounded-xl border border-[#1b2554] flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400 text-[11px]">Thermal Paper Dispenser Tray</span>
                    <button
                      onClick={() => {
                        if (onTriggerTestPrint) onTriggerTestPrint();
                        triggerNotice("🖨️ Kiosk Receipt Spooled: 80mm Thermal Slip Dispatched!");
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs hover:brightness-110 active:scale-95"
                    >
                      Dispense Receipt Slip
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Viewport 4: PRINTOUT & PVC CARD SIMULATION */}
            {deviceViewport === "printout" && (
              <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-5 items-center justify-center py-4">
                {/* 1. Photorealistic A4 Bond Paper Document Preview */}
                <div className="w-[260px] h-[360px] bg-white text-slate-900 rounded-lg shadow-2xl p-4 flex flex-col justify-between border border-gray-300 relative overflow-hidden group hover:scale-105 transition-all">
                  {/* Watermark */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 font-black text-4xl -rotate-45 font-mono">
                    ePOG CERTIFIED
                  </div>

                  <div>
                    <div className="flex items-center justify-between border-b pb-2">
                      <div className="text-[10px] font-black uppercase text-slate-900">
                        GOVERNMENT WELFARE SANCTION ORDER
                      </div>
                      <div className="text-[8px] font-mono text-gray-500">STQC-2026-IN</div>
                    </div>
                    <div className="mt-2 text-[9px] space-y-1 font-serif">
                      <div className="font-bold text-indigo-900">Direct Benefit Transfer (DBT) Approval</div>
                      <div className="text-gray-600">Beneficiary: Smt. Sunita Devi</div>
                      <div className="text-gray-600">Aadhaar: XXXX-XXXX-4912</div>
                      <div className="text-gray-600">Sanction Amount: ₹2,000 / Tranche</div>
                      <div className="text-gray-600">PFMS Ref: PFMS-2026-991204</div>
                    </div>
                  </div>

                  <div className="border-t pt-2 flex items-center justify-between text-[8px] font-mono">
                    <div>
                      <div className="text-emerald-700 font-bold">DSC SIGNED 🟢</div>
                      <div className="text-gray-500">Tehsildar Class-3</div>
                    </div>
                    <div className="w-9 h-9 border border-gray-300 p-0.5 rounded flex items-center justify-center bg-gray-50">
                      <QrCode size={28} className="text-slate-800" />
                    </div>
                  </div>
                </div>

                {/* 2. Photorealistic CR-80 PVC Smart Card Preview */}
                <div className="w-[300px] h-[190px] rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-700 to-indigo-900 text-white p-3.5 shadow-2xl flex flex-col justify-between border border-cyan-300/40 relative overflow-hidden group hover:scale-105 transition-all">
                  {/* Holographic Sheen */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-black tracking-wider uppercase">CENTRAL KYC PVC SMART CARD</div>
                      <div className="text-[8px] font-mono text-cyan-200">UIDAI & NPCI STQC APPROVED</div>
                    </div>
                    <div className="w-7 h-5 rounded bg-amber-400/80 border border-amber-300 flex items-center justify-center text-[7px] font-mono text-amber-950 font-black">
                      CHIP
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-12 h-14 rounded-lg bg-slate-900/40 border border-white/20 flex items-center justify-center text-xs font-bold">
                      PHOTO
                    </div>
                    <div className="space-y-0.5 text-[9px] font-mono">
                      <div className="font-bold text-white">RAJESH KUMAR SHARMA</div>
                      <div className="text-cyan-200">DOB: 14/08/1988</div>
                      <div className="text-cyan-100 font-bold tracking-wider">XXXX XXXX 8831</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[8px] font-mono border-t border-white/20 pt-1.5">
                    <span className="text-emerald-300 font-bold">L1 RD VERIFIED 🟢</span>
                    <span className="text-cyan-200">ePOG HIGH GLOSS CR-80</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Footer inside Preview Panel */}
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs pt-2 border-t border-[#1b2554]">
            <div className="flex items-center gap-2 text-gray-400 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Preview Mode: <strong className="text-white capitalize">{deviceViewport}</strong></span>
              <span className="text-gray-600">•</span>
              <span>Active Preview Module: <strong className="text-cyan-300">{previewModules.find(m => m.key === activePreviewTab)?.label}</strong></span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const targetRole = previewModules.find(m => m.key === activePreviewTab)?.roleKey || activeRole;
                  onOpenWorkspace(targetRole);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-cyan-500/20 active:scale-95 transition-all"
              >
                <span>Launch {previewModules.find(m => m.key === activePreviewTab)?.label} in Full Workspace</span>
                <Maximize2 size={13} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
