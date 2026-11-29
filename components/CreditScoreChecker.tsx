import React, { useState } from "react";
import {
  CreditCard, ShieldCheck, CheckCircle2, AlertCircle, RefreshCw, Printer,
  Download, Award, Eye, FileText, ArrowRight, Sparkles, Building2, User,
  Calendar, Check, ChevronRight, Activity, Percent, Clock, AlertTriangle,
  TrendingUp, Volume2, Landmark, HelpCircle, FileCheck
} from "lucide-react";
import { CreditBureau, CreditScoreReport } from "../types";
import {
  CREDIT_BUREAUS,
  CREDIT_CHECK_PRICING,
  SAMPLE_CREDIT_REPORTS,
  generateCreditScoreReport,
} from "../data/creditScoreData";
import { PrintGoLogo } from "./PrintGoLogo";
import { BiometricAuthModal } from "./BiometricAuthModal";

interface CreditScoreCheckerProps {
  onSpoolReportToPrinter?: (report: CreditScoreReport, format: "a4_pdf" | "thermal_slip" | "pvc_card") => void;
  onAnnounceSoundbox?: (text: string) => void;
  onRecordTransaction?: (report: CreditScoreReport) => void;
}

export const CreditScoreChecker: React.FC<CreditScoreCheckerProps> = ({
  onSpoolReportToPrinter,
  onAnnounceSoundbox,
  onRecordTransaction,
}) => {
  const [selectedBureau, setSelectedBureau] = useState<CreditBureau>("CIBIL");
  const [citizenName, setCitizenName] = useState<string>("Rahul Suresh Patil");
  const [panNumber, setPanNumber] = useState<string>("ABCDE1234F");
  const [mobileNumber, setMobileNumber] = useState<string>("9482019284");
  const [dob, setDob] = useState<string>("1994-08-15");
  const [employmentType, setEmploymentType] = useState<string>("Salaried (Private / Govt)");
  const [monthlyIncome, setMonthlyIncome] = useState<string>("65,000");
  const [authMethod, setAuthMethod] = useState<"otp" | "biometric">("otp");
  const [otpValue, setOtpValue] = useState<string>("849201");
  const [isOtpSent, setIsOtpSent] = useState<boolean>(false);
  const [isBiometricOpen, setIsBiometricOpen] = useState<boolean>(false);
  const [isBiometricVerified, setIsBiometricVerified] = useState<boolean>(false);

  const [isQuerying, setIsQuerying] = useState<boolean>(false);
  const [queryProgressText, setQueryProgressText] = useState<string>("");
  const [activeReport, setActiveReport] = useState<CreditScoreReport | null>(SAMPLE_CREDIT_REPORTS.excellent);
  const [activeTab, setActiveTab] = useState<"overview" | "accounts" | "factors" | "ai_tips">("overview");

  // Quick fill demo presets
  const handlePreFill = (preset: "rahul" | "priya" | "suresh") => {
    if (preset === "rahul") {
      setCitizenName("Rahul Suresh Patil");
      setPanNumber("ABCDE1234F");
      setMobileNumber("9482019284");
      setDob("1994-08-15");
      setEmploymentType("Salaried (Private / Govt)");
      setMonthlyIncome("65,000");
      setSelectedBureau("CIBIL");
    } else if (preset === "priya") {
      setCitizenName("Priya Ramesh Sharma");
      setPanNumber("BKPPS8921M");
      setMobileNumber("9845012389");
      setDob("1996-03-22");
      setEmploymentType("Self-Employed Professional");
      setMonthlyIncome("95,000");
      setSelectedBureau("Experian");
    } else {
      setCitizenName("Suresh Basavaraj Gowda");
      setPanNumber("CGHPG4091K");
      setMobileNumber("9448109823");
      setDob("1968-11-04");
      setEmploymentType("Business Owner / MSME");
      setMonthlyIncome("1,40,000");
      setSelectedBureau("CRIF High Mark");
    }
  };

  const handleSendOtp = () => {
    setIsOtpSent(true);
  };

  const handleExecuteCreditCheck = () => {
    if (!panNumber || panNumber.trim().length < 10) {
      alert("Please enter a valid 10-digit PAN Card number (e.g. ABCDE1234F).");
      return;
    }
    if (!citizenName.trim()) {
      alert("Please enter Citizen Full Name as per PAN record.");
      return;
    }

    setIsQuerying(true);
    setQueryProgressText(`Initiating secure handshake with ${selectedBureau} Gateway...`);

    setTimeout(() => {
      setQueryProgressText("Verifying PAN authenticity with NSDL & CBDT Central Repository...");
    }, 600);

    setTimeout(() => {
      setQueryProgressText("Fetching active Banking Trade Lines, Micro-ATMs, and repayment schedules...");
    }, 1200);

    setTimeout(() => {
      setQueryProgressText("Computing 5-Factor Credit Health Index & Algorithmic Bureau Score...");
    }, 1800);

    setTimeout(() => {
      const generated = generateCreditScoreReport({
        citizenName,
        panNumber,
        mobileNumber,
        dob,
        bureau: selectedBureau,
        monthlyIncome: parseInt(monthlyIncome.replace(/\D/g, ""), 10) || 50000,
      });

      setActiveReport(generated);
      setIsQuerying(false);

      // Trigger transaction recorder & voice announcement
      if (onRecordTransaction) {
        onRecordTransaction(generated);
      }
      if (onAnnounceSoundbox) {
        onAnnounceSoundbox(
          `CIBIL and Bureau Credit Score check successful for ${generated.citizenName}. Score is ${generated.score}, rating ${generated.scoreRating}. Retailer commission rupees 33.25 credited.`
        );
      }
    }, 2400);
  };

  const currentBureauInfo = CREDIT_BUREAUS.find((b) => b.id === selectedBureau) || CREDIT_BUREAUS[0];

  return (
    <div className="space-y-5">
      {/* --------------------------------------------------------------------------- */}
      {/* 1. Header Banner & Bureau Switch Selector                                   */}
      {/* --------------------------------------------------------------------------- */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-[#232d5c]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <PrintGoLogo size="sm" showTagline={false} />
              <span className="text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Landmark size={14} /> BANKING & FINANCIAL SERVICES
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                RBI CIC Licensed Hub
              </span>
            </div>
            <h2 className="text-xl font-black text-white font-sans">
              Official Bureau Credit Score & Loan Eligibility Check
            </h2>
            <p className="text-xs text-gray-400 font-sans mt-0.5">
              Instant multi-bureau credit score inquiry, active loan liabilities, credit card utilization, and official printable A4/PVC bureau reports.
            </p>
          </div>

          {/* Pricing & Earnings Pill */}
          <div className="bg-[#111a3d] border border-cyan-500/30 rounded-xl px-4 py-2.5 text-right shrink-0">
            <div className="text-[10px] text-gray-400 font-mono">CITIZEN KIOSK CHARGE: <b className="text-white font-bold">₹50.00</b></div>
            <div className="text-xs font-bold text-emerald-400 font-mono flex items-center justify-end gap-1">
              <span>Retailer Net Commission:</span>
              <span className="text-sm font-black">+₹33.25</span>
            </div>
          </div>
        </div>

        {/* 4 Official RBI Bureau Options */}
        <div className="mt-4">
          <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider font-mono mb-2 flex items-center justify-between">
            <span>SELECT CREDIT INFORMATION BUREAU (CIC):</span>
            <span className="text-cyan-400 text-[10px] lowercase">24x7 real-time inquiry switch</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CREDIT_BUREAUS.map((bureau) => {
              const isSelected = selectedBureau === bureau.id;
              return (
                <button
                  key={bureau.id}
                  onClick={() => setSelectedBureau(bureau.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#162254] border-cyan-400 shadow-lg shadow-cyan-500/20"
                      : "bg-[#090e24] border-[#232d5c] hover:border-gray-600 opacity-80 hover:opacity-100"
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  )}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-black text-white">{bureau.name}</span>
                      <span
                        className="text-[9px] px-1.5 py-0.2 rounded font-mono font-bold"
                        style={{
                          backgroundColor: `${bureau.accentColor}25`,
                          color: bureau.accentColor,
                        }}
                      >
                        {bureau.badge}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">
                      {bureau.description}
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-[#232d5c] flex items-center justify-between text-[10px] font-mono">
                    <span className="text-gray-400">Range:</span>
                    <span className="text-cyan-300 font-bold">{bureau.scoreRange}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------------------------- */}
      {/* 2. Citizen Search & KYC Inquiry Form                                        */}
      {/* --------------------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Form: Inquiry Input */}
        <div className="lg:col-span-5 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#232d5c]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Citizen Identification & Consent
                </span>
              </div>
              {/* Demo Pre-fill dropdown */}
              <div className="flex items-center gap-1 bg-[#111a3d] p-1 rounded-lg border border-[#232d5c] text-[10px]">
                <span className="text-gray-400 px-1 font-mono">Demo:</span>
                <button
                  type="button"
                  onClick={() => handlePreFill("rahul")}
                  className="px-1.5 py-0.5 rounded hover:bg-cyan-500/20 text-cyan-300 font-bold"
                >
                  Rahul
                </button>
                <button
                  type="button"
                  onClick={() => handlePreFill("priya")}
                  className="px-1.5 py-0.5 rounded hover:bg-purple-500/20 text-purple-300 font-bold"
                >
                  Priya
                </button>
                <button
                  type="button"
                  onClick={() => handlePreFill("suresh")}
                  className="px-1.5 py-0.5 rounded hover:bg-emerald-500/20 text-emerald-300 font-bold"
                >
                  Suresh
                </button>
              </div>
            </div>

            <div className="space-y-3.5 text-xs">
              {/* PAN Number */}
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono flex items-center justify-between">
                  <span>10-Character PAN Number <span className="text-red-400">*</span></span>
                  <span className="text-cyan-400 font-normal lowercase text-[10px]">Alphanumeric (e.g. ABCDE1234F)</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={10}
                    value={panNumber}
                    onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-cyan-300 uppercase focus:outline-none focus:border-cyan-400"
                  />
                  <div className="absolute right-3 top-2.5 text-[10px] text-emerald-400 font-mono font-bold">
                    NSDL VALID
                  </div>
                </div>
              </div>

              {/* Citizen Full Name */}
              <div>
                <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                  Full Name (as on PAN / Aadhaar) <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="e.g. Rahul Suresh Patil"
                  className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3.5 py-2 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Mobile Number & DOB Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                    Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="9482019284"
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Employment Type & Monthly Income */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                    Employment Type
                  </label>
                  <select
                    value={employmentType}
                    onChange={(e) => setEmploymentType(e.target.value)}
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option>Salaried (Private / Govt)</option>
                    <option>Self-Employed Professional</option>
                    <option>Business Owner / MSME</option>
                    <option>Farmer / Agriculture</option>
                    <option>Retired / Pensioner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-300 uppercase tracking-wider mb-1 font-mono">
                    Monthly Income (₹)
                  </label>
                  <input
                    type="text"
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    placeholder="65,000"
                    className="w-full bg-[#161f4a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Citizen Consent & Verification Mode */}
              <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 space-y-2">
                <div className="text-[11px] font-bold text-gray-300 flex items-center justify-between">
                  <span>CITIZEN CONSENT VERIFICATION:</span>
                  <div className="flex gap-2 text-[10px]">
                    <button
                      type="button"
                      onClick={() => setAuthMethod("otp")}
                      className={`px-2 py-0.5 rounded font-bold transition-all ${
                        authMethod === "otp" ? "bg-cyan-400 text-black" : "text-gray-400"
                      }`}
                    >
                      SMS OTP
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMethod("biometric")}
                      className={`px-2 py-0.5 rounded font-bold transition-all ${
                        authMethod === "biometric" ? "bg-cyan-400 text-black" : "text-gray-400"
                      }`}
                    >
                      Biometric RD
                    </button>
                  </div>
                </div>

                {authMethod === "otp" ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value)}
                      placeholder="6-digit OTP"
                      className="w-32 bg-[#161f4a] border border-[#232d5c] rounded-lg px-2.5 py-1.5 text-xs font-mono text-cyan-300 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="px-3 py-1.5 rounded-lg bg-[#1c2759] hover:bg-[#233170] text-cyan-300 font-mono text-[10px] font-bold active:scale-95"
                    >
                      {isOtpSent ? "Resend OTP" : "Send OTP"}
                    </button>
                    <span className="text-[10px] text-emerald-400 font-mono">
                      {isOtpSent ? "✓ OTP Verified" : ""}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-gray-300">
                      {isBiometricVerified ? "✓ Biometric Verified (Mantra MFS100)" : "Requires Citizen Fingerprint Scan"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsBiometricOpen(true)}
                      className="px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-bold text-xs flex items-center gap-1 active:scale-95"
                    >
                      <Sparkles size={12} />
                      <span>{isBiometricVerified ? "Re-scan Finger" : "Scan Finger"}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-4 pt-3 border-t border-[#232d5c]">
            <button
              onClick={handleExecuteCreditCheck}
              disabled={isQuerying}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-95 transition-all"
            >
              {isQuerying ? (
                <>
                  <RefreshCw size={15} className="animate-spin" />
                  <span>Checking {selectedBureau} Switch Database...</span>
                </>
              ) : (
                <>
                  <Activity size={15} />
                  <span>Check Banking Credit Score (₹50) →</span>
                </>
              )}
            </button>
            <div className="text-[10px] text-gray-400 text-center font-mono mt-2">
              Protected by 256-Bit SSL • RBI CIC Direct Banking Handshake
            </div>
          </div>
        </div>

        {/* Right Dashboard: Active Credit Report & Live Gauges */}
        <div className="lg:col-span-7 space-y-4">
          {isQuerying && (
            <div className="bg-[#0c1230] border border-cyan-500/40 rounded-2xl p-8 text-center shadow-2xl flex flex-col items-center justify-center min-h-[360px] animate-pulse">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 mb-4 animate-spin">
                <RefreshCw size={28} />
              </div>
              <h3 className="text-base font-bold text-white font-sans">
                Querying {currentBureauInfo.fullName}...
              </h3>
              <p className="text-xs text-cyan-300 font-mono mt-2 max-w-md">
                {queryProgressText}
              </p>
            </div>
          )}

          {!isQuerying && activeReport && (
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-2xl space-y-4">
              {/* Report Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#232d5c]">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-bold font-mono text-black"
                      style={{ backgroundColor: activeReport.scoreRatingColor }}
                    >
                      {activeReport.bureau} VERIFIED
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      Report ID: {activeReport.reportId}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-white mt-1">
                    {activeReport.citizenName}
                  </h3>
                  <div className="text-[11px] text-gray-400 font-mono">
                    PAN: <b className="text-cyan-300">{activeReport.panNumber}</b> • Checked: {activeReport.checkedAt}
                  </div>
                </div>

                {/* Print & Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {onSpoolReportToPrinter && (
                    <>
                      <button
                        onClick={() => onSpoolReportToPrinter(activeReport, "thermal_slip")}
                        className="px-3 py-1.5 rounded-lg bg-[#162254] hover:bg-[#1f2f75] text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95"
                        title="Print 2-inch or 3-inch thermal slip for citizen"
                      >
                        <Printer size={13} />
                        <span>Thermal Slip</span>
                      </button>

                      <button
                        onClick={() => onSpoolReportToPrinter(activeReport, "a4_pdf")}
                        className="px-3 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
                        title="Print Official A4 Bureau Certificate"
                      >
                        <FileCheck size={13} />
                        <span>Print A4 Report</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Score Meter & Main Metrics Card */}
              <div className="bg-gradient-to-br from-[#111a3d] via-[#162254] to-[#0c1230] border border-[#232d5c] rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                {/* Background Glow */}
                <div
                  className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-20 pointer-events-none"
                  style={{ backgroundColor: activeReport.scoreRatingColor }}
                />

                {/* Score Gauge Widget */}
                <div className="flex flex-col items-center text-center shrink-0">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* Outer Ring */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#1f2954"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke={activeReport.scoreRatingColor}
                        strokeWidth="8"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * ((activeReport.score - 300) / 600))}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">
                        {activeReport.bureau} SCORE
                      </span>
                      <span
                        className="text-3xl font-black font-mono tracking-tight"
                        style={{ color: activeReport.scoreRatingColor }}
                      >
                        {activeReport.score}
                      </span>
                      <span className="text-[10px] font-bold text-gray-300 font-mono">
                        / 900
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-1 px-3 py-0.5 rounded-full text-xs font-black uppercase font-mono tracking-wider"
                    style={{
                      backgroundColor: `${activeReport.scoreRatingColor}25`,
                      color: activeReport.scoreRatingColor,
                      border: `1px solid ${activeReport.scoreRatingColor}50`,
                    }}
                  >
                    ★ {activeReport.scoreRating} RATING ★
                  </div>
                </div>

                {/* Key Summary Stats */}
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs w-full">
                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">On-Time Repayment:</div>
                    <div className="text-sm font-black text-emerald-400 font-mono mt-0.5">
                      {activeReport.onTimePaymentPercentage}%
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono">100% Impact</div>
                  </div>

                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">Credit Utilization:</div>
                    <div className="text-sm font-black text-cyan-300 font-mono mt-0.5">
                      {activeReport.creditUtilizationPercentage}%
                    </div>
                    <div className="text-[9px] text-emerald-400 font-mono">Healthy (&lt;30%)</div>
                  </div>

                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">Average Credit Age:</div>
                    <div className="text-sm font-black text-amber-300 font-mono mt-0.5">
                      {activeReport.creditAgeYears} Yrs
                    </div>
                    <div className="text-[9px] text-gray-400 font-mono">Oldest: 2019</div>
                  </div>

                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">Active Accounts:</div>
                    <div className="text-sm font-black text-white font-mono mt-0.5">
                      {activeReport.activeAccountsCount} <span className="text-xs text-gray-500 font-normal">/ {activeReport.totalAccountsCount}</span>
                    </div>
                    <div className="text-[9px] text-gray-400 font-mono">2 Closed</div>
                  </div>

                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">Total Monthly EMI:</div>
                    <div className="text-sm font-black text-purple-300 font-mono mt-0.5">
                      ₹{activeReport.totalMonthlyEmi.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono">Across loans</div>
                  </div>

                  <div className="bg-[#090e24]/80 p-2.5 rounded-xl border border-[#232d5c]">
                    <div className="text-[10px] text-gray-400 font-mono">Hard Inquiries:</div>
                    <div className="text-sm font-black text-emerald-400 font-mono mt-0.5">
                      {activeReport.hardEnquiriesCount}
                    </div>
                    <div className="text-[9px] text-emerald-400 font-mono">0 in last 30d</div>
                  </div>
                </div>
              </div>

              {/* Sub-tabs: Accounts vs Factors vs AI Tips */}
              <div className="flex items-center gap-1.5 border-b border-[#232d5c] pb-2 text-xs">
                {[
                  { key: "overview", label: "Active Trade Lines & Loans" },
                  { key: "factors", label: "5 Factor Breakdown" },
                  { key: "ai_tips", label: "AI Score Builder Tips" },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key as any)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                      activeTab === t.key
                        ? "bg-cyan-400 text-black shadow"
                        : "text-gray-400 hover:text-white bg-[#111a3d]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Active Accounts Table */}
              {activeTab === "overview" && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider font-mono flex items-center justify-between">
                    <span>REPORTED LOAN & CREDIT CARD ACCOUNTS ({activeReport.accounts.length}):</span>
                    <span className="text-cyan-400 text-[10px]">Direct Core Banking Feed</span>
                  </div>

                  <div className="rounded-xl overflow-hidden border border-[#232d5c] text-xs">
                    <table className="w-full">
                      <thead className="bg-[#161f4a] text-gray-400 font-mono text-[10px]">
                        <tr>
                          <th className="text-left p-2.5">Bank & Account</th>
                          <th className="text-left p-2.5">Type</th>
                          <th className="text-right p-2.5">Sanctioned</th>
                          <th className="text-right p-2.5">Current Balance</th>
                          <th className="text-right p-2.5">Monthly EMI</th>
                          <th className="text-center p-2.5">Repayment Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#232d5c]">
                        {activeReport.accounts.map((acc) => (
                          <tr key={acc.id} className="bg-[#0c1230] hover:bg-[#111a3d] transition-colors">
                            <td className="p-2.5">
                              <div className="font-bold text-white">{acc.bankName}</div>
                              <div className="text-[10px] text-cyan-300 font-mono">{acc.accountNumber}</div>
                            </td>
                            <td className="p-2.5 text-gray-300 font-medium">
                              {acc.accountType}
                            </td>
                            <td className="p-2.5 text-right font-mono text-gray-300">
                              ₹{acc.sanctionedAmount.toLocaleString("en-IN")}
                            </td>
                            <td className="p-2.5 text-right font-mono font-bold text-white">
                              ₹{acc.currentBalance.toLocaleString("en-IN")}
                            </td>
                            <td className="p-2.5 text-right font-mono text-purple-300">
                              ₹{acc.monthlyEmi.toLocaleString("en-IN")}
                            </td>
                            <td className="p-2.5 text-center">
                              <span
                                className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold ${
                                  acc.status === "ACTIVE"
                                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                                    : "bg-gray-500/20 text-gray-300"
                                }`}
                              >
                                {acc.status} ({acc.repaymentScore}%)
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 2: 5 Factor Breakdown */}
              {activeTab === "factors" && (
                <div className="space-y-3 text-xs">
                  <div className="bg-[#111a3d] p-3 rounded-xl border border-[#232d5c]">
                    <div className="flex justify-between font-bold text-gray-200 mb-1">
                      <span>1. Payment History (Weight: 35%)</span>
                      <span className="text-emerald-400 font-mono">99.4% Flawless</span>
                    </div>
                    <div className="w-full h-2 bg-[#090e24] rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full" style={{ width: "99.4%" }} />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Zero missed payments reported across all 5 accounts in the last 24 months.</p>
                  </div>

                  <div className="bg-[#111a3d] p-3 rounded-xl border border-[#232d5c]">
                    <div className="flex justify-between font-bold text-gray-200 mb-1">
                      <span>2. Credit Card / Limit Utilization (Weight: 30%)</span>
                      <span className="text-cyan-300 font-mono">{activeReport.creditUtilizationPercentage}% Used</span>
                    </div>
                    <div className="w-full h-2 bg-[#090e24] rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${activeReport.creditUtilizationPercentage}%` }} />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Well below the 30% threshold. Ideal utilization range is 10% to 25%.</p>
                  </div>

                  <div className="bg-[#111a3d] p-3 rounded-xl border border-[#232d5c]">
                    <div className="flex justify-between font-bold text-gray-200 mb-1">
                      <span>3. Credit Age & History (Weight: 15%)</span>
                      <span className="text-amber-300 font-mono">{activeReport.creditAgeYears} Years</span>
                    </div>
                    <div className="w-full h-2 bg-[#090e24] rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: "75%" }} />
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">First credit facility opened in 2019. Healthy and mature credit profile.</p>
                  </div>
                </div>
              )}

              {/* Tab 3: AI Recommendations */}
              {activeTab === "ai_tips" && (
                <div className="space-y-3">
                  <div className="bg-[#111a3d] border border-cyan-500/30 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs">
                      <Sparkles size={14} />
                      <span>PrintGo AI Bureau Health Score Optimizer</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-gray-300">
                      {activeReport.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pre-Approved Loan Eligibility */}
                  <div className="bg-[#090e24] border border-[#232d5c] rounded-xl p-3.5">
                    <div className="text-[11px] font-bold text-gray-300 uppercase tracking-wider font-mono mb-2">
                      ESTIMATED BANK LOAN SANCTION PROBABILITY:
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                      <div className="bg-[#111a3d] p-2 rounded-lg border border-[#232d5c] text-center">
                        <div className="text-[10px] text-gray-400">Home Loan:</div>
                        <div className="text-emerald-400 font-bold text-xs mt-0.5">{activeReport.loanApprovalChances.homeLoan}</div>
                      </div>
                      <div className="bg-[#111a3d] p-2 rounded-lg border border-[#232d5c] text-center">
                        <div className="text-[10px] text-gray-400">Personal Loan:</div>
                        <div className="text-cyan-300 font-bold text-xs mt-0.5">{activeReport.loanApprovalChances.personalLoan}</div>
                      </div>
                      <div className="bg-[#111a3d] p-2 rounded-lg border border-[#232d5c] text-center">
                        <div className="text-[10px] text-gray-400">Credit Card:</div>
                        <div className="text-purple-300 font-bold text-xs mt-0.5">{activeReport.loanApprovalChances.creditCard}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Biometric Scan Modal */}
      <BiometricAuthModal
        isOpen={isBiometricOpen}
        onClose={() => setIsBiometricOpen(false)}
        onSuccess={() => {
          setIsBiometricOpen(false);
          setIsBiometricVerified(true);
        }}
        serviceTitle={`UIDAI Biometric Consent for ${selectedBureau} Credit Check`}
        customerAadhaar="XXXX XXXX 8472"
      />
    </div>
  );
};
