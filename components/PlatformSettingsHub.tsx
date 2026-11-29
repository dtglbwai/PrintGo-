import React, { useState, useEffect } from "react";
import {
  Settings, Sliders, Shield, Printer, Landmark, CreditCard,
  HardDrive, Globe, Volume2, Lock, Save, RefreshCw, Download,
  Upload, Check, AlertCircle, Sparkles, Eye, Monitor, Cpu,
  Database, Trash2, Key, Bell, CheckCircle2, SlidersHorizontal,
  ChevronRight, Smartphone, Fingerprint, IndianRupee, Layers,
  FileSpreadsheet, ShieldCheck, ClipboardCheck, Activity, Award, Car
} from "lucide-react";
import { EPOGLogo, TruePOGLogo } from "./PrintGoLogo";
import { INDIAN_LANGUAGES, playIndianLanguageVoiceAnnouncement } from "../data/languages";
import { PaymentGatewayIntegrationSuite } from "./PaymentGatewayIntegrationSuite";

export interface PlatformSettingsState {
  // General & Organization
  orgName: string;
  storeTagline: string;
  environment: "production" | "kiosk_restricted" | "sandbox_test";
  defaultLanguage: string;
  currency: string;
  timezone: string;
  dateFormat: string;
  soundboxEnabled: boolean;
  soundboxVolume: number;
  soundboxSpeed: number;
  soundboxVoiceDialect: string;
  offlineAutoSync: boolean;

  // Hardware & Spooler
  spoolEngine: "raw_9100" | "windows_spooler" | "cups_bridge" | "cloud_relay";
  rawPort: number;
  defaultPaperSize: "A4" | "A3" | "Legal" | "Letter" | "CR80_PVC";
  defaultDpi: "1200" | "600" | "300";
  colorModeDefault: "auto" | "bw_forced" | "vivid_color";
  calibrationInterval: "on_startup" | "daily" | "manual";
  autoDuplex: "long_edge" | "short_edge" | "single_sided";
  spoolCacheLimitMb: number;
  autoRetryAttempts: number;

  // Govt KYC & STQC Compliance
  biometricDeviceType: "mantra_mfs100" | "morpho_mso1300" | "startek_fm220" | "secugen_hamster";
  biometricSecurityLevel: "L1_registered" | "L0_legacy";
  nodalDscProvider: "epass2003" | "mtoken" | "watchdata";
  tehsildarDscPinCache: "require_always" | "cache_15min" | "cache_session";
  stqcComplianceMode: "strict_dod_7pass" | "standard_wipe" | "archive_retain";
  pfmsDbtGatewayMode: "production_live" | "npc_switch_sandbox";
  digilockerPartnerId: string;

  // FinTech, ePOGpay & POS
  merchantCspCode: string;
  sponsorBank: "sbi" | "icici" | "canara" | "bob" | "hdfc";
  aepsDailyCeiling: number;
  microAtmBluetoothId: string;
  autoPrintThermalSlip: boolean;
  thermalSlipRollSize: "2_inch" | "3_inch";
  bharatQrVpa: string;
  cashDrawerClosureReminderTime: string;

  // Security, RBAC & Data Retention
  masterOperatorPin: string;
  inactivityLockMinutes: number;
  citizenDocShredInterval: "immediate" | "1_hour" | "24_hours" | "manual";
  auditLogRetentionDays: number;
  enforcePinOnCashDrawer: boolean;
  apiKeyRotationDays: number;

  // Appearance & Display
  visualTheme: "cyber_navy" | "obsidian_dark" | "slate_studio" | "high_contrast";
  logoShinyLevel: "ultra" | "standard" | "subtle";
  logoArtisticFont?: "righteous" | "unbounded" | "syne" | "orbitron";
  fontSizeScale: "100" | "110" | "125" | "140";
  defaultTilesView: "grid_3d" | "icon_matrix" | "full_gui_dashboard";
  enableAnimations: boolean;

  // Storage & Spreadsheets
  defaultSpreadsheetFormat: "xlsx" | "csv" | "tsv" | "json";
  autoBackupFrequency: "hourly" | "daily" | "on_shift_close" | "manual";
}

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettingsState = {
  orgName: "ePOG Retail Print & FinTech Hub",
  storeTagline: "Commercial DTP, Xerox, AePS CSP & Government KYC Desk",
  environment: "production",
  defaultLanguage: "en",
  currency: "INR",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
  soundboxEnabled: true,
  soundboxVolume: 85,
  soundboxSpeed: 1.0,
  soundboxVoiceDialect: "en-IN",
  offlineAutoSync: true,

  spoolEngine: "raw_9100",
  rawPort: 9100,
  defaultPaperSize: "A4",
  defaultDpi: "1200",
  colorModeDefault: "auto",
  calibrationInterval: "on_startup",
  autoDuplex: "long_edge",
  spoolCacheLimitMb: 500,
  autoRetryAttempts: 3,

  biometricDeviceType: "mantra_mfs100",
  biometricSecurityLevel: "L1_registered",
  nodalDscProvider: "epass2003",
  tehsildarDscPinCache: "cache_15min",
  stqcComplianceMode: "strict_dod_7pass",
  pfmsDbtGatewayMode: "production_live",
  digilockerPartnerId: "DL-EPOG-2026-KA",

  merchantCspCode: "CSP-KA-849201",
  sponsorBank: "sbi",
  aepsDailyCeiling: 25000,
  microAtmBluetoothId: "MATM-DTP-9821-BT",
  autoPrintThermalSlip: true,
  thermalSlipRollSize: "3_inch",
  bharatQrVpa: "epog.store@icici",
  cashDrawerClosureReminderTime: "21:00",

  masterOperatorPin: "849201",
  inactivityLockMinutes: 15,
  citizenDocShredInterval: "24_hours",
  auditLogRetentionDays: 90,
  enforcePinOnCashDrawer: true,
  apiKeyRotationDays: 30,

  visualTheme: "cyber_navy",
  logoShinyLevel: "ultra",
  logoArtisticFont: "righteous",
  fontSizeScale: "100",
  defaultTilesView: "grid_3d",
  enableAnimations: true,

  defaultSpreadsheetFormat: "xlsx",
  autoBackupFrequency: "daily",
};

const STORAGE_KEY = "truepog_platform_settings_v1";

interface Props {
  currentLang?: string;
  onClose?: () => void;
  onApplyThemeChange?: (theme: string) => void;
  onOpenSopMonitor?: () => void;
  onOpenVehicleQr?: () => void;
}

export const PlatformSettingsHub: React.FC<Props> = ({
  currentLang = "en",
  onClose,
  onApplyThemeChange,
  onOpenSopMonitor,
  onOpenVehicleQr,
}) => {
  const [settings, setSettings] = useState<PlatformSettingsState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_PLATFORM_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Failed to read settings from localStorage", e);
    }
    return DEFAULT_PLATFORM_SETTINGS;
  });

  const [activeTab, setActiveTab] = useState<
    "general" | "hardware" | "govt_kyc" | "fintech_pos" | "payment_gateways" | "sop_compliance" | "security_rbac" | "appearance" | "backup_db"
  >("general");

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const updateSetting = <K extends keyof PlatformSettingsState>(
    key: K,
    value: PlatformSettingsState[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setIsDirty(true);
  };

  const handleSaveAll = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      setIsDirty(false);
      showToast("✓ All Platform & Standard Settings saved to local persistent storage!");
      if (onApplyThemeChange) {
        onApplyThemeChange(settings.visualTheme);
      }
    } catch (e) {
      showToast("❌ Failed to persist settings to storage");
    }
  };

  const handleResetToDefaults = () => {
    setSettings(DEFAULT_PLATFORM_SETTINGS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PLATFORM_SETTINGS));
    setIsDirty(false);
    setShowResetModal(false);
    showToast("✓ Reset all platform settings to default ePOG configuration!");
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `ePOG_Platform_Settings_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("✓ Exported TruePOG Platform Settings JSON backup file!");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        setSettings({ ...DEFAULT_PLATFORM_SETTINGS, ...parsed });
        setIsDirty(true);
        showToast("✓ Settings configuration loaded from JSON file!");
      } catch (err) {
        showToast("❌ Invalid settings JSON file");
      }
    };
    reader.readAsText(file);
  };

  const handleTestSoundbox = () => {
    playIndianLanguageVoiceAnnouncement(
      `TruePOG Soundbox test alert. Received payment of fifty rupees at ${settings.orgName}.`,
      settings.defaultLanguage
    );
    showToast(`🔊 Playing Soundbox test voice at ${settings.soundboxVolume}% volume!`);
  };

  return (
    <div className="w-full bg-[#080b1a] border border-[#232d5c] rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Subtle Gradient Flares */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* HEADER: TRUEPOG BRANDING & SETTINGS CONTROLS                               */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 flex items-center justify-center text-white shadow-xl shadow-purple-500/20 border border-white/20">
              <Settings size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  ePOG Platform & Standard Settings
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase">
                  ENTERPRISE OS CONFIG
                </span>
                {isDirty && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                    UNSAVED CHANGES
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Configure platform parameters, driverless printer spoolers, STQC/DoD KYC compliance, ePOGpay CSP banking, RBAC security policies, and theme scaling.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons: Save, Export, Import, Reset */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExportJson}
            title="Download Settings JSON"
            className="px-3 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-xs font-bold text-gray-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Download size={13} className="text-cyan-400" />
            <span className="hidden sm:inline">Export JSON</span>
          </button>

          <label className="px-3 py-1.5 rounded-xl bg-[#12193b] hover:bg-[#1a2350] border border-[#232d5c] text-xs font-bold text-gray-300 flex items-center gap-1.5 transition-all shadow-sm cursor-pointer">
            <Upload size={13} className="text-emerald-400" />
            <span className="hidden sm:inline">Import JSON</span>
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>

          <button
            onClick={() => setShowResetModal(true)}
            title="Reset to Factory Defaults"
            className="px-3 py-1.5 rounded-xl bg-[#12193b] hover:bg-rose-950/40 border border-rose-500/30 text-xs font-bold text-rose-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw size={13} />
            <span className="hidden sm:inline">Reset Defaults</span>
          </button>

          <button
            onClick={handleSaveAll}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-cyan-500/25 transition-all active:scale-95"
          >
            <Save size={14} />
            <span>Save Settings</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SETTINGS CATEGORY NAVIGATION TABS                                         */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 relative z-10" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "general", label: "General & Org", icon: Globe },
          { key: "hardware", label: "Printers & Spooler", icon: Printer },
          { key: "govt_kyc", label: "Govt KYC & STQC", icon: Landmark },
          { key: "fintech_pos", label: "ePOGpay & Counter POS", icon: CreditCard },
          { key: "payment_gateways", label: "Payment Gateways & PG Suite", icon: Key },
          { key: "sop_compliance", label: "SOP & Live Audit Sentinel", icon: ClipboardCheck },
          { key: "security_rbac", label: "Security & Retention", icon: ShieldCheck },
          { key: "appearance", label: "Display & 3D Logo", icon: Sliders },
          { key: "backup_db", label: "Backups & Storage", icon: Database },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20"
                  : "bg-[#0e1538] border border-[#1e2752] text-gray-400 hover:text-white"
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB CONTENT PANELS                                                        */}
      {/* ========================================================================= */}
      <div className="relative z-10 space-y-6">
        {/* 1. GENERAL & ORGANIZATION SETTINGS */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Globe size={16} className="text-cyan-400" />
                <span>Platform Identity & Profile</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Organization / Network Name</label>
                  <input
                    type="text"
                    value={settings.orgName}
                    onChange={(e) => updateSetting("orgName", e.target.value)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Storefront Tagline / Headline</label>
                  <input
                    type="text"
                    value={settings.storeTagline}
                    onChange={(e) => updateSetting("storeTagline", e.target.value)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Deployment Environment</label>
                  <select
                    value={settings.environment}
                    onChange={(e) => updateSetting("environment", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="production">Production Live (All 12 Modules Full Access)</option>
                    <option value="kiosk_restricted">Kiosk Restricted Mode (Lock Admin & Settings)</option>
                    <option value="sandbox_test">Sandbox Test (Mock Payments & Virtual Printers)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Volume2 size={16} className="text-amber-400" />
                <span>Audio Soundbox & Localization</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                  <div>
                    <span className="font-bold text-white block">Soundbox Audio Alerts</span>
                    <span className="text-[11px] text-gray-400">Play spoken voice receipt upon UPI & AePS payment</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.soundboxEnabled}
                    onChange={(e) => updateSetting("soundboxEnabled", e.target.checked)}
                    className="w-5 h-5 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400 font-bold">Soundbox Volume:</span>
                    <span className="text-cyan-400 font-mono font-bold">{settings.soundboxVolume}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={settings.soundboxVolume}
                    onChange={(e) => updateSetting("soundboxVolume", Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">System Language</label>
                    <select
                      value={settings.defaultLanguage}
                      onChange={(e) => updateSetting("defaultLanguage", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      {INDIAN_LANGUAGES.map((l) => (
                        <option key={l.code} value={l.code}>
                          {l.name} ({l.nativeName})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Currency & Region</label>
                    <select
                      value={settings.currency}
                      onChange={(e) => updateSetting("currency", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      <option value="INR">₹ INR (Indian Rupee)</option>
                      <option value="USD">$ USD (US Dollar)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleTestSoundbox}
                  className="w-full py-2 rounded-xl bg-[#141e48] hover:bg-cyan-500/20 text-cyan-300 border border-[#232d5c] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Volume2 size={13} />
                  <span>Test Soundbox Voice Chime</span>
                </button>
              </div>
            </div>

            {/* Vehicle Parking QR Service Card */}
            {onOpenVehicleQr && (
              <div className="md:col-span-2 bg-[#0b102b] border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-black border border-amber-500/40 shrink-0">
                    <Car size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-black text-white flex items-center gap-2">
                      <span>Vehicle Parked Owner Finding QR Decal Studio</span>
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40">Active</span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      Configure weatherproof stickers, 80mm thermal rolls, and CR80 PVC card layouts for vehicle emergency contacts.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenVehicleQr}
                  className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shrink-0 hover:from-amber-300 hover:to-orange-300 transition-all cursor-pointer shadow-md shadow-amber-500/20 active:scale-95"
                >
                  <Car size={13} />
                  <span>Launch Vehicle QR Studio</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* 2. HARDWARE & PRINTER SPOOLER SETTINGS */}
        {activeTab === "hardware" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Printer size={16} className="text-cyan-400" />
                <span>Driverless Spool Engine & Ports</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Primary Spool Bridge Protocol</label>
                  <select
                    value={settings.spoolEngine}
                    onChange={(e) => updateSetting("spoolEngine", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="raw_9100">TCP Port 9100 RAW Socket (High-Speed Driverless)</option>
                    <option value="windows_spooler">Windows Print Spooler Service (Win32 GDI)</option>
                    <option value="cups_bridge">Linux / Mac CUPS Daemon</option>
                    <option value="cloud_relay">TruePOG Cloud Remote Relay Bridge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">RAW Socket Listening Port</label>
                  <input
                    type="number"
                    value={settings.rawPort}
                    onChange={(e) => updateSetting("rawPort", Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono"
                  />
                  <span className="text-[10px] text-gray-400 mt-0.5 block">Standard RAW port is 9100 for HP, Canon & Epson copiers.</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Default Paper Medium</label>
                    <select
                      value={settings.defaultPaperSize}
                      onChange={(e) => updateSetting("defaultPaperSize", e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      <option value="A4">A4 (75 / 100 GSM)</option>
                      <option value="A3">A3 Heavy Poster</option>
                      <option value="Legal">Legal (Govt Stamp Paper)</option>
                      <option value="CR80_PVC">CR80 PVC UV Smart Card</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Print Resolution</label>
                    <select
                      value={settings.defaultDpi}
                      onChange={(e) => updateSetting("defaultDpi", e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      <option value="1200">1200 DPI (High-Definition)</option>
                      <option value="600">600 DPI (Standard Text)</option>
                      <option value="300">300 DPI (Draft Speed)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Cpu size={16} className="text-blue-400" />
                <span>Calibration & Spool Buffer Cache</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Head Calibration Test Interval</label>
                  <select
                    value={settings.calibrationInterval}
                    onChange={(e) => updateSetting("calibrationInterval", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="on_startup">On Shop Startup (Auto-Print Alignment Page)</option>
                    <option value="daily">Daily Morning Shift Opening</option>
                    <option value="manual">Manual Operator Trigger Only</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Spool Buffer Size</label>
                    <select
                      value={settings.spoolCacheLimitMb}
                      onChange={(e) => updateSetting("spoolCacheLimitMb", Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value={250}>250 MB</option>
                      <option value={500}>500 MB (Recommended)</option>
                      <option value={1024}>1024 MB (High-Volume)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Failed Job Auto-Retries</label>
                    <select
                      value={settings.autoRetryAttempts}
                      onChange={(e) => updateSetting("autoRetryAttempts", Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value={1}>1 Attempt</option>
                      <option value={3}>3 Attempts</option>
                      <option value={5}>5 Attempts</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#080d24] border border-[#1b2552] text-gray-400 leading-relaxed text-[11px]">
                  💡 Universal matrix automatically translates PCL6, PostScript, and ESC/P-R raster bytecodes for HP, Canon, Epson and Xerox machines without vendor CD drivers.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. GOVT KYC & STQC COMPLIANCE SETTINGS */}
        {activeTab === "govt_kyc" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Landmark size={16} className="text-amber-400" />
                <span>UIDAI Biometric & DSC Hardware</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Biometric Fingerprint Scanner Model</label>
                  <select
                    value={settings.biometricDeviceType}
                    onChange={(e) => updateSetting("biometricDeviceType", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="mantra_mfs100">Mantra MFS100 / MFS110 L1 Optical Scanner</option>
                    <option value="morpho_mso1300">Idemia Morpho MSO 1300 E3 Fingerprint</option>
                    <option value="startek_fm220">Startek FM220U UIDAI Certified Scanner</option>
                    <option value="secugen_hamster">SecuGen Hamster Pro 20 USB Reader</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">UIDAI RD Service Security Level</label>
                  <select
                    value={settings.biometricSecurityLevel}
                    onChange={(e) => updateSetting("biometricSecurityLevel", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="L1_registered">UIDAI L1 Registered Device (Mandatory Compliant)</option>
                    <option value="L0_legacy">L0 Legacy RD Mode (Testing / Grandfathered)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Tehsildar Class-3 DSC Token</label>
                  <select
                    value={settings.nodalDscProvider}
                    onChange={(e) => updateSetting("nodalDscProvider", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="epass2003">ePass2003 Auto-Crypto USB Token</option>
                    <option value="mtoken">mToken CryptoID FIPS 140-2 Level 3</option>
                    <option value="watchdata">WatchData PROXKey USB Dongle</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span>STQC Audit & PFMS Direct Clearing</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">STQC Compliance Audit Mode</label>
                  <select
                    value={settings.stqcComplianceMode}
                    onChange={(e) => updateSetting("stqcComplianceMode", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="strict_dod_7pass">Strict STQC + DoD 5220.22-M 7-Pass Shredding</option>
                    <option value="standard_wipe">Standard Single-Pass Zero Out (Fast Wipe)</option>
                    <option value="archive_retain">Audited Compliance Archive Retention (Encrypted)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">PFMS Direct Benefit Transfer Gateway</label>
                  <select
                    value={settings.pfmsDbtGatewayMode}
                    onChange={(e) => updateSetting("pfmsDbtGatewayMode", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="production_live">Live PFMS / NPCI DBT Gateway (Real Bank Disbursals)</option>
                    <option value="npc_switch_sandbox">PFMS NPCI Testing Sandbox (Simulated Aadhaar Seeded)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">DigiLocker Partner Client ID</label>
                  <input
                    type="text"
                    value={settings.digilockerPartnerId}
                    onChange={(e) => updateSetting("digilockerPartnerId", e.target.value)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. FINTECH, EPOGPAY & COUNTER POS SETTINGS */}
        {activeTab === "fintech_pos" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <CreditCard size={16} className="text-purple-400" />
                <span>ePOGpay CSP & AePS Banking</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Merchant CSP Code</label>
                    <input
                      type="text"
                      value={settings.merchantCspCode}
                      onChange={(e) => updateSetting("merchantCspCode", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Settlement Bank</label>
                    <select
                      value={settings.sponsorBank}
                      onChange={(e) => updateSetting("sponsorBank", e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      <option value="sbi">State Bank of India (SBI)</option>
                      <option value="icici">ICICI Bank CSP</option>
                      <option value="canara">Canara Bank</option>
                      <option value="bob">Bank of Baroda</option>
                      <option value="hdfc">HDFC Bank</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Daily AePS Withdrawal Limit per Aadhaar</label>
                  <select
                    value={settings.aepsDailyCeiling}
                    onChange={(e) => updateSetting("aepsDailyCeiling", Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono text-xs"
                  >
                    <option value={10000}>₹10,000 (Standard RBI Ceiling)</option>
                    <option value={25000}>₹25,000 (Authorized Business Banking)</option>
                    <option value={50000}>₹50,000 (High-Value Merchant Desk)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">BharatQR / UPI Store VPA</label>
                  <input
                    type="text"
                    value={settings.bharatQrVpa}
                    onChange={(e) => updateSetting("bharatQrVpa", e.target.value)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Printer size={16} className="text-pink-400" />
                <span>Thermal Slip Receipts & Shift Closure</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                  <div>
                    <span className="font-bold text-white block">Auto-Print Thermal Receipt</span>
                    <span className="text-[11px] text-gray-400">Trigger ESC/POS printer on successful cash transaction</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.autoPrintThermalSlip}
                    onChange={(e) => updateSetting("autoPrintThermalSlip", e.target.checked)}
                    className="w-5 h-5 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Thermal Paper Roll</label>
                    <select
                      value={settings.thermalSlipRollSize}
                      onChange={(e) => updateSetting("thermalSlipRollSize", e.target.value as any)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                    >
                      <option value="3_inch">80mm (3-Inch Standard)</option>
                      <option value="2_inch">58mm (2-Inch Handheld)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Shift Closure Reminder</label>
                    <input
                      type="time"
                      value={settings.cashDrawerClosureReminderTime}
                      onChange={(e) => updateSetting("cashDrawerClosureReminderTime", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4B. PAYMENT GATEWAYS & PG INTEGRATION SUITE */}
        {activeTab === "payment_gateways" && (
          <div className="animate-fadeIn">
            <PaymentGatewayIntegrationSuite currentLang={currentLang} />
          </div>
        )}

        {/* 4C. STANDARD OPERATING PROCEDURE (SOP) SYSTEM & MONITORING SETTINGS */}
        {activeTab === "sop_compliance" && (
          <div className="space-y-5 animate-fadeIn">
            {/* Quick Launch Hero Banner */}
            <div className="bg-gradient-to-r from-blue-900/60 via-indigo-900/40 to-cyan-900/60 border border-cyan-500/40 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold border border-cyan-400/40 shrink-0">
                  <ClipboardCheck size={26} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-black text-white">Standard Operating Procedure (SOP) Master Sentinel</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      10 SUITES • 99.4% STQC CERTIFIED
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 mt-1 max-w-2xl leading-relaxed">
                    Interactive SOP execution desk covering UIDAI L1 biometric capture, RAW 9100 printer nozzle calibration, ePOGpay cash ledger tally, DoD 5220.22-M 7-pass wiping, 15-min delivery SLA, Govt welfare scheme KYC, legal deeds, and GST invoicing.
                  </p>
                </div>
              </div>

              {onOpenSopMonitor && (
                <button
                  onClick={onOpenSopMonitor}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 shrink-0 cursor-pointer active:scale-95 transition-all"
                >
                  <Activity size={15} />
                  <span>Open Full SOP System Monitor</span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>

            {/* Regulatory Compliance Policies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
                <h4 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                  <ShieldCheck size={16} className="text-cyan-400" />
                  <span>SOP Shift Enforcement & Hardware Verification</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                    <div>
                      <span className="font-bold text-white block">Mandatory Shift Opening Verification</span>
                      <span className="text-[11px] text-gray-400">Require SOP-HW-02 & SOP-KYC-01 sign-off before unlocking print jobs</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={true}
                      className="w-5 h-5 accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                    <div>
                      <span className="font-bold text-white block">Automated Real-Time Telemetry Radar</span>
                      <span className="text-[11px] text-gray-400">Continuous 250ms background port and latency diagnostics</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={true}
                      className="w-5 h-5 accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">STQC L1 Biometric Sensor Tolerance Mode</label>
                    <select
                      defaultValue="strict"
                      className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value="strict">STQC Strict L1 (Encrypted Biometric Token Only)</option>
                      <option value="hybrid">Hybrid L1/L0 Auto-Fallback</option>
                      <option value="permissive">Sandbox Simulation Mode</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
                <h4 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                  <Award size={16} className="text-amber-400" />
                  <span>Audit Logging & Incident CAPA Protocol</span>
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">DoD 5220.22-M Overwrite Pattern</label>
                    <select
                      defaultValue="7pass"
                      className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value="7pass">7-Pass Cryptographic Shred (DoD 5220.22-M Certified)</option>
                      <option value="3pass">3-Pass Quick Overwrite (Standard Retail)</option>
                      <option value="single">Single Pass Zero-Fill</option>
                    </select>
                    <span className="text-[10px] text-gray-400 mt-0.5 block">Applied to citizen Aadhaar PDFs, passport photos & spool files post-print.</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                    <div>
                      <span className="font-bold text-white block">Emergency BCP WAN Auto-Failover</span>
                      <span className="text-[11px] text-gray-400">Seamless switch to secondary 4G dongle without session loss</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={true}
                      className="w-5 h-5 accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                    <div>
                      <span className="font-bold text-white block">Thermal POS Z-Report Auto-Spool</span>
                      <span className="text-[11px] text-gray-400">Auto-print reconciliation slip at shift closure</span>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={true}
                      className="w-5 h-5 accent-cyan-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick 10 SOP Directory Cards Preview */}
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-3">
              <span className="text-xs font-mono font-bold text-gray-400 uppercase">
                Active Standard Operating Procedures (10 Suites In Registry):
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-[11px]">
                {[
                  { code: "SOP-KYC-01", name: "Biometric & Masking", freq: "Per Txn" },
                  { code: "SOP-HW-02", name: "RAW 9100 Calib", freq: "Daily" },
                  { code: "SOP-FIN-03", name: "ePOGpay Cash Tally", freq: "Shift Close" },
                  { code: "SOP-SEC-04", name: "DoD Data Wipe", freq: "Auto 60s" },
                  { code: "SOP-OPS-05", name: "15-Min Express SLA", freq: "Per Order" },
                  { code: "SOP-BCP-06", name: "Disaster 4G Failover", freq: "Emergency" },
                  { code: "SOP-SCH-07", name: "Govt Welfare DBT", freq: "Per Citizen" },
                  { code: "SOP-LEG-08", name: "e-Stamp Deed Fuser", freq: "Per Deed" },
                  { code: "SOP-CYB-09", name: "USB Threat Sandbox", freq: "Continuous" },
                  { code: "SOP-POS-10", name: "GST POS & Z-Report", freq: "Daily" },
                ].map((s, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#080d26] border border-[#1f2854] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-black bg-cyan-500/20 text-cyan-300">{s.code}</span>
                      <span className="text-[9px] text-gray-400 font-mono">{s.freq}</span>
                    </div>
                    <div className="font-bold text-white text-[11px] line-clamp-1">{s.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. SECURITY, RBAC & RETENTION SETTINGS */}
        {activeTab === "security_rbac" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Lock size={16} className="text-rose-400" />
                <span>Access Control & PIN Lock</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Master Operator Store PIN</label>
                  <input
                    type="password"
                    maxLength={6}
                    value={settings.masterOperatorPin}
                    onChange={(e) => updateSetting("masterOperatorPin", e.target.value)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white font-mono tracking-widest text-center text-sm"
                  />
                  <span className="text-[10px] text-gray-400 mt-0.5 block">Used to unlock cash drawer, admin engine and settings.</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                  <div>
                    <span className="font-bold text-white block">Enforce PIN on Cash Drawer</span>
                    <span className="text-[11px] text-gray-400">Require PIN every time cash drawer is opened</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.enforcePinOnCashDrawer}
                    onChange={(e) => updateSetting("enforcePinOnCashDrawer", e.target.checked)}
                    className="w-5 h-5 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Inactivity Screen Lock Timeout</label>
                  <select
                    value={settings.inactivityLockMinutes}
                    onChange={(e) => updateSetting("inactivityLockMinutes", Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                  >
                    <option value={5}>5 Minutes (High Security)</option>
                    <option value={15}>15 Minutes (Standard Retail)</option>
                    <option value={30}>30 Minutes</option>
                    <option value={0}>Never (Kiosk Counter Mode)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Trash2 size={16} className="text-red-400" />
                <span>DoD 5220.22-M Data Shredding & Logs</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Citizen Identity Document Shredding Interval</label>
                  <select
                    value={settings.citizenDocShredInterval}
                    onChange={(e) => updateSetting("citizenDocShredInterval", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="immediate">Immediate (Zero Retention - Shred on Print Done)</option>
                    <option value="1_hour">1 Hour (Allow customer reprint window)</option>
                    <option value="24_hours">24 Hours (Standard Retail End-of-Day Wipe)</option>
                    <option value="manual">Manual Wipe Only (Operator Audit)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Audit Log Retention</label>
                    <select
                      value={settings.auditLogRetentionDays}
                      onChange={(e) => updateSetting("auditLogRetentionDays", Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value={30}>30 Days</option>
                      <option value={90}>90 Days</option>
                      <option value={365}>365 Days</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold mb-1">API Key Rotation</label>
                    <select
                      value={settings.apiKeyRotationDays}
                      onChange={(e) => updateSetting("apiKeyRotationDays", Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                    >
                      <option value={30}>Every 30 Days</option>
                      <option value={90}>Every 90 Days</option>
                      <option value={180}>Every 180 Days</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. APPEARANCE, THEME & 3D LOGO SETTINGS */}
        {activeTab === "appearance" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Sliders size={16} className="text-cyan-400" />
                <span>ePOG Logo & Unique Artistic Font Look</span>
              </h3>

              <div className="space-y-4 text-xs">
                {/* Live Logo Preview Box */}
                <div className="p-4 rounded-2xl bg-[#060a1d] border border-[#1f2a58] flex flex-col items-center justify-center text-center space-y-2">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">
                    Live 3D Logo Preview • Click Font Pills Below
                  </span>
                  <div className="py-2">
                    <EPOGLogo
                      size="lg"
                      showTagline={true}
                      tagline={settings.storeTagline}
                      artisticFont={settings.logoArtisticFont || "righteous"}
                      interactiveFontSwitch={true}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Unique Artistic Font Style</label>
                  <select
                    value={settings.logoArtisticFont || "righteous"}
                    onChange={(e) => updateSetting("logoArtisticFont", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-bold"
                  >
                    <option value="righteous">Righteous — Unique Cyber Art Curve & Aesthetic Swirl (Catchy)</option>
                    <option value="unbounded">Unbounded — Ultra-Wide Modern Scandinavian Geometric (Bold)</option>
                    <option value="syne">Syne — Distinctive Modern Sculptural Letterforms (Artistic)</option>
                    <option value="orbitron">Orbitron — Sci-Fi Precision Tech & Laser Cut (Futuristic)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">3D Embossed Shiny Intensity</label>
                  <select
                    value={settings.logoShinyLevel}
                    onChange={(e) => updateSetting("logoShinyLevel", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="ultra">Ultra Shiny 3D Embossed (Vivid Chroma & Glints)</option>
                    <option value="standard">Standard 3D Bevel (Clean Emboss)</option>
                    <option value="subtle">Subtle Metallic (Minimalist)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Font Size Scale</label>
                  <select
                    value={settings.fontSizeScale}
                    onChange={(e) => updateSetting("fontSizeScale", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs font-mono"
                  >
                    <option value="100">100% (Standard Desktop)</option>
                    <option value="110">110% (Comfortable Viewing)</option>
                    <option value="125">125% (Counter POS Optimized)</option>
                    <option value="140">140% (Kiosk Touchscreen)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <Layers size={16} className="text-indigo-400" />
                <span>Visual Theme & Modules View</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Platform Visual Theme</label>
                  <select
                    value={settings.visualTheme}
                    onChange={(e) => updateSetting("visualTheme", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="cyber_navy">Deep Cyber Navy (Default TruePOG)</option>
                    <option value="obsidian_dark">Obsidian OLED Black (Ultra High-Contrast)</option>
                    <option value="slate_studio">Slate Studio Minimalist</option>
                    <option value="high_contrast">High-Contrast CSC Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Default Modules Tiles View Mode</label>
                  <select
                    value={settings.defaultTilesView}
                    onChange={(e) => updateSetting("defaultTilesView", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="grid_3d">3D GUI Tiles (Vibrant cards with mini widgets)</option>
                    <option value="icon_matrix">Dense Icon Matrix Launcher</option>
                    <option value="full_gui_dashboard">All Modules Live GUI Dashboard</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#080d24] border border-[#1b2552]">
                  <div>
                    <span className="font-bold text-white block">Micro-Interactions & Animations</span>
                    <span className="text-[11px] text-gray-400">Smooth hover scales and pulse indicators</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.enableAnimations}
                    onChange={(e) => updateSetting("enableAnimations", e.target.checked)}
                    className="w-5 h-5 accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. BACKUP, SPREADSHEETS & STORAGE SETTINGS */}
        {activeTab === "backup_db" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-fadeIn">
            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <FileSpreadsheet size={16} className="text-emerald-400" />
                <span>Spreadsheet DBMS Export Formats</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Default Spreadsheet Download Format</label>
                  <select
                    value={settings.defaultSpreadsheetFormat}
                    onChange={(e) => updateSetting("defaultSpreadsheetFormat", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="xlsx">Microsoft Excel (.xls / XML Spreadsheet - Formatted)</option>
                    <option value="csv">Standard CSV (UTF-8 BOM Encoded)</option>
                    <option value="tsv">Tab-Separated Values (.tsv)</option>
                    <option value="json">Full JSON Database Dump</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">Auto-Backup Frequency</label>
                  <select
                    value={settings.autoBackupFrequency}
                    onChange={(e) => updateSetting("autoBackupFrequency", e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#080d24] border border-[#232d5c] rounded-xl text-white text-xs"
                  >
                    <option value="hourly">Hourly Auto-Snapshot</option>
                    <option value="daily">Daily Midnight Auto-Backup</option>
                    <option value="on_shift_close">On Shift End Drawer Closure</option>
                    <option value="manual">Manual Operator Export Only</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-[#0b102b] border border-[#1e2752] rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2 border-b border-[#1b2552] pb-3">
                <HardDrive size={16} className="text-blue-400" />
                <span>Local Storage Quota & Reset</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[#080d24] border border-[#1b2552] space-y-2">
                  <div className="flex justify-between font-mono">
                    <span className="text-gray-400">Settings Store:</span>
                    <span className="text-cyan-300 font-bold">{STORAGE_KEY}</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-gray-400">Sync Status:</span>
                    <span className="text-emerald-400 font-bold">Synchronized in Browser Storage</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      localStorage.removeItem("truepog_cached_spool_jobs");
                      showToast("✓ Temporary spool cache cleared!");
                    }}
                    className="w-full py-2 rounded-xl bg-[#141e48] hover:bg-[#1c2960] text-gray-200 border border-[#232d5c] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <Trash2 size={13} className="text-amber-400" />
                    <span>Clear Temporary Spool Cache</span>
                  </button>

                  <button
                    onClick={() => setShowResetModal(true)}
                    className="w-full py-2 rounded-xl bg-rose-950/30 hover:bg-rose-900/40 text-rose-300 border border-rose-500/40 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <RefreshCw size={13} />
                    <span>Restore Factory Defaults</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* RESET CONFIRMATION MODAL                                                  */}
      {/* ========================================================================= */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0b102b] border border-rose-500/40 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-scaleUp">
            <div className="flex items-center gap-3 text-rose-400">
              <AlertCircle size={28} />
              <h3 className="text-lg font-black text-white">Reset to ePOG Defaults?</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              This will restore all organization names, printer spooler ports, KYC compliance options, ePOGpay CSP configurations, and theme parameters back to default factory settings.
            </p>
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2 rounded-xl bg-[#12193b] text-gray-300 hover:text-white text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleResetToDefaults}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black shadow-lg shadow-rose-600/30"
              >
                Yes, Reset All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
