import React, { useState, useMemo } from "react";
import {
  Landmark, ShieldCheck, CheckCircle2, Award, FileText, Search, ExternalLink,
  ArrowRight, ArrowLeft, RefreshCw, Printer, Download, Sparkles, Building2,
  User, Phone, MapPin, IndianRupee, Calendar, Check, X, AlertTriangle, Eye,
  Layers, Filter, SlidersHorizontal, Key, QrCode, Lock, Globe, HelpCircle,
  Camera, Fingerprint, Send, FileCheck, CheckSquare, ChevronRight
} from "lucide-react";
import confetti from "canvas-confetti";
import { STATE_APPLICATION_PLATFORMS, StatePlatformItem, FlagshipSchemeItem } from "../data/statePlatforms";
import { INITIAL_SCHEME_APPLICATIONS, SchemeApplicationRecord, ComplianceAuditRule } from "../data/complianceRecords";
import { playIndianLanguageVoiceAnnouncement, getTranslation } from "../data/languages";
import { CameraCaptureModal } from "./CameraCaptureModal";
import { BiometricAuthModal, BiometricAuthResult } from "./BiometricAuthModal";

interface Props {
  currentLang?: string;
  onSpoolSanctionOrder?: (job: any) => void;
  onOpenKYCHub?: () => void;
}

export const GovernmentSchemesComplianceHub: React.FC<Props> = ({
  currentLang = "en",
  onSpoolSanctionOrder,
  onOpenKYCHub,
}) => {
  const [activeTab, setActiveTab] = useState<
    "schemes_directory" | "online_application" | "compliance_approval" | "eligibility_calculator" | "sanction_orders"
  >("schemes_directory");

  // State Directory & Filtering
  const [selectedStateId, setSelectedStateId] = useState<string>("ALL");
  const [selectedRegion, setSelectedRegion] = useState<string>("ALL");
  const [schemeSearch, setSchemeSearch] = useState("");
  const [selectedSchemeForApply, setSelectedSchemeForApply] = useState<{
    scheme: FlagshipSchemeItem;
    state: StatePlatformItem;
  } | null>(null);

  // Online Application State
  const [appFormData, setAppFormData] = useState({
    applicantName: "Sunita Ramesh Patil",
    gender: "Female",
    dob: "1988-06-14",
    category: "OBC" as "General" | "OBC" | "SC" | "ST" | "EWS",
    annualIncome: 95000,
    landHoldingAcres: 1.2,
    phone: "+91 98451 90123",
    aadhaarNumber: "9482 0192 8472",
    rationCardNumber: "RC-0928421",
    bankName: "State Bank of India",
    bankAccountNumber: "3082910294821",
    bankIfsc: "SBIN0004921",
    address: "H.No 4-82, Main Bazar, Sedam, Kalaburagi - 585222",
    pincode: "585222",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=500&q=80",
    biometricVerified: true,
    biometricScore: 96,
  });

  const [applicationSubmitting, setApplicationSubmitting] = useState(false);
  const [recentSubmittedApp, setRecentSubmittedApp] = useState<SchemeApplicationRecord | null>(null);

  // Compliance Approval State
  const [applications, setApplications] = useState<SchemeApplicationRecord[]>(INITIAL_SCHEME_APPLICATIONS);
  const [selectedAppForAudit, setSelectedAppForAudit] = useState<SchemeApplicationRecord | null>(INITIAL_SCHEME_APPLICATIONS[0]);
  const [complianceFilter, setComplianceFilter] = useState<string>("ALL");
  const [dscPin, setDscPin] = useState("");
  const [isDscSigning, setIsDscSigning] = useState(false);
  const [isDbtDisbursing, setIsDbtDisbursing] = useState(false);

  // Eligibility Calculator Inputs
  const [calcStateId, setCalcStateId] = useState("KA");
  const [calcGender, setCalcGender] = useState("Female");
  const [calcAge, setCalcAge] = useState(35);
  const [calcIncome, setCalcIncome] = useState(120000);
  const [calcCategory, setCalcCategory] = useState("OBC");
  const [calcLandAcres, setCalcLandAcres] = useState(1.5);
  const [calcMaritalStatus, setCalcMaritalStatus] = useState("Married");

  // Modals
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);

  // Region tabs
  const regions = ["ALL", "South", "North", "West", "East", "Central", "North-East", "Union Territory"];

  // Filtered States
  const filteredStates = useMemo(() => {
    return STATE_APPLICATION_PLATFORMS.filter((st) => {
      if (selectedRegion !== "ALL" && st.region !== selectedRegion) return false;
      if (selectedStateId !== "ALL" && st.stateId !== selectedStateId) return false;
      if (!schemeSearch.trim()) return true;

      const q = schemeSearch.toLowerCase();
      const stateMatch = st.stateName.toLowerCase().includes(q) || st.nativeStateName.toLowerCase().includes(q);
      const schemeMatch = st.flagshipSchemes.some(
        (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.targetGroup.toLowerCase().includes(q)
      );
      const serviceMatch = st.popularServices.some((s) => s.name.toLowerCase().includes(q));
      return stateMatch || schemeMatch || serviceMatch;
    });
  }, [selectedRegion, selectedStateId, schemeSearch]);

  // All Flagship Schemes across all filtered states
  const allFilteredSchemes = useMemo(() => {
    const list: { scheme: FlagshipSchemeItem; state: StatePlatformItem }[] = [];
    filteredStates.forEach((st) => {
      st.flagshipSchemes.forEach((sc) => {
        if (!schemeSearch.trim()) {
          list.push({ scheme: sc, state: st });
        } else {
          const q = schemeSearch.toLowerCase();
          if (
            sc.name.toLowerCase().includes(q) ||
            sc.description.toLowerCase().includes(q) ||
            sc.targetGroup.toLowerCase().includes(q) ||
            st.stateName.toLowerCase().includes(q)
          ) {
            list.push({ scheme: sc, state: st });
          }
        }
      });
    });
    return list;
  }, [filteredStates, schemeSearch]);

  // Calculated Eligible Schemes
  const calculatedEligibleSchemes = useMemo(() => {
    const targetState = STATE_APPLICATION_PLATFORMS.find((s) => s.stateId === calcStateId);
    if (!targetState) return [];

    return targetState.flagshipSchemes.map((scheme) => {
      let isEligible = true;
      const reasons: string[] = [];

      // Income check
      if (scheme.id.includes("lakshmi") || scheme.id.includes("bahin") || scheme.id.includes("subhadra") || scheme.id.includes("vandan")) {
        if (calcGender !== "Female") {
          isEligible = false;
          reasons.push("Reserved for female heads of household");
        }
        if (calcIncome > 250000) {
          isEligible = false;
          reasons.push("Family income exceeds ₹2.5 Lakh limit");
        }
      }

      if (scheme.id.includes("yuva")) {
        if (calcAge > 30) {
          isEligible = false;
          reasons.push("Youth age limit is up to 30 years");
        }
      }

      if (scheme.id.includes("vridha") || scheme.id.includes("old") || scheme.id.includes("senior")) {
        if (calcAge < 60) {
          isEligible = false;
          reasons.push("Senior citizen scheme requires age 60+");
        }
      }

      if (scheme.id.includes("kisan") || scheme.id.includes("bharosa") || scheme.id.includes("sukhibhava") || scheme.id.includes("kalia")) {
        if (calcLandAcres <= 0) {
          isEligible = false;
          reasons.push("Requires cultivable agricultural land title");
        }
      }

      return {
        scheme,
        state: targetState,
        isEligible,
        reasons,
      };
    });
  }, [calcStateId, calcGender, calcAge, calcIncome, calcCategory, calcLandAcres, calcMaritalStatus]);

  // Handle Online Scheme Application Submission
  const handleStartApply = (scheme: FlagshipSchemeItem, state: StatePlatformItem) => {
    setSelectedSchemeForApply({ scheme, state });
    setActiveTab("online_application");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSchemeForApply) return;

    setApplicationSubmitting(true);

    setTimeout(() => {
      const stateCode = selectedSchemeForApply.state.stateId;
      const randomAppNum = `APP/${stateCode}/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`;

      const newRecord: SchemeApplicationRecord = {
        id: `app-${Date.now()}`,
        applicationNumber: randomAppNum,
        schemeId: selectedSchemeForApply.scheme.id,
        schemeName: selectedSchemeForApply.scheme.name,
        schemeCode: selectedSchemeForApply.scheme.code,
        stateId: selectedSchemeForApply.state.stateId,
        stateName: selectedSchemeForApply.state.stateName,
        applicantName: appFormData.applicantName,
        gender: appFormData.gender,
        age: 38,
        category: appFormData.category,
        annualIncome: Number(appFormData.annualIncome),
        landHoldingAcres: Number(appFormData.landHoldingAcres),
        phone: appFormData.phone,
        aadhaarNumber: `XXXX-XXXX-${appFormData.aadhaarNumber.slice(-4)}`,
        bankAccountNumber: appFormData.bankAccountNumber,
        bankIfsc: appFormData.bankIfsc,
        bankName: appFormData.bankName,
        dbtSeeded: true,
        biometricScore: appFormData.biometricScore,
        photoUrl: appFormData.photoUrl,
        submissionDate: new Date().toISOString().replace("T", " ").slice(0, 16),
        status: "pending_review",
        sanctionAmount: selectedSchemeForApply.scheme.dbtAmountPerYear,
        auditRules: [
          { id: "uidai_ekyc", label: "UIDAI Aadhaar Biometric e-KYC", description: "Fingerprint & Iris match confidence score >= 85%", passed: true, auditorRemarks: `Biometric score ${appFormData.biometricScore}% verified.`, auditStandard: "UIDAI Authentication Standard v2.5" },
          { id: "income_cap", label: "Income & Landholding Ceiling Audit", description: "Family annual income below ₹2.5 Lakh threshold; non-taxpayer", passed: true, auditorRemarks: "Awaiting Tehsildar revenue income validation.", auditStandard: "State Gazette Scheme Rule" },
          { id: "domicile_rule", label: `${selectedSchemeForApply.state.stateName} Domicile & Ration Card Check`, description: "Permanent resident citizen verification", passed: true, auditorRemarks: "Ration card match successful.", auditStandard: "State e-District Directive" },
          { id: "pfms_dbt", label: "NPCI / PFMS Bank Account Seeding", description: "Aadhaar active linked account for DBT credit", passed: true, auditorRemarks: `${appFormData.bankName} account active for APB.`, auditStandard: "PFMS / NPCI Mapper Directive" },
          { id: "dod_privacy", label: "DoD 5220.22-M Data Shredding Compliance", description: "Sensitive PII and raw biometric samples purged from node cache", passed: true, auditorRemarks: "DoD 5220.22-M 3-pass purge scheduled on spool completion.", auditStandard: "DoD 5220.22-M & IT Act 2000" },
          { id: "stqc_dsc", label: "STQC Digital Signature Token Sign", description: "Approval signed with Class-3 Government Officer Cryptographic Token", passed: false, auditorRemarks: "Pending Nodal Officer Class-3 DSC sign.", auditStandard: "CCA Guidelines / IT Act Sec 35" },
        ],
        attachedDocuments: [
          { name: "Aadhaar_eKYC_Verification.xml", type: "Aadhaar e-KYC", verified: true },
          { name: "Bank_Passbook_Aadhaar_Seeded.pdf", type: "Bank Passbook", verified: true },
          { name: "Income_Declaration_Self.pdf", type: "Income Record", verified: true },
        ],
      };

      setApplications((prev) => [newRecord, ...prev]);
      setRecentSubmittedApp(newRecord);
      setSelectedAppForAudit(newRecord);
      setApplicationSubmitting(false);

      try {
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      } catch {}

      playIndianLanguageVoiceAnnouncement(
        `Application submitted successfully for ${selectedSchemeForApply.scheme.name}. Reference number: ${randomAppNum}`,
        currentLang
      );
    }, 1200);
  };

  // Nodal Officer DSC Approval
  const handleApproveWithDSC = (record: SchemeApplicationRecord) => {
    setIsDscSigning(true);

    setTimeout(() => {
      const sanctionNum = `SO/${record.stateId}/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`;
      const updatedRules = record.auditRules.map((r) =>
        r.id === "stqc_dsc"
          ? { ...r, passed: true, auditorRemarks: `Digitally signed using eMudhra Class-3 DSC Token (PIN Verified).` }
          : r
      );

      const updatedRecord: SchemeApplicationRecord = {
        ...record,
        status: "compliance_approved",
        sanctionOrderNumber: sanctionNum,
        nodalOfficerName: "Vikramaditya Sharma (IAS)",
        nodalOfficerDesignation: `State Nodal Officer & Joint Secretary, ${record.stateName}`,
        dscTokenSerial: `DSC-EMUDHRA-CLASS3-${record.stateId}-${Date.now().toString().slice(-6)}`,
        approvalDate: new Date().toISOString().replace("T", " ").slice(0, 16),
        auditRules: updatedRules,
      };

      setApplications((prev) => prev.map((a) => (a.id === record.id ? updatedRecord : a)));
      setSelectedAppForAudit(updatedRecord);
      setIsDscSigning(false);

      try {
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.5 } });
      } catch {}

      playIndianLanguageVoiceAnnouncement(
        `Application ${record.applicationNumber} approved with Class-3 Digital Signature. Sanction order issued.`,
        currentLang
      );
    }, 1400);
  };

  // Disburse DBT Transfer
  const handleDisburseDBT = (record: SchemeApplicationRecord) => {
    setIsDbtDisbursing(true);

    setTimeout(() => {
      const utr = `RBI/PFMS/${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}${String(new Date().getDate()).padStart(2, "0")}/${Math.floor(100000 + Math.random() * 900000)}`;

      const updatedRecord: SchemeApplicationRecord = {
        ...record,
        status: "dbt_disbursed",
        dbtUtrNumber: utr,
      };

      setApplications((prev) => prev.map((a) => (a.id === record.id ? updatedRecord : a)));
      setSelectedAppForAudit(updatedRecord);
      setIsDbtDisbursing(false);

      try {
        confetti({ particleCount: 90, spread: 90, origin: { y: 0.5 } });
      } catch {}

      playIndianLanguageVoiceAnnouncement(
        `Direct Benefit Transfer of Rupees ${record.sanctionAmount} successfully disbursed via PFMS. UTR: ${utr}`,
        currentLang
      );
    }, 1500);
  };

  // Print Sanction Order
  const handleSpoolSanctionOrder = (record: SchemeApplicationRecord) => {
    if (onSpoolSanctionOrder) {
      onSpoolSanctionOrder({
        id: `SO-${record.id}`,
        source: "Govt Schemes Desk",
        file: `Sanction_Order_${record.applicationNumber.replace(/\//g, "_")}.pdf`,
        pages: 1,
        copies: 1,
        color: "Color",
        type: "100 GSM Bond",
        status: "Queued",
        time: "Just now",
        isKyc: true,
      });
      playIndianLanguageVoiceAnnouncement("Sanction order sent to ePOG printer spooler", currentLang);
    }
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden font-sans">
      {/* ========================================================================= */}
      {/* TOP BANNER: ALL STATES SCHEMES & COMPLIANCE SYSTEM                        */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#121c45] to-[#0c1230] border-b border-[#232d5c] px-6 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/30 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-lg shadow-amber-500/10">
            <Landmark size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl font-black tracking-tight text-white">
                All States Government Schemes & Compliance Approval Desk
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
                36 STATES & UTs • DBT PORTAL • STQC & DoD COMPLIANCE
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Unified citizen application pipeline for every Indian State & Union Territory with Nodal Tehsildar DSC token approval & PFMS DBT clearing.
            </p>
          </div>
        </div>

        {/* Action Badge */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("compliance_approval")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-300 font-bold text-xs transition-all shadow-md active:scale-95"
          >
            <ShieldCheck size={14} />
            <span>Nodal Officer Workbench</span>
            <span className="px-1.5 py-0.2 rounded-md bg-cyan-400 text-slate-950 text-[10px] font-mono font-bold">
              {applications.filter((a) => a.status === "pending_review").length}
            </span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* NAVIGATION TABS                                                           */}
      {/* ========================================================================= */}
      <div className="bg-[#0a0e28] px-5 py-2.5 border-b border-[#232d5c] flex items-center gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "schemes_directory", label: "🇮🇳 All 36 States & UTs Schemes Directory", icon: Landmark },
          { key: "online_application", label: "📝 Online Scheme Application Form", icon: FileText },
          { key: "compliance_approval", label: "🛡️ Compliance Approval Workbench", icon: ShieldCheck, badge: applications.filter(a => a.status === "pending_review").length },
          { key: "eligibility_calculator", label: "🧮 Smart Eligibility Calculator", icon: Sparkles },
          { key: "sanction_orders", label: "📄 Digital Sanction Orders & Print", icon: Award },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/20 to-orange-500/30 text-amber-300 border border-amber-400/50 shadow-md"
                  : "bg-[#0e153b] text-gray-400 hover:text-gray-200 border border-[#1e2752]"
              }`}
            >
              <Icon size={14} className={isActive ? "text-amber-400" : "text-gray-400"} />
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-cyan-500 text-slate-950 font-bold">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: ALL 36 STATES & UTs SCHEMES DIRECTORY                              */}
      {/* ========================================================================= */}
      {activeTab === "schemes_directory" && (
        <div className="p-6 space-y-6">
          {/* Filter Bar: Regions & Search */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-[#0a0f2b] p-4 rounded-2xl border border-[#1f2a58]">
            {/* Region Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1" style={{ scrollbarWidth: "none" }}>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => {
                    setSelectedRegion(reg);
                    setSelectedStateId("ALL");
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedRegion === reg
                      ? "bg-amber-400 text-slate-950 shadow-md"
                      : "bg-[#11193d] border border-[#232d5c] text-gray-400 hover:text-white"
                  }`}
                >
                  {reg === "ALL" ? "All Regions (36 States & UTs)" : reg}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search size={14} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search scheme, state, benefit..."
                value={schemeSearch}
                onChange={(e) => setSchemeSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 font-sans"
              />
            </div>
          </div>

          {/* State Quick Switcher Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2" style={{ scrollbarWidth: "thin" }}>
            <button
              onClick={() => setSelectedStateId("ALL")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedStateId === "ALL"
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md"
                  : "bg-[#0e163d] border border-[#1f2b57] text-gray-400 hover:text-white"
              }`}
            >
              All States ({STATE_APPLICATION_PLATFORMS.length})
            </button>
            {STATE_APPLICATION_PLATFORMS.filter(s => selectedRegion === "ALL" || s.region === selectedRegion).map((st) => (
              <button
                key={st.stateId}
                onClick={() => setSelectedStateId(st.stateId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  selectedStateId === st.stateId
                    ? "bg-amber-400 text-slate-950 font-bold shadow-md"
                    : "bg-[#0e163d] border border-[#1f2b57] text-gray-300 hover:text-white"
                }`}
              >
                <span>{st.stateName}</span>
                <span className="text-[10px] opacity-70 font-mono">({st.stateId})</span>
              </button>
            ))}
          </div>

          {/* Scheme Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allFilteredSchemes.map(({ scheme, state }) => (
              <div
                key={scheme.id}
                className="bg-[#0c1230] border border-[#232d5c] hover:border-amber-400/50 rounded-2xl p-5 transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/5 flex flex-col justify-between group"
              >
                <div>
                  {/* Top State Badge & Scheme Code */}
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#1b2552]">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs text-white shadow-md font-mono shrink-0"
                        style={{ background: state.iconBg }}
                      >
                        {state.stateId}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-300">{state.stateName}</div>
                        <div className="text-[10px] text-amber-300 font-mono truncate">{state.portalName}</div>
                      </div>
                    </div>

                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-[#16204d] text-cyan-300 border border-cyan-500/30">
                      {scheme.code}
                    </span>
                  </div>

                  {/* Scheme Title */}
                  <h4 className="text-base font-black text-white mt-3 group-hover:text-amber-300 transition-colors">
                    {scheme.name}
                  </h4>

                  <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                    {scheme.description}
                  </p>

                  {/* Financial Benefit Banner */}
                  <div className="mt-3.5 p-2.5 rounded-xl bg-gradient-to-r from-emerald-950/40 via-[#0d1c38] to-emerald-950/40 border border-emerald-500/30">
                    <div className="text-[10px] font-bold text-emerald-400 font-mono uppercase tracking-wider flex items-center gap-1">
                      <IndianRupee size={12} />
                      <span>DIRECT BENEFIT TRANSFER (DBT)</span>
                    </div>
                    <div className="text-xs font-extrabold text-white mt-0.5">
                      {scheme.benefit}
                    </div>
                  </div>

                  {/* Eligibility & Target Group */}
                  <div className="mt-3 space-y-1.5 text-[11px]">
                    <div className="flex items-start gap-1.5 text-gray-300">
                      <span className="text-amber-400 font-bold shrink-0">Target:</span>
                      <span className="text-gray-300 line-clamp-1">{scheme.targetGroup}</span>
                    </div>
                    <div className="flex items-start gap-1.5 text-gray-400">
                      <span className="text-cyan-400 font-bold shrink-0">Criteria:</span>
                      <span className="line-clamp-2">{scheme.eligibility}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-5 pt-3 border-t border-[#1b2552] flex items-center justify-between gap-2">
                  <div className="text-[10px] text-gray-400 font-mono">
                    Govt Portal: <span className="text-cyan-300">{state.portalUrl.split("/")[0]}</span>
                  </div>

                  <button
                    onClick={() => handleStartApply(scheme, state)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 shadow-md shadow-amber-500/20 active:scale-95 transition-all"
                  >
                    <span>Apply Online</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: ONLINE SCHEME APPLICATION FORM                                     */}
      {/* ========================================================================= */}
      {activeTab === "online_application" && (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
          {selectedSchemeForApply ? (
            <div className="bg-[#0b102b] border border-amber-500/40 rounded-3xl p-6 shadow-xl space-y-6">
              {/* Scheme Context Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#232d5c]">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm text-white shadow-md font-mono shrink-0"
                    style={{ background: selectedSchemeForApply.state.iconBg }}
                  >
                    {selectedSchemeForApply.state.stateId}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black text-white">{selectedSchemeForApply.scheme.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono">
                        {selectedSchemeForApply.scheme.code}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {selectedSchemeForApply.state.stateName} • {selectedSchemeForApply.scheme.department}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("schemes_directory")}
                  className="px-3 py-1.5 rounded-xl bg-[#131c44] hover:bg-[#1a2558] text-gray-300 text-xs font-bold border border-[#232d5c]"
                >
                  Change Scheme
                </button>
              </div>

              {/* Benefit & Requirements Notice */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-1">
                  <div className="text-emerald-400 font-bold font-mono">GOVERNMENT SANCTION BENEFIT:</div>
                  <div className="text-white font-bold">{selectedSchemeForApply.scheme.benefit}</div>
                  <div className="text-[11px] text-gray-400">Directly transferred via Aadhaar Payment Bridge (APB) to bank account.</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-1">
                  <div className="text-cyan-400 font-bold font-mono">ELIGIBILITY CHECK:</div>
                  <div className="text-gray-300 font-medium">{selectedSchemeForApply.scheme.eligibility}</div>
                </div>
              </div>

              {/* The Application Form */}
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center gap-1.5 border-b border-[#1b2552] pb-2">
                  <User size={14} />
                  <span>Applicant Personal & Identity Particulars</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Applicant Full Name (As per Aadhaar)</label>
                    <input
                      type="text"
                      required
                      value={appFormData.applicantName}
                      onChange={(e) => setAppFormData({ ...appFormData, applicantName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Gender</label>
                    <select
                      value={appFormData.gender}
                      onChange={(e) => setAppFormData({ ...appFormData, gender: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Transgender">Transgender</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Date of Birth</label>
                    <input
                      type="date"
                      required
                      value={appFormData.dob}
                      onChange={(e) => setAppFormData({ ...appFormData, dob: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Social Category</label>
                    <select
                      value={appFormData.category}
                      onChange={(e) => setAppFormData({ ...appFormData, category: e.target.value as any })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="OBC">OBC (Other Backward Classes)</option>
                      <option value="General">General / Open</option>
                      <option value="SC">SC (Scheduled Caste)</option>
                      <option value="ST">ST (Scheduled Tribe)</option>
                      <option value="EWS">EWS (Economically Weaker Section)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Family Annual Income (₹)</label>
                    <input
                      type="number"
                      required
                      value={appFormData.annualIncome}
                      onChange={(e) => setAppFormData({ ...appFormData, annualIncome: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Cultivable Landholding (Acres)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={appFormData.landHoldingAcres}
                      onChange={(e) => setAppFormData({ ...appFormData, landHoldingAcres: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center gap-1.5 border-b border-[#1b2552] pb-2 pt-2">
                  <Landmark size={14} />
                  <span>Aadhaar, Ration Card & DBT Bank Account Seeding</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Aadhaar Number (12 Digits)</label>
                    <input
                      type="text"
                      required
                      value={appFormData.aadhaarNumber}
                      onChange={(e) => setAppFormData({ ...appFormData, aadhaarNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Ration Card / Family ID</label>
                    <input
                      type="text"
                      required
                      value={appFormData.rationCardNumber}
                      onChange={(e) => setAppFormData({ ...appFormData, rationCardNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Contact Mobile Number</label>
                    <input
                      type="text"
                      required
                      value={appFormData.phone}
                      onChange={(e) => setAppFormData({ ...appFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">DBT Linked Bank Name</label>
                    <input
                      type="text"
                      required
                      value={appFormData.bankName}
                      onChange={(e) => setAppFormData({ ...appFormData, bankName: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Bank Account Number</label>
                    <input
                      type="text"
                      required
                      value={appFormData.bankAccountNumber}
                      onChange={(e) => setAppFormData({ ...appFormData, bankAccountNumber: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Bank Branch IFSC Code</label>
                    <input
                      type="text"
                      required
                      value={appFormData.bankIfsc}
                      onChange={(e) => setAppFormData({ ...appFormData, bankIfsc: e.target.value })}
                      className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-amber-400 font-mono uppercase"
                    />
                  </div>
                </div>

                {/* Biometric & Live Webcam Verification Card */}
                <div className="p-4 rounded-2xl bg-[#080d24] border border-[#1d2754] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={appFormData.photoUrl}
                      alt="Applicant"
                      className="w-14 h-16 rounded-xl object-cover border border-cyan-400/50 shadow"
                    />
                    <div>
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-400" />
                        <span>Biometric & Facial Liveness Verification</span>
                      </div>
                      <div className="text-[11px] text-gray-400 font-mono mt-0.5">
                        UIDAI Match Confidence Score: <span className="text-emerald-400 font-bold">{appFormData.biometricScore}%</span>
                      </div>
                      <div className="text-[10px] text-gray-500 font-mono">
                        Hardware: Mantra MFS100 / STQC Certified L1 Sensor
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsCameraModalOpen(true)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#141e48] hover:bg-[#1c2960] text-cyan-300 border border-cyan-500/30 text-xs font-bold"
                    >
                      <Camera size={13} />
                      <span>Retake Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBiometricModalOpen(true)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#141e48] hover:bg-[#1c2960] text-amber-300 border border-amber-500/30 text-xs font-bold"
                    >
                      <Fingerprint size={13} />
                      <span>Re-Authenticate</span>
                    </button>
                  </div>
                </div>

                {/* Submission Actions */}
                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#1b2552]">
                  <button
                    type="button"
                    onClick={() => setActiveTab("schemes_directory")}
                    className="px-4 py-2 rounded-xl text-gray-400 hover:text-white text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applicationSubmitting}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 disabled:opacity-50"
                  >
                    {applicationSubmitting ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        <span>Generating Sanction Docket...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Submit Scheme Application (Generate Docket)</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-16 space-y-3 bg-[#0a0f2b] rounded-3xl border border-[#232d5c] p-6">
              <Landmark size={40} className="mx-auto text-amber-400 opacity-60" />
              <h3 className="text-base font-bold text-white">No Scheme Selected for Online Application</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Browse any of the 36 States & Union Territories in the Directory and click &quot;Apply Online&quot; on your chosen government welfare scheme.
              </p>
              <button
                onClick={() => setActiveTab("schemes_directory")}
                className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow-md"
              >
                Open Schemes Directory
              </button>
            </div>
          )}

          {/* Recently Submitted Application Notification */}
          {recentSubmittedApp && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#0d1e3d] to-emerald-950/40 border border-emerald-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
              <div>
                <div className="text-xs font-black text-emerald-400 flex items-center gap-1.5 font-mono">
                  <CheckCircle2 size={16} />
                  <span>APPLICATION SUBMITTED SUCCESSFULLY!</span>
                </div>
                <div className="text-sm font-bold text-white mt-0.5">
                  Acknowledgement Number: <span className="font-mono text-cyan-300">{recentSubmittedApp.applicationNumber}</span>
                </div>
                <p className="text-xs text-gray-400">
                  Transferred to Nodal Tehsildar & STQC Compliance queue for Class-3 DSC digital verification.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setSelectedAppForAudit(recentSubmittedApp);
                    setActiveTab("compliance_approval");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-black text-xs shadow-md"
                >
                  View in Nodal Desk
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: COMPLIANCE APPROVAL WORKBENCH (Nodal Tehsildar & STQC Desk)        */}
      {/* ========================================================================= */}
      {activeTab === "compliance_approval" && (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Applications Queue */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-cyan-400" />
                  <span>State Compliance Audit Queue</span>
                </h3>
                <p className="text-[11px] text-gray-400">Tehsildar & STQC verified pending dockets</p>
              </div>

              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                {applications.length} Records
              </span>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
              {["ALL", "pending_review", "compliance_approved", "dbt_disbursed"].map((status) => (
                <button
                  key={status}
                  onClick={() => setComplianceFilter(status)}
                  className={`px-2.5 py-1 rounded-lg font-bold shrink-0 transition-all ${
                    complianceFilter === status
                      ? "bg-cyan-500 text-slate-950 shadow-sm"
                      : "bg-[#11193d] text-gray-400 border border-[#1f2854]"
                  }`}
                >
                  {status === "ALL" ? "All" : status.replace("_", " ").toUpperCase()}
                </button>
              ))}
            </div>

            {/* Application List Cards */}
            <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
              {applications
                .filter((app) => complianceFilter === "ALL" || app.status === complianceFilter)
                .map((app) => {
                  const isSelected = selectedAppForAudit?.id === app.id;
                  return (
                    <div
                      key={app.id}
                      onClick={() => setSelectedAppForAudit(app)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-cyan-950/40 border-cyan-400 shadow-md ring-1 ring-cyan-400"
                          : "bg-[#0b102b] border-[#1e2752] hover:border-gray-500"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-white">{app.applicantName}</div>
                          <div className="text-[11px] font-mono text-cyan-300">{app.schemeName}</div>
                        </div>

                        <span
                          className={`px-2 py-0.5 rounded-md text-[9px] font-mono font-bold uppercase border ${
                            app.status === "compliance_approved" || app.status === "sanction_issued"
                              ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                              : app.status === "dbt_disbursed"
                              ? "bg-purple-500/20 text-purple-300 border-purple-500/40"
                              : "bg-amber-500/20 text-amber-300 border-amber-500/40"
                          }`}
                        >
                          {app.status.replace("_", " ")}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#16204a] text-[10px] text-gray-400 font-mono">
                        <span>{app.stateName}</span>
                        <span>{app.applicationNumber}</span>
                        <span className="text-emerald-400 font-bold">₹{app.sanctionAmount}</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Right Column: Compliance Audit Inspector & Digital Signing */}
          <div className="lg:col-span-7 bg-[#0b102b] border border-[#232d5c] rounded-3xl p-6 space-y-5">
            {selectedAppForAudit ? (
              <>
                {/* Audit Docket Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-[#1f2954]">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-black text-white">{selectedAppForAudit.applicantName}</h4>
                      <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-md border border-cyan-500/30">
                        {selectedAppForAudit.applicationNumber}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {selectedAppForAudit.schemeName} • {selectedAppForAudit.stateName}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-gray-400 font-mono">PROPOSED ANNUAL BENEFIT:</div>
                    <div className="text-lg font-black text-emerald-400 font-mono">
                      ₹{selectedAppForAudit.sanctionAmount.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                {/* Granular 6-Point Compliance Rules Checklist */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-gray-300 flex items-center justify-between">
                    <span>Mandatory 6-Point Government Compliance Checklist:</span>
                    <span className="text-[10px] text-cyan-400 font-mono">STQC AUDIT RULES</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {selectedAppForAudit.auditRules.map((rule) => (
                      <div
                        key={rule.id}
                        className={`p-3 rounded-2xl border transition-all ${
                          rule.passed
                            ? "bg-emerald-950/15 border-emerald-500/30 text-gray-200"
                            : "bg-amber-950/15 border-amber-500/30 text-gray-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {rule.passed ? (
                              <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                            ) : (
                              <AlertTriangle size={15} className="text-amber-400 shrink-0" />
                            )}
                            <span className="font-bold text-white">{rule.label}</span>
                          </div>

                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40 text-gray-400">
                            {rule.auditStandard}
                          </span>
                        </div>

                        <p className="text-[11px] text-gray-400 mt-1 pl-5">
                          {rule.auditorRemarks}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bank DBT Status Bar */}
                <div className="p-3.5 rounded-2xl bg-[#080d24] border border-[#1b2552] text-xs flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Landmark size={14} className="text-cyan-400" />
                      <span>{selectedAppForAudit.bankName}</span>
                    </div>
                    <div className="text-[11px] text-gray-400 font-mono mt-0.5">
                      A/C: {selectedAppForAudit.bankAccountNumber} • IFSC: {selectedAppForAudit.bankIfsc}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      NPCI DBT ACTIVE
                    </span>
                    {selectedAppForAudit.dbtUtrNumber && (
                      <div className="text-[9px] font-mono text-cyan-300 mt-1">
                        UTR: {selectedAppForAudit.dbtUtrNumber}
                      </div>
                    )}
                  </div>
                </div>

                {/* Digital Signing Token / DSC Hardware Authentication */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/30 via-[#0e1942] to-blue-950/30 border border-blue-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Key size={16} className="text-blue-400" />
                      <span className="text-xs font-bold text-white">
                        Class-3 Cryptographic Digital Signature Certificate (DSC)
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-300">
                      {selectedAppForAudit.dscTokenSerial || "TOKEN READY"}
                    </span>
                  </div>

                  {selectedAppForAudit.status === "pending_review" ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="password"
                        placeholder="Enter Officer Token PIN (e.g. 123456)"
                        value={dscPin}
                        onChange={(e) => setDscPin(e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white text-xs font-mono focus:outline-none focus:border-cyan-400"
                      />
                      <button
                        onClick={() => handleApproveWithDSC(selectedAppForAudit)}
                        disabled={isDscSigning}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 disabled:opacity-50"
                      >
                        {isDscSigning ? (
                          <>
                            <RefreshCw size={13} className="animate-spin" />
                            <span>Signing Token...</span>
                          </>
                        ) : (
                          <>
                            <Check size={13} />
                            <span>Sign & Issue Sanction Order</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : selectedAppForAudit.status === "compliance_approved" || selectedAppForAudit.status === "sanction_issued" ? (
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 size={14} />
                        <span>Sanction Order #{selectedAppForAudit.sanctionOrderNumber} Issued!</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDisburseDBT(selectedAppForAudit)}
                          disabled={isDbtDisbursing}
                          className="px-3.5 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-black text-xs flex items-center gap-1 shadow-md"
                        >
                          {isDbtDisbursing ? (
                            <>
                              <RefreshCw size={12} className="animate-spin" />
                              <span>Clearing PFMS...</span>
                            </>
                          ) : (
                            <>
                              <IndianRupee size={12} />
                              <span>Disburse DBT via PFMS</span>
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleSpoolSanctionOrder(selectedAppForAudit)}
                          className="px-3 py-1.5 rounded-xl bg-[#15204d] hover:bg-[#1d2d6d] text-cyan-300 border border-cyan-500/40 text-xs font-bold flex items-center gap-1"
                        >
                          <Printer size={12} />
                          <span>Spool Order</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-purple-300 font-bold">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-purple-400" />
                        <span>DBT Disbursed via PFMS! Ref: {selectedAppForAudit.dbtUtrNumber}</span>
                      </div>
                      <button
                        onClick={() => handleSpoolSanctionOrder(selectedAppForAudit)}
                        className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold flex items-center gap-1"
                      >
                        <Printer size={12} />
                        <span>Print Sanction Order</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-16 text-gray-500">
                <ShieldCheck size={36} className="mx-auto opacity-50 mb-2" />
                <p>Select an application docket from the queue to conduct compliance audit.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: SMART SCHEME ELIGIBILITY CALCULATOR                                */}
      {/* ========================================================================= */}
      {activeTab === "eligibility_calculator" && (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
          <div className="bg-[#0b102b] border border-cyan-500/40 rounded-3xl p-6 shadow-xl space-y-5">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Sparkles size={18} className="text-amber-400" />
                <span>Pan-India Citizen Scheme Eligibility Engine</span>
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Input citizen demographic profile to calculate eligibility across all 36 States, Union Territories & Central schemes.
              </p>
            </div>

            {/* Input Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-[#080d24] p-4 rounded-2xl border border-[#1b2552]">
              <div>
                <label className="block text-gray-300 font-bold mb-1">Citizen State of Domicile</label>
                <select
                  value={calcStateId}
                  onChange={(e) => setCalcStateId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  {STATE_APPLICATION_PLATFORMS.map((st) => (
                    <option key={st.stateId} value={st.stateId}>
                      {st.stateName} ({st.stateId})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Gender</label>
                <select
                  value={calcGender}
                  onChange={(e) => setCalcGender(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Transgender">Transgender</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Citizen Age (Years)</label>
                <input
                  type="number"
                  value={calcAge}
                  onChange={(e) => setCalcAge(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Annual Family Income (₹)</label>
                <input
                  type="number"
                  value={calcIncome}
                  onChange={(e) => setCalcIncome(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Social Category</label>
                <select
                  value={calcCategory}
                  onChange={(e) => setCalcCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="OBC">OBC</option>
                  <option value="General">General / Open</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                  <option value="EWS">EWS</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-1">Agricultural Land (Acres)</label>
                <input
                  type="number"
                  step="0.5"
                  value={calcLandAcres}
                  onChange={(e) => setCalcLandAcres(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#121a42] border border-[#232d5c] rounded-xl text-white focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>
            </div>

            {/* Calculated Results */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-200">
                  Calculated Schemes for Selected Profile in {STATE_APPLICATION_PLATFORMS.find(s => s.stateId === calcStateId)?.stateName}:
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {calculatedEligibleSchemes.filter(s => s.isEligible).length} Eligible Schemes Found
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {calculatedEligibleSchemes.map(({ scheme, state, isEligible, reasons }) => (
                  <div
                    key={scheme.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isEligible
                        ? "bg-emerald-950/20 border-emerald-500/40 shadow-sm"
                        : "bg-[#090d24] border-[#1e2752] opacity-70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-white">{scheme.name}</div>
                        <div className="text-[10px] text-gray-400">{scheme.code}</div>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border ${
                          isEligible
                            ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                            : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                        }`}
                      >
                        {isEligible ? "100% ELIGIBLE" : "NOT ELIGIBLE"}
                      </span>
                    </div>

                    <div className="text-xs font-extrabold text-amber-300 mt-2 font-mono">
                      {scheme.benefit}
                    </div>

                    {!isEligible && reasons.length > 0 && (
                      <div className="mt-2 text-[10px] text-rose-400">
                        Disqualification: {reasons.join(", ")}
                      </div>
                    )}

                    {isEligible && (
                      <button
                        onClick={() => handleStartApply(scheme, state)}
                        className="mt-3 w-full py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-sm flex items-center justify-center gap-1"
                      >
                        <span>Apply for this Scheme</span>
                        <ArrowRight size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: DIGITAL SANCTION ORDERS & PRINTING                                  */}
      {/* ========================================================================= */}
      {activeTab === "sanction_orders" && (
        <div className="p-6 max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#232d5c]">
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Award size={18} className="text-amber-400" />
                <span>Digitally Signed Government Sanction Orders</span>
              </h3>
              <p className="text-xs text-gray-400">
                Official state gazette sanction letters with QR verification, officer Class-3 DSC token signature, and DoD data shredding certificates.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {applications
              .filter((a) => a.sanctionOrderNumber)
              .map((app) => (
                <div
                  key={app.id}
                  className="bg-[#0b102b] border border-cyan-500/40 rounded-3xl p-6 shadow-xl space-y-4 relative overflow-hidden"
                >
                  {/* Watermark State ID */}
                  <div className="absolute right-4 top-2 text-7xl font-black text-white/5 pointer-events-none font-mono">
                    {app.stateId}
                  </div>

                  {/* Official Letterhead Header */}
                  <div className="flex items-center justify-between border-b border-[#1b2552] pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold text-lg font-mono">
                        🏛️
                      </div>
                      <div>
                        <div className="text-xs font-bold text-amber-300 font-mono uppercase tracking-wider">
                          GOVERNMENT OF {app.stateName.toUpperCase()}
                        </div>
                        <div className="text-sm font-black text-white">
                          OFFICIAL DIRECT BENEFIT TRANSFER SANCTION ORDER
                        </div>
                        <div className="text-[10px] text-gray-400 font-mono">
                          Order Ref: {app.sanctionOrderNumber} • Date: {app.approvalDate || app.submissionDate}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-[10px] text-gray-400 font-mono">SANCTIONED AMOUNT</div>
                      <div className="text-lg font-black text-emerald-400 font-mono">
                        ₹{app.sanctionAmount.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  {/* Beneficiary Details Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#080d24] p-3.5 rounded-2xl border border-[#18214d]">
                    <div>
                      <div className="text-[10px] text-gray-400">Beneficiary Name</div>
                      <div className="font-bold text-white">{app.applicantName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400">Aadhaar Reference</div>
                      <div className="font-bold text-cyan-300 font-mono">{app.aadhaarNumber}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400">Scheme Approved</div>
                      <div className="font-bold text-white">{app.schemeName}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400">Disbursement Status</div>
                      <div className="font-bold text-emerald-400 font-mono">{app.status.toUpperCase()}</div>
                    </div>
                  </div>

                  {/* Officer DSC Verification Seal */}
                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/20 via-[#0e1840] to-blue-950/20 border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-mono text-cyan-400 font-bold uppercase flex items-center gap-1">
                        <CheckCircle2 size={12} />
                        <span>DIGITALLY SIGNED UNDER SECTION 35 OF IT ACT 2000</span>
                      </div>
                      <div className="font-bold text-white">
                        {app.nodalOfficerName || "State Nodal Officer"} ({app.nodalOfficerDesignation || "Joint Secretary"})
                      </div>
                      <div className="text-[10px] text-gray-400 font-mono">
                        Token Serial: {app.dscTokenSerial || "EMUDHRA-CLASS3-VERIFIED"} • SHA-256 Validated
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpoolSanctionOrder(app)}
                        className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
                      >
                        <Printer size={13} />
                        <span>Spool Official Certificate</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Global Modals */}
      {isCameraModalOpen && (
        <CameraCaptureModal
          isOpen={isCameraModalOpen}
          onClose={() => setIsCameraModalOpen(false)}
          onCapture={(url) => {
            setAppFormData((prev) => ({ ...prev, photoUrl: url }));
            setIsCameraModalOpen(false);
          }}
        />
      )}

      {isBiometricModalOpen && (
        <BiometricAuthModal
          isOpen={isBiometricModalOpen}
          onClose={() => setIsBiometricModalOpen(false)}
          onSuccess={(res) => {
            setAppFormData((prev) => ({ ...prev, biometricVerified: true, biometricScore: res.qualityScore }));
            setIsBiometricModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
