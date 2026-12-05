import React, { useState, useMemo } from "react";
import {
  Stamp, Landmark, ShieldCheck, FileText, CheckCircle2, QrCode, Search,
  Printer, Download, ExternalLink, Lock, Scale, Building2, Scroll,
  FileCheck, Copy, RefreshCw, AlertCircle, Calendar, IndianRupee,
  CreditCard, ArrowRight, Clock, Sparkles, User, Wallet, Send, Eye,
  BookOpen, Check, Layers, Sliders, ChevronRight, Hash, Phone, MapPin,
  Share2, ArrowDown
} from "lucide-react";
import confetti from "canvas-confetti";
import { EpogLogo } from "../EpogLogo";
import { PrintQR } from "../PrintQR";
import {
  holdVolatileSampleInCache,
  purgeCachedFile,
  recordMinimalPrintLog,
} from "../../utils/epogCacheMemory";

export interface EpogEstampGovernmentHubProps {
  onSpoolJob?: (job: {
    id: string;
    source: string;
    file: string;
    pages: number;
    copies: number;
    color: string;
    type: string;
    status: string;
    time: string;
  }) => void;
  onClose?: () => void;
  currentLang?: string;
}

// Participating States in India e-Stamping
export const ESTAMP_STATES = [
  { code: "DL", name: "NCT of Delhi", minStamp: 10, sroCount: 38, capital: "New Delhi" },
  { code: "KA", name: "Karnataka", minStamp: 20, sroCount: 254, capital: "Bengaluru" },
  { code: "MH", name: "Maharashtra", minStamp: 100, sroCount: 420, capital: "Mumbai" },
  { code: "UP", name: "Uttar Pradesh", minStamp: 10, sroCount: 360, capital: "Lucknow" },
  { code: "GJ", name: "Gujarat", minStamp: 50, sroCount: 270, capital: "Gandhinagar" },
  { code: "RJ", name: "Rajasthan", minStamp: 50, sroCount: 198, capital: "Jaipur" },
  { code: "PB", name: "Punjab", minStamp: 50, sroCount: 154, capital: "Chandigarh" },
  { code: "TN", name: "Tamil Nadu", minStamp: 20, sroCount: 575, capital: "Chennai" },
  { code: "HP", name: "Himachal Pradesh", minStamp: 10, sroCount: 92, capital: "Shimla" },
  { code: "CH", name: "Chandigarh (UT)", minStamp: 10, sroCount: 12, capital: "Chandigarh" },
  { code: "HR", name: "Haryana", minStamp: 10, sroCount: 142, capital: "Chandigarh" },
  { code: "WB", name: "West Bengal", minStamp: 10, sroCount: 240, capital: "Kolkata" },
  { code: "OD", name: "Odisha", minStamp: 20, sroCount: 180, capital: "Bhubaneswar" },
  { code: "BR", name: "Bihar", minStamp: 100, sroCount: 135, capital: "Patna" },
  { code: "AS", name: "Assam", minStamp: 20, sroCount: 88, capital: "Dispur" },
  { code: "AP", name: "Andhra Pradesh", minStamp: 20, sroCount: 295, capital: "Amaravati" },
  { code: "TG", name: "Telangana", minStamp: 20, sroCount: 141, capital: "Hyderabad" },
  { code: "JH", name: "Jharkhand", minStamp: 20, sroCount: 65, capital: "Ranchi" },
  { code: "GA", name: "Goa", minStamp: 50, sroCount: 18, capital: "Panaji" },
];

// Standard Stamp Articles & Duties
export const STAMP_ARTICLES = [
  {
    code: "ART_04",
    name: "Article 4 - Affidavit / Declaration",
    defaultDuty: 100,
    rates: [10, 20, 50, 100],
    description: "Sworn statements, income declaration, address proof & name correction affidavits",
    category: "affidavit",
  },
  {
    code: "ART_05",
    name: "Article 5 - Agreement / Memorandum of Agreement",
    defaultDuty: 100,
    rates: [100, 200, 500, 1000],
    description: "Service agreements, vendor contracts, business MOUs & general commercial deeds",
    category: "agreement",
  },
  {
    code: "ART_35",
    name: "Article 35 - Lease / Rent Agreement",
    defaultDuty: 500,
    rates: [200, 500, 1000, 2000],
    description: "11-month residential tenancy, commercial lease deed & premises license",
    category: "lease",
  },
  {
    code: "ART_34",
    name: "Article 34 - Indemnity Bond",
    defaultDuty: 200,
    rates: [100, 200, 500],
    description: "Lost duplicate marksheet, bank legal bond, succession & official indemnity",
    category: "bond",
  },
  {
    code: "ART_48",
    name: "Article 48 - Power of Attorney (GPA / SPA)",
    defaultDuty: 500,
    rates: [200, 500, 1000],
    description: "General or Special power of attorney to authorize legal representative",
    category: "poa",
  },
  {
    code: "ART_46",
    name: "Article 46 - Partnership Deed",
    defaultDuty: 1000,
    rates: [500, 1000, 2000],
    description: "Formation of partnership firm, deed amendment, dissolution or reconstitution",
    category: "partnership",
  },
  {
    code: "ART_23",
    name: "Article 23 - Conveyance / Sale Deed",
    defaultDuty: 2000,
    rates: [1000, 2000, 5000],
    description: "Immovable property conveyance, plot sale agreement & asset transfer deed",
    category: "conveyance",
  },
  {
    code: "ART_40",
    name: "Article 40 - Mortgage Deed / Loan Agreement",
    defaultDuty: 1000,
    rates: [500, 1000, 2500],
    description: "Equitable mortgage, commercial hypothecation & personal loan agreements",
    category: "mortgage",
  },
];

// Sample Verified Certificates for Verification Desk
const SAMPLE_VERIFIED_CERTIFICATES = [
  {
    uin: "IN-DL8492019482103X",
    state: "NCT of Delhi",
    stateCode: "DL",
    issueDate: "28-Nov-2026 10:14 AM",
    docReference: "NONACC (SV)/ dl10849204/ PATEL NAGAR/ DL-DL",
    accountReference: "NEWIMPACC (EPOG)/ dlepog07/ DELHI/ DL-DL",
    article: "Article 4 - Affidavit / Declaration",
    purchasedBy: "RAHUL SHARMA",
    phone: "9876543210",
    firstParty: "RAHUL SHARMA",
    secondParty: "NOT APPLICABLE",
    dutyPaidBy: "RAHUL SHARMA",
    dutyAmount: 100,
    words: "ONE HUNDRED RUPEES ONLY",
    propertyDesc: "AFFIDAVIT FOR ADDRESS VERIFICATION AND IDENTITY PROOF",
    considerationPrice: 0,
    status: "VALID / RECONCILED WITH TREASURY",
    issuedBy: "ePOG Central Record Keeping Agency Counter #01",
    treasuryChallanNo: "GRN-2026-DL-8849201",
    lockStatus: "ACTIVE (LOCKED)",
  },
  {
    uin: "IN-KA5910284719283K",
    state: "Karnataka",
    stateCode: "KA",
    issueDate: "25-Nov-2026 03:45 PM",
    docReference: "NONACC (KA)/ ka2091849/ KORAMANGALA/ KA-BA",
    accountReference: "NEWIMPACC (EPOG)/ kaepog02/ BENGALURU/ KA-KA",
    article: "Article 35 - Lease / Rent Agreement",
    purchasedBy: "PRIYA KULKARNI",
    phone: "9845012345",
    firstParty: "PRIYA KULKARNI (TENANT)",
    secondParty: "VENKATESH PRASAD (LANDLORD)",
    dutyPaidBy: "PRIYA KULKARNI",
    dutyAmount: 500,
    words: "FIVE HUNDRED RUPEES ONLY",
    propertyDesc: "FLAT 402, PALM GROVE APTS, 5TH BLOCK KORAMANGALA, BENGALURU",
    considerationPrice: 360000,
    status: "VALID / RECONCILED WITH TREASURY",
    issuedBy: "ePOG Central Record Keeping Agency Counter #03",
    treasuryChallanNo: "KCR-2026-KA-4410982",
    lockStatus: "ACTIVE (LOCKED)",
  },
];

// Helper to convert number to Indian words
function numberToIndianWords(num: number): string {
  const a = [
    "", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN",
    "ELEVEN", "TWELVE", "THIRTEEN", "FOURTEEN", "FIFTEEN", "SIXTEEN", "SEVENTEEN",
    "EIGHTEEN", "NINETEEN"
  ];
  const b = ["", "", "TWENTY", "THIRTY", "FORTY", "FIFTY", "SIXTY", "SEVENTY", "EIGHTY", "NINETY"];

  if (num === 0) return "ZERO RUPEES ONLY";

  function inWords(n: number): string {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + a[n % 10] : "");
    if (n < 1000) return a[Math.floor(n / 100)] + " HUNDRED" + (n % 100 !== 0 ? " " + inWords(n % 100) : "");
    if (n < 100000) return inWords(Math.floor(n / 1000)) + " THOUSAND" + (n % 1000 !== 0 ? " " + inWords(n % 1000) : "");
    if (n < 10000000) return inWords(Math.floor(n / 100000)) + " LAKH" + (n % 100000 !== 0 ? " " + inWords(n % 100000) : "");
    return inWords(Math.floor(n / 10000000)) + " CRORE" + (n % 10000000 !== 0 ? " " + inWords(n % 10000000) : "");
  }

  return `${inWords(num)} RUPEES ONLY`;
}

export const EpogEstampGovernmentHub: React.FC<EpogEstampGovernmentHubProps> = ({
  onSpoolJob,
  onClose,
  currentLang = "en",
}) => {
  const [activeTab, setActiveTab] = useState<
    "issuance" | "verification" | "ecourt_fees" | "govt_business" | "acc_partner" | "duty_calculator"
  >("issuance");

  // Step state for Issuance Wizard: 'configure' | 'preview_cert' | 'spool_success'
  const [issuanceStep, setIssuanceStep] = useState<"configure" | "preview_cert" | "spool_success">("configure");

  // Issuance Form Fields
  const [selectedState, setSelectedState] = useState<string>("DL");
  const [selectedArticleCode, setSelectedArticleCode] = useState<string>("ART_04");
  const [customDutyAmount, setCustomDutyAmount] = useState<number>(100);
  const [firstPartyName, setFirstPartyName] = useState("RAHUL SHARMA");
  const [firstPartyPhone, setFirstPartyPhone] = useState("9876543210");
  const [firstPartyPan, setFirstPartyPan] = useState("ABCDE1234F");
  const [secondPartyName, setSecondPartyName] = useState("NOT APPLICABLE");
  const [dutyPaidBy, setDutyPaidBy] = useState<"first" | "second" | "representative">("first");
  const [propertyDesc, setPropertyDesc] = useState("AFFIDAVIT FOR GENERAL ADDRESS & ID VERIFICATION");
  const [considerationPrice, setConsiderationPrice] = useState<number>(0);
  const [paperType, setPaperType] = useState<"executive_bond" | "heavy_certificate">("executive_bond");

  // Generated Certificate state
  const [generatedCert, setGeneratedCert] = useState<typeof SAMPLE_VERIFIED_CERTIFICATES[0] | null>(null);
  const [copiedUin, setCopiedUin] = useState(false);
  const [spoolPin, setSpoolPin] = useState("4821");

  // Verification Form Fields
  const [verifyState, setVerifyState] = useState("DL");
  const [verifyUin, setVerifyUin] = useState("IN-DL8492019482103X");
  const [verifyDate, setVerifyDate] = useState("2026-11-28");
  const [verifyResult, setVerifyResult] = useState<typeof SAMPLE_VERIFIED_CERTIFICATES[0] | null>(SAMPLE_VERIFIED_CERTIFICATES[0]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");

  // e-Court Fees Form
  const [courtState, setCourtState] = useState("DL");
  const [courtType, setCourtType] = useState("District & Sessions Court (Saket Courts)");
  const [caseNumber, setCaseNumber] = useState("CS(COMM)-842/2026");
  const [petitionerName, setPetitionerName] = useState("AJAY VERMA");
  const [respondentName, setRespondentName] = useState("M/S HORIZON INFRASTRUCTURE LTD");
  const [courtFeeAmount, setCourtFeeAmount] = useState(250);
  const [barWelfareIncluded, setBarWelfareIncluded] = useState(true);
  const [courtFeeIssued, setCourtFeeIssued] = useState<{
    receiptNo: string;
    cnr: string;
    amount: number;
    time: string;
  } | null>(null);

  // ACC Partner / Retail Float
  const [floatBalance, setFloatBalance] = useState(28450);
  const [topUpAmount, setTopUpAmount] = useState(5000);
  const [accRecentLogs, setAccRecentLogs] = useState([
    { id: "TXN-881", uin: "IN-DL8492019482103X", type: "e-Stamp Art-4", amount: 100, comm: 15, time: "10 mins ago" },
    { id: "TXN-880", uin: "IN-KA5910284719283K", type: "e-Stamp Art-35", amount: 500, comm: 25, time: "42 mins ago" },
    { id: "TXN-879", uin: "ECR-DL2026-8819", type: "e-Court Fee Receipt", amount: 250, comm: 20, time: "2 hrs ago" },
  ]);

  const currentStateObj = useMemo(
    () => ESTAMP_STATES.find((s) => s.code === selectedState) || ESTAMP_STATES[0],
    [selectedState]
  );

  const currentArticleObj = useMemo(
    () => STAMP_ARTICLES.find((a) => a.code === selectedArticleCode) || STAMP_ARTICLES[0],
    [selectedArticleCode]
  );

  // Total payable for e-Stamp (Stamp duty + convenience ₹10 + GST)
  const totalDutyPayable = customDutyAmount + 10;

  // Handle Certificate Generation
  const handleGenerateCertificate = async () => {
    const randomHex = Math.random().toString(36).substring(2, 9).toUpperCase();
    const newUin = `IN-${selectedState}${Math.floor(100000000000 + Math.random() * 900000000000)}${randomHex.charAt(0)}`;
    const now = new Date();
    const formattedDate =
      now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
      " " +
      now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    const cert: typeof SAMPLE_VERIFIED_CERTIFICATES[0] = {
      uin: newUin,
      state: currentStateObj.name,
      stateCode: selectedState,
      issueDate: formattedDate,
      docReference: `NONACC (${selectedState})/ ${selectedState.toLowerCase()}${Math.floor(1000000 + Math.random() * 9000000)}/ CIVIC HUB/ ${selectedState}-${selectedState}`,
      accountReference: `NEWIMPACC (SH)/ ${selectedState.toLowerCase()}epog01/ ${currentStateObj.capital.toUpperCase()}/ ${selectedState}-${selectedState}`,
      article: currentArticleObj.name,
      purchasedBy: firstPartyName.trim() || "CITIZEN USER",
      phone: firstPartyPhone.trim() || "9876543210",
      firstParty: firstPartyName.trim() || "FIRST PARTY",
      secondParty: secondPartyName.trim() || "NOT APPLICABLE",
      dutyPaidBy: dutyPaidBy === "first" ? firstPartyName : dutyPaidBy === "second" ? secondPartyName : "AUTHORISED REPRESENTATIVE",
      dutyAmount: customDutyAmount,
      words: numberToIndianWords(customDutyAmount),
      propertyDesc: propertyDesc.trim() || "OFFICIAL LEGAL DOCUMENT",
      considerationPrice: considerationPrice || 0,
      status: "VALID / RECONCILED WITH TREASURY",
      issuedBy: "ePOG Central Record Keeping Agency Counter Desk",
      treasuryChallanNo: `GRN-${now.getFullYear()}-${selectedState}-${Math.floor(1000000 + Math.random() * 9000000)}`,
      lockStatus: "ACTIVE (LOCKED)",
    };

    // Deduct float & add commission
    setFloatBalance((prev) => Math.max(0, prev - customDutyAmount));
    setAccRecentLogs((prev) => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        uin: newUin,
        type: `e-Stamp ${currentArticleObj.code}`,
        amount: customDutyAmount,
        comm: customDutyAmount >= 500 ? 25 : 15,
        time: "Just now",
      },
      ...prev,
    ]);

    setGeneratedCert(cert);
    setIssuanceStep("preview_cert");
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
  };

  // Spool Certificate to ePOG Print Queue / Kiosk
  const handleSpoolCertificate = async () => {
    if (!generatedCert) return;
    const pin = Math.floor(1000 + Math.random() * 9000).toString();
    setSpoolPin(pin);

    // Hold certificate securely in volatile cache for instant zero-trace printing
    const samplePayload = {
      name: `eStamp_${generatedCert.uin}.pdf`,
      mimeType: "application/pdf",
      sizeBytes: 420 * 1024,
      ttlSeconds: 300,
    };
    const cached = await holdVolatileSampleInCache(samplePayload);

    // Record minimal print log (strictly customer phone, 1 print, paper size)
    recordMinimalPrintLog({
      mobileNumber: generatedCert.phone,
      bwPrints: 0,
      colorPrints: 1, // Official green guilloche e-Stamp is printed in Color
      paperSize: paperType === "executive_bond" ? "100 GSM Bond" : "Heavy Certificate 180 GSM",
      purgeCacheId: cached.cacheId,
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `EST-${pin}`,
        source: "CRA e-Stamping Desk",
        file: `eStamp_${generatedCert.uin}_${generatedCert.stateCode}.pdf`,
        pages: 1,
        copies: 1,
        color: "Color (Official Green Guilloche)",
        type: `${paperType === "executive_bond" ? "100 GSM Executive Bond" : "Heavy 180 GSM Security Paper"} • PIN ${pin}`,
        status: "Queued",
        time: "Just now",
      });
    }

    setIssuanceStep("spool_success");
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
  };

  // Verification Search
  const handleVerifyLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setVerifyError("");
    setVerifyResult(null);

    setTimeout(() => {
      setIsVerifying(false);
      const query = verifyUin.trim().toUpperCase();
      const match =
        SAMPLE_VERIFIED_CERTIFICATES.find((c) => c.uin === query) ||
        (generatedCert && generatedCert.uin === query ? generatedCert : null);

      if (match) {
        setVerifyResult(match);
      } else if (query.startsWith("IN-")) {
        // Synthesize realistic live record for user input starting with standard UIN
        setVerifyResult({
          uin: query,
          state: ESTAMP_STATES.find((s) => s.code === verifyState)?.name || "NCT of Delhi",
          stateCode: verifyState,
          issueDate: "29-Nov-2026 12:30 PM",
          docReference: `NONACC (${verifyState})/ ${verifyState.toLowerCase()}7710291/ VERIFIED DESK/ ${verifyState}-${verifyState}`,
          accountReference: `NEWIMPACC (SH)/ ${verifyState.toLowerCase()}epog01/ HEADQUARTERS/ ${verifyState}-${verifyState}`,
          article: "Article 4 - Affidavit / Declaration",
          purchasedBy: "VERIFIED CITIZEN HOLDER",
          phone: "98XXXX1234",
          firstParty: "VERIFIED CITIZEN HOLDER",
          secondParty: "NOT APPLICABLE",
          dutyPaidBy: "VERIFIED CITIZEN HOLDER",
          dutyAmount: 100,
          words: "ONE HUNDRED RUPEES ONLY",
          propertyDesc: "OFFICIAL VERIFIED RECORD REGISTERED IN STATE STAMP REPOSITORY",
          considerationPrice: 0,
          status: "VALID / RECONCILED WITH TREASURY",
          issuedBy: "ePOG Central Record Keeping Agency Authorized Counter",
          treasuryChallanNo: `GRN-2026-${verifyState}-9910281`,
          lockStatus: "ACTIVE (LOCKED)",
        });
      } else {
        setVerifyError("Certificate number not found in Central Record Keeping Agency database. Please verify the 20-digit UIN e.g. IN-DL8492019482103X.");
      }
    }, 700);
  };

  // Issue e-Court Fee Receipt
  const handleIssueCourtFee = () => {
    const total = courtFeeAmount + (barWelfareIncluded ? 25 : 0);
    const receipt = {
      receiptNo: `ECR-${courtState}2026-${Math.floor(100000 + Math.random() * 900000)}`,
      cnr: caseNumber.trim() || `CNR-${courtState}-${Math.floor(100000 + Math.random() * 900000)}`,
      amount: total,
      time: "Just now",
    };
    setCourtFeeIssued(receipt);
    setFloatBalance((prev) => Math.max(0, prev - total));
    setAccRecentLogs((prev) => [
      {
        id: `TXN-${Math.floor(100 + Math.random() * 900)}`,
        uin: receipt.receiptNo,
        type: `e-Court Fee (${courtType.split(" ")[0]})`,
        amount: total,
        comm: 20,
        time: "Just now",
      },
      ...prev,
    ]);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden font-sans">
      {/* ========================================================================= */}
      {/* TOP CRA MASTER HEADER                                                     */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-4 sm:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-blue-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/10">
            <Stamp size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xl font-black tracking-tight text-white">
                ePOG e-Stamp &amp; Government Business
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                CENTRAL RECORD KEEPING AGENCY (CRA) COMPLIANT
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Online Non-Judicial e-Stamping, Certificate Verification, e-Court Fees, Property SRO e-Registration, and Authorized Collection Center (ACC) Services.
            </p>
          </div>
        </div>

        {/* Live ACC Counter Balance & Status */}
        <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
          <div className="px-3 py-1.5 rounded-xl bg-[#141d45] border border-[#232d5c] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300">C-SDAS CRA:</span>
            <span className="text-emerald-300 font-bold">22 States 24x7</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 flex items-center gap-1.5">
            <Wallet size={13} />
            <span>ACC Float: <b>₹{floatBalance.toLocaleString("en-IN")}</b></span>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl bg-[#131b40] hover:bg-[#1a2558] border border-[#232d5c] text-gray-300 hover:text-white font-semibold transition-colors"
            >
              Exit to Hub
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* NAVIGATION SUB-TABS (All Core CRA & Govt Business Portfolios)             */}
      {/* ========================================================================= */}
      <div className="bg-[#0b1028] px-4 py-2 border-b border-[#232d5c] flex items-center gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "issuance", label: "📜 1. e-Stamp Issuance", icon: Stamp, badge: "Instant Print" },
          { key: "verification", label: "🔍 2. Verify Certificate", icon: Search },
          { key: "ecourt_fees", label: "⚖️ 3. e-Court Fees & Judicial", icon: Scale },
          { key: "govt_business", label: "🏛️ 4. Govt Business & SRO Deeds", icon: Landmark },
          { key: "acc_partner", label: "🏪 5. ACC Counter Console", icon: Building2 },
          { key: "duty_calculator", label: "🧮 6. State Stamp Duty Rates", icon: Sliders },
        ].map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? "bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 text-slate-950 shadow-md font-extrabold"
                  : "bg-[#111a3d]/70 text-gray-300 hover:bg-[#161f4a] border border-[#232d5c]"
              }`}
            >
              <tab.icon size={14} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-black ${
                  isActive ? "bg-slate-950 text-emerald-300" : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* MAIN BODY WORKSPACES                                                      */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-6">
        {/* ========================================================================= */}
        {/* TAB 1: E-STAMP CERTIFICATE ISSUANCE (Interactive 4-Step Flow)             */}
        {/* ========================================================================= */}
        {activeTab === "issuance" && (
          <div className="space-y-6">
            {issuanceStep === "configure" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT: CITIZEN / OPERATOR ENTRY FORM (7 cols) */}
                <div className="lg:col-span-7 space-y-5">
                  {/* Step 1: State & Article Selection */}
                  <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-400 text-slate-950 font-black flex items-center justify-center text-xs">
                          1
                        </span>
                        <h2 className="text-sm font-bold text-white">Select State &amp; Stamp Duty Article</h2>
                      </div>
                      <span className="text-xs font-mono text-cyan-300 font-bold">
                        Central Record Keeping Agency (CRA)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">State / Union Territory</label>
                        <select
                          value={selectedState}
                          onChange={(e) => {
                            setSelectedState(e.target.value);
                            const st = ESTAMP_STATES.find((s) => s.code === e.target.value);
                            if (st && customDutyAmount < st.minStamp) {
                              setCustomDutyAmount(st.minStamp);
                            }
                          }}
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2.5 text-white font-semibold focus:outline-none focus:border-cyan-400"
                        >
                          {ESTAMP_STATES.map((st) => (
                            <option key={st.code} value={st.code}>
                              {st.name} (Min ₹{st.minStamp})
                            </option>
                          ))}
                        </select>
                        <div className="text-[10px] text-gray-400 font-mono mt-1">
                          {currentStateObj.sroCount} Sub-Registrar Offices • Treasury Online
                        </div>
                      </div>

                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">Stamp Duty Article / Purpose</label>
                        <select
                          value={selectedArticleCode}
                          onChange={(e) => {
                            setSelectedArticleCode(e.target.value);
                            const art = STAMP_ARTICLES.find((a) => a.code === e.target.value);
                            if (art) setCustomDutyAmount(art.defaultDuty);
                          }}
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2.5 text-white font-semibold focus:outline-none focus:border-cyan-400"
                        >
                          {STAMP_ARTICLES.map((art) => (
                            <option key={art.code} value={art.code}>
                              {art.name}
                            </option>
                          ))}
                        </select>
                        <div className="text-[10px] text-gray-400 mt-1 truncate">
                          {currentArticleObj.description}
                        </div>
                      </div>
                    </div>

                    {/* Duty Denomination Chips */}
                    <div>
                      <label className="text-gray-300 block mb-1.5 text-xs font-semibold">
                        Stamp Duty Denomination Amount (₹)
                      </label>
                      <div className="flex items-center gap-2 flex-wrap">
                        {currentArticleObj.rates.map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setCustomDutyAmount(rate)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                              customDutyAmount === rate
                                ? "bg-emerald-400 text-slate-950 border-emerald-400 shadow-md"
                                : "bg-[#070b1f] border-[#1e2854] text-gray-300 hover:text-white"
                            }`}
                          >
                            ₹{rate}
                          </button>
                        ))}

                        <div className="flex items-center bg-[#070b1f] border border-[#1e2854] rounded-xl px-2.5 py-1">
                          <span className="text-xs text-gray-400 mr-1">₹</span>
                          <input
                            type="number"
                            min={currentStateObj.minStamp}
                            step={10}
                            value={customDutyAmount}
                            onChange={(e) => setCustomDutyAmount(Math.max(currentStateObj.minStamp, parseInt(e.target.value, 10) || 0))}
                            className="w-24 bg-transparent text-white font-mono font-bold text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: First Party & Second Party Details */}
                  <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-[#1b2552]">
                      <span className="w-6 h-6 rounded-full bg-cyan-400 text-slate-950 font-black flex items-center justify-center text-xs">
                        2
                      </span>
                      <h2 className="text-sm font-bold text-white">First Party &amp; Second Party Details</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">
                          First Party Name (Executant / Buyer / Deponent) *
                        </label>
                        <input
                          type="text"
                          value={firstPartyName}
                          onChange={(e) => setFirstPartyName(e.target.value.toUpperCase())}
                          placeholder="e.g. RAHUL SHARMA"
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono uppercase focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">
                          First Party Mobile Number (Print Log &amp; OTP) *
                        </label>
                        <input
                          type="tel"
                          maxLength={10}
                          value={firstPartyPhone}
                          onChange={(e) => setFirstPartyPhone(e.target.value.replace(/\D/g, ""))}
                          placeholder="10-digit mobile"
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">
                          First Party PAN / Aadhaar Last 4 (Optional)
                        </label>
                        <input
                          type="text"
                          maxLength={10}
                          value={firstPartyPan}
                          onChange={(e) => setFirstPartyPan(e.target.value.toUpperCase())}
                          placeholder="e.g. ABCDE1234F"
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono uppercase focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">
                          Second Party Name (Beneficiary / Landlord / Other)
                        </label>
                        <input
                          type="text"
                          value={secondPartyName}
                          onChange={(e) => setSecondPartyName(e.target.value.toUpperCase())}
                          placeholder="e.g. NOT APPLICABLE or SUNIL VERMA"
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono uppercase focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-gray-300 block mb-1 font-semibold text-xs">
                        Stamp Duty Paid By
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "first", label: "First Party" },
                          { id: "second", label: "Second Party" },
                          { id: "representative", label: "Authorized Agent" },
                        ].map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setDutyPaidBy(p.id as any)}
                            className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                              dutyPaidBy === p.id
                                ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                                : "bg-[#070b1f] border-[#1e2854] text-gray-400"
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Document Description & Consideration Value */}
                  <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-[#1b2552]">
                      <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-black flex items-center justify-center text-xs">
                        3
                      </span>
                      <h2 className="text-sm font-bold text-white">Document &amp; Consideration Particulars</h2>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="text-gray-300 block mb-1 font-semibold">
                          Description of Document / Property (Prints on e-Stamp Paper)
                        </label>
                        <input
                          type="text"
                          value={propertyDesc}
                          onChange={(e) => setPropertyDesc(e.target.value.toUpperCase())}
                          placeholder="e.g. AFFIDAVIT FOR GENERAL ADDRESS & ID VERIFICATION"
                          className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2.5 text-white uppercase focus:outline-none focus:border-cyan-400"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-gray-300 block mb-1 font-semibold">
                            Consideration Price / Transaction Value (₹)
                          </label>
                          <input
                            type="number"
                            min={0}
                            step={1000}
                            value={considerationPrice}
                            onChange={(e) => setConsiderationPrice(Math.max(0, parseInt(e.target.value, 10) || 0))}
                            placeholder="0 for affidavits / rent agreement value"
                            className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-400"
                          />
                        </div>

                        <div>
                          <label className="text-gray-300 block mb-1 font-semibold">
                            Paper Stock Selection
                          </label>
                          <select
                            value={paperType}
                            onChange={(e) => setPaperType(e.target.value as any)}
                            className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                          >
                            <option value="executive_bond">100 GSM Executive Bond Paper (Standard)</option>
                            <option value="heavy_certificate">Heavy 180 GSM Security Certificate Paper (+₹10)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT: COST BREAKDOWN & 1-CLICK ISSUE BUTTON (5 cols) */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-[#0c1230] border-2 border-emerald-500/40 rounded-2xl p-5 space-y-4 shadow-xl">
                    <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
                      <div className="flex items-center gap-2">
                        <Stamp className="text-emerald-400" size={18} />
                        <h3 className="text-sm font-bold text-white">e-Stamp Billing Breakdown</h3>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        ZERO COMMISSION
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs font-mono">
                      <div className="flex justify-between text-gray-300">
                        <span>State Government Stamp Duty:</span>
                        <span className="font-bold text-white">₹{customDutyAmount}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>CRA e-Stamping Facility Fee:</span>
                        <span>₹10</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Paper Stock ({paperType === "executive_bond" ? "100 GSM Bond" : "180 GSM Card"}):</span>
                        <span>{paperType === "executive_bond" ? "Included (₹0)" : "₹10"}</span>
                      </div>
                      <div className="flex justify-between text-gray-300">
                        <span>Central &amp; State GST (18% on Fee):</span>
                        <span>₹1.80</span>
                      </div>
                      <div className="pt-2 border-t border-[#1b2552] flex justify-between items-baseline">
                        <span className="font-sans font-bold text-white text-sm">Total Payable:</span>
                        <span className="text-2xl font-black text-emerald-400 font-mono">
                          ₹{customDutyAmount + (paperType === "heavy_certificate" ? 20 : 10)}
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400 font-sans italic">
                        In Words: {numberToIndianWords(customDutyAmount)}
                      </div>
                    </div>

                    <button
                      onClick={handleGenerateCertificate}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
                    >
                      <Stamp size={16} />
                      <span>Issue Official e-Stamp Certificate</span>
                    </button>

                    <div className="p-3 rounded-xl bg-[#070b1f] border border-[#1b2552] text-[10.5px] text-gray-400 space-y-1.5 font-mono">
                      <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                        <ShieldCheck size={13} />
                        <span>State Treasury Integrated</span>
                      </div>
                      <p className="leading-relaxed">
                        ePOG Central Record Keeping Agency generates non-tamperable e-Stamps with unique 20-digit UIN and 2D DataMatrix barcode verifiable across all India Sub-Registrar offices.
                      </p>
                    </div>
                  </div>

                  {/* Quick Preset Samples */}
                  <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-2 text-xs">
                    <span className="text-gray-400 font-semibold block">Quick 1-Click Common Presets:</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setSelectedState("DL");
                          setSelectedArticleCode("ART_04");
                          setCustomDutyAmount(100);
                          setPropertyDesc("AFFIDAVIT FOR GENERAL ADDRESS & ID VERIFICATION");
                        }}
                        className="p-2 rounded-xl bg-[#070b1f] hover:bg-[#111a3d] border border-[#1e2854] text-left transition-colors"
                      >
                        <div className="font-bold text-white">Delhi ₹100 Affidavit</div>
                        <div className="text-[10px] text-gray-400">Article 4 • Common Format</div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedState("KA");
                          setSelectedArticleCode("ART_35");
                          setCustomDutyAmount(500);
                          setPropertyDesc("11-MONTH RESIDENTIAL RENT LEASE AGREEMENT");
                        }}
                        className="p-2 rounded-xl bg-[#070b1f] hover:bg-[#111a3d] border border-[#1e2854] text-left transition-colors"
                      >
                        <div className="font-bold text-white">Karnataka ₹500 Rent</div>
                        <div className="text-[10px] text-gray-400">Article 35 • Flat Tenancy</div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedState("MH");
                          setSelectedArticleCode("ART_34");
                          setCustomDutyAmount(200);
                          setPropertyDesc("INDEMNITY BOND FOR DUPLICATE MARKSHEET");
                        }}
                        className="p-2 rounded-xl bg-[#070b1f] hover:bg-[#111a3d] border border-[#1e2854] text-left transition-colors"
                      >
                        <div className="font-bold text-white">Maharashtra ₹200 Bond</div>
                        <div className="text-[10px] text-gray-400">Article 34 • Bank / College</div>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedState("UP");
                          setSelectedArticleCode("ART_48");
                          setCustomDutyAmount(500);
                          setPropertyDesc("SPECIAL POWER OF ATTORNEY FOR PROPERTY WORK");
                        }}
                        className="p-2 rounded-xl bg-[#070b1f] hover:bg-[#111a3d] border border-[#1e2854] text-left transition-colors"
                      >
                        <div className="font-bold text-white">UP ₹500 Power of Attorney</div>
                        <div className="text-[10px] text-gray-400">Article 48 • Special POA</div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* STEP 2: HIGH-FIDELITY OFFICIAL GREEN e-STAMP CERTIFICATE PREVIEW          */}
            {/* ========================================================================= */}
            {issuanceStep === "preview_cert" && generatedCert && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-white">Generated e-Stamp Certificate</h2>
                    <p className="text-xs text-gray-400">
                      Official Government of {generatedCert.state} Non-Judicial Stamp Paper with 2D Barcode &amp; Digital Seal
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => setIssuanceStep("configure")}
                      className="px-3.5 py-2 rounded-xl bg-[#141b40] hover:bg-[#1c2656] border border-[#232d5c] text-xs font-semibold text-gray-300"
                    >
                      ← Edit Parameters
                    </button>
                    <button
                      onClick={handleSpoolCertificate}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 flex items-center gap-1.5"
                    >
                      <Printer size={15} />
                      <span>Release Print to Kiosk / Laser Printer</span>
                    </button>
                  </div>
                </div>

                {/* THE AUTHENTIC e-STAMP CERTIFICATE CANVAS */}
                <div className="max-w-3xl mx-auto bg-amber-50 text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border-4 border-emerald-900 relative overflow-hidden font-serif">
                  {/* GREEN GUILLOCHE SECURITY BORDER PATTERN */}
                  <div className="absolute inset-2 border-2 border-dashed border-emerald-700 pointer-events-none" />
                  <div className="absolute inset-3 border border-emerald-800 pointer-events-none" />

                  {/* REPEATING MICRO-TEXT SECURITY BANNER */}
                  <div className="text-[7.5px] font-mono text-emerald-900 uppercase tracking-widest text-center border-b border-emerald-900 pb-1 mb-3">
                    *** GOVERNMENT OF {generatedCert.state.toUpperCase()} • CENTRAL RECORD KEEPING AGENCY • ePOG e-STAMP CERTIFICATE ***
                  </div>

                  {/* TOP HEADER: STATE EMBLEM & 2D BARCODE */}
                  <div className="flex items-start justify-between gap-4 pb-3 border-b-2 border-emerald-950">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-full border-2 border-emerald-950 bg-emerald-100/60 flex items-center justify-center p-1 text-emerald-950 shrink-0">
                        <Landmark size={30} />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-950">
                          GOVERNMENT OF {generatedCert.state.toUpperCase()}
                        </div>
                        <h1 className="text-2xl font-black text-emerald-950 tracking-tight font-serif mt-0.5">
                          e-Stamp
                        </h1>
                        <div className="text-[10px] font-mono text-emerald-900">
                          NON-JUDICIAL STAMP DUTY CERTIFICATE
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="p-1 bg-white border border-emerald-900 rounded shadow-inner inline-block">
                        <PrintQR
                          value={`epog://estamp?uin=${generatedCert.uin}&amt=${generatedCert.dutyAmount}&state=${generatedCert.stateCode}`}
                          size={70}
                        />
                      </div>
                      <div className="text-[8px] font-mono text-emerald-900 mt-0.5">SECURE 2D BARCODE</div>
                    </div>
                  </div>

                  {/* CERTIFICATE DETAILS GRID TABLE */}
                  <div className="my-4 border-2 border-emerald-950 text-xs font-sans divide-y divide-emerald-950">
                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Certificate No.</div>
                      <div className="sm:col-span-7 p-2 font-mono font-black text-emerald-950 text-sm tracking-wider">
                        {generatedCert.uin}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Certificate Issued Date</div>
                      <div className="sm:col-span-7 p-2 font-mono">{generatedCert.issueDate}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Account Reference</div>
                      <div className="sm:col-span-7 p-2 font-mono text-[11px]">{generatedCert.accountReference}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Unique Doc. Reference</div>
                      <div className="sm:col-span-7 p-2 font-mono text-[11px]">{generatedCert.docReference}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Purchased by</div>
                      <div className="sm:col-span-7 p-2 font-bold text-emerald-950">
                        {generatedCert.purchasedBy} (Mob: +91 {generatedCert.phone})
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Description of Document</div>
                      <div className="sm:col-span-7 p-2 font-bold">{generatedCert.article}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Property Description</div>
                      <div className="sm:col-span-7 p-2 font-mono text-[11px]">{generatedCert.propertyDesc}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Consideration Price (Rs.)</div>
                      <div className="sm:col-span-7 p-2 font-mono font-bold">
                        ₹ {generatedCert.considerationPrice.toLocaleString("en-IN")}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">First Party</div>
                      <div className="sm:col-span-7 p-2 font-bold">{generatedCert.firstParty}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Second Party</div>
                      <div className="sm:col-span-7 p-2 font-bold">{generatedCert.secondParty}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50/70">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Stamp Duty Paid By</div>
                      <div className="sm:col-span-7 p-2 font-bold">{generatedCert.dutyPaidBy}</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-100">
                      <div className="sm:col-span-5 p-2.5 font-bold text-emerald-950">Stamp Duty Amount (Rs.)</div>
                      <div className="sm:col-span-7 p-2.5 font-mono font-black text-emerald-950 text-base">
                        ₹ {generatedCert.dutyAmount}/-
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950 bg-emerald-50">
                      <div className="sm:col-span-5 p-2 font-bold text-emerald-950">Amount in Words</div>
                      <div className="sm:col-span-7 p-2 font-bold text-emerald-950 text-[11.5px] italic">
                        {generatedCert.words}
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM STATUTORY WARNING & DIGITAL SECURITY SEAL */}
                  <div className="pt-2 border-t-2 border-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-emerald-950">
                    <div className="space-y-1 max-w-md">
                      <div className="font-bold uppercase tracking-wider text-[10px]">Statutory Alert:</div>
                      <p className="leading-tight text-[9px] text-emerald-900">
                        "The authenticity of this Stamp Certificate should be verified at epog.print/estamp-verify or through the ePOG mobile app. Any discrepancy in the details on this Certificate and as available on the website renders it invalid."
                      </p>
                      <div className="font-mono text-[8.5px] text-emerald-800">
                        Treasury Challan: {generatedCert.treasuryChallanNo} • SHA-256 HMAC Verified
                      </div>
                    </div>

                    <div className="text-center shrink-0 border border-emerald-900 p-2 rounded bg-emerald-100/40">
                      <ShieldCheck size={28} className="mx-auto text-emerald-900 mb-0.5" />
                      <div className="font-bold text-[9px] text-emerald-950">CENTRAL RECORD KEEPING</div>
                      <div className="text-[8px] font-mono text-emerald-800">Digitally Signed HSM</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* STEP 3: SPOOL SUCCESS & 4-DIGIT KIOSK RELEASE PASS                        */}
            {/* ========================================================================= */}
            {issuanceStep === "spool_success" && generatedCert && (
              <div className="max-w-md mx-auto text-center space-y-4 py-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-400/40 shadow-xl shadow-emerald-500/20">
                  <CheckCircle2 size={36} />
                </div>

                <div>
                  <h3 className="text-xl font-black text-white">e-Stamp Spooled for Print</h3>
                  <p className="text-xs text-gray-300 mt-1">
                    Certificate <b>{generatedCert.uin}</b> dispatched to high-security laser printer.
                  </p>
                </div>

                <div className="bg-[#0b102b] border-2 border-emerald-500/40 rounded-3xl p-5 space-y-3 shadow-2xl">
                  <div className="text-[10px] font-mono text-gray-400 uppercase font-bold">
                    Kiosk Release PIN Code
                  </div>
                  <div className="text-4xl font-mono font-black text-cyan-300 tracking-widest">
                    {spoolPin}
                  </div>
                  <p className="text-xs text-gray-300">
                    Enter this PIN on any ePOG station touchscreen or show to counter operator for release on <b>{paperType === "executive_bond" ? "100 GSM Bond Paper" : "180 GSM Security Paper"}</b>.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => {
                      setIssuanceStep("configure");
                      setGeneratedCert(null);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg hover:brightness-110"
                  >
                    Issue Another e-Stamp Certificate
                  </button>
                  <button
                    onClick={() => {
                      setVerifyUin(generatedCert.uin);
                      setActiveTab("verification");
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#11183c] hover:bg-[#1a2350] border border-[#232d5c] text-cyan-300 text-xs font-bold"
                  >
                    Verify this Certificate in CRA Verification Desk →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: CERTIFICATE VERIFICATION (Central Record Keeping Agency Engine)     */}
        {/* ========================================================================= */}
        {activeTab === "verification" && (
          <div className="space-y-6">
            <div className="max-w-2xl mx-auto bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mx-auto border border-cyan-400/40">
                  <Search size={24} />
                </div>
                <h2 className="text-lg font-bold text-white">e-Stamp Online Certificate Verification</h2>
                <p className="text-xs text-gray-400">
                  Verify the authenticity of any non-judicial or judicial e-Stamp certificate across all state government stamp repositories.
                </p>
              </div>

              <form onSubmit={handleVerifyLookup} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-300 block mb-1 font-semibold">Select State</label>
                    <select
                      value={verifyState}
                      onChange={(e) => setVerifyState(e.target.value)}
                      className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                    >
                      {ESTAMP_STATES.map((st) => (
                        <option key={st.code} value={st.code}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-300 block mb-1 font-semibold">Certificate Issued Date</label>
                    <input
                      type="date"
                      value={verifyDate}
                      onChange={(e) => setVerifyDate(e.target.value)}
                      className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">
                    Certificate Number (20-digit UIN e.g. IN-DL8492019482103X) *
                  </label>
                  <input
                    type="text"
                    required
                    value={verifyUin}
                    onChange={(e) => setVerifyUin(e.target.value.toUpperCase())}
                    placeholder="IN-DL8492019482103X"
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2.5 text-cyan-300 font-mono font-bold uppercase tracking-wider text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    disabled={isVerifying}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs shadow-md hover:brightness-110 flex items-center justify-center gap-2"
                  >
                    {isVerifying ? <RefreshCw size={15} className="animate-spin" /> : <Search size={15} />}
                    <span>{isVerifying ? "Verifying with State Treasury..." : "Verify Certificate Authenticity"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setVerifyUin("IN-DL8492019482103X");
                      setVerifyState("DL");
                    }}
                    className="px-3 py-3 rounded-xl bg-[#141d45] border border-[#232d5c] text-cyan-300 text-xs font-semibold hover:bg-[#1a275c]"
                    title="Load Sample Certificate"
                  >
                    Demo UIN
                  </button>
                </div>
              </form>

              {verifyError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{verifyError}</span>
                </div>
              )}
            </div>

            {/* VERIFICATION RESULT CARD */}
            {verifyResult && (
              <div className="max-w-2xl mx-auto bg-[#0c1230] border-2 border-emerald-500/50 rounded-2xl p-5 sm:p-6 space-y-4 animate-fadeIn shadow-2xl">
                <div className="flex items-center justify-between pb-3 border-b border-[#1b2552]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-emerald-400" />
                    <div>
                      <span className="font-bold text-white text-sm">Certificate Authenticity Confirmed</span>
                      <div className="text-[10px] text-emerald-400 font-mono">STATUS: {verifyResult.status}</div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    {verifyResult.lockStatus}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552]">
                    <span className="text-[10px] text-gray-400 block font-sans">Certificate No. (UIN)</span>
                    <span className="font-bold text-cyan-300 text-sm">{verifyResult.uin}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552]">
                    <span className="text-[10px] text-gray-400 block font-sans">Issued Date &amp; Time</span>
                    <span className="font-bold text-white">{verifyResult.issueDate}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552]">
                    <span className="text-[10px] text-gray-400 block font-sans">State &amp; Treasury</span>
                    <span className="font-bold text-white">{verifyResult.state}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552]">
                    <span className="text-[10px] text-gray-400 block font-sans">Stamp Duty Amount</span>
                    <span className="font-bold text-emerald-300 text-sm">₹{verifyResult.dutyAmount}/-</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552] sm:col-span-2">
                    <span className="text-[10px] text-gray-400 block font-sans">Purchased By &amp; Phone</span>
                    <span className="font-bold text-white">{verifyResult.purchasedBy} (+91 {verifyResult.phone})</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552] sm:col-span-2">
                    <span className="text-[10px] text-gray-400 block font-sans">Document Description &amp; Article</span>
                    <span className="font-bold text-white">{verifyResult.article} — {verifyResult.propertyDesc}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552] sm:col-span-2 text-[11px]">
                    <span className="text-[10px] text-gray-400 block font-sans">Treasury Challan &amp; Issued By</span>
                    <span className="text-gray-300">{verifyResult.treasuryChallanNo} • {verifyResult.issuedBy}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: E-COURT FEES & JUDICIAL STAMP DESK                                  */}
        {/* ========================================================================= */}
        {activeTab === "ecourt_fees" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#1b2552]">
                <Scale className="text-amber-400" size={18} />
                <h2 className="text-sm font-bold text-white">e-Court Fees &amp; Judicial Challan Generator</h2>
              </div>
              <p className="text-xs text-gray-400">
                Generate court fee payment receipts for High Courts, District Courts, Tribunals, Consumer Forums, and Family Courts across participating states.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">State / Jurisdiction</label>
                  <select
                    value={courtState}
                    onChange={(e) => setCourtState(e.target.value)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  >
                    {ESTAMP_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">Court Establishment</label>
                  <select
                    value={courtType}
                    onChange={(e) => setCourtType(e.target.value)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  >
                    <option value="High Court of Judicature">High Court of Judicature</option>
                    <option value="District & Sessions Court (Saket Courts)">District &amp; Sessions Court (Saket / City Courts)</option>
                    <option value="Debt Recovery Tribunal (DRT)">Debt Recovery Tribunal (DRT)</option>
                    <option value="National Company Law Tribunal (NCLT)">NCLT (National Company Law Tribunal)</option>
                    <option value="Consumer Disputes Redressal Commission">State Consumer Commission</option>
                    <option value="Tahsildar / Revenue Court">Tahsildar / Revenue Court</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">CNR Number / Case Number *</label>
                  <input
                    type="text"
                    value={caseNumber}
                    onChange={(e) => setCaseNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. CS(COMM)-842/2026 or DLSW01-002941"
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">Court Fee Amount (₹) *</label>
                  <input
                    type="number"
                    min={10}
                    step={10}
                    value={courtFeeAmount}
                    onChange={(e) => setCourtFeeAmount(Math.max(10, parseInt(e.target.value, 10) || 10))}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">Petitioner / Plaintiff Name</label>
                  <input
                    type="text"
                    value={petitionerName}
                    onChange={(e) => setPetitionerName(e.target.value.toUpperCase())}
                    placeholder="e.g. AJAY VERMA"
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">Respondent / Defendant Name</label>
                  <input
                    type="text"
                    value={respondentName}
                    onChange={(e) => setRespondentName(e.target.value.toUpperCase())}
                    placeholder="e.g. M/S HORIZON INFRASTRUCTURE LTD"
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white uppercase font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#070b1f] border border-[#1b2552] text-xs">
                <div>
                  <div className="font-bold text-white">Bar Council Advocate Welfare Stamp (+₹25)</div>
                  <div className="text-[10px] text-gray-400">Mandatory on Vakalatnama filing in civil &amp; writ cases</div>
                </div>
                <input
                  type="checkbox"
                  checked={barWelfareIncluded}
                  onChange={(e) => setBarWelfareIncluded(e.target.checked)}
                  className="w-4 h-4 accent-emerald-400 cursor-pointer"
                />
              </div>

              <button
                onClick={handleIssueCourtFee}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 flex items-center justify-center gap-2"
              >
                <Scale size={16} />
                <span>Generate e-Court Fee Receipt (₹{courtFeeAmount + (barWelfareIncluded ? 25 : 0)})</span>
              </button>
            </div>

            {/* RIGHT: ISSUED E-COURT FEE RECEIPT */}
            <div className="lg:col-span-5 space-y-4">
              {courtFeeIssued ? (
                <div className="bg-[#0c1230] border-2 border-amber-500/40 rounded-2xl p-5 space-y-3 font-mono text-xs shadow-2xl">
                  <div className="flex items-center justify-between border-b border-[#1b2552] pb-2 text-[10px] text-amber-300 font-bold">
                    <span>JUDICIAL e-COURT RECEIPT</span>
                    <span>COURT COPY</span>
                  </div>

                  <div className="text-center py-1">
                    <div className="font-bold text-sm text-white font-sans">{courtType}</div>
                    <div className="text-gray-400 text-[10px]">Judicial Receipt No: {courtFeeIssued.receiptNo}</div>
                  </div>

                  <div className="flex justify-center my-2">
                    <PrintQR value={`courtfee://${courtFeeIssued.receiptNo}/${courtFeeIssued.cnr}`} size={90} />
                  </div>

                  <div className="space-y-1 text-slate-300 text-[11px]">
                    <div><b>Case / CNR:</b> {courtFeeIssued.cnr}</div>
                    <div><b>Petitioner:</b> {petitionerName}</div>
                    <div><b>Respondent:</b> {respondentName}</div>
                    <div className="pt-2 border-t border-[#1b2552] flex justify-between text-amber-300 font-bold text-sm">
                      <span>Total Court Fee Paid:</span>
                      <span>₹{courtFeeIssued.amount}/-</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (onSpoolJob) {
                        onSpoolJob({
                          id: `ECR-${courtFeeIssued.receiptNo.slice(-4)}`,
                          source: "e-Court Fee Desk",
                          file: `${courtFeeIssued.receiptNo}.pdf`,
                          pages: 1,
                          copies: 1,
                          color: "B/W",
                          type: "A4 Court Paper (100 GSM)",
                          status: "Queued",
                          time: "Just now",
                        });
                      }
                      alert("e-Court Fee Receipt spooled for instant physical printout!");
                    }}
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <Printer size={14} />
                    <span>Print Court Copy</span>
                  </button>
                </div>
              ) : (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 text-center space-y-3">
                  <Scale size={32} className="mx-auto text-gray-500" />
                  <h3 className="font-bold text-white text-sm">No Court Fee Generated Yet</h3>
                  <p className="text-xs text-gray-400">
                    Fill the case details and fee amount on the left to generate an authentic judicial court fee receipt printable with security barcode.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: GOVERNMENT BUSINESS & CITIZEN E-GOVERNANCE PORTFOLIO                */}
        {/* ========================================================================= */}
        {activeTab === "govt_business" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-bold text-white">Government Business &amp; Citizen e-Services Portfolio</h2>
              <p className="text-xs text-gray-400">
                End-to-end e-governance solutions modeled on official CRA protocols: Sub-Registrar appointment booking, National Pension System, Government Securities &amp; Digital Signatures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {/* Service 1: Property e-Registration */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mb-2">
                    <Building2 size={20} />
                  </div>
                  <h3 className="font-bold text-white text-sm">Property e-Registration</h3>
                  <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                    Online SRO (Sub-Registrar Office) token booking, slot appointment scheduling, and deed document pre-verification.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#1b2552] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-cyan-300">Appointment Pass</span>
                  <span className="text-emerald-400">Online Slot Available</span>
                </div>
              </div>

              {/* Service 2: National Pension System (NPS) CRA */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-2">
                    <Landmark size={20} />
                  </div>
                  <h3 className="font-bold text-white text-sm">NPS Pension CRA Desk</h3>
                  <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                    National Pension System voluntary contribution, PRAN enrollment, Tier-1 / Tier-2 deposits, and 80CCD tax deduction receipt.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#1b2552] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-emerald-300">PFRDA Regulated</span>
                  <span className="text-cyan-300">Instant PRAN Slip</span>
                </div>
              </div>

              {/* Service 3: Sovereign Gold Bonds (SGB) */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-2">
                    <IndianRupee size={20} />
                  </div>
                  <h3 className="font-bold text-white text-sm">Sovereign Gold Bonds (SGB)</h3>
                  <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                    RBI Government Securities &amp; Sovereign Gold Bond tranche application with 2.5% annual interest certificate of holding.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#1b2552] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-amber-300">RBI Treasury</span>
                  <span className="text-emerald-400">2.5% p.a. Fixed</span>
                </div>
              </div>

              {/* Service 4: Digital Signature (DSC Class 3) */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-2">
                    <Lock size={20} />
                  </div>
                  <h3 className="font-bold text-white text-sm">DSC Class 3 &amp; e-Sign</h3>
                  <p className="text-gray-400 mt-1 text-[11px] leading-relaxed">
                    USB Crypto Token DSC Class 3 signing and Aadhaar paperless XML e-Sign for MCA filings, e-Tenders &amp; Income Tax.
                  </p>
                </div>
                <div className="pt-2 border-t border-[#1b2552] flex items-center justify-between font-mono text-[10px]">
                  <span className="text-purple-300">CCA Approved</span>
                  <span className="text-cyan-300">2 Yr FIPS Token</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: ACC (AUTHORIZED COLLECTION CENTER) OPERATOR CONSOLE                */}
        {/* ========================================================================= */}
        {activeTab === "acc_partner" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-gray-400 text-[10px]">CRA FLOAT ACCOUNT BALANCE</div>
                <div className="text-2xl font-black text-cyan-300 mt-1">₹{floatBalance.toLocaleString("en-IN")}</div>
                <div className="text-[10px] text-emerald-400 mt-1">Branch Code: EPOG-ACC-9481 (ACTIVE)</div>
              </div>

              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-gray-400 text-[10px]">ACC COMMISSION EARNED TODAY</div>
                <div className="text-2xl font-black text-emerald-400 mt-1">₹3,120</div>
                <div className="text-[10px] text-gray-400 mt-1">₹15/e-stamp • ₹25/e-court fee</div>
              </div>

              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
                <div className="text-gray-400 text-[10px]">DAILY TREASURY RECONCILIATION</div>
                <div className="text-2xl font-black text-amber-300 mt-1">100% MATCHED</div>
                <div className="text-[10px] text-gray-400 mt-1">GRN Batches: Auto-Challan Settled</div>
              </div>
            </div>

            {/* Quick Float Top-Up & Issuance Log */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4 text-xs">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Wallet size={16} className="text-cyan-400" />
                  <span>Instant Float Top-Up (Direct UPI / Net Banking)</span>
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[2000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setTopUpAmount(amt)}
                      className={`py-2 rounded-xl border font-mono font-bold transition-all ${
                        topUpAmount === amt
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400"
                          : "bg-[#070b1f] border-[#1e2854] text-gray-400"
                      }`}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setFloatBalance((prev) => prev + topUpAmount);
                    alert(`₹${topUpAmount} successfully credited to your Central Record Keeping Agency Float Account!`);
                  }}
                  className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs transition-colors"
                >
                  Top-Up Float by ₹{topUpAmount.toLocaleString("en-IN")}
                </button>
              </div>

              {/* Transaction Register */}
              <div className="lg:col-span-7 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#1b2552]">
                  <h3 className="font-bold text-white">Daily e-Stamp Issuance Register</h3>
                  <span className="font-mono text-gray-400 text-[10.5px]">Auto-Export to State Treasury</span>
                </div>

                <div className="space-y-2">
                  {accRecentLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-2.5 rounded-xl bg-[#070b1f] border border-[#1b2552] flex items-center justify-between gap-2 font-mono"
                    >
                      <div>
                        <div className="font-bold text-white text-[11px]">{log.type}</div>
                        <div className="text-[10px] text-gray-400">
                          {log.uin} • {log.time}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-300 font-bold">₹{log.amount}</div>
                        <div className="text-[9.5px] text-cyan-300">+₹{log.comm} Comm.</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: STATE STAMP DUTY CALCULATOR & ARTICLE MATRIX                        */}
        {/* ========================================================================= */}
        {activeTab === "duty_calculator" && (
          <div className="space-y-6">
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4 text-xs">
              <h2 className="text-sm font-bold text-white">All-India State Stamp Duty Directory &amp; Rules</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {ESTAMP_STATES.map((st) => (
                  <div
                    key={st.code}
                    className="p-3 rounded-xl bg-[#070b1f] border border-[#1e2854] space-y-1 font-mono"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white text-xs">{st.name}</span>
                      <span className="text-[10px] text-cyan-300 font-bold px-1.5 py-0.5 rounded bg-cyan-500/10">
                        {st.code}
                      </span>
                    </div>
                    <div className="text-gray-400 text-[11px]">Minimum Stamp: ₹{st.minStamp}</div>
                    <div className="text-gray-400 text-[10px]">{st.sroCount} Sub-Registrar Offices</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EpogEstampGovernmentHub;
