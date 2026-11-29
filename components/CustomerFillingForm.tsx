import React, { useState } from "react";
import {
  FileText, Image as ImageIcon, Layers, FileCode, FileSpreadsheet,
  Package, CheckCircle2, Sliders, Printer, Share2, Sparkles, User,
  Phone, AlertCircle, Eye, Download, Send, Check, X, ArrowRight,
  ShieldCheck, RefreshCw, Stamp, CreditCard, QrCode, ScanLine, Copy,
  ChevronRight, AlignLeft, AlignCenter, Type, Bookmark, HelpCircle
} from "lucide-react";
import confetti from "canvas-confetti";
import { playIndianLanguageVoiceAnnouncement } from "../data/languages";

export type SubmissionMode = "text" | "image" | "both" | "pdf" | "document" | "others";

interface CustomerFillingFormProps {
  onSpoolJob?: (job: any) => void;
  onClose?: () => void;
  currentLang?: string;
}

export function CustomerFillingForm({
  onSpoolJob,
  onClose,
  currentLang = "en",
}: CustomerFillingFormProps) {
  // Submission Mode State
  const [mode, setMode] = useState<SubmissionMode>("text");

  // Customer Details
  const [customerName, setCustomerName] = useState("Rajesh Kumar");
  const [customerPhone, setCustomerPhone] = useState("+91 98452 88190");
  const [urgency, setUrgency] = useState<"standard" | "express">("express");
  const [sendWhatsAppReceipt, setSendWhatsAppReceipt] = useState(true);

  // 1. TEXT MODE STATE
  const [textTitle, setTextTitle] = useState("Application for Leave & NOC");
  const [textContent, setTextContent] = useState(
    `To,\nThe Branch Manager / Authority In-Charge,\nKalaburagi City Center.\n\nRespected Sir/Madam,\n\nSub: Application for issuance of Official Certificate / No-Objection.\n\nI am writing to formally request the necessary clearance document regarding my upcoming registration. All required verification forms and photocopies of ID cards are enclosed herewith for your kind perusal and validation.\n\nKindly process my application at the earliest.\n\nThanking you,\nYours faithfully,`
  );
  const [textTemplate, setTextTemplate] = useState("leave_app");
  const [fontFamily, setFontFamily] = useState<"serif" | "sans" | "mono">("serif");
  const [fontSize, setFontSize] = useState<"12pt" | "14pt" | "16pt">("14pt");
  const [includeDateStamp, setIncludeDateStamp] = useState(true);
  const [includeSignBox, setIncludeSignBox] = useState(true);

  // 2. IMAGE MODE STATE
  const [selectedImageLayout, setSelectedImageLayout] = useState<"passport_8" | "full_page" | "two_per_page" | "id_card">("passport_8");
  const [imageColorMode, setImageColorMode] = useState<"color" | "bw">("color");
  const [imagePaperType, setImagePaperType] = useState<"photo_glossy" | "bond_100" | "regular_75">("photo_glossy");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80");

  // 3. BOTH (TEXT + IMAGE) MODE STATE
  const [bothLayout, setBothLayout] = useState<"to_let" | "missing_notice" | "biodata" | "business_flyer">("to_let");
  const [bothHeadline, setBothHeadline] = useState("ROOM FOR RENT / TO-LET NOTICE");
  const [bothDescription, setBothDescription] = useState(
    "Spacious 2-BHK Residential Flat with 24/7 Water, Covered Two-Wheeler Parking, Semi-Furnished, Near City Bus Stand. Pure vegetarians preferred."
  );
  const [bothHighlights, setBothHighlights] = useState("Rent: ₹8,500/month • Deposit: 3 Months • Immediate Possession");
  const [bothContactInfo, setBothContactInfo] = useState("Contact Owner: +91 98452 88190 / 08472-245100");
  const [bothImageUrl, setBothImageUrl] = useState("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&auto=format&fit=crop&q=80");

  // 4. PDF MODE STATE
  const [pdfFileName, setPdfFileName] = useState("Karnataka_Scholarship_Confirmation_Slip.pdf");
  const [pdfPageCount, setPdfPageCount] = useState(3);
  const [pdfPageRange, setPdfPageRange] = useState("All Pages (1-3)");

  // 5. DOCUMENT MODE STATE
  const [docFormat, setDocFormat] = useState<"docx" | "xlsx" | "pptx">("docx");
  const [docFileName, setDocFileName] = useState("Employment_Offer_Agreement_Final.docx");
  const [docEstimatedPages, setDocEstimatedPages] = useState(4);

  // 6. OTHERS MODE STATE
  const [otherCategory, setOtherCategory] = useState<"govt_form" | "scan_xerox" | "stamp_paper" | "labels_qr" | "pvc_card">("stamp_paper");
  const [stampDenomination, setStampDenomination] = useState("₹100 e-Stamp Paper");
  const [stampFirstParty, setStampFirstParty] = useState("Vijay Patil");
  const [stampSecondParty, setStampSecondParty] = useState("Suresh Kulkarni");
  const [xeroxScanPages, setXeroxScanPages] = useState(2);
  const [xeroxDuplex, setXeroxDuplex] = useState(true);

  // Common Print Settings
  const [printColor, setPrintColor] = useState<"bw" | "color">("bw");
  const [printSides, setPrintSides] = useState<"single" | "double">("double");
  const [paperSize, setPaperSize] = useState<"A4" | "Legal" | "A3" | "4x6 Photo">("A4");
  const [copies, setCopies] = useState(1);
  const [addons, setAddons] = useState<string[]>(["Corner Staple"]);
  const [activeStep, setActiveStep] = useState<"form" | "preview" | "dispatched">("form");
  const [lastDispatchedJob, setLastDispatchedJob] = useState<any>(null);

  // Handle template selection in text mode
  const handleSelectTextTemplate = (tpl: string) => {
    setTextTemplate(tpl);
    if (tpl === "leave_app") {
      setTextTitle("Application for Official Leave & Duty NOC");
      setTextContent(
        "To,\nThe Registrar / Department Authority,\nKalaburagi.\n\nRespected Sir/Madam,\n\nI am writing to formally request leave for three days starting from tomorrow due to unavoidable personal affairs. All ongoing assignments have been handed over to my colleague. I will resume duties promptly.\n\nThanking you,\nYours faithfully,"
      );
    } else if (tpl === "affidavit") {
      setTextTitle("AFFIDAVIT OF DECLARATION / NAME CHANGE");
      setTextContent(
        "BEFORE THE NOTARY PUBLIC / EXECUTIVE MAGISTRATE\n\nI, the undersigned deponent, aged about 34 years, residing at Station Road, Kalaburagi, do hereby solemnly affirm and state on oath as under:\n\n1. That my official name registered in Matriculation records is Rajesh Kumar Patil.\n2. That in recent identity documents, my name is written as Rajesh K. Patil.\n3. That both names belong to one and the same person, i.e., myself.\n\nDeponent Signature:\nIdentified by Advocate:"
      );
    } else if (tpl === "rental_noc") {
      setTextTitle("NO OBJECTION CERTIFICATE (NOC) FOR TENANCY");
      setTextContent(
        "TO WHOMSOEVER IT MAY CONCERN\n\nThis is to certify that I, the absolute owner of Premises bearing Shop No. 4, Anand Complex, Sedam Road, have No Objection whatsoever to the tenant obtaining commercial electricity connection or trade license in their firm's name.\n\nOwner Name & Seal:\nDate:"
      );
    } else if (tpl === "police_intimation") {
      setTextTitle("INTIMATION REGARDING LOSS OF CERTIFICATE / ID");
      setTextContent(
        "To,\nThe Station House Officer,\nMarket Police Station, Kalaburagi.\n\nRespected Sir,\n\nI wish to report the unfortunate loss of my Original Degree Certificate and Aadhaar card while traveling via City Bus on 04-Oct-2026. Despite extensive searches, the documents could not be traced. Kindly register this non-cognizable loss report.\n\nApplicant Details:"
      );
    }
  };

  // Calculate pages for the chosen mode
  const getEstimatedPages = () => {
    switch (mode) {
      case "text":
        return textContent.length > 800 ? 2 : 1;
      case "image":
        return selectedImageLayout === "passport_8" ? 1 : 1;
      case "both":
        return 1;
      case "pdf":
        return pdfPageCount;
      case "document":
        return docEstimatedPages;
      case "others":
        return otherCategory === "scan_xerox" ? xeroxScanPages : 1;
      default:
        return 1;
    }
  };

  const estimatedPages = getEstimatedPages();

  // Calculate pricing
  const calculateTotal = () => {
    const isColor = mode === "image" ? (imageColorMode === "color") : (printColor === "color");
    const ratePerPage = isColor ? 10 : (printSides === "double" ? 1.5 : 2.0);
    
    let base = estimatedPages * ratePerPage;
    if (paperSize === "Legal") base += estimatedPages * 1.0;
    if (paperSize === "A3") base += estimatedPages * 5.0;
    if (imagePaperType === "photo_glossy" && mode === "image") base += 15.0;
    if (mode === "others" && otherCategory === "stamp_paper") base += 25.0; // Stamp processing fee
    if (mode === "others" && otherCategory === "pvc_card") base += 50.0; // PVC card fee

    let addonTotal = 0;
    if (addons.includes("Corner Staple")) addonTotal += 1;
    if (addons.includes("Lamination")) addonTotal += 15 * estimatedPages;
    if (addons.includes("Spiral Binding")) addonTotal += 40;
    if (urgency === "express") addonTotal += 5; // Express priority queue fee

    const totalBeforeCopies = base + addonTotal;
    return Math.max(5, Math.round(totalBeforeCopies * copies));
  };

  const totalPrice = calculateTotal();

  // Spool Job Handler
  const handleDispatchPrintJob = () => {
    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch {}

    const job = {
      id: `TPG-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerPhone,
      mode,
      title:
        mode === "text"
          ? textTitle
          : mode === "both"
          ? bothHeadline
          : mode === "image"
          ? `Photo Print (${selectedImageLayout.toUpperCase()})`
          : mode === "pdf"
          ? pdfFileName
          : mode === "document"
          ? docFileName
          : `Special Service: ${otherCategory.toUpperCase()}`,
      pages: estimatedPages,
      copies,
      color: mode === "image" ? (imageColorMode === "color" ? "Color" : "B/W") : (printColor === "color" ? "Color" : "B/W"),
      paperSize,
      sides: printSides,
      urgency,
      totalAmount: totalPrice,
      timestamp: "Just now",
      status: "Printing",
      printerAssigned:
        (mode === "image" && imageColorMode === "color") || printColor === "color"
          ? "Epson EcoTank L3210 (Color CMYK)"
          : "HP LaserJet Pro M126 (B/W Laser)",
    };

    setLastDispatchedJob(job);
    setActiveStep("dispatched");

    playIndianLanguageVoiceAnnouncement(
      `Job ${job.id} for ${customerName} spooled successfully to ePOG hardware.`,
      currentLang
    );

    if (onSpoolJob) {
      onSpoolJob(job);
    }
  };

  return (
    <div className="w-full bg-[#080b1a] text-slate-100 rounded-3xl border border-[#232d5c] shadow-2xl overflow-hidden">
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-[#0c1230] via-[#111a3d] to-[#0c1230] border-b border-[#232d5c] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/20">
            <FileText size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-white tracking-tight">
                ePOG Customer Smart Filling Form
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                MULTI-FORMAT HUB
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Universal submission engine: Type text, upload photos, design flyers, submit PDFs, docs, or counter services.
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#161f4a] hover:bg-[#202c66] text-gray-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Main Mode Selector Tabs */}
      <div className="bg-[#0b1028] px-4 py-2.5 border-b border-[#232d5c] flex items-center gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {[
          { key: "text", label: "✍️ Text Only", desc: "Type letters, notices, affidavits", icon: AlignLeft },
          { key: "image", label: "🖼️ Image Only", desc: "Passport, 4x6, photo prints", icon: ImageIcon },
          { key: "both", label: "🖼️✍️ Both (Text + Image)", desc: "To-Let posters, biodatas, flyers", icon: Layers },
          { key: "pdf", label: "📑 PDF Document", desc: "eAadhaar, admit cards, thesis", icon: FileText },
          { key: "document", label: "📄 Office Docs", desc: "Word, Excel, PowerPoint", icon: FileSpreadsheet },
          { key: "others", label: "📦 Others / Counter", desc: "Stamp paper, scans, PVC card", icon: Package },
        ].map((item) => {
          const isActive = mode === item.key;
          return (
            <button
              key={item.key}
              onClick={() => {
                setMode(item.key as SubmissionMode);
                setActiveStep("form");
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isActive
                  ? "bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20 scale-102"
                  : "bg-[#111a3d]/80 text-gray-300 hover:bg-[#161f4a] border border-[#232d5c]"
              }`}
            >
              <item.icon size={15} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content Area */}
      <div className="p-4 md:p-6">
        {/* Step: Form Input / Configuration */}
        {activeStep === "form" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Form Inputs */}
            <div className="lg:col-span-2 space-y-5">
              {/* Customer Contact Details Card */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
                  <span>1. Customer Details</span>
                  <span className="text-[10px] text-cyan-400 font-normal">Direct WhatsApp Spool Delivery</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Customer Full Name</label>
                    <div className="relative">
                      <User size={14} className="absolute left-3 top-2.5 text-gray-400" />
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ramesh Patil"
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Mobile / WhatsApp Number</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-2.5 text-gray-400" />
                      <input
                        type="text"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98450 XXXXX"
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setUrgency(urgency === "express" ? "standard" : "express")}
                      className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all flex items-center gap-1 ${
                        urgency === "express"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                          : "bg-[#111a3d] text-gray-400 border border-[#232d5c]"
                      }`}
                    >
                      <Sparkles size={12} />
                      <span>{urgency === "express" ? "⚡ Express 3-Min Priority" : "Standard Queue"}</span>
                    </button>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer text-gray-300 text-[11px]">
                    <input
                      type="checkbox"
                      checked={sendWhatsAppReceipt}
                      onChange={(e) => setSendWhatsAppReceipt(e.target.checked)}
                      className="rounded bg-[#111a3d] border-[#232d5c] text-emerald-500"
                    />
                    <span>Send e-Receipt on WhatsApp</span>
                  </label>
                </div>
              </div>

              {/* MODE 1: TEXT ONLY */}
              {mode === "text" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <AlignLeft size={14} /> 2. Text Content & Drafting Engine
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400">
                      {textContent.length} Chars • ~{estimatedPages} Page(s)
                    </span>
                  </div>

                  {/* Ready Templates Selector */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1.5 block">Select DTP Template or Start Blank</label>
                    <div className="flex gap-2 flex-wrap">
                      {[
                        { id: "leave_app", label: "Leave / Duty NOC" },
                        { id: "affidavit", label: "Affidavit / Declaration" },
                        { id: "rental_noc", label: "Rent / Tenancy NOC" },
                        { id: "police_intimation", label: "Lost Item Intimation" },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => handleSelectTextTemplate(t.id)}
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                            textTemplate === t.id
                              ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                              : "bg-[#111a3d] text-gray-300 border-[#232d5c] hover:border-cyan-500/40"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Title / Heading */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Document Title / Subject</label>
                    <input
                      type="text"
                      value={textTitle}
                      onChange={(e) => setTextTitle(e.target.value)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  {/* Content Textarea */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Letter Body / Legal Text</label>
                    <textarea
                      rows={7}
                      value={textContent}
                      onChange={(e) => setTextContent(e.target.value)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-400 font-sans leading-relaxed"
                    />
                  </div>

                  {/* Typography & Layout Controls */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
                    <div>
                      <label className="text-[11px] text-gray-400 mb-1 block">Font Style</label>
                      <select
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value as any)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                      >
                        <option value="serif">Formal Serif (Times)</option>
                        <option value="sans">Modern Sans (Arial)</option>
                        <option value="mono">Typewriter Monospace</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] text-gray-400 mb-1 block">Font Size</label>
                      <select
                        value={fontSize}
                        onChange={(e) => setFontSize(e.target.value as any)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                      >
                        <option value="12pt">12pt (Compact)</option>
                        <option value="14pt">14pt (Standard)</option>
                        <option value="16pt">16pt (Large / Senior)</option>
                      </select>
                    </div>

                    <div className="flex items-center pt-4">
                      <label className="flex items-center gap-1.5 cursor-pointer text-gray-300 text-[11px]">
                        <input
                          type="checkbox"
                          checked={includeDateStamp}
                          onChange={(e) => setIncludeDateStamp(e.target.checked)}
                          className="rounded bg-[#111a3d] border-[#232d5c]"
                        />
                        <span>Date Stamp</span>
                      </label>
                    </div>

                    <div className="flex items-center pt-4">
                      <label className="flex items-center gap-1.5 cursor-pointer text-gray-300 text-[11px]">
                        <input
                          type="checkbox"
                          checked={includeSignBox}
                          onChange={(e) => setIncludeSignBox(e.target.checked)}
                          className="rounded bg-[#111a3d] border-[#232d5c]"
                        />
                        <span>Sign Block</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 2: IMAGE ONLY */}
              {mode === "image" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <ImageIcon size={14} /> 2. Photo / Image Studio Layout
                    </h3>
                    <span className="text-[11px] font-mono text-emerald-400">
                      High-Gloss 300 DPI
                    </span>
                  </div>

                  {/* Image Layout Presets */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1.5 block">Select Image Print Layout</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: "passport_8", label: "8 Passport Photos", desc: "35×45mm Grid on 4x6" },
                        { id: "full_page", label: "Full A4 Page", desc: "Portrait Poster" },
                        { id: "two_per_page", label: "2 Photos / Page", desc: "5×7 Inch Half Page" },
                        { id: "id_card", label: "ID Card Size", desc: "CR-80 Smart Card" },
                      ].map((lay) => (
                        <button
                          key={lay.id}
                          onClick={() => setSelectedImageLayout(lay.id as any)}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            selectedImageLayout === lay.id
                              ? "bg-cyan-500/15 border-cyan-400 text-cyan-300"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                          }`}
                        >
                          <div className="font-bold text-xs text-white">{lay.label}</div>
                          <div className="text-[10px] text-gray-400 mt-0.5">{lay.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sample Photos or Upload */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Image Source / Sample Select</label>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-[10px] text-gray-400 font-mono">QUICK SAMPLES:</span>
                      <button
                        onClick={() => setImageUrl("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80")}
                        className="text-[10px] bg-[#161f4a] text-cyan-300 px-2 py-0.5 rounded border border-[#232d5c]"
                      >
                        Sample Passport Portrait
                      </button>
                      <button
                        onClick={() => setImageUrl("https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=80")}
                        className="text-[10px] bg-[#161f4a] text-purple-300 px-2 py-0.5 rounded border border-[#232d5c]"
                      >
                        Sample Certificate Art
                      </button>
                    </div>

                    <div className="flex items-center gap-3 bg-[#111a3d] border border-[#232d5c] rounded-xl p-3">
                      <img
                        src={imageUrl}
                        alt="Upload preview"
                        className="w-16 h-16 rounded-lg object-cover border border-cyan-400"
                      />
                      <div className="flex-1 text-xs">
                        <div className="font-bold text-white">Active Image Loaded</div>
                        <p className="text-[11px] text-gray-400">High Resolution 300 DPI Color Buffer Ready</p>
                      </div>
                    </div>
                  </div>

                  {/* Paper & Color Settings */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Color Enhancement</label>
                      <select
                        value={imageColorMode}
                        onChange={(e) => setImageColorMode(e.target.value as any)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                      >
                        <option value="color">Vibrant Color (Glossy Photo)</option>
                        <option value="bw">Grayscale / B&W Studio</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Photo Paper Substrate</label>
                      <select
                        value={imagePaperType}
                        onChange={(e) => setImagePaperType(e.target.value as any)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                      >
                        <option value="photo_glossy">180 GSM Glossy Photo Paper (+₹15)</option>
                        <option value="bond_100">100 GSM Bond Matte</option>
                        <option value="regular_75">75 GSM Regular Sheet</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 3: BOTH (TEXT + IMAGE COMBINED FLYER) */}
              {mode === "both" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Layers size={14} /> 2. Composite Layout (Text + Photo Poster)
                    </h3>
                    <span className="text-[11px] font-mono text-purple-400">
                      Ready-to-Print Handbill
                    </span>
                  </div>

                  {/* Both Layout Presets */}
                  <div>
                    <label className="text-xs text-gray-300 mb-1.5 block">Poster / Notice Format</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: "to_let", label: "To-Let Notice", desc: "Room / Flat for Rent" },
                        { id: "missing_notice", label: "Urgent Notice", desc: "Lost Pet / Alert" },
                        { id: "biodata", label: "1-Page Biodata", desc: "Photo + Resume Bio" },
                        { id: "business_flyer", label: "Offer Flyer", desc: "Shop Promotion" },
                      ].map((lay) => (
                        <button
                          key={lay.id}
                          onClick={() => {
                            setBothLayout(lay.id as any);
                            if (lay.id === "to_let") {
                              setBothHeadline("ROOM FOR RENT / TO-LET NOTICE");
                              setBothDescription("2-BHK Residential Flat with 24/7 Water, Near City Bus Stand.");
                              setBothHighlights("Rent: ₹8,500/month • Deposit: 3 Months • Family Preferred");
                              setBothImageUrl("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&auto=format&fit=crop&q=80");
                            } else if (lay.id === "missing_notice") {
                              setBothHeadline("URGENT: LOST PET / GOLD CHAIN REWARD");
                              setBothDescription("Lost golden retriever puppy near Station Road on Sunday morning. Wearing blue collar.");
                              setBothHighlights("REWARD: ₹5,000 to anyone who finds or provides genuine information.");
                              setBothImageUrl("https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500&auto=format&fit=crop&q=80");
                            } else if (lay.id === "biodata") {
                              setBothHeadline("CANDIDATE BIODATA / PROFILE SUMMARY");
                              setBothDescription("B.E. Computer Science graduate seeking Junior Developer position. Fluent in English, Hindi, Kannada.");
                              setBothHighlights("Skills: React, Node.js, Hardware Networking • Age: 23");
                              setBothImageUrl("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80");
                            } else if (lay.id === "business_flyer") {
                              setBothHeadline("MEGA FESTIVE DISCOUNT SALE — 50% OFF");
                              setBothDescription("Grand festival offer on all Stationery, Xerox, and Printing services!");
                              setBothHighlights("Limited Period Offer • Valid till 30-Oct-2026");
                              setBothImageUrl("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop&q=80");
                            }
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            bothLayout === lay.id
                              ? "bg-purple-500/20 border-purple-400 text-purple-300 font-bold"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                          }`}
                        >
                          <div className="font-bold text-xs text-white">{lay.label}</div>
                          <div className="text-[10px] text-gray-400 mt-0.5">{lay.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Main Headline / Banner Title</label>
                    <input
                      type="text"
                      value={bothHeadline}
                      onChange={(e) => setBothHeadline(e.target.value)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-black uppercase focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Main Description</label>
                      <textarea
                        rows={3}
                        value={bothDescription}
                        onChange={(e) => setBothDescription(e.target.value)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Key Highlights / Terms</label>
                      <textarea
                        rows={3}
                        value={bothHighlights}
                        onChange={(e) => setBothHighlights(e.target.value)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-300 mb-1 block">Contact / Footer Box</label>
                    <input
                      type="text"
                      value={bothContactInfo}
                      onChange={(e) => setBothContactInfo(e.target.value)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              )}

              {/* MODE 4: PDF DOCUMENTS */}
              {mode === "pdf" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <FileText size={14} /> 2. PDF Document Spooler
                    </h3>
                    <span className="text-[11px] font-mono text-cyan-400">
                      Standard PDF/A Compatible
                    </span>
                  </div>

                  {/* Sample PDF presets */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] text-gray-400 font-mono">QUICK PDF SAMPLES:</span>
                    <button
                      onClick={() => {
                        setPdfFileName("Scholarship_Application_Acknowledgment.pdf");
                        setPdfPageCount(2);
                      }}
                      className="text-[10px] bg-[#161f4a] text-cyan-300 px-2.5 py-1 rounded-lg border border-[#232d5c]"
                    >
                      Scholarship Slip (2 pgs)
                    </button>
                    <button
                      onClick={() => {
                        setPdfFileName("VTU_Engineering_Project_Thesis_Report.pdf");
                        setPdfPageCount(16);
                      }}
                      className="text-[10px] bg-[#161f4a] text-purple-300 px-2.5 py-1 rounded-lg border border-[#232d5c]"
                    >
                      College Project (16 pgs)
                    </button>
                  </div>

                  <div className="bg-[#111a3d] border border-cyan-500/30 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold text-xs">
                        PDF
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{pdfFileName}</div>
                        <div className="text-[11px] text-gray-400 font-mono">
                          {pdfPageCount} Total Pages Detected • Ready for Spooling
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      VERIFIED
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Page Selection</label>
                      <input
                        type="text"
                        value={pdfPageRange}
                        onChange={(e) => setPdfPageRange(e.target.value)}
                        placeholder="e.g. 1-4, 7"
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-300 mb-1 block">Duplex Back-to-Back</label>
                      <select
                        value={printSides}
                        onChange={(e) => setPrintSides(e.target.value as any)}
                        className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                      >
                        <option value="double">Two-Sided (Duplex Save 25%)</option>
                        <option value="single">Single-Sided (Simplex)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 5: OFFICE DOCUMENTS */}
              {mode === "document" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <FileSpreadsheet size={14} /> 2. Office Document Converter
                    </h3>
                    <span className="text-[11px] font-mono text-amber-400">
                      Word • Excel • PPT
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { key: "docx", label: "Word (.docx)", file: "Employment_Agreement.docx", pages: 3 },
                      { key: "xlsx", label: "Excel (.xlsx)", file: "Accounts_Ledger_Balance.xlsx", pages: 2 },
                      { key: "pptx", label: "PPT (.pptx)", file: "Startup_Pitch_Deck.pptx", pages: 8 },
                    ].map((item) => (
                      <button
                        key={item.key}
                        onClick={() => {
                          setDocFormat(item.key as any);
                          setDocFileName(item.file);
                          setDocEstimatedPages(item.pages);
                        }}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          docFormat === item.key
                            ? "bg-amber-500/20 border-amber-400 text-amber-300 font-bold"
                            : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                        }`}
                      >
                        <div className="font-bold text-xs text-white">{item.label}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">{item.pages} Pages</div>
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-300">{docFileName}</span>
                    <span className="text-emerald-400">Cloud Rasterizer OK</span>
                  </div>
                </div>
              )}

              {/* MODE 6: OTHERS / SPECIAL COUNTER SERVICES */}
              {mode === "others" && (
                <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Package size={14} /> 2. Specialized Counter DTP Services
                    </h3>
                    <span className="text-[10px] font-mono text-cyan-400">
                      Walk-in & Government
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      { id: "stamp_paper", label: "Stamp Paper Legal", desc: "Non-judicial e-stamp" },
                      { id: "scan_xerox", label: "Desk Physical Scan", desc: "Xerox walk-in copy" },
                      { id: "govt_form", label: "Assisted Govt Form", desc: "Operator data entry" },
                      { id: "labels_qr", label: "Address Stickers", desc: "24-up A4 labels sheet" },
                      { id: "pvc_card", label: "PVC Smart Card", desc: "Heat-fused ID card" },
                    ].map((it) => (
                      <button
                        key={it.id}
                        onClick={() => setOtherCategory(it.id as any)}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          otherCategory === it.id
                            ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold"
                            : "bg-[#111a3d] border-[#232d5c] text-gray-400 hover:text-white"
                        }`}
                      >
                        <div className="font-bold text-xs text-white">{it.label}</div>
                        <div className="text-[10px] text-gray-400 mt-0.5">{it.desc}</div>
                      </button>
                    ))}
                  </div>

                  {otherCategory === "stamp_paper" && (
                    <div className="space-y-3 bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs">
                      <div>
                        <label className="text-[11px] text-gray-400 mb-1 block">Stamp Paper Denomination</label>
                        <select
                          value={stampDenomination}
                          onChange={(e) => setStampDenomination(e.target.value)}
                          className="w-full bg-[#161f4a] border border-[#232d5c] rounded-lg px-2.5 py-1.5 text-xs text-white"
                        >
                          <option value="₹20 e-Stamp">₹20 Non-Judicial e-Stamp Paper</option>
                          <option value="₹50 e-Stamp">₹50 Non-Judicial e-Stamp Paper</option>
                          <option value="₹100 e-Stamp Paper">₹100 Non-Judicial e-Stamp Paper (Standard Agreement)</option>
                          <option value="₹500 e-Stamp">₹500 Non-Judicial e-Stamp Paper (Sale Deed)</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-gray-400 mb-0.5 block">First Party (Purchaser)</label>
                          <input
                            type="text"
                            value={stampFirstParty}
                            onChange={(e) => setStampFirstParty(e.target.value)}
                            className="w-full bg-[#161f4a] border border-[#232d5c] rounded-lg px-2 py-1 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-400 mb-0.5 block">Second Party</label>
                          <input
                            type="text"
                            value={stampSecondParty}
                            onChange={(e) => setStampSecondParty(e.target.value)}
                            className="w-full bg-[#161f4a] border border-[#232d5c] rounded-lg px-2 py-1 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {otherCategory === "scan_xerox" && (
                    <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span>Original Sheets to Scan at Scanner Bed:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setXeroxScanPages(Math.max(1, xeroxScanPages - 1))}
                            className="w-7 h-7 bg-[#161f4a] rounded text-white font-bold"
                          >
                            -
                          </button>
                          <span className="font-mono font-bold text-cyan-300">{xeroxScanPages}</span>
                          <button
                            onClick={() => setXeroxScanPages(xeroxScanPages + 1)}
                            className="w-7 h-7 bg-cyan-500 rounded text-black font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Hardware Print Controls Card */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                  3. Printer Options & Finishing
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="text-gray-400 mb-1 block">Color Mode</label>
                    <select
                      value={printColor}
                      onChange={(e) => setPrintColor(e.target.value as any)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value="bw">B/W Laser (₹2/pg)</option>
                      <option value="color">Full Color (₹10/pg)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-400 mb-1 block">Paper Size</label>
                    <select
                      value={paperSize}
                      onChange={(e) => setPaperSize(e.target.value as any)}
                      className="w-full bg-[#111a3d] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value="A4">A4 (Standard)</option>
                      <option value="Legal">Legal (+₹1)</option>
                      <option value="A3">A3 (+₹5)</option>
                      <option value="4x6 Photo">4×6 Photo</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-gray-400 mb-1 block">Copies</label>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setCopies(Math.max(1, copies - 1))}
                        className="w-8 h-8 rounded-lg bg-[#111a3d] border border-[#232d5c] text-white"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-mono font-bold text-cyan-300 bg-[#111a3d] py-1 rounded-lg border border-[#232d5c]">
                        {copies}
                      </span>
                      <button
                        onClick={() => setCopies(copies + 1)}
                        className="w-8 h-8 rounded-lg bg-cyan-500 text-black font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-400 mb-1 block">Add-ons</label>
                    <div className="flex gap-1">
                      {["Corner Staple", "Lamination"].map((addon) => {
                        const sel = addons.includes(addon);
                        return (
                          <button
                            key={addon}
                            onClick={() =>
                              setAddons((prev) =>
                                sel ? prev.filter((a) => a !== addon) : [...prev, addon]
                              )
                            }
                            className={`flex-1 py-1 px-1 rounded-lg text-[10px] font-bold border transition-all ${
                              sel
                                ? "bg-amber-500/20 border-amber-400 text-amber-300"
                                : "bg-[#111a3d] border-[#232d5c] text-gray-400"
                            }`}
                          >
                            {addon.split(" ")[0]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 1 Col: Live Render Preview & Spool Dispatch Button */}
            <div className="space-y-4">
              {/* Document Visualizer Canvas */}
              <div className="bg-[#0c1230] border border-cyan-500/30 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1">
                    <Eye size={12} /> Live Paper Preview (A4)
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">
                    {mode.toUpperCase()}
                  </span>
                </div>

                {/* Simulated Sheet Paper */}
                <div className="w-full bg-white text-slate-900 rounded-xl p-4 shadow-inner min-h-[340px] flex flex-col justify-between font-serif text-[11px] leading-relaxed relative overflow-hidden border border-slate-300">
                  {/* Top Header */}
                  <div>
                    {includeDateStamp && (
                      <div className="text-[9px] text-slate-500 font-mono text-right mb-1">
                        Date: {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} • Place: Kalaburagi
                      </div>
                    )}

                    {/* Mode-Specific Renderings */}
                    {mode === "text" && (
                      <div>
                        <div className="font-bold text-xs text-center uppercase tracking-wide border-b border-slate-300 pb-1 mb-2 font-sans">
                          {textTitle}
                        </div>
                        <div className="whitespace-pre-line text-slate-800 text-[10.5px]">
                          {textContent.substring(0, 360)}...
                        </div>
                      </div>
                    )}

                    {mode === "image" && (
                      <div>
                        <div className="text-[10px] font-mono text-center text-slate-500 mb-2 uppercase font-bold">
                          {selectedImageLayout.replace("_", " ").toUpperCase()} LAYOUT
                        </div>
                        {selectedImageLayout === "passport_8" ? (
                          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded border border-dashed border-slate-300">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                              <div key={n} className="border border-slate-400 p-0.5 bg-white flex flex-col items-center">
                                <img
                                  src={imageUrl}
                                  alt="Passport"
                                  className={`w-10 h-12 object-cover ${imageColorMode === "bw" ? "grayscale" : ""}`}
                                />
                                <span className="text-[6px] text-slate-500 font-mono mt-0.5">35×45mm</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center">
                            <img
                              src={imageUrl}
                              alt="Photo"
                              className={`w-full h-48 object-cover rounded border border-slate-300 ${imageColorMode === "bw" ? "grayscale" : ""}`}
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {mode === "both" && (
                      <div>
                        <div className="bg-slate-900 text-white font-black text-center py-1 rounded text-xs uppercase tracking-wide mb-2">
                          {bothHeadline}
                        </div>
                        <div className="flex gap-2 mb-2 items-center">
                          <img
                            src={bothImageUrl}
                            alt="Composite"
                            className="w-20 h-20 object-cover rounded border border-slate-400"
                          />
                          <div className="flex-1 text-[10px] text-slate-800">
                            {bothDescription.substring(0, 120)}...
                          </div>
                        </div>
                        <div className="bg-amber-100 p-1.5 rounded border border-amber-300 text-[10px] font-bold text-amber-900 mb-1">
                          ★ {bothHighlights}
                        </div>
                        <div className="text-[9px] font-mono text-slate-600">
                          {bothContactInfo}
                        </div>
                      </div>
                    )}

                    {mode === "pdf" && (
                      <div className="text-center py-6">
                        <div className="w-14 h-14 rounded-2xl bg-cyan-100 border border-cyan-300 text-cyan-800 flex items-center justify-center mx-auto mb-2 font-bold text-base">
                          PDF
                        </div>
                        <div className="font-bold text-xs">{pdfFileName}</div>
                        <div className="text-[10px] text-slate-500 mt-1">{pdfPageCount} Spool Pages Ready</div>
                      </div>
                    )}

                    {mode === "document" && (
                      <div className="text-center py-6">
                        <div className="w-14 h-14 rounded-2xl bg-blue-100 border border-blue-300 text-blue-800 flex items-center justify-center mx-auto mb-2 font-bold text-base">
                          DOC
                        </div>
                        <div className="font-bold text-xs">{docFileName}</div>
                        <div className="text-[10px] text-slate-500 mt-1">{docEstimatedPages} Converted Pages</div>
                      </div>
                    )}

                    {mode === "others" && (
                      <div className="text-center py-6">
                        <div className="w-14 h-14 rounded-2xl bg-purple-100 border border-purple-300 text-purple-800 flex items-center justify-center mx-auto mb-2 font-bold text-base">
                          STAMP
                        </div>
                        <div className="font-bold text-xs uppercase">{otherCategory.replace("_", " ")}</div>
                        <div className="text-[10px] text-slate-500 mt-1">{stampDenomination}</div>
                      </div>
                    )}
                  </div>

                  {/* Signature Box */}
                  {includeSignBox && mode === "text" && (
                    <div className="border-t border-slate-300 pt-2 flex justify-between items-end text-[9px] text-slate-600">
                      <span>Verification Seal</span>
                      <div className="text-right">
                        <div className="w-24 border-b border-slate-400 mb-1" />
                        <span>Signature of Applicant</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Breakdown & Dispatch Button */}
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Price Calculation (0% Comm)
                </div>

                <div className="space-y-1.5 text-xs border-b border-[#232d5c] pb-3 text-gray-300">
                  <div className="flex justify-between">
                    <span>Estimated Pages:</span>
                    <span className="font-mono font-bold text-white">{estimatedPages} pgs</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Copies:</span>
                    <span className="font-mono text-cyan-300">× {copies}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Print Mode:</span>
                    <span className="font-bold text-white">
                      {mode === "image" ? (imageColorMode === "color" ? "Color Glossy" : "B/W") : (printColor === "color" ? "Full Color" : "B/W Laser")}
                    </span>
                  </div>
                  {urgency === "express" && (
                    <div className="flex justify-between text-amber-300">
                      <span>Express Priority:</span>
                      <span className="font-mono font-bold">+₹5</span>
                    </div>
                  )}
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-gray-300">Total Payable:</span>
                  <span className="text-2xl font-black text-cyan-400 font-mono">₹{totalPrice}</span>
                </div>

                <button
                  onClick={handleDispatchPrintJob}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-black text-xs hover:from-cyan-300 hover:to-cyan-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-98"
                >
                  <Send size={14} />
                  <span>Spool to ePOG Hardware</span>
                </button>

                <p className="text-[10px] text-gray-400 text-center">
                  Instant push to shop PC agent • Ephemeral zero-trace security.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step: Dispatched Success & Tracking Card */}
        {activeStep === "dispatched" && lastDispatchedJob && (
          <div className="max-w-xl mx-auto bg-[#0c1230] border border-emerald-500/40 rounded-3xl p-6 text-center space-y-5 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-500/20">
              <CheckCircle2 size={32} />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                JOB #{lastDispatchedJob.id} SENT TO HARDWARE
              </span>
              <h3 className="text-xl font-black text-white mt-2">
                Document Spooled to Printer!
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                Customer: <strong>{lastDispatchedJob.customerName}</strong> • {lastDispatchedJob.pages} Page(s) • Total: <strong>₹{lastDispatchedJob.totalAmount}</strong>
              </p>
            </div>

            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 text-xs space-y-2 text-left font-mono">
              <div className="flex justify-between text-gray-400">
                <span>TARGET PRINTER:</span>
                <span className="text-cyan-300 font-bold">{lastDispatchedJob.printerAssigned}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>SUBMISSION MODE:</span>
                <span className="text-white font-bold">{lastDispatchedJob.mode.toUpperCase()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>PRIVACY POLICY:</span>
                <span className="text-emerald-400 font-bold">DoD 5220.22-M AUTO-SHRED</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              {sendWhatsAppReceipt && (
                <button
                  onClick={() => {
                    const waUrl = `https://wa.me/${lastDispatchedJob.customerPhone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `⚡ ePOG Receipt: Hi ${lastDispatchedJob.customerName}, your document "${lastDispatchedJob.title}" (Job #${lastDispatchedJob.id}) has been printed. Amount: ₹${lastDispatchedJob.totalAmount}. Please collect from Tray 1.`
                    )}`;
                    window.open(waUrl, "_blank");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md"
                >
                  <Share2 size={14} />
                  <span>Send WhatsApp Receipt</span>
                </button>
              )}

              <button
                onClick={() => setActiveStep("form")}
                className="px-4 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-bold text-xs hover:bg-cyan-500/30"
              >
                Fill Another Form
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
