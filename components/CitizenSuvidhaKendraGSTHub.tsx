import React, { useState, useMemo } from "react";
import {
  Landmark, CreditCard, FileText, CheckCircle2, ShieldCheck, Zap,
  Smartphone, Search, Download, Printer, ArrowRight, RefreshCw,
  Building2, Store, Users, DollarSign, Wallet, Phone, Award,
  AlertCircle, Check, Copy, Share2, Sparkles, Sliders, ExternalLink,
  ChevronRight, Calendar, MapPin, Truck, Train, Plane, Bus,
  ShoppingBag, ShieldAlert, BadgePercent, Key, HardDrive, Volume2
} from "lucide-react";
import confetti from "canvas-confetti";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

// ---------------------------------------------------------------------------
// Types & Data Structures for Suvidha Kendra & GST Suite
// ---------------------------------------------------------------------------
export type SuvidhaCategory =
  | "gst_tax"
  | "g2c_citizen"
  | "banking_fintech"
  | "bbps_utilities"
  | "business_registration"
  | "travel_logistics";

export interface SuvidhaServiceItem {
  id: string;
  name: string;
  hindiName: string;
  category: SuvidhaCategory;
  department: string;
  govtFee: number;
  portalFee: number;
  retailCharge: number;
  tatTime: string;
  requiredDocs: string[];
  outputFormat: "A4 Certificate" | "PVC Smart Card" | "e-Filing Ack" | "Thermal Slip" | "DSC USB Token";
  popular?: boolean;
}

export const SUVIDHA_SERVICES_CATALOG: SuvidhaServiceItem[] = [
  // 1. GST & TAX SERVICES (GST Suvidha Kendra GSK Standard)
  {
    id: "gst_new_reg",
    name: "New GST Registration (Proprietorship / Firm / Pvt Ltd)",
    hindiName: "नया जीएसटी पंजीकरण",
    category: "gst_tax",
    department: "CBIC Goods and Services Tax Network (GSTN)",
    govtFee: 0,
    portalFee: 250,
    retailCharge: 750,
    tatTime: "3 to 5 Working Days",
    requiredDocs: ["PAN Card", "Aadhaar Card", "Electricity Bill / Rent Agreement", "Bank Statement / Cheque", "Passport Photo"],
    outputFormat: "A4 Certificate",
    popular: true,
  },
  {
    id: "gstr_1_filing",
    name: "GSTR-1 Outward Supplies Monthly / QRMP Return",
    hindiName: "जीएसटीआर-1 मासिक बिक्री रिटर्न",
    category: "gst_tax",
    department: "GST Portal / CBIC",
    govtFee: 0,
    portalFee: 150,
    retailCharge: 400,
    tatTime: "Same Day (Instant Ack)",
    requiredDocs: ["Sales Invoices B2B & B2C", "HSN Summary", "Credit / Debit Notes", "Document Issue Register"],
    outputFormat: "e-Filing Ack",
    popular: true,
  },
  {
    id: "gstr_3b_filing",
    name: "GSTR-3B Monthly Summary Return & Tax Payment",
    hindiName: "जीएसटीआर-3बी मासिक रिटर्न व कर भुगतान",
    category: "gst_tax",
    department: "GST Portal / CBIC",
    govtFee: 0,
    portalFee: 150,
    retailCharge: 450,
    tatTime: "Instant ARN Generation",
    requiredDocs: ["Input Tax Credit (ITC) Summary", "Output Tax Liability", "Challan Payment Receipt", "Bank Auth"],
    outputFormat: "e-Filing Ack",
    popular: true,
  },
  {
    id: "eway_bill_engine",
    name: "e-Way Bill & e-Invoicing (IRN) Generation",
    hindiName: "ई-वे बिल व ई-इनवॉइस जनरेशन",
    category: "gst_tax",
    department: "National Informatics Centre (NIC) e-Way Portal",
    govtFee: 0,
    portalFee: 50,
    retailCharge: 150,
    tatTime: "Under 5 Minutes",
    requiredDocs: ["Tax Invoice / Bill of Supply", "Transporter ID / Vehicle Number", "Distance (KM)", "Consignee Address"],
    outputFormat: "A4 Certificate",
    popular: true,
  },
  {
    id: "gst_itc_reconcile",
    name: "GST ITC 2A / 2B Purchase Register Auto-Reconciliation",
    hindiName: "जीएसटी 2ए/2बी इनपुट टैक्स मिलान",
    category: "gst_tax",
    department: "GSTN Taxpayer Analytics",
    govtFee: 0,
    portalFee: 100,
    retailCharge: 350,
    tatTime: "15 Minutes",
    requiredDocs: ["Monthly Purchase Register (Excel / JSON)", "GSTR-2B JSON Portal Download"],
    outputFormat: "A4 Certificate",
  },
  {
    id: "itr_1_salaried",
    name: "Income Tax Return e-Filing (ITR-1 Sahaj / Salaried & Pension)",
    hindiName: "आयकर रिटर्न (आईटीआर-1 सहज) फाइलिंग",
    category: "gst_tax",
    department: "Income Tax Dept (e-Filing 2.0)",
    govtFee: 0,
    portalFee: 200,
    retailCharge: 500,
    tatTime: "24 Hours (Instant ITR-V)",
    requiredDocs: ["Form 16 Part A & B", "AIS / TIS Statement", "Bank Statements", "Aadhaar & PAN Linked"],
    outputFormat: "e-Filing Ack",
    popular: true,
  },
  {
    id: "itr_4_business",
    name: "ITR-4 Sugam (Presumptive Business 44AD / 44ADA)",
    hindiName: "आईटीआर-4 सुगम (व्यापार व पेशेवर)",
    category: "gst_tax",
    department: "Income Tax Dept",
    govtFee: 0,
    portalFee: 350,
    retailCharge: 950,
    tatTime: "Same Day",
    requiredDocs: ["Gross Turnover Details", "Bank Account Passbook", "Advance Tax Challans", "PAN Card"],
    outputFormat: "e-Filing Ack",
  },
  {
    id: "dsc_class_3",
    name: "Digital Signature Certificate (DSC Class 3 Signing & Encryption)",
    hindiName: "डिजिटल सिग्नेचर सर्टिफिकेट (डीएससी क्लास-3)",
    category: "gst_tax",
    department: "CCA Licensed Certifying Authority (eMudhra / Capricorn)",
    govtFee: 650,
    portalFee: 250,
    retailCharge: 1200,
    tatTime: "2 to 4 Hours (Video KYC)",
    requiredDocs: ["Aadhaar Paperless Offline XML", "PAN Card", "Live Video Verification", "Mobile OTP"],
    outputFormat: "DSC USB Token",
    popular: true,
  },

  // 2. G2C GOVERNMENT-TO-CITIZEN SUVIDHA SERVICES
  {
    id: "pan_new_49a",
    name: "New PAN Card Application (Form 49A / NSDL & UTIITSL)",
    hindiName: "नया पैन कार्ड आवेदन (फॉर्म 49A)",
    category: "g2c_citizen",
    department: "Income Tax Department / NSDL / UTIITSL",
    govtFee: 107,
    portalFee: 30,
    retailCharge: 200,
    tatTime: "Instant e-PAN / 7 Days PVC Card",
    requiredDocs: ["Aadhaar Card", "2 Passport Photos", "Signature Specimen"],
    outputFormat: "PVC Smart Card",
    popular: true,
  },
  {
    id: "pan_correction_csf",
    name: "PAN Card Correction & Duplicate (Change in Name / DOB)",
    hindiName: "पैन कार्ड सुधार व डुप्लीकेट",
    category: "g2c_citizen",
    department: "NSDL / UTIITSL",
    govtFee: 107,
    portalFee: 40,
    retailCharge: 250,
    tatTime: "10 to 12 Working Days",
    requiredDocs: ["Old PAN Copy", "Proof of Identity & Address", "Gazette Notification (if major name change)"],
    outputFormat: "PVC Smart Card",
  },
  {
    id: "aadhaar_pvc_reprint",
    name: "e-Aadhaar Download & High-Security PVC Smart Card",
    hindiName: "ई-आधार डाउनलोड व पीवीसी स्मार्ट कार्ड प्रिंट",
    category: "g2c_citizen",
    department: "UIDAI Unique Identification Authority of India",
    govtFee: 50,
    portalFee: 20,
    retailCharge: 120,
    tatTime: "Instant (5 Minutes)",
    requiredDocs: ["Aadhaar Number / Enrollment ID", "Registered Mobile for OTP or Biometric"],
    outputFormat: "PVC Smart Card",
    popular: true,
  },
  {
    id: "passport_seva_appointment",
    name: "Passport Seva Kendra (PSK) Online Appointment & Challan",
    hindiName: "पासपोर्ट सेवा केंद्र ऑनलाइन अपॉइंटमेंट",
    category: "g2c_citizen",
    department: "Ministry of External Affairs (MEA)",
    govtFee: 1500,
    portalFee: 150,
    retailCharge: 1850,
    tatTime: "Instant Appointment Slip",
    requiredDocs: ["Aadhaar Card", "PAN / Voter ID", "10th Marksheet (for ECNR)", "Bank Passbook"],
    outputFormat: "A4 Certificate",
  },
  {
    id: "vahan_sarathi_dl",
    name: "Driving License Services (Learner License, Renewal & RC Transfer)",
    hindiName: "ड्राइविंग लाइसेंस व वाहन आरसी सेवाएं",
    category: "g2c_citizen",
    department: "MoRTH Parivahan Sarathi & Vahan",
    govtFee: 350,
    portalFee: 100,
    retailCharge: 600,
    tatTime: "Slot Booking / 7 Days",
    requiredDocs: ["Aadhaar Card", "Medical Form 1A", "Age Proof", "Current DL (if renewal)"],
    outputFormat: "PVC Smart Card",
    popular: true,
  },
  {
    id: "ayushman_pmjay_card",
    name: "Ayushman Bharat PM-JAY Golden Health Card (₹5 Lakh Cover)",
    hindiName: "आयुष्मान भारत गोल्डन हेल्थ कार्ड",
    category: "g2c_citizen",
    department: "National Health Authority (NHA)",
    govtFee: 0,
    portalFee: 20,
    retailCharge: 80,
    tatTime: "Instant Verification & PVC Print",
    requiredDocs: ["Ration Card (NFSA / BPL)", "Aadhaar Card", "Family ID / PM Letter"],
    outputFormat: "PVC Smart Card",
    popular: true,
  },
  {
    id: "jeevan_pramaan_dlc",
    name: "Jeevan Pramaan Digital Life Certificate (DLC for Pensioners)",
    hindiName: "जीवन प्रमाण डिजिटल लाइफ सर्टिफिकेट",
    category: "g2c_citizen",
    department: "DoPPW National Informatics Centre",
    govtFee: 0,
    portalFee: 25,
    retailCharge: 100,
    tatTime: "Instant Biometric Handshake",
    requiredDocs: ["PPO Number", "Pension Bank Account", "Aadhaar Number", "Live Fingerprint / Iris Scan"],
    outputFormat: "A4 Certificate",
    popular: true,
  },
  {
    id: "bhulekh_land_records",
    name: "State Land Records & ROR (Bhulekh / 7-12 / Khasra / Khatauni / Patta)",
    hindiName: "भूलेख / 7-12 / खसरा / खतौनी / पट्टा भू-अभिलेख",
    category: "g2c_citizen",
    department: "State Revenue Department Land Records",
    govtFee: 20,
    portalFee: 15,
    retailCharge: 80,
    tatTime: "Instant Watermarked PDF Print",
    requiredDocs: ["District", "Tehsil", "Village", "Khasra / Gata / Survey Number"],
    outputFormat: "A4 Certificate",
  },
  {
    id: "edistrict_certificates",
    name: "Revenue Certificates (Caste / Income / Domicile / Non-Creamy Layer)",
    hindiName: "जाति, आय, निवास व चरित्र प्रमाण पत्र",
    category: "g2c_citizen",
    department: "State e-District / RTPS Portal",
    govtFee: 30,
    portalFee: 30,
    retailCharge: 150,
    tatTime: "7 to 15 Days (Tehsildar DSC)",
    requiredDocs: ["Aadhaar Card", "Ration Card", "Self-Declaration Affidavit", "Photo", "Salary Slip (Income)"],
    outputFormat: "A4 Certificate",
  },

  // 3. BUSINESS & MSME REGISTRATIONS
  {
    id: "msme_udyam_reg",
    name: "MSME Udyam Aadhaar Registration & Certificate",
    hindiName: "एमएसएमई उद्यम आधार पंजीकरण",
    category: "business_registration",
    department: "Ministry of Micro, Small & Medium Enterprises",
    govtFee: 0,
    portalFee: 100,
    retailCharge: 350,
    tatTime: "Instant Generation",
    requiredDocs: ["Aadhaar Number", "PAN of Enterprise", "Bank Account Details", "Investment / Turnover"],
    outputFormat: "A4 Certificate",
    popular: true,
  },
  {
    id: "fssai_food_license",
    name: "FSSAI Food Safety Registration & Basic License",
    hindiName: "एफएसएसएआई फूड सेफ्टी लाइसेंस",
    category: "business_registration",
    department: "Food Safety and Standards Authority of India",
    govtFee: 100,
    portalFee: 150,
    retailCharge: 500,
    tatTime: "3 to 7 Days",
    requiredDocs: ["Photo of Business Owner", "Govt ID Proof", "Premises Address Proof", "Food Category List"],
    outputFormat: "A4 Certificate",
  },
  {
    id: "shop_act_gumasta",
    name: "Shop & Establishment Act Registration (Gumasta License)",
    hindiName: "गुमास्ता लाइसेंस / दुकान पंजीकरण",
    category: "business_registration",
    department: "Municipal Corporation / Labour Dept",
    govtFee: 150,
    portalFee: 100,
    retailCharge: 450,
    tatTime: "2 to 3 Days",
    requiredDocs: ["Shop Front Photo with Name Board", "Electricity Bill", "PAN / Aadhaar of Owner"],
    outputFormat: "A4 Certificate",
  },

  // 4. BANKING, FINTECH & CSP DIGIPAY DESK
  {
    id: "aeps_cash_withdrawal",
    name: "AePS Cash Withdrawal & Aadhaar Pay (Any Bank Account)",
    hindiName: "एईपीएस नकद निकासी व आधार पे",
    category: "banking_fintech",
    department: "NPCI National Payments Corporation of India",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 0, // Commission earned by Kendra operator: up to ₹10 per txn
    tatTime: "Instant (Under 10 Seconds)",
    requiredDocs: ["Customer Aadhaar Number", "Select Bank", "Live Fingerprint Scan"],
    outputFormat: "Thermal Slip",
    popular: true,
  },
  {
    id: "dmt_domestic_remittance",
    name: "Domestic Money Transfer (DMT 24x7 IMPS / NEFT to Any Bank)",
    hindiName: "घरेलू मनी ट्रांसफर (आईएमपीएस)",
    category: "banking_fintech",
    department: "RBI / NPCI IMPS Switch",
    govtFee: 0,
    portalFee: 5,
    retailCharge: 25, // 0.5% to 1% of amount
    tatTime: "Instant Real-Time Credit",
    requiredDocs: ["Sender Mobile Number", "Beneficiary Account Number", "Bank IFSC Code"],
    outputFormat: "Thermal Slip",
    popular: true,
  },
  {
    id: "matm_cashout",
    name: "Micro-ATM (mPOS Debit Card Cash Withdrawal & Balance Check)",
    hindiName: "माइक्रो-एटीएम डेबिट कार्ड नकद निकासी",
    category: "banking_fintech",
    department: "NPCI RuPay / Visa / Mastercard Switch",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 0,
    tatTime: "Instant Card Dip & PIN",
    requiredDocs: ["Any Bank Debit / ATM Card", "Customer ATM PIN"],
    outputFormat: "Thermal Slip",
  },
  {
    id: "cms_collection_drop",
    name: "Cash Management Services (CMS - Loan EMI & Agent Drops)",
    hindiName: "कैश मैनेजमेंट सर्विसेज (लोन ईएमआई कलेक्शन)",
    category: "banking_fintech",
    department: "NBFCs / Bajaj / Hero / Zomato / Swiggy Cash In",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 0,
    tatTime: "Instant SMS & Receipt",
    requiredDocs: ["Agent Employee ID", "Customer Loan Number", "Cash Amount"],
    outputFormat: "Thermal Slip",
  },

  // 5. BBPS & UTILITY RECHARGES
  {
    id: "bbps_electricity_bill",
    name: "Bharat BillPay Electricity (All Indian State DISCOMs)",
    hindiName: "बिजली बिल भुगतान (सभी राज्य विद्युत वितरण)",
    category: "bbps_utilities",
    department: "NPCI Bharat BillPay (BBPS)",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 10,
    tatTime: "Instant Transaction Ref",
    requiredDocs: ["Consumer / CA / K Number", "Billing Unit"],
    outputFormat: "Thermal Slip",
    popular: true,
  },
  {
    id: "bbps_lpg_gas",
    name: "LPG Gas Cylinder Booking & Piped PNG Gas Payment",
    hindiName: "एलपीजी गैस सिलेंडर बुकिंग व पाइप्ड गैस बिल",
    category: "bbps_utilities",
    department: "IOCL Indane / BPCL Bharat / HPCL HP Gas / IGL",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 10,
    tatTime: "Instant Booking Ref",
    requiredDocs: ["Consumer ID / Linked Mobile Number"],
    outputFormat: "Thermal Slip",
  },
  {
    id: "fastag_recharge",
    name: "NETC FASTag Instant Toll Recharge & New Tag Issuance",
    hindiName: "फास्टैग रिचार्ज व नया टैग जारी करना",
    category: "bbps_utilities",
    department: "IHMCL / NPCI NETC Toll Switch",
    govtFee: 0,
    portalFee: 0,
    retailCharge: 15,
    tatTime: "Under 1 Minute",
    requiredDocs: ["Vehicle Registration Number", "FASTag Provider Bank"],
    outputFormat: "Thermal Slip",
  },

  // 6. TRAVEL & LOGISTICS DESK
  {
    id: "irctc_rail_ticket",
    name: "IRCTC Authorized Train Ticket Booking (General & Tatkal)",
    hindiName: "आईआरसीटीसी रेल टिकट बुकिंग व पीएनआर स्थिति",
    category: "travel_logistics",
    department: "Indian Railway Catering and Tourism Corporation",
    govtFee: 0,
    portalFee: 20, // AC ₹40, Non-AC ₹20
    retailCharge: 50,
    tatTime: "Instant PNR & e-Ticket",
    requiredDocs: ["Passenger Names, Age, Gender", "Origin & Destination Stations", "Travel Date & Berth Choice"],
    outputFormat: "A4 Certificate",
    popular: true,
  },
  {
    id: "flight_ticket_booking",
    name: "Domestic & International Flight Booking Desk",
    hindiName: "हवाई जहाज टिकट बुकिंग",
    category: "travel_logistics",
    department: "Air India / IndiGo / SpiceJet / Akasa Air",
    govtFee: 0,
    portalFee: 150,
    retailCharge: 350,
    tatTime: "Instant PNR & Boarding Pass",
    requiredDocs: ["Passenger Govt ID Name", "Contact Mobile & Email", "Travel Dates"],
    outputFormat: "A4 Certificate",
  },
];

interface Props {
  currentLang?: string;
  onSpoolJob?: (job: any) => void;
  onOpenBiometricModal?: () => void;
  onOpenSoundboxTest?: () => void;
  onClose?: () => void;
}

export const CitizenSuvidhaKendraGSTHub: React.FC<Props> = ({
  currentLang = "en",
  onSpoolJob,
  onOpenBiometricModal,
  onOpenSoundboxTest,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<SuvidhaCategory>("gst_tax");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState<SuvidhaServiceItem>(SUVIDHA_SERVICES_CATALOG[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Workflow Form State
  const [applicantName, setApplicantName] = useState("Rajesh Kumar Verma");
  const [applicantPhone, setApplicantPhone] = useState("9876543210");
  const [idNumber, setIdNumber] = useState("AAAPV1234F"); // e.g. PAN or GSTIN
  const [stateCode, setStateCode] = useState("Maharashtra");
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedRef, setGeneratedRef] = useState<string | null>(null);

  // Operator Wallet & Daily Stats
  const [operatorWalletBalance, setOperatorWalletBalance] = useState(18450.75);
  const [todayCompletedOrders, setTodayCompletedOrders] = useState(42);
  const [todayCommissionEarned, setTodayCommissionEarned] = useState(1485.0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredServices = useMemo(() => {
    return SUVIDHA_SERVICES_CATALOG.filter((item) => {
      const matchCat = activeTab === item.category;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.hindiName.includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.requiredDocs.some((d) => d.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeTab, searchQuery]);

  // Handle Order Execution & Print Spooling
  const handleExecuteApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const ackRef = `SDK-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedRef(ackRef);
      setTodayCompletedOrders((prev) => prev + 1);
      const earnedComm = selectedService.retailCharge - selectedService.portalFee;
      setTodayCommissionEarned((prev) => prev + Math.max(0, earnedComm));
      setOperatorWalletBalance((prev) => prev - selectedService.portalFee);

      confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
      playIndianLanguageVoiceAnnouncement(
        `Application for ${selectedService.name} processed successfully. Reference number ${ackRef}`,
        currentLang.slice(0, 2)
      );

      // Auto-spool to printer queue if enabled
      if (onSpoolJob) {
        onSpoolJob({
          id: ackRef,
          source: "Digital Suvidha Kendra Desk",
          file: `${selectedService.id.toUpperCase()}_${applicantName.replace(/\s+/g, "_")}.pdf`,
          pages: selectedService.outputFormat === "Thermal Slip" ? 1 : 2,
          copies: 1,
          color: selectedService.outputFormat === "Thermal Slip" ? "B/W" : "Color",
          type: selectedService.outputFormat,
          status: "Printed",
          time: "Just now",
        });
      }

      showToast(`✓ Order processed! Generated ARN: ${ackRef}`);
    }, 1200);
  };

  return (
    <div className="w-full bg-[#080b1e] border border-[#232d5c] rounded-3xl p-4 sm:p-7 shadow-2xl space-y-6 font-sans relative overflow-hidden text-slate-100">
      {/* Background Subtle Gradient Glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Action Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#0f1738] border border-cyan-400 text-cyan-200 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <Sparkles size={14} className="text-cyan-400 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. MASTER HEADER & FRANCHISE OPERATOR TELEMETRY                           */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1f2854] relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 flex items-center justify-center text-slate-950 font-black shadow-xl shadow-amber-500/20 border border-white/20">
              <Landmark size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Citizen Digital Suvidha Kendra & GST Tax FinTech Hub
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  GSTN & BBPS CERTIFIED
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  MULTI-SERVICE DESK
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Universal unbranded citizen services, tax accounting, AePS banking, and utility fulfillment engine. All standards, workflows, tools, and techniques for retail retail service centres.
              </p>
            </div>
          </div>
        </div>

        {/* Live Operator Wallet & Earnings Card */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl px-3.5 py-2 flex items-center gap-3 shadow-md">
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase">Operator Wallet</div>
              <div className="text-sm font-black font-mono text-emerald-400">
                ₹{operatorWalletBalance.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="h-6 w-[1px] bg-[#1d2754]" />
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase">Today's Earnings</div>
              <div className="text-sm font-black font-mono text-amber-300">
                ₹{todayCommissionEarned.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="h-6 w-[1px] bg-[#1d2754]" />
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase">Orders</div>
              <div className="text-sm font-black font-mono text-cyan-300">{todayCompletedOrders}</div>
            </div>
          </div>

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
      {/* 2. CATEGORY SWITCHER TABS (6 MASTER HUBS)                                 */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {[
          { id: "gst_tax", label: "📊 GST & Tax Suite (GSK)", icon: FileText, count: 8 },
          { id: "g2c_citizen", label: "🏛️ G2C Citizen Services", icon: Landmark, count: 9 },
          { id: "banking_fintech", label: "💳 DigiPay Banking & CSP", icon: CreditCard, count: 4 },
          { id: "bbps_utilities", label: "⚡ BBPS Utilities & Recharges", icon: Zap, count: 3 },
          { id: "business_registration", label: "🏢 Business & MSME Desk", icon: Building2, count: 3 },
          { id: "travel_logistics", label: "🚆 Travel & Logistics", icon: Train, count: 2 },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SuvidhaCategory)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? "bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black shadow-lg shadow-amber-500/20"
                  : "bg-[#0b102b] border border-[#1e2752] text-gray-400 hover:text-white hover:border-gray-500"
              }`}
            >
              <TabIcon size={14} />
              <span>{tab.label}</span>
              <span
                className={`text-[9.5px] font-mono px-1.5 py-0.2 rounded-full font-black ${
                  isActive ? "bg-black/30 text-black" : "bg-[#182352] text-gray-300"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 3. DUAL-PANE WORKBENCH (SERVICES DIRECTORY VS WORKFLOW FORM)              */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* LEFT COLUMN: SERVICE SELECTOR & SEARCH (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search service, form, or document..."
              className="w-full pl-9 pr-3 py-2 bg-[#0b102b] border border-[#232d5c] rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>

          <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
            {filteredServices.map((srv) => {
              const isSelected = selectedService.id === srv.id;
              return (
                <div
                  key={srv.id}
                  onClick={() => setSelectedService(srv)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group ${
                    isSelected
                      ? "bg-gradient-to-br from-[#121c45] via-[#0d163d] to-[#0a1130] border-amber-400 shadow-xl shadow-amber-500/10 ring-1 ring-amber-400/80"
                      : "bg-[#0a0f2b] border-[#1d2754] hover:border-gray-500"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">
                        {srv.name}
                      </div>
                      <div className="text-[10px] text-gray-400 font-hindi mt-0.5">{srv.hindiName}</div>
                    </div>
                    {srv.popular && (
                      <span className="px-1.5 py-0.5 rounded text-[8.5px] font-mono font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                        TOP
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-[#182350] flex items-center justify-between text-[10px] font-mono text-gray-400">
                    <span className="text-cyan-300 font-bold">{srv.tatTime}</span>
                    <span className="font-black text-amber-300">
                      Cust: ₹{srv.retailCharge} • Net: ₹{srv.portalFee}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: APPLICATION WORKFLOW ENGINE & FORM DISPATCH (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#0b102b] border border-[#232d5c] rounded-2xl p-5 space-y-5 shadow-xl">
            {/* Header of Active Service */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1b2550]">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-black text-white">{selectedService.name}</h3>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                    {selectedService.outputFormat}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-2 font-mono">
                  <span>🏛️ {selectedService.department}</span>
                  <span>•</span>
                  <span>Turnaround: {selectedService.tatTime}</span>
                </div>
              </div>

              {/* Commission badge */}
              <div className="bg-[#121c45] px-3 py-1.5 rounded-xl border border-amber-500/30 text-right">
                <div className="text-[9.5px] font-mono text-gray-400">Operator Margin</div>
                <div className="text-xs font-black text-emerald-400">
                  +₹{(selectedService.retailCharge - selectedService.portalFee).toFixed(2)}
                </div>
              </div>
            </div>

            {/* Checklist of Required Documents */}
            <div>
              <div className="text-[11px] font-mono font-bold text-gray-300 uppercase mb-2 flex items-center gap-1.5">
                <FileText size={13} className="text-amber-400" />
                <span>Mandatory Documents Required for Processing:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {selectedService.requiredDocs.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-[#080d26] border border-[#1b2552] text-[11px] text-gray-300 flex items-center gap-2"
                  >
                    <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                    <span className="line-clamp-1">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Fulfillment Form */}
            <form onSubmit={handleExecuteApplication} className="space-y-4 pt-2">
              <div className="text-[11px] font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                <Users size={13} className="text-cyan-400" />
                <span>Customer & Transaction Credentials:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">
                    Customer / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#070c24] border border-[#232d5c] focus:border-amber-400 rounded-xl px-3 py-2 text-white font-medium text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">
                    Customer Mobile Number (SMS Alert) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    maxLength={10}
                    className="w-full bg-[#070c24] border border-[#232d5c] focus:border-amber-400 rounded-xl px-3 py-2 text-white font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">
                    Primary Identifier (PAN / GSTIN / Aadhaar / Consumer No) *
                  </label>
                  <input
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value.toUpperCase())}
                    className="w-full bg-[#070c24] border border-[#232d5c] focus:border-amber-400 rounded-xl px-3 py-2 text-amber-300 font-mono font-bold text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">
                    Jurisdiction / State Portal
                  </label>
                  <select
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    className="w-full bg-[#070c24] border border-[#232d5c] focus:border-amber-400 rounded-xl px-3 py-2 text-white font-medium text-xs"
                  >
                    <option value="Maharashtra">Maharashtra (Aaple Sarkar / MahaGST)</option>
                    <option value="Delhi">Delhi NCR (e-District / CBIC)</option>
                    <option value="Uttar Pradesh">Uttar Pradesh (eSathi / UP Commercial Tax)</option>
                    <option value="Karnataka">Karnataka (Seva Sindhu / Commercial Taxes)</option>
                    <option value="Gujarat">Gujarat (Digital Gujarat / GSTN)</option>
                    <option value="Bihar">Bihar (RTPS / Commercial Taxes)</option>
                    <option value="Rajasthan">Rajasthan (e-Mitra / Raj Tax)</option>
                    <option value="Madhya Pradesh">Madhya Pradesh (MP e-District / Commercial Tax)</option>
                  </select>
                </div>
              </div>

              {/* Price Breakdown Card */}
              <div className="p-3 bg-[#080d26] border border-[#1f2854] rounded-xl flex items-center justify-between text-xs flex-wrap gap-2">
                <div className="flex items-center gap-4 text-[11px] font-mono">
                  <span>
                    Govt Fee: <b className="text-white">₹{selectedService.govtFee}</b>
                  </span>
                  <span>
                    Portal Charge: <b className="text-white">₹{selectedService.portalFee}</b>
                  </span>
                  <span>
                    Kendra Price: <b className="text-amber-300">₹{selectedService.retailCharge}</b>
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 font-mono block">Deduction from Wallet</span>
                  <span className="text-sm font-black text-rose-400 font-mono">
                    -₹{selectedService.portalFee}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:from-amber-300 hover:to-orange-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Verifying & Submitting to Gateway...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={15} />
                      <span>Process Order & Generate Official Receipt</span>
                    </>
                  )}
                </button>

                {onOpenBiometricModal && (
                  <button
                    type="button"
                    onClick={onOpenBiometricModal}
                    className="px-3.5 py-2.5 rounded-xl bg-[#141d44] hover:bg-[#1f2a63] border border-[#2a3875] text-cyan-300 font-bold text-xs flex items-center gap-1.5"
                    title="Test STQC Biometric Fingerprint / Iris Scanner"
                  >
                    <span>Biometric Auth</span>
                  </button>
                )}
              </div>
            </form>

            {/* Success Acknowledgment Banner */}
            {generatedRef && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs animate-fadeIn">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <div>
                    <span className="text-emerald-300 font-bold block">
                      Application Submitted Successfully!
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">
                      ARN / Ack Number: <b className="text-white">{generatedRef}</b> • Timestamp:{" "}
                      {new Date().toLocaleTimeString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playIndianLanguageVoiceAnnouncement(
                      `Printing official Suvidha Kendra acknowledgment for reference ${generatedRef}`,
                      currentLang.slice(0, 2)
                    );
                    showToast(`🖨️ Sent ${generatedRef} to counter printer!`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-black text-xs flex items-center gap-1.5"
                >
                  <Printer size={13} />
                  <span>Print Slip</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
