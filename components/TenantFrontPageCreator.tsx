import React, { useState } from "react";
import {
  Store, Globe, Smartphone, Monitor, Tablet, Sparkles, Check, CheckCircle2,
  Copy, ExternalLink, QrCode, Download, Share2, Upload, Plus, Trash2, Edit3,
  MapPin, Phone, MessageCircle, Clock, IndianRupee, ShieldCheck, Zap, Star,
  Eye, Save, RefreshCw, Palette, Layers, FileText, ArrowRight, X, AlertCircle
} from "lucide-react";
import confetti from "canvas-confetti";
import { PrintGoLogo } from "./PrintGoLogo";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export interface TenantFrontPageConfig {
  shopName: string;
  slug: string;
  tagline: string;
  ownerName: string;
  phone: string;
  whatsapp: string;
  address: string;
  landmark: string;
  timing: string;
  isOpen: boolean;
  currentToken: number;
  theme: "cyber" | "emerald" | "royal" | "amber" | "ruby";
  logoStyle: "embossed_3d" | "chrome" | "gold";
  upiVpa: string;
  announcement: string;
  services: { id: string; name: string; price: number; unit: string; badge?: string }[];
  faqs: { question: string; answer: string }[];
  testimonials: { name: string; comment: string; rating: number }[];
  showUploader: boolean;
  showRateCard: boolean;
  showQueueToken: boolean;
  showBharatQR: boolean;
  showAnnouncement: boolean;
  showFaq: boolean;
}

const DEFAULT_CONFIG: TenantFrontPageConfig = {
  shopName: "Sri Balaji DTP, Xerox & Digital Cyber Hub",
  slug: "sri-balaji-dtp",
  tagline: "Instant High-Speed Xerox, Color Laser Prints, Central/State KYC & Spiral Binding",
  ownerName: "Rajesh Sharma (Owner)",
  phone: "+91 98451 23456",
  whatsapp: "919845123456",
  address: "Shop #4, Opp. Govt Degree College, Main Station Road",
  landmark: "Near City Bus Stand, Kalaburagi, Karnataka",
  timing: "8:00 AM – 9:30 PM (Mon - Sun)",
  isOpen: true,
  currentToken: 42,
  theme: "cyber",
  logoStyle: "embossed_3d",
  upiVpa: "sribalajidtp@ybl",
  announcement: "⚡ Urgent SSC/UPSC Admit Card Print & CR-80 PVC Smart Card Printing done in 2 minutes!",
  services: [
    { id: "1", name: "A4 Black & White Xerox (Double Side)", price: 2, unit: "per page", badge: "Most Popular" },
    { id: "2", name: "A4 Color Laser Glossy Print (100 GSM)", price: 10, unit: "per page" },
    { id: "3", name: "Govt Aadhaar / PAN / Voter PVC Smart Card", price: 50, unit: "per card", badge: "UV Waterproof" },
    { id: "4", name: "Spiral Binding with Transparent Cover", price: 35, unit: "per book" },
    { id: "5", name: "Urgent 8-in-1 Passport Size Photo Sheet", price: 40, unit: "per sheet", badge: "5 Mins" },
    { id: "6", name: "Military-Grade Hardcover Golden Thesis Binding", price: 150, unit: "per set" },
  ],
  faqs: [
    { question: "Can I send files via WhatsApp or Web without installing any app?", answer: "Yes! Scan our counter QR or use this website directly to upload PDF, images, or documents. Your files are automatically encrypted and spooled." },
    { question: "Do you keep copies of customer documents?", answer: "No. ePOG utilizes DoD 5220.22-M ephemeral shredding. Files are purged permanently immediately after printing." },
    { question: "Can I pay using PhonePe, Google Pay, or Paytm?", answer: "Yes, our counter accepts all UPI apps via BharatQR with zero convenience fee." },
  ],
  testimonials: [
    { name: "Suresh Patil (Law Student)", comment: "Thesis binding and 150-page print took less than 10 minutes. Super crisp quality!", rating: 5 },
    { name: "Pooja Hegde (Aspirant)", comment: "Got my Govt Exam admit card and PVC Smart Card on spot. Saved so much time.", rating: 5 },
  ],
  showUploader: true,
  showRateCard: true,
  showQueueToken: true,
  showBharatQR: true,
  showAnnouncement: true,
  showFaq: true,
};

const THEMES = {
  cyber: {
    bg: "from-[#080d24] via-[#0f1738] to-[#060919]",
    accent: "text-cyan-400",
    border: "border-cyan-500/40",
    glow: "shadow-cyan-500/20",
    cardBg: "bg-[#0c1433]/90",
    btnGrad: "from-cyan-500 to-blue-600",
    pillBg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
  },
  emerald: {
    bg: "from-[#041a14] via-[#082a20] to-[#02120e]",
    accent: "text-emerald-400",
    border: "border-emerald-500/40",
    glow: "shadow-emerald-500/20",
    cardBg: "bg-[#06241b]/90",
    btnGrad: "from-emerald-500 to-teal-600",
    pillBg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  },
  royal: {
    bg: "from-[#0e102e] via-[#161a45] to-[#090b20]",
    accent: "text-indigo-400",
    border: "border-indigo-500/40",
    glow: "shadow-indigo-500/20",
    cardBg: "bg-[#13163d]/90",
    btnGrad: "from-indigo-500 to-purple-600",
    pillBg: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
  },
  amber: {
    bg: "from-[#1c1304] via-[#2d1f08] to-[#120c02]",
    accent: "text-amber-400",
    border: "border-amber-500/40",
    glow: "shadow-amber-500/20",
    cardBg: "bg-[#241907]/90",
    btnGrad: "from-amber-500 to-orange-600",
    pillBg: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  },
  ruby: {
    bg: "from-[#1f0612] via-[#330a1e] to-[#14030b]",
    accent: "text-rose-400",
    border: "border-rose-500/40",
    glow: "shadow-rose-500/20",
    cardBg: "bg-[#290818]/90",
    btnGrad: "from-rose-500 to-pink-600",
    pillBg: "bg-rose-500/10 text-rose-300 border-rose-500/30",
  },
};

interface Props {
  currentLang?: string;
  onOpenSmartForm?: () => void;
}

export const TenantFrontPageCreator: React.FC<Props> = ({ currentLang = "en", onOpenSmartForm }) => {
  const [config, setConfig] = useState<TenantFrontPageConfig>(DEFAULT_CONFIG);
  const [previewDevice, setPreviewDevice] = useState<"mobile" | "tablet" | "desktop">("mobile");
  const [previewInBeginning, setPreviewInBeginning] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"general" | "services" | "branding" | "standee">("general");
  const [isPublished, setIsPublished] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [simulatedOrderModal, setSimulatedOrderModal] = useState(false);
  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState(10);
  const [newServiceUnit, setNewServiceUnit] = useState("per page");

  const tenantUrl = `https://epog.in/@${config.slug}`;
  const curTheme = THEMES[config.theme];

  const handlePublish = () => {
    setIsPublished(true);
    try {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } catch {}
    playIndianLanguageVoiceAnnouncement(
      `Congratulations! Storefront landing page for ${config.shopName} is now live and published on ePOG.`,
      currentLang
    );
  };

  const handleAddService = () => {
    if (!newServiceName.trim()) return;
    const newService = {
      id: String(Date.now()),
      name: newServiceName.trim(),
      price: newServicePrice,
      unit: newServiceUnit,
    };
    setConfig(prev => ({
      ...prev,
      services: [...prev.services, newService]
    }));
    setNewServiceName("");
    setNewServicePrice(10);
  };

  const handleRemoveService = (id: string) => {
    setConfig(prev => ({
      ...prev,
      services: prev.services.filter(s => s.id !== id)
    }));
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(tenantUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden font-sans">
      {/* ========================================================================= */}
      {/* HEADER: FRONT PAGE CREATOR & STOREFRONT BUILDER                           */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/10">
            <Globe size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-black tracking-tight text-white">
                Tenant Front Page Creator & Kiosk Portal Designer
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                LIVE STOREFRONT ENGINE
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Empower retail print stores to create, customize & publish their own branded customer-facing web portal with instant QR standee.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setPreviewInBeginning(!previewInBeginning)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-md ${
              previewInBeginning
                ? "bg-cyan-500/20 border-cyan-500/40 text-cyan-300 font-black"
                : "bg-[#141b3d] border-[#2a376e] text-gray-300 hover:text-white"
            }`}
            title="Toggle Live Preview Panel position (Beginning vs Right)"
          >
            <Eye size={14} className={previewInBeginning ? "text-cyan-400 animate-pulse" : ""} />
            <span>Preview Panel: {previewInBeginning ? "In Beginning" : "On Right"}</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141b3d] border border-[#2a376e] text-gray-300 hover:text-white text-xs font-bold transition-all active:scale-95 shadow-md"
          >
            {copiedLink ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copiedLink ? "URL Copied!" : "Copy Public URL"}</span>
          </button>

          <button
            onClick={handlePublish}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs transition-all active:scale-95 shadow-lg shadow-emerald-500/25"
          >
            <Sparkles size={14} />
            <span>{isPublished ? "Re-Publish Storefront" : "Publish Live Storefront"}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Controls (Editor) vs Right Live Interactive Device Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[750px]">
        {/* ========================================================================= */}
        {/* BUILDER & SETTINGS PANEL (5 Cols)                                         */}
        {/* ========================================================================= */}
        <div className={`lg:col-span-5 bg-[#0a0e24] border-r border-[#232d5c] p-5 flex flex-col gap-5 overflow-y-auto max-h-[820px] ${
          previewInBeginning ? "lg:order-2" : "lg:order-1"
        }`}>
          {/* Sub Navigation Tabs */}
          <div className="grid grid-cols-4 gap-1.5 bg-[#0f1638] p-1.5 rounded-xl border border-[#232d5c] text-xs font-bold">
            {[
              { id: "general", label: "Shop Info", icon: Store },
              { id: "services", label: "Rate Card", icon: IndianRupee },
              { id: "branding", label: "Theme & 3D", icon: Palette },
              { id: "standee", label: "QR Standee", icon: QrCode },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? "bg-cyan-500 text-slate-950 font-black shadow-md"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <tab.icon size={13} />
                <span className="truncate">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* TAB 1: GENERAL SHOP INFO */}
          {activeTab === "general" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 flex items-center justify-between">
                  <span>Shop Name / Brand Title</span>
                  <span className="text-[10px] text-cyan-400 font-mono">PUBLIC HEADER</span>
                </label>
                <input
                  type="text"
                  value={config.shopName}
                  onChange={e => setConfig({ ...config, shopName: e.target.value })}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 flex items-center justify-between">
                  <span>Storefront Custom Slug (URL)</span>
                  <span className="text-[10px] text-gray-400">trueprintongo.in/@</span>
                </label>
                <div className="flex items-center gap-1.5 px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs">
                  <span className="text-cyan-400 font-mono">@</span>
                  <input
                    type="text"
                    value={config.slug}
                    onChange={e => setConfig({ ...config, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
                    className="w-full bg-transparent text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 block">Hero Tagline / Sub-headline</label>
                <textarea
                  rows={2}
                  value={config.tagline}
                  onChange={e => setConfig({ ...config, tagline: e.target.value })}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-300 mb-1 block">Owner / Desk Lead</label>
                  <input
                    type="text"
                    value={config.ownerName}
                    onChange={e => setConfig({ ...config, ownerName: e.target.value })}
                    className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 mb-1 block">WhatsApp Orders No.</label>
                  <input
                    type="text"
                    value={config.whatsapp}
                    onChange={e => setConfig({ ...config, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 block">Physical Counter Address & Landmark</label>
                <input
                  type="text"
                  value={config.address}
                  onChange={e => setConfig({ ...config, address: e.target.value })}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 mb-2"
                />
                <input
                  type="text"
                  placeholder="Nearby Landmark"
                  value={config.landmark}
                  onChange={e => setConfig({ ...config, landmark: e.target.value })}
                  className="w-full px-3 py-1.5 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-gray-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-[#12193b] border border-[#232d5c] rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">Live Store Status</div>
                    <div className={`text-[10px] font-bold ${config.isOpen ? "text-emerald-400" : "text-rose-400"}`}>
                      {config.isOpen ? "🟢 OPEN FOR ORDERS" : "🔴 STORE CLOSED"}
                    </div>
                  </div>
                  <button
                    onClick={() => setConfig({ ...config, isOpen: !config.isOpen })}
                    className={`w-10 h-6 rounded-full transition-colors relative ${config.isOpen ? "bg-emerald-500" : "bg-gray-600"}`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${config.isOpen ? "left-5" : "left-1"}`} />
                  </button>
                </div>

                <div className="p-3 bg-[#12193b] border border-[#232d5c] rounded-xl">
                  <div className="text-xs font-bold text-white mb-1">Serving Token #</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setConfig({ ...config, currentToken: Math.max(1, config.currentToken - 1) })}
                      className="w-7 h-7 rounded-lg bg-[#1f2854] text-white font-bold hover:bg-[#2b3775] text-xs"
                    >
                      -
                    </button>
                    <span className="font-mono text-base font-black text-amber-300">#{config.currentToken}</span>
                    <button
                      onClick={() => setConfig({ ...config, currentToken: config.currentToken + 1 })}
                      className="w-7 h-7 rounded-lg bg-[#1f2854] text-white font-bold hover:bg-[#2b3775] text-xs"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 block">UPI Payment VPA (BharatQR)</label>
                <input
                  type="text"
                  value={config.upiVpa}
                  onChange={e => setConfig({ ...config, upiVpa: e.target.value })}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                  placeholder="e.g. sribalajidtp@ybl"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-1 block">Offer / Emergency Ticker Banner</label>
                <input
                  type="text"
                  value={config.announcement}
                  onChange={e => setConfig({ ...config, announcement: e.target.value })}
                  className="w-full px-3 py-2 bg-[#12193b] border border-[#232d5c] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          )}

          {/* TAB 2: RATE CARD & SERVICES */}
          {activeTab === "services" && (
            <div className="space-y-4">
              <div className="p-3 bg-[#12193b] border border-[#232d5c] rounded-xl">
                <div className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                  <Plus size={14} className="text-cyan-400" />
                  <span>Add New Print / Xerox Service</span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    placeholder="Service Name (e.g. A3 Blueprint Plotting)"
                    value={newServiceName}
                    onChange={e => setNewServiceName(e.target.value)}
                    className="col-span-6 px-2.5 py-1.5 bg-[#0a0e24] border border-[#232d5c] rounded-lg text-xs text-white"
                  />
                  <input
                    type="number"
                    placeholder="₹ Rate"
                    value={newServicePrice}
                    onChange={e => setNewServicePrice(Number(e.target.value))}
                    className="col-span-3 px-2 py-1.5 bg-[#0a0e24] border border-[#232d5c] rounded-lg text-xs text-white font-mono"
                  />
                  <button
                    onClick={handleAddService}
                    className="col-span-3 px-2.5 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-lg flex items-center justify-center gap-1"
                  >
                    <Plus size={13} />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-gray-300">Active Rate Card Items ({config.services.length})</div>
                {config.services.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-2.5 bg-[#12193b] border border-[#232d5c] rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#1e2652] text-gray-400 flex items-center justify-center text-[10px] font-mono">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <span>{item.name}</span>
                          {item.badge && (
                            <span className="px-1.5 py-0.2 rounded-md bg-amber-500/20 text-amber-300 text-[9px] border border-amber-500/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-gray-400">{item.unit}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-emerald-400 text-xs">
                        ₹{item.price}
                      </span>
                      <button
                        onClick={() => handleRemoveService(item.id)}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Module Toggles */}
              <div className="p-3 bg-[#12193b] border border-[#232d5c] rounded-xl space-y-2.5">
                <div className="text-xs font-bold text-white mb-1">Visible Front Page Sections</div>
                {[
                  { key: "showUploader", label: "Smart Customer Upload Form" },
                  { key: "showRateCard", label: "Interactive Rate Card Catalog" },
                  { key: "showQueueToken", label: "Live Counter Token & Queue Bar" },
                  { key: "showBharatQR", label: "UPI BharatQR Payment Card" },
                  { key: "showAnnouncement", label: "Top Notification Ticker" },
                  { key: "showFaq", label: "Store FAQs & Customer Trust Card" },
                ].map(sec => (
                  <label key={sec.key} className="flex items-center justify-between text-xs text-gray-300 cursor-pointer">
                    <span>{sec.label}</span>
                    <input
                      type="checkbox"
                      checked={(config as any)[sec.key]}
                      onChange={e => setConfig({ ...config, [sec.key]: e.target.checked })}
                      className="w-4 h-4 rounded text-cyan-500 bg-[#0c1230] border-[#232d5c]"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: BRANDING & 3D LOGO STYLES */}
          {activeTab === "branding" && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-300 mb-2 block">Storefront Color Theme</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "cyber", label: "Cyber Cobalt & Cyan", color: "from-cyan-500 to-blue-600" },
                    { id: "emerald", label: "Emerald Jade & Mint", color: "from-emerald-500 to-teal-600" },
                    { id: "royal", label: "Royal Indigo & Violet", color: "from-indigo-500 to-purple-600" },
                    { id: "amber", label: "Golden Amber & Copper", color: "from-amber-500 to-orange-600" },
                    { id: "ruby", label: "Ruby Sunset & Rose", color: "from-rose-500 to-pink-600" },
                  ].map(th => (
                    <button
                      key={th.id}
                      onClick={() => setConfig({ ...config, theme: th.id as any })}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        config.theme === th.id
                          ? "border-cyan-400 bg-[#162045]"
                          : "border-[#232d5c] bg-[#12193b] text-gray-400 hover:text-white"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${th.color} shrink-0`} />
                      <span className="text-xs font-bold">{th.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 mb-2 block">Logo 3D Emboss & Shine Mode</label>
                <div className="p-3 bg-[#12193b] border border-[#232d5c] rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <PrintGoLogo size="sm" />
                    <div>
                      <div className="text-xs font-bold text-white">3D Embossed Shiny Chromatic Font</div>
                      <div className="text-[10px] text-gray-400">Deep extrusion with multi-color metallic specular highlights</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">
                    ACTIVE
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/30 rounded-2xl text-xs space-y-2">
                <div className="font-bold text-cyan-300 flex items-center gap-1.5">
                  <Sparkles size={14} />
                  <span>Custom Domain / Subdomain Ready</span>
                </div>
                <p className="text-gray-300 text-[11px]">
                  All ePOG tenant storefronts are automatically provisioned with zero-config SSL certificates, CDN caching, and WhatsApp quick-share previews.
                </p>
                <div className="p-2 bg-[#090d21] rounded-xl font-mono text-[11px] text-cyan-300 border border-cyan-500/20 truncate">
                  {tenantUrl}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COUNTER QR STANDEE */}
          {activeTab === "standee" && (
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-b from-[#141b3d] to-[#0c1230] border border-cyan-500/30 rounded-2xl text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-black">
                  <QrCode size={14} />
                  <span>COUNTER ACRYLIC STANDEE GENERATOR</span>
                </div>

                <div className="p-4 bg-white rounded-2xl inline-block shadow-2xl mx-auto border-4 border-cyan-400">
                  <svg viewBox="0 0 140 140" className="w-32 h-32">
                    <rect width="140" height="140" fill="#ffffff" />
                    {/* Corner 1 */}
                    <rect x="10" y="10" width="35" height="35" rx="4" fill="#0c1230" />
                    <rect x="16" y="16" width="23" height="23" rx="2" fill="#ffffff" />
                    <rect x="21" y="21" width="13" height="13" rx="2" fill="#0284c7" />
                    {/* Corner 2 */}
                    <rect x="95" y="10" width="35" height="35" rx="4" fill="#0c1230" />
                    <rect x="101" y="16" width="23" height="23" rx="2" fill="#ffffff" />
                    <rect x="106" y="21" width="13" height="13" rx="2" fill="#0284c7" />
                    {/* Corner 3 */}
                    <rect x="10" y="95" width="35" height="35" rx="4" fill="#0c1230" />
                    <rect x="16" y="101" width="23" height="23" rx="2" fill="#ffffff" />
                    <rect x="21" y="106" width="13" height="13" rx="2" fill="#0284c7" />
                    {/* Data Matrix Dots */}
                    <circle cx="55" cy="20" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="20" r="3.5" fill="#0f172a" />
                    <circle cx="85" cy="20" r="3.5" fill="#0f172a" />
                    <circle cx="55" cy="35" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="35" r="3.5" fill="#0284c7" />
                    <circle cx="85" cy="35" r="3.5" fill="#0f172a" />
                    <circle cx="55" cy="50" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="50" r="3.5" fill="#0f172a" />
                    <circle cx="85" cy="50" r="3.5" fill="#0284c7" />
                    <circle cx="20" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="35" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="50" cy="65" r="3.5" fill="#0284c7" />
                    <circle cx="65" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="80" cy="65" r="3.5" fill="#0284c7" />
                    <circle cx="95" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="110" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="125" cy="65" r="3.5" fill="#0f172a" />
                    <circle cx="55" cy="80" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="80" r="3.5" fill="#0284c7" />
                    <circle cx="85" cy="80" r="3.5" fill="#0f172a" />
                    <circle cx="55" cy="95" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="95" r="3.5" fill="#0f172a" />
                    <circle cx="85" cy="95" r="3.5" fill="#0284c7" />
                    <circle cx="55" cy="110" r="3.5" fill="#0f172a" />
                    <circle cx="70" cy="110" r="3.5" fill="#0f172a" />
                    <circle cx="85" cy="110" r="3.5" fill="#0f172a" />
                    <circle cx="55" cy="125" r="3.5" fill="#0284c7" />
                    <circle cx="70" cy="125" r="3.5" fill="#0f172a" />
                    <circle cx="85" cy="125" r="3.5" fill="#0f172a" />
                  </svg>
                </div>

                <div className="text-xs text-gray-300 font-bold">
                  {config.shopName}
                </div>
                <div className="text-[11px] font-mono text-cyan-300">
                  SCAN TO OPEN FRONT PAGE & PRINT DIRECTLY
                </div>

                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      playIndianLanguageVoiceAnnouncement("Downloading high resolution acrylic standee print file.", currentLang);
                      alert("Acrylic Standee (PDF/SVG) ready for print on 300 GSM photo paper.");
                    }}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <Download size={13} />
                    <span>Download Standee PDF</span>
                  </button>

                  <button
                    onClick={handleCopyLink}
                    className="px-3 py-1.5 rounded-xl bg-[#1f2854] hover:bg-[#2a3670] text-white font-bold text-xs flex items-center gap-1.5"
                  >
                    <Share2 size={13} />
                    <span>WhatsApp Share</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* LIVE INTERACTIVE PREVIEW PANEL (7 Cols)                                   */}
        {/* ========================================================================= */}
        <div className={`lg:col-span-7 bg-[#050814] p-5 flex flex-col items-center justify-start overflow-y-auto ${
          previewInBeginning ? "lg:order-1 lg:border-r border-[#232d5c]" : "lg:order-2"
        }`}>
          {/* Device Switcher Bar */}
          <div className="w-full flex items-center justify-between pb-4 mb-4 border-b border-[#232d5c]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-400">PREVIEW VIEWPORT:</span>
              <div className="flex items-center gap-1 bg-[#0c1230] p-1 rounded-xl border border-[#232d5c]">
                <button
                  onClick={() => setPreviewDevice("mobile")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    previewDevice === "mobile" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Smartphone size={13} />
                  <span>Mobile</span>
                </button>
                <button
                  onClick={() => setPreviewDevice("tablet")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    previewDevice === "tablet" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Tablet size={13} />
                  <span>Tablet / Kiosk</span>
                </button>
                <button
                  onClick={() => setPreviewDevice("desktop")}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                    previewDevice === "desktop" ? "bg-cyan-500 text-slate-950 shadow-md" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Monitor size={13} />
                  <span>Desktop</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LIVE REACTIVE PREVIEW</span>
              </div>
            </div>
          </div>

          {/* SIMULATED DEVICE FRAME */}
          <div
            className={`transition-all duration-300 shadow-2xl rounded-[32px] border-4 border-[#252f5e] overflow-hidden bg-[#0a0f28] flex flex-col ${
              previewDevice === "mobile"
                ? "w-[360px] min-h-[660px]"
                : previewDevice === "tablet"
                ? "w-[560px] min-h-[660px]"
                : "w-full max-w-[700px] min-h-[660px]"
            }`}
          >
            {/* Phone Top Speaker & Camera Notch */}
            <div className="bg-[#060919] px-5 py-2.5 flex items-center justify-between border-b border-[#1b2349] text-[11px] text-gray-400">
              <div className="flex items-center gap-2">
                <span className="font-mono text-white font-bold">9:41 AM</span>
                <span className="text-[10px] text-emerald-400 font-bold">5G • ePOG</span>
              </div>
              {/* Fake URL Bar */}
              <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#12193b] border border-[#232d5c] text-[10px] text-cyan-300 font-mono max-w-[190px] truncate">
                <ShieldCheck size={11} className="text-emerald-400 shrink-0" />
                <span className="truncate">epog.in/@{config.slug}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>100%</span>
              </div>
            </div>

            {/* LIVE STOREFRONT SCROLLABLE CANVAS */}
            <div className={`p-4 overflow-y-auto max-h-[600px] space-y-4 bg-gradient-to-b ${curTheme.bg} text-slate-100`}>
              {/* Optional Top Announcement */}
              {config.showAnnouncement && config.announcement && (
                <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-medium flex items-center gap-2 animate-pulse">
                  <Zap size={14} className="text-amber-400 shrink-0" />
                  <span className="truncate">{config.announcement}</span>
                </div>
              )}

              {/* STOREFRONT HERO BANNER */}
              <div className={`p-4 rounded-2xl border ${curTheme.border} ${curTheme.cardBg} shadow-xl relative overflow-hidden`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <PrintGoLogo size="sm" />
                    <div>
                      <div className="text-[10px] uppercase font-black tracking-wider text-cyan-400">
                        TRUEPRINTONGO CERTIFIED TENANT
                      </div>
                      <h1 className="text-base font-black text-white leading-tight">
                        {config.shopName}
                      </h1>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase shrink-0 ${
                    config.isOpen
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                  }`}>
                    {config.isOpen ? "OPEN NOW" : "CLOSED"}
                  </span>
                </div>

                <p className="text-xs text-gray-300 mb-3 leading-relaxed">
                  {config.tagline}
                </p>

                {/* Info Bar */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-300 pt-2 border-t border-[#1f2854]">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className="text-cyan-400 shrink-0" />
                    <span className="truncate">{config.timing}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-amber-400 shrink-0" />
                    <span className="truncate">{config.landmark || config.address}</span>
                  </div>
                </div>
              </div>

              {/* LIVE QUEUE COUNTER BAR */}
              {config.showQueueToken && (
                <div className="p-3 rounded-2xl bg-[#0d1433] border border-[#232d5c] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center font-mono font-black text-amber-300 text-sm">
                      #{config.currentToken}
                    </div>
                    <div>
                      <div className="font-bold text-white">Live Counter Serving Token</div>
                      <div className="text-[10px] text-gray-400">Estimated wait: ~2 mins per job</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      playIndianLanguageVoiceAnnouncement(`Token number ${config.currentToken + 1} issued for ${config.shopName}`, currentLang);
                      setConfig({ ...config, currentToken: config.currentToken + 1 });
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 font-bold text-[10px]"
                  >
                    + Take Token
                  </button>
                </div>
              )}

              {/* SMART CUSTOMER FILE UPLOAD ACTION */}
              {config.showUploader && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/20 border border-cyan-400/50 shadow-lg text-center space-y-3">
                  <div className="flex items-center justify-center gap-2 text-cyan-300 font-black text-xs uppercase tracking-wider">
                    <Sparkles size={14} />
                    <span>SMART PRINT UPLOAD (NO APP NEEDED)</span>
                  </div>

                  <p className="text-xs text-gray-300">
                    Upload documents, images, PDFs, or write text notes. Files are spooled directly to our counter printers.
                  </p>

                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <button
                      onClick={() => {
                        if (onOpenSmartForm) onOpenSmartForm();
                        else setSimulatedOrderModal(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/30 transition-transform active:scale-95"
                    >
                      <Upload size={14} />
                      <span>Upload Files & Print Now</span>
                    </button>

                    <a
                      href={`https://wa.me/${config.whatsapp}?text=Hello%20${encodeURIComponent(config.shopName)},%20I%20want%20to%20send%20a%20document%20for%20print.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/50 font-bold text-xs flex items-center gap-1.5 transition-transform active:scale-95"
                    >
                      <MessageCircle size={14} />
                      <span>Order via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* SERVICES & RATE CARD CATALOG */}
              {config.showRateCard && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-300">
                    <span className="flex items-center gap-1.5">
                      <IndianRupee size={13} className="text-cyan-400" />
                      <span>Official Store Rate Card</span>
                    </span>
                    <span className="text-[10px] text-gray-400">Zero hidden charges</span>
                  </div>

                  <div className="space-y-1.5">
                    {config.services.map((s) => (
                      <div
                        key={s.id}
                        className="p-2.5 rounded-xl bg-[#0d1433] border border-[#232d5c] flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <span>{s.name}</span>
                            {s.badge && (
                              <span className="px-1.5 py-0.2 rounded-md bg-amber-500/20 text-amber-300 text-[9px] border border-amber-500/30">
                                {s.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-gray-400">{s.unit}</div>
                        </div>

                        <div className="font-mono font-black text-emerald-400 text-xs">
                          ₹{s.price}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* BHARATQR INSTANT UPI COUNTER */}
              {config.showBharatQR && (
                <div className="p-3.5 rounded-2xl bg-[#0c1333] border border-cyan-500/30 flex items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <QrCode size={13} className="text-cyan-400" />
                      <span>Counter BharatQR UPI Desk</span>
                    </div>
                    <div className="text-[11px] text-gray-400 font-mono">{config.upiVpa}</div>
                    <div className="text-[10px] text-emerald-400 font-semibold">GPay • PhonePe • Paytm • BHIM</div>
                  </div>

                  <div className="w-12 h-12 bg-white rounded-lg p-1 shrink-0 flex items-center justify-center shadow-md">
                    <QrCode size={40} className="text-slate-900" />
                  </div>
                </div>
              )}

              {/* CUSTOMER REVIEWS */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-gray-300 flex items-center gap-1">
                  <Star size={13} className="text-amber-400 fill-amber-400" />
                  <span>Verified Customer Ratings</span>
                </div>
                {config.testimonials.map((t, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#0b1028] border border-[#1d264f] text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-200">{t.name}</span>
                      <div className="flex text-amber-400 text-[10px]">{"★".repeat(t.rating)}</div>
                    </div>
                    <p className="text-gray-400 italic">"{t.comment}"</p>
                  </div>
                ))}
              </div>

              {/* STORE FAQS */}
              {config.showFaq && (
                <div className="space-y-2 pt-2 border-t border-[#1f2854]">
                  <div className="text-xs font-bold text-gray-300">Frequently Asked Questions</div>
                  {config.faqs.map((faq, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#0c1230] border border-[#232d5c] text-[11px] space-y-1">
                      <div className="font-bold text-cyan-300">{faq.question}</div>
                      <div className="text-gray-400">{faq.answer}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* FOOTER */}
              <div className="text-center py-4 border-t border-[#1f2854] text-[10px] text-gray-500 space-y-1">
                <div>Powered by ePOG Retail SaaS Platform</div>
                <div className="text-gray-600 font-mono">STQC & DoD 5220.22-M Compliant Ephemeral Shredding</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SIMULATED ORDER MODAL */}
      {simulatedOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c1230] border border-cyan-500/40 rounded-3xl max-w-md w-full p-6 text-slate-100 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-400" />
                <span className="text-base font-bold text-white">Smart Upload Simulator</span>
              </div>
              <button onClick={() => setSimulatedOrderModal(false)} className="text-gray-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-gray-300">
              Customer successfully submitted files to <span className="text-cyan-300 font-bold">{config.shopName}</span>.
              The file is spooled directly into the counter queue with token #{config.currentToken}.
            </p>

            <div className="p-3 bg-[#131b40] rounded-xl font-mono text-xs text-emerald-300 flex items-center justify-between">
              <span>Token: #{config.currentToken}</span>
              <span>Status: Direct Spooled</span>
            </div>

            <button
              onClick={() => {
                setSimulatedOrderModal(false);
                if (onOpenSmartForm) onOpenSmartForm();
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs transition-colors"
            >
              Open Full Smart Filling Form
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
