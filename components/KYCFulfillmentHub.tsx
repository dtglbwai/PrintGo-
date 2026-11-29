import React, { useState } from "react";
import {
  ShieldCheck, CheckCircle2, QrCode, Lock, Printer, Download, Sparkles,
  Building2, Landmark, Search, ArrowRight, ArrowLeft, RefreshCw, FileText,
  CreditCard, Award, Zap, Check, Truck, Store, ExternalLink, Filter, HelpCircle,
  Camera, Fingerprint, Wallet, Smartphone, Volume2, Image as ImageIcon, Layers, Globe
} from "lucide-react";
import { CENTRAL_KYC_SERVICES, STATE_KYC_SERVICES, ALL_KYC_SERVICES } from "../data/kycServices";
import { LAMINATION_OPTIONS } from "../data/laminationOptions";
import { KYCServiceItem, OutputFormat, LaminationType } from "../types";
import { DocumentRenderer } from "./DocumentRenderer";
import { CameraCaptureModal } from "./CameraCaptureModal";
import { BiometricAuthModal, BiometricAuthResult } from "./BiometricAuthModal";
import { UPIPaymentGatewayModal, PaymentResult } from "./UPIPaymentGatewayModal";
import { LanguageSelector } from "./LanguageSelector";
import { StatePlatformDirectory } from "./StatePlatformDirectory";
import { GovernmentSchemesComplianceHub } from "./GovernmentSchemesComplianceHub";
import { getTranslation, playIndianLanguageVoiceAnnouncement, INDIAN_LANGUAGES } from "../data/languages";

interface KYCFulfillmentHubProps {
  onAddToCart?: (item: any) => void;
  onInstantSpool?: (service: KYCServiceItem, data: any) => void;
  compact?: boolean;
  currentLang?: string;
  onLanguageChange?: (langCode: string) => void;
}

export const KYCFulfillmentHub: React.FC<KYCFulfillmentHubProps> = ({
  onAddToCart,
  onInstantSpool,
  compact = false,
  currentLang: propLang = "en",
  onLanguageChange: propOnLangChange,
}) => {
  const [internalLang, setInternalLang] = useState(propLang);
  const currentLang = propOnLangChange ? propLang : internalLang;
  const handleLangChange = (code: string) => {
    setInternalLang(code);
    if (propOnLangChange) propOnLangChange(code);
  };

  const [activeTab, setActiveTab] = useState<
    "all" | "schemes_compliance" | "state_portals" | "certificates" | "cards" | "central" | "state"
  >("all");
  const [selectedService, setSelectedService] = useState<KYCServiceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [step, setStep] = useState<"select" | "fill" | "verify_otp" | "preview" | "order_success">("select");
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [otp, setOtp] = useState("482910");
  const [isVerifying, setIsVerifying] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<"delivery" | "counter">("delivery");
  const [selectedLamination, setSelectedLamination] = useState<LaminationType>("a4_125_glossy");

  // Modals state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isBiometricOpen, setIsBiometricOpen] = useState(false);
  const [isUpiGatewayOpen, setIsUpiGatewayOpen] = useState(false);
  const [biometricResult, setBiometricResult] = useState<BiometricAuthResult | null>(null);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);

  const services = activeTab === "all"
    ? ALL_KYC_SERVICES
    : activeTab === "certificates"
    ? ALL_KYC_SERVICES.filter(s => s.outputFormat === "a4_certificate")
    : activeTab === "cards"
    ? ALL_KYC_SERVICES.filter(s => s.outputFormat === "pvc_smart_card")
    : activeTab === "central"
    ? CENTRAL_KYC_SERVICES
    : STATE_KYC_SERVICES;

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.state && s.state.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSelectService = (service: KYCServiceItem) => {
    setSelectedService(service);
    setBiometricResult(null);
    setPaymentResult(null);
    setSelectedLamination(service.outputFormat === "pvc_smart_card" ? "pvc_heat_fusion" : "a4_125_glossy");

    // Initialize default field values for fast simulation
    const isSenior = service.id === "senior_citizen_cert" || service.id === "life_certificate";
    const defaults: Record<string, any> = {
      photoUrl: isSenior
        ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=750&q=90"
        : "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=750&q=90",
    };
    service.fields.forEach((f) => {
      if (f.type === "select" && f.options?.length) defaults[f.key] = f.options[0];
      if (f.key === "fullName" || f.key === "applicantName" || f.key === "holderName" || f.key === "pensionerName" || f.key === "farmerName" || f.key === "ownerName") {
        defaults[f.key] = isSenior ? "Suresh Ramachandra Patil" : "Rahul Suresh Patil";
      }
      if (f.key === "dob") defaults[f.key] = isSenior ? "1960-05-18" : "1995-06-12";
      if (f.key === "gender") defaults[f.key] = "Male";
      if (f.key === "fatherName" || f.key === "relativeName") defaults[f.key] = isSenior ? "Ramachandra Patil" : "Suresh Patil";
      if (f.key === "pincode") defaults[f.key] = "585102";
      if (f.key === "address") defaults[f.key] = "H.No 3-84, Anand Nagar, SVP Road, Kalaburagi - 585102";
      if (f.key === "district") defaults[f.key] = "Kalaburagi";
      if (f.key === "panNumber") defaults[f.key] = "BPZPK8492M";
      if (f.key === "aadhaarNumber") defaults[f.key] = "9482 0192 8472";
      if (f.key === "epicNumber") defaults[f.key] = "XKA8492019";
      if (f.key === "dlNumber") defaults[f.key] = "KA32 2021008492";
      if (f.key === "pmjayId") defaults[f.key] = "91-4920-8472-9102";
      if (f.key === "ackNumber" || f.key === "appRefNo") defaults[f.key] = "RD0084920194827";
      if (f.key === "uanNumber") defaults[f.key] = "101928472910";
      if (f.key === "eshramNumber") defaults[f.key] = "9482 1092 8472";
      if (f.key === "udidNumber") defaults[f.key] = "KA3210419950004928";
      if (f.key === "pramaanId") defaults[f.key] = "DLC-9482-1092-8472";
      if (f.key === "ppoNumber") defaults[f.key] = "PPO/CENTRAL/2018/984210";
      if (f.key === "accountNumber") defaults[f.key] = "3082910294821";
      if (f.key === "mobileNumber") defaults[f.key] = "9482019284";
      if (f.key === "bloodGroup") defaults[f.key] = "O Positive (O+)";
      if (f.key === "emergencyContact") defaults[f.key] = "9482019284";
      if (f.key === "annualIncome") defaults[f.key] = 180000;
      if (f.key === "surveyNumber") defaults[f.key] = "142/2A";
      if (f.key === "sanctionAmount") defaults[f.key] = 18500;
      if (f.key === "gazetteNumber") defaults[f.key] = "GZT/2026/DL-4920";
      if (f.key === "regNumber") defaults[f.key] = "MRG/KLB/2024/00492";
      if (f.key === "deceasedName") defaults[f.key] = "Late Suresh Patil";
      if (f.key === "dod") defaults[f.key] = "2023-11-14";
      if (f.key === "groomName") defaults[f.key] = "Rahul Suresh Patil";
      if (f.key === "brideName") defaults[f.key] = "Pooja Aniket Joshi";
      if (f.key === "marriageDate") defaults[f.key] = "2024-05-18";
      if (f.key === "village") defaults[f.key] = "Sedam";
      if (f.key === "taluk") defaults[f.key] = "Kalaburagi";
    });
    setFormData(defaults);
    setStep("fill");
  };

  const handleSelectFromDirectory = (serviceName: string, stateName: string) => {
    // Match service in database or create instant service item
    const matched = ALL_KYC_SERVICES.find(s => 
      s.name.toLowerCase().includes(serviceName.toLowerCase()) ||
      serviceName.toLowerCase().includes(s.name.toLowerCase())
    ) || ALL_KYC_SERVICES.find(s => s.id === "land_records_rtc") || ALL_KYC_SERVICES[0];

    handleSelectService(matched);
  };

  const handleSimulateOTP = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setStep("verify_otp");
    }, 700);
  };

  const handleVerifySuccess = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setStep("preview");
    }, 900);
  };

  const handleBiometricSuccess = (result: BiometricAuthResult) => {
    setBiometricResult(result);
    setFormData((prev) => ({
      ...prev,
      biometricVerified: true,
      biometricDeviceId: result.deviceModel,
      biometricScore: result.qualityScore,
    }));
    setStep("preview");
  };

  const handleCameraCapture = (imageDataUrl: string) => {
    setFormData((prev) => ({
      ...prev,
      photoUrl: imageDataUrl,
    }));
  };

  const selectedLamOption = LAMINATION_OPTIONS.find(l => l.id === selectedLamination);
  const laminationFee = selectedLamOption ? selectedLamOption.price : 0;
  const totalPayable = selectedService ? selectedService.govtFee + selectedService.serviceCharge + selectedService.printPrice + laminationFee : 150;

  const handlePaymentSuccess = (res: PaymentResult) => {
    setPaymentResult(res);
    if (selectedService && onAddToCart) {
      onAddToCart({
        id: Date.now(),
        category: {
          id: selectedService.id,
          name: selectedService.name,
          unit: selectedService.outputFormat === "pvc_smart_card" ? "PVC Card" : "Official Certificate",
          price: totalPayable,
          color: selectedService.color,
        },
        qty: 1,
        colorMode: "color",
        sides: "double",
        paperType: selectedService.outputFormat === "pvc_smart_card" ? "CR80 PVC Smart Card" : "100 GSM Executive Bond",
        binding: "None",
        lamination: selectedLamOption?.name || "None",
        filesCount: 1,
        total: totalPayable,
        notes: `KYC: ${selectedService.code} • ${formData.fullName || formData.applicantName || "Citizen"} • ${selectedLamOption?.name || "Laminated"} • Txn: ${res.transactionId}`,
        kycService: selectedService,
        kycData: { ...formData, lamination: selectedLamOption?.name },
        paymentResult: res,
      });
    }
    setStep("order_success");
  };

  const handleInstantSpoolClick = () => {
    if (selectedService && onInstantSpool) {
      onInstantSpool(selectedService, { ...formData, lamination: selectedLamOption?.name });
      setStep("order_success");
    }
  };

  return (
    <div className="w-full">
      {/* Step 1: Select Service */}
      {step === "select" && (
        <div>
          {/* Header & Authority Filter */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Landmark size={14} /> CENTRAL & ALL STATE E-GOVERNANCE DESK
                </span>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Instant Verification & 100% Online
                </span>
                <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                  13 Indian Languages
                </span>
              </div>
              <h2 className="text-lg font-black text-white font-sans mt-0.5 flex items-center gap-2">
                <span>{getTranslation("hubTitle", currentLang)}</span>
              </h2>
              <p className="text-xs text-gray-400">
                Official Central Govt ID Cards & All Indian State Government Application Platforms (Seva Sindhu, MahaBhulekh, UP eDistrict, TNeGA, MeeSeva, AnyRoR, Banglarbhumi, e-Mitra).
              </p>
            </div>

            {/* Language Selector & Authority Tabs */}
            <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto justify-between lg:justify-end">
              <LanguageSelector
                currentLang={currentLang}
                onLanguageChange={handleLangChange}
                compact={false}
              />

              <div className="flex bg-[#0c1230] p-1 rounded-xl border border-[#232d5c] shrink-0 text-xs flex-wrap gap-1">
                <button
                  onClick={() => setActiveTab("schemes_compliance")}
                  className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${activeTab === "schemes_compliance" ? "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 shadow" : "text-amber-300 hover:text-white"}`}
                >
                  <span>🇮🇳 All States Govt Schemes & Compliance Desk</span>
                  <span className="text-[10px] bg-black/20 px-1.5 py-0.2 rounded font-mono font-bold">36 States</span>
                </button>
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${activeTab === "all" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
                >
                  {getTranslation("allServices", currentLang)} ({ALL_KYC_SERVICES.length})
                </button>
                <button
                  onClick={() => setActiveTab("state_portals")}
                  className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${activeTab === "state_portals" ? "bg-amber-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
                >
                  <span>🏛️ {getTranslation("stateGovtServices", currentLang)}</span>
                  <span className="text-[10px] bg-black/20 px-1.5 py-0.2 rounded">36 States & UTs</span>
                </button>
                <button
                  onClick={() => setActiveTab("certificates")}
                  className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${activeTab === "certificates" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
                >
                  <span>📜 {getTranslation("officialCertificates", currentLang)}</span>
                  <span className="text-[10px] bg-black/20 px-1.5 py-0.2 rounded">({ALL_KYC_SERVICES.filter(s => s.outputFormat === "a4_certificate").length})</span>
                </button>
                <button
                  onClick={() => setActiveTab("cards")}
                  className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 transition-all ${activeTab === "cards" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
                >
                  <span>💳 {getTranslation("smartPvcCards", currentLang)}</span>
                  <span className="text-[10px] bg-black/20 px-1.5 py-0.2 rounded">({ALL_KYC_SERVICES.filter(s => s.outputFormat === "pvc_smart_card").length})</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Hardware & Language Announcement Toolbar */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3 mb-4 flex items-center justify-between flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-cyan-300 font-bold flex items-center gap-1">
                <Sparkles size={13} className="text-amber-400" /> INTEGRATED HARDWARE SUITE:
              </span>
              <span className="hidden sm:inline text-[10px] bg-cyan-500/15 text-cyan-300 px-2 py-0.5 rounded font-mono">
                {getTranslation("selectedLanguageNotice", currentLang)}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setIsCameraOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-[#161f4a] border border-[#232d5c] hover:border-cyan-400 text-gray-200 text-xs font-semibold flex items-center gap-1.5 active:scale-95"
              >
                <Camera size={13} className="text-cyan-400" />
                <span>{getTranslation("cameraStudio", currentLang)}</span>
              </button>

              <button
                onClick={() => setIsBiometricOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-[#161f4a] border border-[#232d5c] hover:border-amber-400 text-gray-200 text-xs font-semibold flex items-center gap-1.5 active:scale-95"
              >
                <Fingerprint size={13} className="text-amber-400" />
                <span>{getTranslation("biometricAuth", currentLang)}</span>
              </button>

              <button
                onClick={() => setIsUpiGatewayOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-[#161f4a] border border-[#232d5c] hover:border-emerald-400 text-gray-200 text-xs font-semibold flex items-center gap-1.5 active:scale-95"
              >
                <Volume2 size={13} className="text-emerald-400" />
                <span>{getTranslation("instantSoundbox", currentLang)}</span>
              </button>
            </div>
          </div>

          {/* If Government Schemes & Compliance Tab is Active */}
          {activeTab === "schemes_compliance" ? (
            <GovernmentSchemesComplianceHub
              currentLang={currentLang}
              onSpoolSanctionOrder={onInstantSpool}
            />
          ) : activeTab === "state_portals" ? (
            <StatePlatformDirectory
              currentLang={currentLang}
              onSelectStateService={handleSelectFromDirectory}
            />
          ) : (
            <>
              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3.5 top-2.5 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder={getTranslation("searchPlaceholder", currentLang)}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((service) => {
              const totalCost = service.govtFee + service.serviceCharge + service.printPrice;
              const isCard = service.outputFormat === "pvc_smart_card";

              return (
                <div
                  key={service.id}
                  onClick={() => handleSelectService(service)}
                  className="bg-[#111a3d] border border-[#232d5c] hover:border-cyan-500/60 rounded-2xl p-3.5 transition-all cursor-pointer group flex flex-col justify-between hover:shadow-lg hover:shadow-cyan-500/5 active:scale-[0.99]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${service.authority === "central" ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-purple-500/20 text-purple-300 border border-purple-500/30"}`}>
                          {service.authority === "central" ? "CENTRAL" : "STATE GOVT"}
                        </span>
                        <span className="text-[10px] font-mono text-gray-400">{service.code}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 size={10} /> {service.badge || "Verified"}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-[#161f4a] border border-[#232d5c] flex items-center justify-center shrink-0 group-hover:border-cyan-400/50 transition-colors">
                        {isCard ? (
                          <CreditCard size={20} className="text-cyan-400" />
                        ) : (
                          <FileText size={20} className="text-purple-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate">
                          {service.name}
                        </h3>
                        <p className="text-[10.5px] text-gray-400 line-clamp-2 mt-0.5 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Stats & Price */}
                  <div className="pt-2.5 mt-1 border-t border-[#232d5c]/60 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-mono">
                        Format: <b className="text-gray-200">{isCard ? "PVC Smart Card" : "A4 Certificate"}</b>
                      </span>
                      <span className="text-[10px] text-emerald-400 font-mono">⚡ {service.processingTime}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <span className="text-xs font-black text-cyan-300 font-mono">₹{totalCost}</span>
                        <span className="text-[9px] text-gray-400 block font-mono">all incl.</span>
                      </div>
                      <div className="w-7 h-7 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                        <ArrowRight size={13} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  )}

      {/* Step 2: Fill Details / KYC Input Wizard with Live Camera Photo Capture */}
      {step === "fill" && selectedService && (
        <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
            <button
              onClick={() => setStep("select")}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-white"
            >
              <ArrowLeft size={14} /> Back to Services
            </button>
            <div className="text-right">
              <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                {selectedService.authority === "central" ? "CENTRAL E-GOVERNANCE" : "STATE REVENUE PORTAL"}
              </span>
              <div className="text-xs font-black text-white">{selectedService.name}</div>
            </div>
          </div>

          {/* Citizen Live Photo & Camera Header */}
          <div className="bg-[#111a3d] border border-cyan-500/30 rounded-2xl p-3.5 mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-14 rounded-xl bg-[#080b1a] border-2 border-cyan-400 overflow-hidden flex items-center justify-center shadow-md">
                {formData.photoUrl ? (
                  <img src={formData.photoUrl} alt="Citizen" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center">
                    <Camera size={18} className="text-cyan-400 mx-auto" />
                    <span className="text-[7px] text-gray-400 font-mono">NO PHOTO</span>
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>Citizen Live Passport Photo (35×45mm)</span>
                  {formData.photoUrl && (
                    <span className="bg-emerald-500/20 text-emerald-300 text-[9px] px-1.5 py-0.2 rounded font-mono">
                      ATTACHED
                    </span>
                  )}
                </h4>
                <p className="text-[10.5px] text-gray-400">
                  Required for PVC Smart Card UV printing & official certificate records
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCameraOpen(true)}
              className="px-3 py-2 rounded-xl bg-cyan-400 text-black font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-md active:scale-95 shrink-0"
            >
              <Camera size={14} />
              <span>{formData.photoUrl ? "Retake Live Photo" : "Capture HD Photo"}</span>
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-3 mb-5">
            {selectedService.fields.map((field) => (
              <div key={field.key}>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  {field.label} {field.required && <span className="text-red-400">*</span>}
                </label>
                {field.type === "select" ? (
                  <select
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    placeholder={field.placeholder || ""}
                    value={formData[field.key] || ""}
                    onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3.5 mb-5 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-400">
              <span>Official Government Portal Fee:</span>
              <span className="font-mono text-gray-200">₹{selectedService.govtFee}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>DTP Verification & Online Service Charge:</span>
              <span className="font-mono text-gray-200">₹{selectedService.serviceCharge}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>
                {selectedService.outputFormat === "pvc_smart_card" ? "High-Gloss PVC UV Smart Card Print:" : "100 GSM Color Stamped Bond Certificate Print:"}
              </span>
              <span className="font-mono text-gray-200">₹{selectedService.printPrice}</span>
            </div>
            <div className="h-px bg-[#232d5c] my-1" />
            <div className="flex justify-between text-white font-bold">
              <span>Total Fulfillment Cost:</span>
              <span className="text-sm font-black font-mono text-cyan-300">
                ₹{totalPayable}
              </span>
            </div>
          </div>

          {/* Choose Verification Route: OTP or Biometric RD Service */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={handleSimulateOTP}
              disabled={isVerifying}
              className="py-3 px-4 rounded-xl text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Connecting to Portal...</span>
                </>
              ) : (
                <>
                  <Lock size={14} />
                  <span>Authenticate via Mobile OTP →</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsBiometricOpen(true)}
              className="py-3 px-4 rounded-xl text-xs font-bold bg-amber-400 text-black hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 font-sans"
            >
              <Fingerprint size={16} />
              <span>Biometric Fingerprint (RD Service) →</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: OTP Verification Simulation */}
      {step === "verify_otp" && selectedService && (
        <div className="max-w-md mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 shadow-2xl text-center">
          <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mx-auto mb-3">
            <Lock size={22} className="text-cyan-300" />
          </div>

          <h3 className="text-sm font-bold text-white">e-KYC Instant Authentication</h3>
          <p className="text-xs text-gray-400 mt-1">
            An official 6-digit OTP has been dispatched to citizen's registered mobile number linked with UIDAI / DigiLocker.
          </p>

          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 my-4 text-xs">
            <div className="text-[10.5px] text-cyan-300 font-mono font-bold">MOCK DEMO TEST CODE</div>
            <div className="text-2xl font-black text-white font-mono tracking-widest my-1">{otp}</div>
            <div className="text-[10px] text-gray-400">Simulation pre-filled for rapid store counter testing</div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleVerifySuccess}
              disabled={isVerifying}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-emerald-400 text-black hover:bg-emerald-300 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              {isVerifying ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  <span>Validating Digital Signature & Hash...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={15} />
                  <span>Confirm OTP & Generate Official Document</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsBiometricOpen(true)}
              className="w-full py-2 rounded-xl text-xs font-semibold bg-[#161f4a] text-amber-300 hover:bg-[#1f2b66] transition-all flex items-center justify-center gap-1.5"
            >
              <Fingerprint size={14} />
              <span>Switch to Biometric Fingerprint Scanner</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Preview & Fulfillment Choice + Universal UPI Gateway */}
      {step === "preview" && selectedService && (
        <div className="max-w-3xl mx-auto">
          {/* Biometric Verification Badge Banner */}
          {formData.biometricVerified && (
            <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-2xl p-3 mb-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-emerald-300 font-mono">
                <CheckCircle2 size={16} />
                <span>
                  <strong>UIDAI RD BIOMETRIC VERIFIED:</strong> {formData.biometricDeviceId} (Quality Score: {formData.biometricScore}%)
                </span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
                SHA-256 PID ATTACHED
              </span>
            </div>
          )}

          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl mb-4">
            <DocumentRenderer
              service={selectedService}
              formData={formData}
              onSendToPrinter={handleInstantSpoolClick}
            />
          </div>

          {/* Lamination & Protective Sealing Selector */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 shadow-xl mb-4">
            <div className="flex items-center justify-between text-xs font-bold text-white mb-2 font-mono">
              <span className="flex items-center gap-2 text-cyan-300">
                <Layers size={14} />
                <span>SELECT CERTIFICATE / CARD LAMINATION</span>
              </span>
              <span className="text-[10px] text-emerald-400">HOT ROLLER THERMAL SEAL</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LAMINATION_OPTIONS.map((opt) => {
                const isSelected = selectedLamination === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSelectedLamination(opt.id)}
                    className={`p-2.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? "bg-cyan-500/20 border-cyan-400 shadow-md shadow-cyan-500/10"
                        : "bg-[#0c1230] border-[#232d5c] hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white truncate max-w-[170px]">{opt.name}</span>
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        {opt.price === 0 ? "Free" : `+₹${opt.price}`}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1">
                      {opt.thickness} • {opt.finish} • {opt.recommendedFor}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Fulfillment Options */}
          <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 shadow-xl">
            <div className="text-xs font-bold text-white mb-2 font-mono flex items-center gap-2">
              <Zap size={14} className="text-cyan-400" />
              <span>CHOOSE FULFILLMENT METHOD</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div
                onClick={() => setDeliveryOption("delivery")}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${deliveryOption === "delivery" ? "bg-cyan-500/15 border-cyan-400" : "bg-[#0c1230] border-[#232d5c]"}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Truck size={16} className="text-cyan-400" />
                    <span className="text-xs font-bold text-white">15-Min Doorstep Delivery</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">⚡ Express</span>
                </div>
                <p className="text-[10.5px] text-gray-400">
                  Dispatched via local PrintGo Electric EV Partner in a sealed waterproof tamper-proof security cover.
                </p>
              </div>

              <div
                onClick={() => setDeliveryOption("counter")}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${deliveryOption === "counter" ? "bg-cyan-500/15 border-cyan-400" : "bg-[#0c1230] border-[#232d5c]"}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Store size={16} className="text-purple-400" />
                    <span className="text-xs font-bold text-white">Counter Instant Pickup</span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold">0 Wait</span>
                </div>
                <p className="text-[10.5px] text-gray-400">
                  Spool directly to Sri Balaji DTP & Xerox Shop PC. Ready for collection right at the desk.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#232d5c]">
              <div>
                <span className="text-[10px] text-gray-400 font-mono">TOTAL ORDER AMOUNT:</span>
                <div className="text-lg font-black text-cyan-300 font-mono">
                  ₹{totalPayable}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setStep("fill")}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#161f4a] text-gray-300 hover:text-white border border-[#232d5c]"
                >
                  Edit Details
                </button>

                {/* Direct Universal UPI & Wallets Gateway Button */}
                <button
                  onClick={() => setIsUpiGatewayOpen(true)}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 shadow-lg font-sans flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Smartphone size={14} />
                  <span>Pay ₹{totalPayable} via UPI / Wallets →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Success Screen */}
      {step === "order_success" && selectedService && (
        <div className="max-w-md mx-auto bg-[#0c1230] border border-emerald-500/40 rounded-2xl p-6 shadow-2xl text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center mx-auto mb-3">
            <Check size={28} className="text-emerald-400" strokeWidth={3} />
          </div>

          <h3 className="text-base font-black text-white font-sans">
            KYC Fulfillment Order Placed!
          </h3>
          <p className="text-xs text-gray-300 mt-1">
            Your {selectedService.name} has been processed and queued for{" "}
            {selectedService.outputFormat === "pvc_smart_card" ? "high-gloss PVC smart card thermal printing" : "official stamped certificate laser printing"}.
          </p>

          <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 my-4 text-xs space-y-1 text-left">
            <div className="flex justify-between text-gray-400 font-mono text-[11px]">
              <span>Order Tracking ID:</span>
              <span className="text-cyan-300 font-bold">#KYC-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>
            {paymentResult && (
              <div className="flex justify-between text-gray-400 font-mono text-[11px]">
                <span>UPI Payment Ref:</span>
                <span className="text-emerald-400 font-bold">{paymentResult.transactionId}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400 font-mono text-[11px]">
              <span>Assigned DTP Hub:</span>
              <span className="text-gray-200">Sri Balaji DTP & Xerox</span>
            </div>
            <div className="flex justify-between text-gray-400 font-mono text-[11px]">
              <span>Estimated Ready / Delivery:</span>
              <span className="text-emerald-400 font-bold">12 Minutes</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setStep("select")}
              className="w-full py-2.5 rounded-xl text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 transition-all"
            >
              Order Another KYC / Print Service
            </button>
          </div>
        </div>
      )}

      {/* Camera Capture Modal */}
      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCameraCapture}
        defaultMode="passport_photo"
        title="Citizen Live Passport Photo (35×45mm)"
      />

      {/* Biometric RD Service Modal */}
      <BiometricAuthModal
        isOpen={isBiometricOpen}
        onClose={() => setIsBiometricOpen(false)}
        onSuccess={handleBiometricSuccess}
        citizenName={formData.fullName || formData.applicantName || "Rahul Patil"}
        aadhaarNumber={formData.aadhaarNumber || "9482 0192 8472"}
        purpose="kyc_verification"
      />

      {/* Universal UPI & Wallets Gateway Modal */}
      <UPIPaymentGatewayModal
        isOpen={isUpiGatewayOpen}
        onClose={() => setIsUpiGatewayOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
        amount={totalPayable}
        orderDescription={`${selectedService?.name || "Govt KYC"} • ${formData.fullName || "Citizen"}`}
        customerName={formData.fullName || "Rahul Patil"}
      />
    </div>
  );
};
