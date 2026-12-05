import React, { useState, useMemo } from "react";
import {
  Cpu, Landmark, Globe, Database, FileText, QrCode, ShoppingCart, Shirt,
  CreditCard, Store, Monitor, ShieldCheck, Search, Sparkles, ArrowRight,
  ExternalLink, CheckCircle2, ChevronRight, Layers, Zap, Play, Eye,
  LayoutGrid, Grid, ArrowUpRight, Volume2, Printer, Fingerprint, Camera,
  RefreshCw, Sliders, X, Wifi, Server, Activity, BarChart3, Lock, Check,
  IndianRupee, Download, Upload, Copy, Share2, HelpCircle, Settings, Save, Key, ClipboardCheck, Car, Smartphone, Atom, Boxes,
  MapPin, BookOpen, Hash, FileCheck, Stamp
} from "lucide-react";
import { playIndianLanguageVoiceAnnouncement, getTranslation } from "../data/languages";

export type ModuleCategory = "all" | "saas" | "gov" | "customer" | "fintech" | "ops";
export type TileViewMode = "grid_3d" | "icon_matrix" | "full_gui_dashboard";

export interface ModuleTile {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  iconBg: string;
  borderColor: string;
  glowColor: string;
  badge: string;
  category: "saas" | "gov" | "customer" | "fintech" | "ops";
  stats: string;
  actionText: string;
  highlights: string[];
  systemStatus: {
    state: "online" | "ready" | "busy" | "syncing";
    label: string;
    ping: string;
    subtext: string;
  };
  guiMetrics: {
    metric1: { label: string; value: string };
    metric2: { label: string; value: string };
  };
  quickActions: Array<{
    id: string;
    label: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    accent: string;
  }>;
}

export const MODULE_TILES: ModuleTile[] = [
  {
    key: "estamp_govt",
    title: "ePOG e-Stamp & Government Business",
    subtitle: "Central Record Keeping Agency (CRA) • Online Verification • e-Court Fees • SRO Deeds",
    description: "Official non-judicial e-Stamping and citizen e-governance desk: generate authentic 20-digit UIN stamp certificates with green guilloche border, online verification, e-Court fee receipts, SRO property e-registration appointments, and ACC counter float management.",
    icon: Stamp,
    iconBg: "from-emerald-500 via-teal-500 to-cyan-600",
    borderColor: "border-emerald-500/50 hover:border-emerald-400",
    glowColor: "shadow-emerald-500/20",
    badge: "CRA e-STAMPING & e-COURT",
    category: "gov",
    stats: "22 States Online • 20-Digit UIN • SRO Token",
    actionText: "Launch e-Stamp & Govt Desk",
    highlights: ["Non-Judicial Stamp Certificates", "Online UIN Authenticity Check", "e-Court Fee & Bar Welfare", "ACC Counter Float & Ledger"],
    systemStatus: {
      state: "online",
      label: "C-SDAS CRA GATEWAY READY",
      ping: "All 22 States Online",
      subtext: "Treasury reconciliation & HSM signer active",
    },
    guiMetrics: {
      metric1: { label: "Stamp Types", value: "8 Standard Articles" },
      metric2: { label: "Verification", value: "Instant 24x7 CRA" },
    },
    quickActions: [
      { id: "issue_stamp", label: "Issue e-Stamp", icon: Stamp, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
      { id: "verify_stamp", label: "Verify UIN", icon: Search, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "demo_station",
    title: "ePOG Instant Cloud Print Demo Station",
    subtitle: "QR Pairing • Smart Color Split • Walk-Up PIN Release • Live Tray Telemetry",
    description: "Self-service smart print station modeled on instant zero-app kiosk workflows: scan QR or upload PDF/DOCX/image, auto-detect B&W vs Color per page, configure duplex/paper/finishing, pay via dynamic UPI QR, release with a 4-digit PIN, and auto-shred temp files after printing.",
    icon: QrCode,
    iconBg: "from-emerald-400 via-cyan-500 to-blue-600",
    borderColor: "border-emerald-500/50 hover:border-emerald-400",
    glowColor: "shadow-emerald-500/20",
    badge: "SELF-SERVICE CLOUD STATION",
    category: "customer",
    stats: "PIN Release • Smart Color • DoD Auto-Wipe",
    actionText: "Launch ePOG Demo Station",
    highlights: ["Zero-App QR Pairing", "Smart B&W / Color Page Split", "Touchscreen PIN Release", "Live Tray & Toner Telemetry"],
    systemStatus: {
      state: "online",
      label: "STATION READY",
      ping: "IPP / WSS Online",
      subtext: "A4 Plain, 100 GSM Bond & Glossy trays stocked",
    },
    guiMetrics: {
      metric1: { label: "Station Mode", value: "3-View Simulator" },
      metric2: { label: "Security Wipe", value: "DoD 5220.22-M" },
    },
    quickActions: [
      { id: "launch_station", label: "Customer Upload", icon: Upload, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
      { id: "pin_release", label: "PIN Release Screen", icon: Key, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "cache_memory",
    title: "Temporary File Cache & Minimal Print Log",
    subtitle: "Volatile Buffer (Images, Docs, PDFs) • Mobile, B/W or Colour & Paper Size Log",
    description: "Volatile RAM & CacheStorage buffer for temporarily holding images, documents, and PDFs until printed or TTL-expired. Logs strictly customer mobile number, number of B/W or colour prints taken, and paper size—never retaining document files.",
    icon: Database,
    iconBg: "from-sky-400 via-cyan-500 to-indigo-600",
    borderColor: "border-sky-500/50 hover:border-sky-400",
    glowColor: "shadow-sky-500/20",
    badge: "EPHEMERAL RAM & CACHE BUFFER",
    category: "ops",
    stats: "TTL Auto-Purge • Mobile + B/W / Colour + Size Log",
    actionText: "Open Temp Cache & Print Log",
    highlights: ["Temp Image / PDF / Doc Cache", "TTL Countdown & Zero-Wipe", "4-Field Minimal Print Log", "CSV Audit Export"],
    systemStatus: {
      state: "online",
      label: "CACHE BUFFER ACTIVE",
      ping: "RAM + CacheStorage",
      subtext: "Zero document retention enforced",
    },
    guiMetrics: {
      metric1: { label: "Cache Scope", value: "Image / PDF / Doc" },
      metric2: { label: "Logged Fields", value: "Mobile, B/W-Color, Size" },
    },
    quickActions: [
      { id: "open_cache", label: "Temp Cache", icon: Database, accent: "text-sky-300 bg-sky-500/10 hover:bg-sky-500/20" },
      { id: "open_log", label: "Print Log", icon: FileCheck, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
    ],
  },
  {
    key: "saas_hub",
    title: "Universal Hardware & SaaS Hub",
    subtitle: "Hardware Matrix & Commercial Engine",
    description: "Driverless printer matrix (HP, Canon, Epson, Xerox, Copiers), instant calibration test pages, tenant subscription QR, and commercial machine matrix.",
    icon: Cpu,
    iconBg: "from-cyan-500 via-blue-500 to-indigo-600",
    borderColor: "border-cyan-500/40 hover:border-cyan-400",
    glowColor: "shadow-cyan-500/10",
    badge: "12 MACHINE DRIVERS READY",
    category: "saas",
    stats: "12 Machines • 6 Plans • RAW 9100",
    actionText: "Open Hardware Hub",
    highlights: ["Universal Spooler", "Test Print", "Subscription QR", "Direct RAW Port"],
    systemStatus: {
      state: "online",
      label: "SPOOLER ONLINE",
      ping: "4ms latency",
      subtext: "HP, Canon, Epson auto-detected",
    },
    guiMetrics: {
      metric1: { label: "Connected Models", value: "12 Machines" },
      metric2: { label: "Spool Speed", value: "0.2s / Page" },
    },
    quickActions: [
      { id: "test_print", label: "Test Calibration", icon: Printer, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "hardware_specs", label: "Machine Matrix", icon: Sliders, accent: "text-blue-300 bg-blue-500/10 hover:bg-blue-500/20" },
    ],
  },
  {
    key: "epogkidz",
    title: "ePOGkidz Worksheet Generator Studio",
    subtitle: "Custom Tracing • Math Drills • Word Search • Mazes",
    description: "Instant kids learning worksheet generator: custom name handwriting tracing, math problem drills with answer keys, custom word search puzzles, mazes, and coloring activity sheets.",
    icon: BookOpen,
    iconBg: "from-amber-400 via-pink-500 to-cyan-500",
    borderColor: "border-pink-500/50 hover:border-pink-400",
    glowColor: "shadow-pink-500/20",
    badge: "EPOGKIDZ ACTIVITY ENGINE",
    category: "customer",
    stats: "Tracing • Math • Word Search • Mazes",
    actionText: "Launch ePOGkidz Studio",
    highlights: ["Handwriting Tracing", "Math Problem Generator", "Custom Word Puzzles", "1-Click A4 Print & Spool"],
    systemStatus: {
      state: "online",
      label: "GENERATOR READY",
      ping: "A4 / Letter Vector",
      subtext: "Answer key auto-generator active",
    },
    guiMetrics: {
      metric1: { label: "Activity Modes", value: "5 Generators" },
      metric2: { label: "Output Format", value: "Vector PDF / A4" },
    },
    quickActions: [
      { id: "tracing_gen", label: "Name Tracing", icon: BookOpen, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
      { id: "math_gen", label: "Math Drills", icon: Hash, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "printing_hub",
    title: "ePOG Hub, ePOG MerchPOD, ePOG PrepressPDF & ePOG AutoKiosk Web-to-Print OS",
    subtitle: "24\" DTF Gang Rolls • ePOG PrepressPDF Prepress • ePOG AutoKiosk Kiosks • ePOG Hub 40+ Hubs",
    description: "Complete commercial print OS: ePOG MerchPOD 24\" DTF & UV DTF gang sheets with white choke underbase; ePOG PrepressPDF 100% in-browser prepress PDF booklet imposition & 3mm bleeds; ePOG AutoKiosk patented 24/7 automated kiosks; ePOG EduPrint educational printables; ePOG Express 40+ retail hubs; and 100% on-spot in-house production.",
    icon: Printer,
    iconBg: "from-cyan-500 via-blue-600 to-indigo-700",
    borderColor: "border-cyan-500/50 hover:border-cyan-400",
    glowColor: "shadow-cyan-500/15",
    badge: "EPOG MERCHPOD • EPOG PDF • EPOG HUB",
    category: "saas",
    stats: "24\" DTF Gang Rolls • ePOG PrepressPDF • 24/7 Kiosks",
    actionText: "Launch Unified Web-to-Print OS",
    highlights: ["ePOG MerchPOD 24\" DTF", "ePOG PrepressPDF Prepress CTP", "ePOG AutoKiosk <60s Kiosks", "ePOG Hub 40+ Store Network"],
    systemStatus: {
      state: "online",
      label: "PRESS QUEUE LIVE",
      ping: "Canon C810 & Duplo Slitter",
      subtext: "ISO 12647-2 Color Calibrated",
    },
    guiMetrics: {
      metric1: { label: "Catalog Depth", value: "50+ Products (7 Sectors)" },
      metric2: { label: "Express SLA", value: "<60s Kiosk • Instant Press" },
    },
    quickActions: [
      { id: "store_locator", label: "ePOG Hub Stores (40+)", icon: MapPin, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "document_printing", label: "Thesis & Documents", icon: BookOpen, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
    ],
  },
  {
    key: "epog_press",
    title: "ePOG BrandPress • Commercial Print & Merch Suite",
    subtitle: "WYSIWYG Studio • Pre-Flight AI • B2B GST Invoicing • 19,000+ Pincodes",
    description: "Industry-standard ePOG BrandPress print-on-demand platform: interactive 2D/3D customizer for visiting cards, ceramic mugs, cotton polo t-shirts, executive letterheads, and stamps; Pre-Flight ISO 12647-2 bleed & CMYK inspector; and B2B GST tax invoice calculator with claimable Input Tax Credit (ITC).",
    icon: Sparkles,
    iconBg: "from-cyan-400 via-blue-600 to-emerald-500",
    borderColor: "border-cyan-400/50 hover:border-cyan-300",
    glowColor: "shadow-cyan-500/20",
    badge: "EPOG BRANDPRESS CLOUD PRINT ENGINE",
    category: "saas",
    stats: "350 GSM Cards • Mugs • Polos • B2B GST",
    actionText: "Launch ePOG BrandPress Studio",
    highlights: ["Interactive WYSIWYG Studio", "Pre-Flight 300+ DPI & Bleed AI", "B2B GST & ITC Invoicing", "Direct ePOG Kiosk Spooler"],
    systemStatus: {
      state: "online",
      label: "EPOG PRESS ONLINE",
      ping: "Fogra 39 CMYK",
      subtext: "100% Satisfaction Guarantee",
    },
    guiMetrics: {
      metric1: { label: "Catalog Breadth", value: "6 Major Sectors" },
      metric2: { label: "Bulk Tier Savings", value: "Up to 55% Off" },
    },
    quickActions: [
      { id: "visiting_cards", label: "Card Studio", icon: CreditCard, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "preflight_audit", label: "Pre-Flight AI", icon: FileCheck, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
    ],
  },
  {
    key: "quantum_computing",
    title: "Quantum Physics Computing Studio",
    subtitle: "Bloch Sphere • Multi-Qubit Visual Circuit • Grover & BB84",
    description: "Quantum statevector simulation engine with 3D Bloch sphere vector, multi-qubit visual circuit composer, unitary matrix transformations, Bell EPR entanglement, Grover search algorithm, and BB84 quantum cryptography protocol.",
    icon: Atom,
    iconBg: "from-purple-500 via-indigo-500 to-pink-600",
    borderColor: "border-purple-500/40 hover:border-purple-400",
    glowColor: "shadow-purple-500/10",
    badge: "STATEVECTOR & BLOCH 3D ENGINE",
    category: "saas",
    stats: "N-Qubit Matrix • BB84 QKD • Grover 2^n",
    actionText: "Launch Quantum Studio",
    highlights: ["Visual Circuit Composer", "3D Bloch Sphere", "Bell Entanglement", "BB84 Quantum Key Distribution"],
    systemStatus: {
      state: "online",
      label: "QUANTUM SIMULATOR ACTIVE",
      ping: "Complex Statevector Engine",
      subtext: "Hadamard, Pauli, CNOT, SWAP gates ready",
    },
    guiMetrics: {
      metric1: { label: "State Space", value: "2^N Superposition" },
      metric2: { label: "Fidelity", value: "100% Coherence" },
    },
    quickActions: [
      { id: "bloch_view", label: "Bloch Sphere", icon: Atom, accent: "text-purple-300 bg-purple-500/10 hover:bg-purple-500/20" },
      { id: "circuit_sim", label: "Circuit Engine", icon: Sliders, accent: "text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20" },
    ],
  },
  {
    key: "suvidha_kendra",
    title: "Digital Suvidha Kendra & GST Hub",
    subtitle: "Popcorn, Religare Digipay & GST Kendra Unified Suite",
    description: "Unified G2C citizen service center & tax platform: GST new registration & return filing, ITR filing, PAN UTIITSL/NSDL, MSME Udyam, FSSAI food license, BBPS bill payments, money transfer (DMT), and travel ticketing.",
    icon: Landmark,
    iconBg: "from-emerald-500 via-teal-500 to-cyan-600",
    borderColor: "border-emerald-500/40 hover:border-emerald-400",
    glowColor: "shadow-emerald-500/10",
    badge: "GSTN & SUVIDHA KENDRA STANDARD",
    category: "gov",
    stats: "30+ Services • Instant Ack • POS Thermal",
    actionText: "Launch Suvidha Kendra Hub",
    highlights: ["GST Registration & GSTR-1/3B", "ITR-1/2/4 Income Tax", "UTIITSL / NSDL PAN", "Udyam & FSSAI License"],
    systemStatus: {
      state: "online",
      label: "SUVIDHA SWITCH ONLINE",
      ping: "GSTN & BBPS Direct API",
      subtext: "G2C citizen services queue synchronized",
    },
    guiMetrics: {
      metric1: { label: "Catalog Count", value: "30+ Services" },
      metric2: { label: "Retail Margin", value: "₹200 - ₹1,500" },
    },
    quickActions: [
      { id: "gst_filing", label: "GST Services", icon: FileText, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
      { id: "pan_service", label: "PAN / ITR Desk", icon: Landmark, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "govt_schemes",
    title: "All States Govt Schemes & Compliance Desk",
    subtitle: "36 States & UTs • DBT Schemes • STQC & DSC",
    description: "Online citizen application for 36 state welfare schemes (Gruha Lakshmi, Ladki Bahin, Subhadra, Rythu Bharosa), Nodal Tehsildar Class-3 DSC approval & PFMS DBT clearing.",
    icon: Landmark,
    iconBg: "from-amber-500 via-orange-500 to-rose-600",
    borderColor: "border-amber-500/40 hover:border-amber-400",
    glowColor: "shadow-amber-500/10",
    badge: "36 STATES & UTs LIVE",
    category: "gov",
    stats: "36 States • ₹25k+ DBT • STQC",
    actionText: "Open Schemes Desk",
    highlights: ["Online Application", "DSC Token Sign", "PFMS Direct DBT", "Digital Sanction"],
    systemStatus: {
      state: "online",
      label: "36 STATES ACTIVE",
      ping: "12ms PFMS sync",
      subtext: "STQC audit passed • Class-3 DSC ready",
    },
    guiMetrics: {
      metric1: { label: "State Coverage", value: "36 States & UTs" },
      metric2: { label: "DBT Cleared", value: "₹2,48,500" },
    },
    quickActions: [
      { id: "apply_scheme", label: "Apply Scheme", icon: FileText, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
      { id: "dsc_nodal", label: "DSC Approval", icon: ShieldCheck, accent: "text-orange-300 bg-orange-500/10 hover:bg-orange-500/20" },
    ],
  },
  {
    key: "front_page_creator",
    title: "Tenant Front Page Creator",
    subtitle: "Kiosk & Storefront Landing Designer",
    description: "Custom digital storefront creator for retail DTP/Xerox partners with rich 3D shiny logo view, live pricing rate card, WhatsApp quick ordering & BharatQR POS.",
    icon: Globe,
    iconBg: "from-emerald-500 via-teal-500 to-cyan-600",
    borderColor: "border-emerald-500/40 hover:border-emerald-400",
    glowColor: "shadow-emerald-500/10",
    badge: "STOREFRONT BUILDER V2",
    category: "saas",
    stats: "Live URL • WhatsApp Ordering",
    actionText: "Launch Page Creator",
    highlights: ["Visual Kiosk", "Catalog Builder", "Store Standee", "3D Shiny Logo"],
    systemStatus: {
      state: "online",
      label: "HOSTING LIVE",
      ping: "CDN 99.98%",
      subtext: "WhatsApp ordering endpoint active",
    },
    guiMetrics: {
      metric1: { label: "Catalog Items", value: "15+ Services" },
      metric2: { label: "POS Engine", value: "BharatQR POS" },
    },
    quickActions: [
      { id: "preview_kiosk", label: "Kiosk View", icon: Globe, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
      { id: "standee_qr", label: "Standee Stand", icon: QrCode, accent: "text-teal-300 bg-teal-500/10 hover:bg-teal-500/20" },
    ],
  },
  {
    key: "spreadsheet_db",
    title: "Spreadsheet DBMS & RBAC Engine",
    subtitle: "Relational Ledger • Multi-Format • Roles",
    description: "Multi-data type relational database grid with Excel (.xls/XML), CSV, TSV & JSON download, multi-row bulk edit, smart file/clipboard upload ingestion & 5 SaaS RBAC credentials.",
    icon: Database,
    iconBg: "from-blue-600 via-indigo-600 to-violet-700",
    borderColor: "border-blue-500/40 hover:border-blue-400",
    glowColor: "shadow-blue-500/10",
    badge: "MULTI-FORMAT • RBAC LOCKED",
    category: "saas",
    stats: "4 Sheets • 5 RBAC Roles",
    actionText: "Access Database Grid",
    highlights: ["Excel Download", "Smart Upload", "Find & Replace", "5 RBAC Roles"],
    systemStatus: {
      state: "online",
      label: "DB ENGINE READY",
      ping: "0.1ms memory",
      subtext: "Multi-sheet relational grid locked",
    },
    guiMetrics: {
      metric1: { label: "Active Records", value: "1,420 Rows" },
      metric2: { label: "Export Formats", value: "Excel, CSV, JSON" },
    },
    quickActions: [
      { id: "export_excel", label: "Download Excel", icon: Download, accent: "text-blue-300 bg-blue-500/10 hover:bg-blue-500/20" },
      { id: "import_sheet", label: "Upload & Ingest", icon: Upload, accent: "text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20" },
    ],
  },
  {
    key: "filling_form",
    title: "Customer Smart Filling Form",
    subtitle: "Universal Multi-Type File Ingestion",
    description: "Intelligent print job intake form supporting Text notes, Images, Text+Image, PDF documents, Office docs (.docx, .xlsx, .pptx) and custom media specifications.",
    icon: FileText,
    iconBg: "from-teal-500 via-emerald-500 to-green-600",
    borderColor: "border-teal-500/40 hover:border-teal-400",
    glowColor: "shadow-teal-500/10",
    badge: "ALL FILE FORMATS ACCEPTED",
    category: "customer",
    stats: "6 Input Modes • Auto-Quote",
    actionText: "Open Customer Form",
    highlights: ["Drag & Drop", "Specs Picker", "Instant Cost Quote", "6 Format Types"],
    systemStatus: {
      state: "ready",
      label: "INTAKE STANDBY",
      ping: "Drag & drop ready",
      subtext: "Auto-quote engine active",
    },
    guiMetrics: {
      metric1: { label: "Input Modes", value: "6 File Types" },
      metric2: { label: "Base Rate", value: "₹2 / Page B/W" },
    },
    quickActions: [
      { id: "quick_quote", label: "Estimate Cost", icon: IndianRupee, accent: "text-teal-300 bg-teal-500/10 hover:bg-teal-500/20" },
      { id: "upload_spec", label: "File Intake", icon: Upload, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
    ],
  },
  {
    key: "epog_qrprint",
    title: "ePOG QR-Print Suite (epog.print)",
    subtitle: "Zero-App Mobile Scan-to-Print Engine",
    description: "Patented zero-app customer printing engine: customer scans counter QR, uploads files from phone browser, and spools instantly to shop queue with token.",
    icon: QrCode,
    iconBg: "from-pink-500 via-rose-500 to-red-600",
    borderColor: "border-pink-500/40 hover:border-pink-400",
    glowColor: "shadow-pink-500/10",
    badge: "ZERO-APP PRINTING V3",
    category: "customer",
    stats: "Instant Web Upload • Queue Token",
    actionText: "Launch ePOG QR-Print",
    highlights: ["No App Required", "Counter Standee", "Auto-Token SMS", "Live Spool"],
    systemStatus: {
      state: "online",
      label: "QR ROUTER ONLINE",
      ping: "0.4s web intake",
      subtext: "Counter token #TK-482 queued",
    },
    guiMetrics: {
      metric1: { label: "Customer Token", value: "#TK-482" },
      metric2: { label: "Latency", value: "0-App Browser" },
    },
    quickActions: [
      { id: "gen_standee", label: "Counter QR", icon: QrCode, accent: "text-pink-300 bg-pink-500/10 hover:bg-pink-500/20" },
      { id: "sim_spool", label: "Spool Token", icon: Zap, accent: "text-rose-300 bg-rose-500/10 hover:bg-rose-500/20" },
    ],
  },
  {
    key: "customer",
    title: "Customer App (15-Min Delivery)",
    subtitle: "Hyperlocal Print Commerce & Doorstep Express",
    description: "Dedicated customer application for 15-minute doorstep xerox delivery, live rider tracking, previous orders re-printing, and nearest print kiosk map locator.",
    icon: ShoppingCart,
    iconBg: "from-violet-500 via-purple-500 to-indigo-600",
    borderColor: "border-violet-500/40 hover:border-violet-400",
    glowColor: "shadow-violet-500/10",
    badge: "15-MIN EXPRESS DISPATCH",
    category: "customer",
    stats: "GPS Tracking • Live Cart",
    actionText: "Open Customer App",
    highlights: ["Doorstep Rider", "Counter Pickup", "Order History", "Nearest DTP Store"],
    systemStatus: {
      state: "online",
      label: "DISPATCH RUNNING",
      ping: "12-15 min ETA",
      subtext: "Rider Suresh assigned (1.2 km)",
    },
    guiMetrics: {
      metric1: { label: "Delivery ETA", value: "12-15 Mins" },
      metric2: { label: "Catalog Depth", value: "12 Categories" },
    },
    quickActions: [
      { id: "track_rider", label: "Track Rider", icon: ShoppingCart, accent: "text-violet-300 bg-violet-500/10 hover:bg-violet-500/20" },
      { id: "store_map", label: "Nearby Kiosks", icon: Globe, accent: "text-purple-300 bg-purple-500/10 hover:bg-purple-500/20" },
    ],
  },
  {
    key: "vehicle_parking_qr",
    title: "Vehicle Parked Owner Finding QR Printout",
    subtitle: "Emergency Parking Decal • Windshield & Dash Placard",
    description: "Retail DTP & Xerox printing studio for smart vehicle owner contact QR stickers. Instant WhatsApp / Direct Call alert when vehicle blocks gates, headlights left on, or accident emergencies with complete privacy protection.",
    icon: Car,
    iconBg: "from-amber-500 via-orange-500 to-rose-600",
    borderColor: "border-amber-500/40 hover:border-amber-400",
    glowColor: "shadow-amber-500/10",
    badge: "WEATHERPROOF VINYL & PVC CR80",
    category: "customer",
    stats: "All-India RTO • 6 Print Formats • Direct Spool",
    actionText: "Launch Vehicle QR Studio",
    highlights: ["Windshield Sticker", "Dashboard Placard", "CR80 PVC Card", "80mm Thermal Slip"],
    systemStatus: {
      state: "online",
      label: "QR ENGINE ACTIVE",
      ping: "High-Res Vector 480dpi",
      subtext: "Weatherproof vinyl cutting ready",
    },
    guiMetrics: {
      metric1: { label: "Formats Supported", value: "6 Formats" },
      metric2: { label: "Privacy Guard", value: "Direct & Proxy" },
    },
    quickActions: [
      { id: "veh_print", label: "Spool Sticker", icon: Printer, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
      { id: "veh_sim", label: "Scan Simulator", icon: Smartphone, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "kyc_hub",
    title: "Central & State KYC Desk",
    subtitle: "Govt Certificates & PVC Smart Card Printing",
    description: "Complete fulfillment suite for Jeevan Pramaan DLC, e-Aadhaar PVC smart cards, PAN, Ayushman PM-JAY, Driving License, Land RTC / 7-12 / Patta, and thermal receipts.",
    icon: Landmark,
    iconBg: "from-rose-500 via-red-500 to-amber-600",
    borderColor: "border-rose-500/40 hover:border-rose-400",
    glowColor: "shadow-rose-500/10",
    badge: "BIOMETRIC & DIGILOCKER LINKED",
    category: "gov",
    stats: "24 Services • CR80 PVC UV",
    actionText: "Open KYC Desk",
    highlights: ["Jeevan Pramaan", "CR80 PVC Cards", "Land Records", "Digilocker"],
    systemStatus: {
      state: "online",
      label: "UIDAI RD ONLINE",
      ping: "Biometric L1 ready",
      subtext: "24 Citizen Services configured",
    },
    guiMetrics: {
      metric1: { label: "Citizen Services", value: "24 Portals" },
      metric2: { label: "Smart Card Spec", value: "CR80 PVC UV" },
    },
    quickActions: [
      { id: "pvc_aadhaar", label: "e-Aadhaar PVC", icon: Printer, accent: "text-rose-300 bg-rose-500/10 hover:bg-rose-500/20" },
      { id: "jeevan_dlc", label: "Jeevan DLC", icon: Fingerprint, accent: "text-red-300 bg-red-500/10 hover:bg-red-500/20" },
    ],
  },
  {
    key: "digipay",
    title: "ePOGpay Banking & CSP Desk",
    subtitle: "Fintech • AePS • Micro-ATM • Soundbox",
    description: "Retail banking center featuring Aadhaar ATM cash withdrawal, Micro-ATM card swiping, 24x7 IMPS money transfer, Bluetooth thermal receipt printing & voice Soundbox.",
    icon: CreditCard,
    iconBg: "from-purple-600 via-indigo-600 to-blue-700",
    borderColor: "border-purple-500/40 hover:border-purple-400",
    glowColor: "shadow-purple-500/10",
    badge: "NPCI & RBI COMPLIANT CSP",
    category: "fintech",
    stats: "₹10,000 AePS Limit • Soundbox Alerts",
    actionText: "Launch ePOGpay Desk",
    highlights: ["Aadhaar ATM", "Micro-ATM POS", "Thermal Slips", "Voice Soundbox"],
    systemStatus: {
      state: "online",
      label: "NPCI SWITCH LIVE",
      ping: "24x7 IMPS live",
      subtext: "Wallet: ₹48,250.00 settled",
    },
    guiMetrics: {
      metric1: { label: "CSP Balance", value: "₹48,250.00" },
      metric2: { label: "AePS Limit", value: "₹10,000 / Txn" },
    },
    quickActions: [
      { id: "aeps_cash", label: "Aadhaar ATM", icon: Fingerprint, accent: "text-purple-300 bg-purple-500/10 hover:bg-purple-500/20" },
      { id: "soundbox_test", label: "Soundbox Voice", icon: Volume2, accent: "text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20" },
    ],
  },
  {
    key: "payment_gateway",
    title: "Payment Gateway Integration & Setup",
    subtitle: "8 Gateways • Sandbox & Production • Webhooks",
    description: "Enterprise payment suite: Razorpay, PhonePe PG, Paytm, Cashfree, Bharat Direct UPI, Pine Labs & Soundbox hardware with sandbox testing, webhook logs, and zero-MDR RuPay routing.",
    icon: CreditCard,
    iconBg: "from-emerald-500 via-teal-600 to-indigo-600",
    borderColor: "border-emerald-500/40 hover:border-emerald-400",
    glowColor: "shadow-emerald-500/10",
    badge: "8 GATEWAYS • LIVE SANDBOX",
    category: "fintech",
    stats: "Razorpay • PhonePe • Paytm • UPI",
    actionText: "Open Gateway Suite",
    highlights: ["8 Gateway APIs", "Live Sandbox", "Webhook Logs", "Soundbox Audio"],
    systemStatus: {
      state: "online",
      label: "PG SWITCH ACTIVE",
      ping: "42ms webhook",
      subtext: "Razorpay / PhonePe live sandbox connected",
    },
    guiMetrics: {
      metric1: { label: "Active Gateways", value: "8 Providers" },
      metric2: { label: "Zero MDR UPI", value: "0% Commission" },
    },
    quickActions: [
      { id: "config_keys", label: "API Keys", icon: Key, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
      { id: "test_sandbox", label: "Test Sandbox", icon: Play, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
    ],
  },
  {
    key: "partner",
    title: "Store Partner Portal (Counter POS)",
    subtitle: "Retail Billing • Shift Ledger • Inventory",
    description: "Unified store operator terminal: real-time incoming print orders, live paper & toner consumption tracking, counter cash drawer ledger & day-end closure audit.",
    icon: Store,
    iconBg: "from-amber-600 via-yellow-600 to-orange-600",
    borderColor: "border-amber-500/40 hover:border-amber-400",
    glowColor: "shadow-amber-500/10",
    badge: "MULTI-COUNTER TERMINAL",
    category: "ops",
    stats: "Live Spooler • Daily Ledger",
    actionText: "Access Counter POS",
    highlights: ["Live Order Queue", "Inventory Sync", "Cash Drawer", "Shift Audit"],
    systemStatus: {
      state: "online",
      label: "COUNTER POS ACTIVE",
      ping: "Drawer connected",
      subtext: "4 incoming print queue jobs",
    },
    guiMetrics: {
      metric1: { label: "Today's Drawer", value: "₹12,450.00" },
      metric2: { label: "A4 Stock", value: "14 Reams 75GSM" },
    },
    quickActions: [
      { id: "open_drawer", label: "Cash Drawer", icon: IndianRupee, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
      { id: "shift_report", label: "Daily Summary", icon: FileText, accent: "text-yellow-300 bg-yellow-500/10 hover:bg-yellow-500/20" },
    ],
  },
  {
    key: "partner_installer",
    title: "Partner Self-Installation Package",
    subtitle: "Zero-Touch Hardware Drivers, Daemons & mTLS Onboarding",
    description: "Self-extracting partner deployment suite: unattended PowerShell scripts, Linux kiosk daemons, Android POS APKs, thermal receipt printer spoolers (port 9100), UIDAI L1 biometric RD service drivers (port 11100), hardware binding vault, and printable store authorization certificates.",
    icon: Boxes,
    iconBg: "from-blue-600 via-indigo-600 to-cyan-500",
    borderColor: "border-blue-500/40 hover:border-cyan-400",
    glowColor: "shadow-cyan-500/10",
    badge: "ZERO-TOUCH ONBOARDING SUITE",
    category: "ops",
    stats: "Win/Linux/Android • 8 Peripherals • mTLS Vault",
    actionText: "Launch Self-Install Wizard",
    highlights: ["1-Click Windows Setup", "PowerShell & Linux Scripts", "Hardware Test Bench", "Store Authorization Certificate"],
    systemStatus: {
      state: "online",
      label: "INSTALLER ENGINE READY",
      ping: "All Daemons Active",
      subtext: "Auto-detects USB printers & RD services",
    },
    guiMetrics: {
      metric1: { label: "Setup Time", value: "< 3 Minutes" },
      metric2: { label: "Driver Matrix", value: "8 Hardware Types" },
    },
    quickActions: [
      { id: "download_installer", label: "Download Setup", icon: Download, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "test_bench", label: "Hardware Bench", icon: Printer, accent: "text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
    ],
  },
  {
    key: "agent",
    title: "Windows Shop PC Print Agent",
    subtitle: "Driverless Spooler Daemon & Hardware Bridge",
    description: "Lightweight background Windows/Linux daemon abstracting legacy manufacturer drivers, auto-discovering USB/Network printers and streaming RAW spool jobs directly.",
    icon: Monitor,
    iconBg: "from-slate-600 via-slate-700 to-zinc-800",
    borderColor: "border-slate-500/40 hover:border-slate-300",
    glowColor: "shadow-slate-500/10",
    badge: "PORT 9100 RAW SPOOLER",
    category: "ops",
    stats: "Auto-Discovery • Low Latency",
    actionText: "Inspect Agent Daemon",
    highlights: ["Driverless Engine", "Job Status Stream", "Offline Cache", "Port 9100"],
    systemStatus: {
      state: "online",
      label: "DAEMON LISTENING",
      ping: "12ms local bridge",
      subtext: "Port 9100 TCP raw socket ready",
    },
    guiMetrics: {
      metric1: { label: "Socket Port", value: "TCP: 9100 RAW" },
      metric2: { label: "Buffer State", value: "0 Dropped Jobs" },
    },
    quickActions: [
      { id: "ping_daemon", label: "Ping Daemon", icon: RefreshCw, accent: "text-slate-300 bg-slate-500/10 hover:bg-slate-500/20" },
      { id: "raw_spool", label: "RAW Socket", icon: Server, accent: "text-zinc-300 bg-zinc-500/10 hover:bg-zinc-500/20" },
    ],
  },
  {
    key: "admin",
    title: "SaaS Admin Engine & Security Audit",
    subtitle: "Platform Governance • DoD Sanitization Log",
    description: "Master administrative console for platform health monitoring, franchise tenant license management, DoD 5220.22-M data shredding audit trail and API security tokens.",
    icon: ShieldCheck,
    iconBg: "from-cyan-600 via-teal-600 to-emerald-700",
    borderColor: "border-cyan-500/40 hover:border-cyan-400",
    glowColor: "shadow-cyan-500/10",
    badge: "DoD 5220.22-M COMPLIANT",
    category: "ops",
    stats: "Security Logs • Tenant Keys",
    actionText: "Open Admin Console",
    highlights: ["DoD Data Shred", "Live Telemetry", "License Keys", "Audit Log"],
    systemStatus: {
      state: "online",
      label: "SECURITY LOCKED",
      ping: "DoD Sanitized",
      subtext: "124 temporary files wiped safely",
    },
    guiMetrics: {
      metric1: { label: "Sanitization", value: "DoD 5220.22-M" },
      metric2: { label: "Active Tenants", value: "18 Franchises" },
    },
    quickActions: [
      { id: "audit_wipe", label: "DoD Wipe Test", icon: ShieldCheck, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "tenant_keys", label: "Tenant Keys", icon: Lock, accent: "text-teal-300 bg-teal-500/10 hover:bg-teal-500/20" },
    ],
  },
  {
    key: "sop_monitor",
    title: "Standard Operating Procedure (SOP) & Live Audit Monitor",
    subtitle: "STQC BDCS-03 • 10 Standard Suites • Live Telemetry Radar",
    description: "Enterprise Standard Operating Procedure implementation engine: UIDAI L1 biometric protocol, RAW 9100 printer calibration, ePOGpay cash tally, DoD 5220.22-M shredding, 15-min delivery SLA, Govt welfare DBT, legal deeds, and live deviation sentinel.",
    icon: ClipboardCheck,
    iconBg: "from-blue-600 via-indigo-600 to-cyan-500",
    borderColor: "border-blue-500/40 hover:border-cyan-400",
    glowColor: "shadow-cyan-500/10",
    badge: "STQC BDCS-03 & ISO COMPLIANT",
    category: "ops",
    stats: "10 SOP Suites • 99.4% Compliance",
    actionText: "Open SOP System Monitor",
    highlights: ["Interactive Checklist", "Real-Time Telemetry", "Deviation CAPA Log", "Audit Certificate"],
    systemStatus: {
      state: "online",
      label: "SOP SENTINEL LIVE",
      ping: "0 Critical Deviations",
      subtext: "STQC & ISO 12647-2 compliance verified",
    },
    guiMetrics: {
      metric1: { label: "Compliance Health", value: "99.4% Certified" },
      metric2: { label: "Active Procedures", value: "10 SOP Suites" },
    },
    quickActions: [
      { id: "sop_check", label: "Run Checklist", icon: ClipboardCheck, accent: "text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20" },
      { id: "sop_telemetry", label: "Live Telemetry", icon: Activity, accent: "text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20" },
    ],
  },
  {
    key: "settings",
    title: "Platform & Standard Settings Desk",
    subtitle: "Enterprise OS Config • Spooler • KYC • POS",
    description: "Master system configuration console: Driverless RAW printer ports, STQC DoD 5220.22-M retention, ePOGpay CSP parameters, Soundbox voice volume, and theme font scaling.",
    icon: Settings,
    iconBg: "from-indigo-600 via-purple-600 to-pink-600",
    borderColor: "border-indigo-500/40 hover:border-indigo-400",
    glowColor: "shadow-indigo-500/10",
    badge: "SYSTEM CONFIG • PERSISTENT",
    category: "ops",
    stats: "7 Setting Suites • Local Storage",
    actionText: "Open Settings",
    highlights: ["Spooler Ports", "STQC Strict Mode", "Soundbox Volume", "Backup JSON"],
    systemStatus: {
      state: "online",
      label: "CONFIG SYNCED",
      ping: "Persistent storage",
      subtext: "Live browser localStorage synced",
    },
    guiMetrics: {
      metric1: { label: "Config Suites", value: "7 Modules" },
      metric2: { label: "Sync State", value: "Realtime Local" },
    },
    quickActions: [
      { id: "save_config", label: "Save Config", icon: Save, accent: "text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20" },
      { id: "export_settings", label: "Export JSON", icon: Download, accent: "text-purple-300 bg-purple-500/10 hover:bg-purple-500/20" },
    ],
  },
  {
    key: "merch_pod",
    title: "ePOG Merch POD Studio",
    subtitle: "Custom Merch • T-Shirts • Mugs • DTF Gangs",
    description: "Design and print custom apparel and merchandise. Upload designs, place on product mockups, and build DTF gang sheets for production.",
    icon: Shirt,
    iconBg: "from-orange-500 via-amber-500 to-red-600",
    borderColor: "border-orange-500/40 hover:border-orange-400",
    glowColor: "shadow-orange-500/10",
    badge: "MERCH PRINT-ON-DEMAND",
    category: "customer",
    stats: "Catalog • Designer • Gang Sheet",
    actionText: "Launch Merch Studio",
    highlights: ["Product Catalog", "Design Mockups", "DTF Gang Sheet Engine", "Instant Production"],
    systemStatus: {
      state: "online",
      label: "POD STUDIO ACTIVE",
      ping: "Design engine ready",
      subtext: "Mockups and DTF spooling operational",
    },
    guiMetrics: {
      metric1: { label: "Merch Types", value: "4 Product Sectors" },
      metric2: { label: "Design Modes", value: "Mockup + Gang Sheet" },
    },
    quickActions: [
      { id: "new_design", label: "Create Design", icon: Sparkles, accent: "text-orange-300 bg-orange-500/10 hover:bg-orange-500/20" },
      { id: "gang_spool", label: "DTF Spooler", icon: Printer, accent: "text-red-300 bg-red-500/10 hover:bg-red-500/20" },
    ],
  },
];

interface Props {
  activeRole: string;
  onSelectModule: (key: any) => void;
  onOpenModule?: (key: any) => void;
  currentLang?: string;
  onQuickAction?: (actionKey: string, payload?: any) => void;
  onTriggerTestPrint?: () => void;
  onTriggerCamera?: () => void;
  onTriggerBiometric?: () => void;
  onTriggerSoundbox?: () => void;
}

export const ModulesGridTiles: React.FC<Props> = ({
  activeRole,
  onSelectModule,
  onOpenModule,
  currentLang = "en",
  onQuickAction,
  onTriggerTestPrint,
  onTriggerCamera,
  onTriggerBiometric,
  onTriggerSoundbox,
}) => {
  const [filterCategory, setFilterCategory] = useState<ModuleCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<TileViewMode>("grid_3d");
  const [inspectorTile, setInspectorTile] = useState<ModuleTile | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quickNotification, setQuickNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setQuickNotification(msg);
    setTimeout(() => setQuickNotification(null), 3000);
  };

  const filteredTiles = useMemo(() => {
    return MODULE_TILES.filter((tile) => {
      if (filterCategory !== "all" && tile.category !== filterCategory) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        tile.title.toLowerCase().includes(q) ||
        tile.subtitle.toLowerCase().includes(q) ||
        tile.description.toLowerCase().includes(q) ||
        tile.badge.toLowerCase().includes(q) ||
        tile.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [filterCategory, searchQuery]);

  const handleVoicePlay = (e: React.MouseEvent, tile: ModuleTile) => {
    e.stopPropagation();
    playIndianLanguageVoiceAnnouncement(`${tile.title}. ${tile.subtitle}`, currentLang);
    showNotification(`Playing voice announcement in ${currentLang.toUpperCase()} for ${tile.title}`);
  };

  const handleQuickActionClick = (e: React.MouseEvent, tile: ModuleTile, actionId: string) => {
    e.stopPropagation();
    if (actionId === "test_print" && onTriggerTestPrint) {
      onTriggerTestPrint();
      showNotification(`Triggered Calibration Test Print for Universal Hardware!`);
      return;
    }
    if ((actionId === "jeevan_dlc" || actionId === "aeps_cash") && onTriggerBiometric) {
      onTriggerBiometric();
      showNotification(`Launched UIDAI Biometric L1 RD Service Modal!`);
      return;
    }
    if (actionId === "soundbox_test" && onTriggerSoundbox) {
      onTriggerSoundbox();
      showNotification(`Triggered ePOGpay Audio Soundbox alert simulation!`);
      return;
    }
    if (actionId === "veh_print" || actionId === "veh_sim") {
      if (onOpenModule) {
        onOpenModule("vehicle_parking_qr");
      } else {
        onSelectModule("vehicle_parking_qr");
      }
      showNotification(actionId === "veh_print" ? "🚗 Opened Vehicle QR Studio for Instant Print / Spool!" : "📱 Opened Vehicle QR Mobile Scanner Simulation!");
      return;
    }
    if (onQuickAction) {
      onQuickAction(actionId, { module: tile.key });
    }
    // Switch to that module
    if (onOpenModule) {
      onOpenModule(tile.key);
    } else {
      onSelectModule(tile.key);
    }
    showNotification(`Switched to ${tile.title} (${actionId})`);
  };

  const handleCopyLink = (e: React.MouseEvent, tile: ModuleTile) => {
    e.stopPropagation();
    setCopiedKey(tile.key);
    navigator.clipboard?.writeText?.(window.location.origin + `?module=${tile.key}`);
    showNotification(`Deep link copied for ${tile.title}`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="w-full bg-[#080b1a] border border-[#232d5c] rounded-3xl p-4 sm:p-6 shadow-2xl space-y-5 font-sans relative overflow-hidden">
      {/* Background Subtle Gradient Glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Action Notification Toast */}
      {quickNotification && (
        <div className="fixed top-5 right-5 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{quickNotification}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* HEADER: GRID APP LAUNCHER BAR WITH 3 VIEW MODES                            */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/25 shrink-0 border border-cyan-300/40">
              <LayoutGrid size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  <span>ePOG Modules</span>
                  <span className="text-cyan-400 font-extrabold text-sm sm:text-base">• Front View Grid of Tiles</span>
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase tracking-wider">
                  FRONT VIEW • {MODULE_TILES.length} 3D GUI TILES
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Aesthetic front view tiles matrix for instant switching between hardware matrix, citizen welfare schemes, storefront designer, spreadsheet DBMS, and fintech CSP desk.
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Switcher, Search & Count */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Search Input */}
          <div className="relative min-w-[210px] sm:min-w-[240px]">
            <Search size={14} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search module, driver, scheme..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#0f1738] border border-[#232d5c] rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-2.5 text-gray-400 hover:text-white"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* 3 Graphical View Modes: 3D Cards, Icon Matrix, Full GUI Dashboard */}
          <div className="flex items-center bg-[#0d1436] p-1 rounded-xl border border-[#232d5c] shrink-0 text-xs gap-1">
            <button
              onClick={() => setViewMode("grid_3d")}
              title="3D GUI Tiles View"
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                viewMode === "grid_3d"
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <LayoutGrid size={13} />
              <span className="hidden sm:inline">GUI Tiles</span>
            </button>

            <button
              onClick={() => setViewMode("icon_matrix")}
              title="Dense Icon Matrix Launcher"
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                viewMode === "icon_matrix"
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Grid size={13} />
              <span className="hidden sm:inline">Icon Matrix</span>
            </button>

            <button
              onClick={() => setViewMode("full_gui_dashboard")}
              title="All Modules Live GUI Dashboard"
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                viewMode === "full_gui_dashboard"
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <BarChart3 size={13} />
              <span className="hidden sm:inline">All GUI Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CATEGORY FILTER CHIPS WITH REAL COUNTERS                                   */}
      {/* ========================================================================= */}
      <div className="flex items-center justify-between gap-3 flex-wrap relative z-10">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {[
            { key: "all", label: `All ${MODULE_TILES.length} Modules`, count: MODULE_TILES.length },
            { key: "saas", label: "🏭 SaaS & Hardware", count: MODULE_TILES.filter(t => t.category === "saas").length },
            { key: "gov", label: "🏛️ Citizen Schemes & KYC", count: MODULE_TILES.filter(t => t.category === "gov").length },
            { key: "customer", label: "🛒 Customer, QR & Vehicle", count: MODULE_TILES.filter(t => t.category === "customer").length },
            { key: "fintech", label: "💳 ePOGpay Banking & CSP", count: MODULE_TILES.filter(t => t.category === "fintech").length },
            { key: "ops", label: "🖥️ Store POS, Agent & Settings", count: MODULE_TILES.filter(t => t.category === "ops").length },
          ].map((cat) => {
            const isCatActive = filterCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setFilterCategory(cat.key as ModuleCategory)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  isCatActive
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                    : "bg-[#0e1538] border border-[#1e2752] text-gray-400 hover:text-white hover:border-gray-500"
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-black ${
                  isCatActive ? "bg-slate-950/30 text-slate-950" : "bg-[#182352] text-gray-300"
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Currently Active Desk Indicator */}
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-[#0d1436] px-3 py-1 rounded-xl border border-[#1f2854]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] font-mono font-bold text-gray-300">
            Current Active Workspace: <span className="text-cyan-300 font-extrabold">{MODULE_TILES.find(t => t.key === activeRole)?.title}</span>
          </span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW 1: 3D RICH GUI TILES FORMAT (DEFAULT)                                 */}
      {/* ========================================================================= */}
      {viewMode === "grid_3d" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 relative z-10 animate-fadeIn">
          {filteredTiles.map((tile) => {
            const isActive = activeRole === tile.key;
            const Icon = tile.icon;

            return (
              <div
                key={tile.key}
                onClick={() => (onOpenModule ? onOpenModule(tile.key) : onSelectModule(tile.key))}
                className={`rounded-2xl p-4.5 border transition-all duration-200 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                  isActive
                    ? "bg-gradient-to-br from-[#121c45] via-[#0d163d] to-[#0a1130] border-cyan-400 shadow-2xl shadow-cyan-500/25 ring-2 ring-cyan-400 -translate-y-1"
                    : `bg-[#0b102b] ${tile.borderColor} hover:-translate-y-1 hover:shadow-2xl ${tile.glowColor}`
                }`}
              >
                {/* Active Indicator Top Glow Line */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 via-amber-400 to-emerald-400 animate-pulse" />
                )}

                <div>
                  {/* Top Bar: 3D Embossed Icon, Title, Status & Voice */}
                  <div className="flex items-start justify-between gap-2 pb-2">
                    <div className="flex items-center gap-3">
                      {/* Rich 3D Embossed Colorful Icon Medallion */}
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tile.iconBg} flex items-center justify-center text-white shadow-xl shadow-black/40 group-hover:scale-105 transition-transform shrink-0 border border-white/20 relative`}
                        style={{
                          boxShadow: "0 6px 16px -2px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.4)"
                        }}
                      >
                        <Icon size={24} />
                        {/* Live Ping Dot */}
                        <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0b102b] shadow-sm animate-pulse" />
                      </div>

                      <div className="min-w-0">
                        <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-extrabold truncate">
                          {tile.badge}
                        </div>
                        <h3 className="text-sm font-black text-white group-hover:text-cyan-300 transition-colors truncate">
                          {tile.title}
                        </h3>
                      </div>
                    </div>

                    {/* Voice Announcement & Inspector Quick Icons */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => handleVoicePlay(e, tile)}
                        title={`Announce ${tile.title}`}
                        className="w-7 h-7 rounded-lg bg-[#141e48] hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-300 border border-[#232d5c] flex items-center justify-center transition-colors"
                      >
                        <Volume2 size={13} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectorTile(tile);
                        }}
                        title="Open GUI Inspector"
                        className="w-7 h-7 rounded-lg bg-[#141e48] hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-300 border border-[#232d5c] flex items-center justify-center transition-colors"
                      >
                        <Eye size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Subtitle & Description */}
                  <div className="mt-1">
                    <div className="text-[11.5px] font-bold text-gray-200 line-clamp-1">
                      {tile.subtitle}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                      {tile.description}
                    </p>
                  </div>

                  {/* Live System Status Pill */}
                  <div className="mt-2.5 px-2.5 py-1.5 rounded-xl bg-[#070d24] border border-[#1b2552] flex items-center justify-between text-[10px] font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-gray-300 font-bold">{tile.systemStatus.label}</span>
                    </div>
                    <span className="text-cyan-400">{tile.systemStatus.ping}</span>
                  </div>

                  {/* Graphical Metrics Grid on the Tile */}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div className="bg-[#090f2b] p-2 rounded-xl border border-[#1a2350]">
                      <div className="text-[9px] text-gray-400 font-mono uppercase">{tile.guiMetrics.metric1.label}</div>
                      <div className="text-[11px] font-black text-white font-mono mt-0.5">{tile.guiMetrics.metric1.value}</div>
                    </div>
                    <div className="bg-[#090f2b] p-2 rounded-xl border border-[#1a2350]">
                      <div className="text-[9px] text-gray-400 font-mono uppercase">{tile.guiMetrics.metric2.label}</div>
                      <div className="text-[11px] font-black text-cyan-300 font-mono mt-0.5">{tile.guiMetrics.metric2.value}</div>
                    </div>
                  </div>

                  {/* Direct Mini-GUI Action Buttons on the Tile */}
                  <div className="flex items-center gap-1.5 mt-2.5">
                    {tile.quickActions.map((qa) => {
                      const QaIcon = qa.icon;
                      return (
                        <button
                          key={qa.id}
                          onClick={(e) => handleQuickActionClick(e, tile, qa.id)}
                          className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold border border-current/20 flex items-center justify-center gap-1 transition-all active:scale-95 ${qa.accent}`}
                        >
                          <QaIcon size={11} />
                          <span>{qa.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Tile Footer: Action Button & Deep Link */}
                <div className="mt-3.5 pt-3 border-t border-[#182350] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => handleCopyLink(e, tile)}
                      title="Copy Deep Link"
                      className="p-1 rounded bg-[#090f2b] hover:bg-[#15204d] text-gray-400 hover:text-white text-[10px] font-mono flex items-center gap-1"
                    >
                      {copiedKey === tile.key ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                    </button>
                    <span className="text-[10px] font-mono text-gray-400 truncate max-w-[110px]">
                      {tile.stats}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onOpenModule) onOpenModule(tile.key);
                      else onSelectModule(tile.key);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:brightness-110 font-black shadow-cyan-500/20"
                        : "bg-[#141e48] hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-500 hover:text-slate-950 text-gray-200 border border-[#232f63] group-hover:border-cyan-400"
                    }`}
                  >
                    <span>{isActive ? "▶ Launch Active Desk" : `▶ ${tile.actionText}`}</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: DENSE ICON MATRIX TILES FORMAT                                     */}
      {/* ========================================================================= */}
      {viewMode === "icon_matrix" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 relative z-10 animate-fadeIn">
          {filteredTiles.map((tile) => {
            const isActive = activeRole === tile.key;
            const Icon = tile.icon;

            return (
              <div
                key={tile.key}
                onClick={() => (onOpenModule ? onOpenModule(tile.key) : onSelectModule(tile.key))}
                className={`rounded-2xl p-3 border transition-all duration-200 cursor-pointer flex flex-col items-center text-center group relative overflow-hidden ${
                  isActive
                    ? "bg-gradient-to-br from-[#121c45] to-[#0a1130] border-cyan-400 ring-2 ring-cyan-400 shadow-xl shadow-cyan-500/20"
                    : `bg-[#0b102b] ${tile.borderColor} hover:-translate-y-1 hover:shadow-xl`
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-400" />
                )}

                {/* 3D Embossed Colorful Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tile.iconBg} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform mb-2 border border-white/20`}
                  style={{
                    boxShadow: "0 6px 14px -2px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.4)"
                  }}
                >
                  <Icon size={28} />
                </div>

                <div className="text-[11px] font-black text-white group-hover:text-cyan-300 transition-colors line-clamp-1 w-full">
                  {tile.title}
                </div>
                <div className="text-[9.5px] font-mono text-cyan-400 uppercase tracking-tight font-bold mt-0.5 line-clamp-1">
                  {tile.badge}
                </div>

                <div className="w-full mt-2 pt-2 border-t border-[#182350] flex items-center justify-between">
                  <span className="text-[9px] font-mono text-gray-400 truncate">
                    {tile.guiMetrics.metric1.value}
                  </span>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${
                    isActive ? "bg-cyan-400 text-slate-950" : "bg-[#141e48] text-gray-300 group-hover:text-cyan-300"
                  }`}>
                    {isActive ? "ACTIVE" : "OPEN"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 3: ALL MODULES LIVE GUI DASHBOARD (COMPREHENSIVE EXPANDED GUI)        */}
      {/* ========================================================================= */}
      {viewMode === "full_gui_dashboard" && (
        <div className="space-y-4 relative z-10 animate-fadeIn">
          <div className="bg-[#0b102b] p-4 rounded-2xl border border-[#232d5c] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono font-bold text-white uppercase">
                Enterprise GUI Control Center • All 12 Engines Synchronized
              </span>
            </div>
            <div className="text-xs font-mono text-cyan-300">
              Instant Action & Calibration Grid
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTiles.map((tile) => {
              const isActive = activeRole === tile.key;
              const Icon = tile.icon;

              return (
                <div
                  key={tile.key}
                  className={`rounded-2xl border p-4 transition-all ${
                    isActive
                      ? "bg-gradient-to-br from-[#121c45] via-[#0d163d] to-[#090f2b] border-cyan-400 ring-2 ring-cyan-400 shadow-xl"
                      : `bg-[#0b102b] ${tile.borderColor}`
                  }`}
                >
                  <div className="flex items-start justify-between pb-3 border-b border-[#182350]">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tile.iconBg} flex items-center justify-center text-white shadow-md border border-white/20`}>
                        <Icon size={22} />
                      </div>
                      <div>
                        <div className="text-sm font-black text-white">{tile.title}</div>
                        <div className="text-[10px] font-mono text-cyan-400 font-bold">{tile.badge}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => (onOpenModule ? onOpenModule(tile.key) : onSelectModule(tile.key))}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md"
                          : "bg-[#141e48] hover:bg-cyan-500/20 text-gray-200 border border-[#232f63]"
                      }`}
                    >
                      {isActive ? "▶ Open Desk" : "▶ Launch Desk"}
                    </button>
                  </div>

                  {/* GUI Interactive Telemetry & Status */}
                  <div className="my-3 space-y-2">
                    <div className="flex items-center justify-between text-xs bg-[#070d24] p-2 rounded-xl border border-[#1b2552]">
                      <span className="text-gray-400 font-mono text-[10.5px]">Status & Link</span>
                      <span className="text-emerald-300 font-bold font-mono text-[10.5px] flex items-center gap-1">
                        <CheckCircle2 size={12} /> {tile.systemStatus.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-[#090f2b] p-2 rounded-xl border border-[#1a2350]">
                        <span className="text-[9.5px] font-mono text-gray-400 uppercase">{tile.guiMetrics.metric1.label}</span>
                        <div className="text-xs font-black text-white font-mono mt-0.5">{tile.guiMetrics.metric1.value}</div>
                      </div>
                      <div className="bg-[#090f2b] p-2 rounded-xl border border-[#1a2350]">
                        <span className="text-[9.5px] font-mono text-gray-400 uppercase">{tile.guiMetrics.metric2.label}</span>
                        <div className="text-xs font-black text-cyan-300 font-mono mt-0.5">{tile.guiMetrics.metric2.value}</div>
                      </div>
                    </div>
                  </div>

                  {/* Highlights GUI Chips */}
                  <div className="flex items-center gap-1.5 flex-wrap my-2.5">
                    {tile.highlights.map((h, i) => (
                      <span key={i} className="text-[9.5px] font-mono bg-[#0e163d] text-gray-300 px-2 py-0.5 rounded border border-[#1d2757]">
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Direct Actions Toolbar */}
                  <div className="pt-2 border-t border-[#182350] flex items-center gap-2">
                    {tile.quickActions.map((qa) => {
                      const QaIcon = qa.icon;
                      return (
                        <button
                          key={qa.id}
                          onClick={(e) => handleQuickActionClick(e, tile, qa.id)}
                          className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold border border-current/20 flex items-center justify-center gap-1.5 transition-all ${qa.accent}`}
                        >
                          <QaIcon size={12} />
                          <span>{qa.label}</span>
                        </button>
                      );
                    })}

                    <button
                      onClick={(e) => handleVoicePlay(e, tile)}
                      title="Play Voice Audio"
                      className="p-2 rounded-xl bg-[#090f2b] hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-300 border border-[#1a2350]"
                    >
                      <Volume2 size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* GUI INSPECTOR MODAL                                                       */}
      {/* ========================================================================= */}
      {inspectorTile && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0a0f2b] border border-[#232d5c] rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-scaleUp relative overflow-hidden">
            <div className="flex items-start justify-between gap-3 border-b border-[#1f2854] pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${inspectorTile.iconBg} flex items-center justify-center text-white shadow-xl border border-white/20`}>
                  <inspectorTile.icon size={26} />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{inspectorTile.badge}</div>
                  <h3 className="text-lg font-black text-white">{inspectorTile.title}</h3>
                </div>
              </div>

              <button
                onClick={() => setInspectorTile(null)}
                className="w-8 h-8 rounded-full bg-[#12193b] hover:bg-[#1f295c] text-gray-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-gray-300 leading-relaxed">
                {inspectorTile.description}
              </p>

              <div className="bg-[#070d24] p-3 rounded-2xl border border-[#1b2552] space-y-2">
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">GUI Architecture & Status</div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-gray-400">Endpoint:</span>
                  <span className="text-cyan-300 font-bold">/desk/{inspectorTile.key}</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-gray-400">Telemetry Health:</span>
                  <span className="text-emerald-400 font-bold">{inspectorTile.systemStatus.label} ({inspectorTile.systemStatus.ping})</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-gray-400">Driver Bridge:</span>
                  <span className="text-amber-300 font-bold">{inspectorTile.systemStatus.subtext}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="bg-[#090f2b] p-2.5 rounded-xl border border-[#1a2350]">
                  <div className="text-[9.5px] text-gray-400 uppercase">{inspectorTile.guiMetrics.metric1.label}</div>
                  <div className="text-sm font-black text-white mt-1">{inspectorTile.guiMetrics.metric1.value}</div>
                </div>
                <div className="bg-[#090f2b] p-2.5 rounded-xl border border-[#1a2350]">
                  <div className="text-[9.5px] text-gray-400 uppercase">{inspectorTile.guiMetrics.metric2.label}</div>
                  <div className="text-sm font-black text-cyan-300 mt-1">{inspectorTile.guiMetrics.metric2.value}</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono text-gray-400 uppercase font-bold mb-1.5">Module Highlights</div>
                <div className="flex flex-wrap gap-1.5">
                  {inspectorTile.highlights.map((h, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-[#0e163d] text-gray-200 border border-[#1d2757] text-[10px] font-mono">
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#1f2854] flex items-center justify-between gap-3">
              <button
                onClick={(e) => handleVoicePlay(e, inspectorTile)}
                className="px-3 py-2 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-xs font-bold text-gray-300 flex items-center gap-1.5"
              >
                <Volume2 size={13} className="text-cyan-400" />
                <span>Voice Audio</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInspectorTile(null)}
                  className="px-3 py-2 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-xs font-bold text-gray-300"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onSelectModule(inspectorTile.key);
                    setInspectorTile(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/20"
                >
                  <span>Launch Workspace</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
