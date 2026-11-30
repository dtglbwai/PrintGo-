import React, { useState, useEffect } from "react";
import {
  Upload, QrCode, FileText, Check, ShieldCheck, Zap, Printer,
  Sparkles, Lock, Clock, ArrowRight, Smartphone, RefreshCw, Send,
  Layers, MapPin, DollarSign, ChevronRight, CheckCircle2, Copy
} from "lucide-react";
import { PrintQR } from "./PrintQR";
import { EpogLogo } from "./EpogLogo";
import confetti from "canvas-confetti";
import { MessageSquare, Download, Volume2, Trash2 } from "lucide-react";
import { holdFileInCache, purgeCachedFile, recordMinimalPrintLog } from "../utils/epogCacheMemory";

export interface HeroProps {
  onSpoolJobToApp?: (job: any) => void;
  onOpenKioskMap?: () => void;
  onOpenKidzStudio?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSpoolJobToApp,
  onOpenKioskMap,
  onOpenKidzStudio,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Multiple Documents Upload state
  const [batchFiles, setBatchFiles] = useState<
    { id: string; name: string; size: string; pages: number; cacheId?: string }[]
  >([
    { id: "hero-init-1", name: "Annual_Project_Report_Final.pdf", size: "2.4 MB", pages: 8 },
  ]);
  const [customerMobile, setCustomerMobile] = useState("9876543210");
  const [showMobileUploadQR, setShowMobileUploadQR] = useState(false);

  const fileName =
    batchFiles.length <= 1
      ? batchFiles[0]?.name || "No document"
      : `${batchFiles[0].name} (+${batchFiles.length - 1} more)`;
  const fileSize = `${batchFiles.length} file${batchFiles.length !== 1 ? "s" : ""}`;
  const totalPages = batchFiles.reduce((sum, f) => sum + f.pages, 0);

  // Step 2: Print options state
  const [copies, setCopies] = useState(1);
  const [colorMode, setColorMode] = useState<"bw" | "color">("bw");
  const [sides, setSides] = useState<"single" | "double">("double");
  const [paperSize, setPaperSize] = useState<"A4" | "A3" | "Legal">("A4");
  const [lamination, setLamination] = useState(false);

  // Step 4: Spool release state & Dynamic Customer QR
  const [pinCode, setPinCode] = useState("482910");
  const [copiedPin, setCopiedPin] = useState(false);
  const [qrMode, setQrMode] = useState<"kiosk_touchless" | "upi_autoprint" | "whatsapp_bot">("kiosk_touchless");
  const [expirySeconds, setExpirySeconds] = useState(900); // 15 mins
  const [isKioskSensorDetected, setIsKioskSensorDetected] = useState(false);
  const [soundboxAlerted, setSoundboxAlerted] = useState(false);

  // Calculate live price
  const pricePerPage = colorMode === "color" ? 7 : sides === "double" ? 1.5 : 2;
  const laminationCost = lamination ? totalPages * 15 : 0;
  const totalAmount = totalPages > 0 ? Math.max(5, Math.round(totalPages * copies * pricePerPage + laminationCost)) : 0;

  const handleUploadSimulate = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const uploaded: { id: string; name: string; size: string; pages: number; cacheId?: string }[] = [];
    for (const file of Array.from(files) as File[]) {
      const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);
      const pages = isImage ? 1 : Math.floor(Math.random() * 10) + 1;
      const cached = await holdFileInCache(file, { ttlSeconds: 300 });
      uploaded.push({
        id: `HERO-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
        name: file.name,
        size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
        pages,
        cacheId: cached.cacheId,
      });
    }
    setBatchFiles(uploaded);
    setStep(2);
    e.target.value = "";
  };

  const handleAppendMoreFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const extra: { id: string; name: string; size: string; pages: number; cacheId?: string }[] = [];
    for (const file of Array.from(files) as File[]) {
      const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);
      const pages = isImage ? 1 : Math.floor(Math.random() * 10) + 1;
      const cached = await holdFileInCache(file, { ttlSeconds: 300 });
      extra.push({
        id: `HERO-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
        name: file.name,
        size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
        pages,
        cacheId: cached.cacheId,
      });
    }
    setBatchFiles((prev) => [...prev, ...extra]);
    e.target.value = "";
  };

  const handleProceedToPay = () => {
    setStep(3);
  };

  const handleConfirmOrderAndSpool = () => {
    const generatedPin = String(Math.floor(100000 + Math.random() * 900000));
    setPinCode(generatedPin);
    setStep(4);
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });

    const totalPrints = totalPages * copies;
    recordMinimalPrintLog({
      mobileNumber: customerMobile,
      bwPrints: colorMode === "bw" ? totalPrints : 0,
      colorPrints: colorMode === "color" ? totalPrints : 0,
      paperSize,
    });
    batchFiles.forEach((f) => {
      if (f.cacheId) purgeCachedFile(f.cacheId);
    });

    if (onSpoolJobToApp) {
      onSpoolJobToApp({
        id: `PIN-${generatedPin.slice(0, 4)}`,
        source: "ePOG Cloud Print",
        file: fileName,
        pages: totalPages,
        copies: copies,
        color: colorMode === "color" ? "Color" : "B/W",
        type: `${paperSize} ${sides === "double" ? "Duplex" : "Simplex"}${lamination ? " + Lamination" : ""}`,
        status: "Queued",
        time: "Just now",
        isKyc: false,
      });
    }
  };

  // 15-minute validity countdown for Step 4 Dynamic QR
  useEffect(() => {
    if (step !== 4) return;
    const interval = setInterval(() => {
      setExpirySeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const handleSimulateKioskScan = () => {
    setIsKioskSensorDetected(true);
    confetti({ particleCount: 80, spread: 90, origin: { y: 0.5 } });
    if (qrMode === "upi_autoprint") {
      setSoundboxAlerted(true);
    }
  };

  const formatCountdown = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleCopyPin = () => {
    navigator.clipboard.writeText(pinCode);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  return (
    <section id="home" className="relative pt-6 pb-12 overflow-hidden text-slate-100 font-sans">
      {/* BACKGROUND AMBIENT GLOW & GRID */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* TOP BRANDING HERO HEADLINE */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <div className="flex justify-center mb-4">
            <EpogLogo size="xl" />
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight tracking-tight font-sans">
            Send Documents. <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-amber-300">Print Anywhere.</span> Instant On the Spot.
          </h1>

          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mt-3 font-normal leading-relaxed">
            Upload from your smartphone or laptop, configure pages & paper options, receive a secure <b>6-digit release PIN</b>, and print instantly at any ePOG kiosk or retail counter.
          </p>
        </div>

        {/* 4-STEP INTERACTIVE CLOUD PRINT SELF-SERVICE WIDGET */}
        <div className="max-w-4xl mx-auto bg-[#0b102b]/95 border border-[#232d5c] rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* STEP PROGRESS TRACKER */}
          <div className="grid grid-cols-4 gap-2 mb-6 pb-4 border-b border-[#1c2854] text-xs">
            {[
              { num: 1, label: "1. Upload File" },
              { num: 2, label: "2. Print Options" },
              { num: 3, label: "3. Pay / Confirm" },
              { num: 4, label: "4. Release PIN" },
            ].map((sItem) => {
              const isActive = step === sItem.num;
              const isDone = step > sItem.num;
              return (
                <div
                  key={sItem.num}
                  className={`flex items-center justify-center py-2 px-1 rounded-xl text-[11px] sm:text-xs font-bold transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                      : isDone
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-[#11183c] text-gray-400 border border-[#1e2a56]"
                  }`}
                >
                  <span className="truncate">{sItem.label}</span>
                </div>
              );
            })}
          </div>

          {/* STEP 1: UPLOAD FILE ZONE */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-cyan-400/50 hover:border-cyan-400 bg-cyan-500/5 hover:bg-cyan-500/10 rounded-2xl p-8 text-center transition-all cursor-pointer relative group">
                <input
                  type="file"
                  multiple
                  onChange={handleUploadSimulate}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                />
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Upload size={28} />
                </div>
                <h3 className="text-base font-bold text-white font-sans">
                  Drop multiple PDFs, Word documents, or images here
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Supports batch upload (PDF, DOCX, JPG, PNG) held in temporary cache • Auto page count calculation
                </p>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs shadow-md">
                  <span>Select Files from Phone / PC</span>
                  <ArrowRight size={14} />
                </div>
              </div>

              {/* MOBILE QR UPLOAD TOGGLE */}
              <div className="bg-[#0b102b] border border-[#1e2a56] rounded-2xl p-3 flex items-center justify-between flex-wrap gap-2 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                    <Smartphone size={16} />
                  </div>
                  <div>
                    <div className="font-bold text-white">Upload directly from Mobile Phone</div>
                    <div className="text-[10px] text-gray-400 font-mono">Scan QR with phone camera • Zero app download required</div>
                  </div>
                </div>

                <button
                  onClick={() => setShowMobileUploadQR(!showMobileUploadQR)}
                  className="px-3 py-1.5 rounded-xl bg-[#131c44] hover:bg-[#1a265c] text-cyan-300 font-bold border border-cyan-500/30 flex items-center gap-1.5 transition-all"
                >
                  <QrCode size={13} />
                  <span>{showMobileUploadQR ? "Hide QR" : "Show Phone Upload QR"}</span>
                </button>
              </div>

              {/* DYNAMIC QR CODE FOR MOBILE UPLOAD */}
              {showMobileUploadQR && (
                <div className="p-4 rounded-2xl bg-[#070b20] border-2 border-cyan-400/40 text-center animate-fadeIn space-y-2">
                  <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider font-mono">
                    Scan with Smartphone Camera to Upload & Login
                  </div>
                  <div className="flex justify-center my-1">
                    <PrintQR
                      value={
                        typeof window !== "undefined"
                          ? `${window.location.origin}${window.location.pathname}?mode=mobile_customer&session=EPOG-HERO-${Date.now()}&kiosk=kiosk-01`
                          : "https://epog.print/?mode=mobile_customer&session=EPOG-HERO&kiosk=kiosk-01"
                      }
                      size={140}
                    />
                  </div>
                  <p className="text-[10.5px] text-gray-400">
                    Point your camera at this QR code to login with mobile OTP, upload files from your gallery, and print on the spot.
                  </p>
                </div>
              )}

              {/* QUICK SAMPLE FILE SELECTOR */}
              <div className="flex items-center justify-between pt-2 text-xs flex-wrap gap-2">
                <span className="text-gray-400">Or try sample document:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setBatchFiles([
                        { id: "hero-s1", name: "College_Thesis_Final_Report.pdf", size: "3.2 MB", pages: 12 },
                        { id: "hero-s2", name: "Aadhaar_PVC_SmartCard.pdf", size: "820 KB", pages: 1 },
                      ]);
                      setStep(2);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#131c44] hover:bg-[#1a265c] text-cyan-300 font-bold border border-[#232d5c] text-xs flex items-center gap-1.5"
                  >
                    <FileText size={13} />
                    <span>Sample Batch (2 Docs · 13 Pgs)</span>
                  </button>

                  <button
                    onClick={() => {
                      setBatchFiles([
                        { id: "hero-s3", name: "Aadhaar_PVC_SmartCard.pdf", size: "820 KB", pages: 1 },
                      ]);
                      setStep(2);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#131c44] hover:bg-[#1a265c] text-amber-300 font-bold border border-[#232d5c] text-xs flex items-center gap-1.5"
                  >
                    <FileText size={13} />
                    <span>ID Card (1 Pg)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PRINT OPTIONS CONFIGURATOR */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">
                      <FileText size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white truncate max-w-xs">{fileName}</div>
                      <div className="text-[11px] text-gray-400 font-mono">{fileSize} • {totalPages} Total Pages Detected</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="text-xs text-emerald-300 hover:underline font-bold cursor-pointer">
                      <input
                        type="file"
                        multiple
                        onChange={handleAppendMoreFiles}
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                        className="hidden"
                      />
                      + Add More Files
                    </label>
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs text-cyan-300 hover:underline font-bold"
                    >
                      Replace Batch
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {batchFiles.map((f) => (
                    <div
                      key={f.id}
                      className="bg-[#080d26] border border-[#1d2858] rounded-xl px-3 py-2 flex items-center justify-between text-xs gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-white truncate">{f.name}</div>
                        <div className="text-[10px] font-mono text-gray-400">{f.size} · {f.pages} pg</div>
                      </div>
                      {batchFiles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            if (f.cacheId) purgeCachedFile(f.cacheId);
                            setBatchFiles((prev) => prev.filter((item) => item.id !== f.id));
                          }}
                          className="p-1 text-rose-300 hover:text-rose-200 shrink-0"
                          title="Remove document"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#1c2854] flex items-center justify-between gap-3 text-xs flex-wrap">
                  <label className="text-gray-400">Customer Mobile (Print Log Only):</label>
                  <input
                    type="tel"
                    value={customerMobile}
                    onChange={(e) => setCustomerMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="bg-[#080d26] border border-[#232d5c] rounded-lg px-3 py-1.5 text-white font-mono text-xs w-44 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* OPTIONS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* COLOR MODE */}
                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1.5 uppercase tracking-wider">
                    PRINT COLOR MODE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setColorMode("bw")}
                      className={`py-2.5 px-3 rounded-xl font-bold text-left flex justify-between items-center border transition-all ${
                        colorMode === "bw"
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm"
                          : "bg-[#11193d] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      <span>Black & White</span>
                      <span className="font-mono text-[10px] text-cyan-400">₹2/pg</span>
                    </button>

                    <button
                      onClick={() => setColorMode("color")}
                      className={`py-2.5 px-3 rounded-xl font-bold text-left flex justify-between items-center border transition-all ${
                        colorMode === "color"
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm"
                          : "bg-[#11193d] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      <span>Full Color</span>
                      <span className="font-mono text-[10px] text-cyan-400">₹7/pg</span>
                    </button>
                  </div>
                </div>

                {/* SIDES */}
                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1.5 uppercase tracking-wider">
                    PRINT SIDES
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSides("single")}
                      className={`py-2.5 px-3 rounded-xl font-bold border transition-all ${
                        sides === "single"
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm"
                          : "bg-[#11193d] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      Single Sided
                    </button>

                    <button
                      onClick={() => setSides("double")}
                      className={`py-2.5 px-3 rounded-xl font-bold border transition-all ${
                        sides === "double"
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-sm"
                          : "bg-[#11193d] text-gray-300 border-[#232d5c]"
                      }`}
                    >
                      Back to Back
                    </button>
                  </div>
                </div>
              </div>

              {/* COPIES & PAPER SIZE */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1 uppercase">COPIES</label>
                  <div className="flex items-center bg-[#11193d] border border-[#232d5c] rounded-xl p-1">
                    <button
                      onClick={() => setCopies(Math.max(1, copies - 1))}
                      className="w-8 h-8 rounded-lg bg-[#182352] text-white font-bold"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-mono font-bold text-sm text-white">{copies}</span>
                    <button
                      onClick={() => setCopies(copies + 1)}
                      className="w-8 h-8 rounded-lg bg-cyan-400 text-black font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1 uppercase">PAPER SIZE</label>
                  <select
                    value={paperSize}
                    onChange={(e) => setPaperSize(e.target.value as any)}
                    className="w-full bg-[#11193d] border border-[#232d5c] rounded-xl p-2.5 text-xs text-white font-bold"
                  >
                    <option value="A4">A4 Standard</option>
                    <option value="A3">A3 Poster</option>
                    <option value="Legal">Legal Certificate</option>
                  </select>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="text-[10.5px] font-bold text-gray-400 block mb-1 uppercase">LAMINATION</label>
                  <button
                    onClick={() => setLamination(!lamination)}
                    className={`w-full p-2.5 rounded-xl text-xs font-bold border transition-all ${
                      lamination
                        ? "bg-amber-500/20 text-amber-300 border-amber-400"
                        : "bg-[#11193d] text-gray-300 border-[#232d5c]"
                    }`}
                  >
                    {lamination ? "✨ +Laminated" : "No Lamination"}
                  </button>
                </div>
              </div>

              {/* ESTIMATED SUMMARY FOOTER */}
              <div className="pt-3 border-t border-[#1c2854] flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-gray-400 font-bold">TOTAL ESTIMATE</div>
                  <div className="text-xl font-black text-cyan-300 font-mono">₹{totalAmount}</div>
                </div>

                <button
                  onClick={handleProceedToPay}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span>Proceed to Spool</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAY / CONFIRM */}
          {step === 3 && (
            <div className="space-y-4 text-center">
              <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-5 max-w-md mx-auto">
                <div className="text-xs font-bold text-gray-400 uppercase font-mono">Order Cost Summary</div>
                <div className="text-3xl font-black text-cyan-300 font-mono my-2">₹{totalAmount}</div>
                <div className="text-xs text-gray-300 mb-4">
                  {fileName} • {totalPages} Pgs • {copies} Copy • {colorMode === "color" ? "Color" : "B/W"}
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-4 flex items-center justify-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Instant UPI / Counter Settlement Selected</span>
                </div>

                <button
                  onClick={handleConfirmOrderAndSpool}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Zap size={16} />
                  <span>Generate Release PIN & Send to Kiosk</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: DYNAMIC CUSTOMER QR CODE & RELEASE PIN PASS */}
          {step === 4 && (
            <div className="space-y-4 text-center animate-fadeIn">
              <div className="bg-gradient-to-b from-[#111a42] to-[#0a0e28] border-2 border-emerald-500/40 rounded-3xl p-5 sm:p-7 max-w-lg mx-auto shadow-2xl relative overflow-hidden">
                {/* AMBIENT RADIAL GLOW */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between pb-3 border-b border-[#1c2854] text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono font-bold text-white uppercase text-[11px]">ePOG CLOUD SPOOL #PIN-{pinCode.slice(0, 4)}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-[11px] text-cyan-300">
                    <Clock size={12} />
                    <span>Expires in: {formatCountdown(expirySeconds)}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-black text-white font-sans mt-3">
                  Dynamic Customer Print QR Pass
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  Hold this dynamic QR code in front of any ePOG kiosk scanner or counter camera to trigger instant automated printing.
                </p>

                {/* 3 DYNAMIC QR MODES SWITCHER */}
                <div className="grid grid-cols-3 gap-1 bg-[#070b20] p-1 rounded-2xl border border-[#1a2552] my-4 text-xs font-bold">
                  <button
                    onClick={() => setQrMode("kiosk_touchless")}
                    className={`py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 transition-all ${
                      qrMode === "kiosk_touchless"
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <QrCode size={14} />
                    <span className="text-[10px] truncate">Touchless Kiosk</span>
                  </button>

                  <button
                    onClick={() => setQrMode("upi_autoprint")}
                    className={`py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 transition-all ${
                      qrMode === "upi_autoprint"
                        ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black shadow-md shadow-emerald-500/20"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <DollarSign size={14} />
                    <span className="text-[10px] truncate">UPI Pay & Print</span>
                  </button>

                  <button
                    onClick={() => setQrMode("whatsapp_bot")}
                    className={`py-2 px-1 rounded-xl flex flex-col items-center gap-0.5 transition-all ${
                      qrMode === "whatsapp_bot"
                        ? "bg-gradient-to-r from-green-400 to-emerald-500 text-slate-950 font-black shadow-md shadow-green-500/20"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <MessageSquare size={14} />
                    <span className="text-[10px] truncate">WhatsApp Bot</span>
                  </button>
                </div>

                {/* DYNAMIC QR BOX */}
                <div className="p-4 rounded-3xl bg-[#060a1d] border-2 border-cyan-400/40 relative shadow-inner">
                  {/* Active Laser Scan Line */}
                  <div className="absolute inset-x-6 top-6 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee] animate-pulse z-20 pointer-events-none" />

                  <div className="flex justify-center mb-2">
                    <PrintQR
                      value={
                        qrMode === "kiosk_touchless"
                          ? `epog://print/release?pin=${pinCode}&file=${encodeURIComponent(fileName)}&station=kiosk-01&t=${Date.now()}`
                          : qrMode === "upi_autoprint"
                          ? `upi://pay?pa=epogpay@npci&pn=ePOG+Print&am=${totalAmount}&tr=${pinCode}&cu=INR`
                          : `https://wa.me/919876543210?text=PRINT%20JOB%20PIN%20${pinCode}`
                      }
                      size={150}
                    />
                  </div>

                  {/* 6-DIGIT BACKUP PIN */}
                  <div className="bg-[#0b102b] border border-[#1e2854] rounded-2xl p-2.5 flex items-center justify-between text-xs">
                    <div className="text-left">
                      <div className="text-[9px] font-mono font-bold text-gray-400 uppercase">Backup 6-Digit Counter PIN</div>
                      <div className="text-xl font-black font-mono text-cyan-300 tracking-wider">{pinCode}</div>
                    </div>

                    <button
                      onClick={handleCopyPin}
                      className="px-2.5 py-1.5 rounded-lg bg-[#141d48] text-cyan-300 text-xs font-bold border border-cyan-500/30 flex items-center gap-1 hover:bg-[#1a255c]"
                    >
                      <Copy size={12} />
                      <span>{copiedPin ? "Copied!" : "Copy PIN"}</span>
                    </button>
                  </div>
                </div>

                {/* REAL-TIME SCAN SENSOR STATUS */}
                <div className={`mt-3 p-3 rounded-2xl border text-xs font-mono transition-all ${
                  isKioskSensorDetected
                    ? "bg-emerald-500/15 border-emerald-400 text-emerald-300"
                    : "bg-[#0c1232] border-[#1e2a56] text-amber-300"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isKioskSensorDetected ? "bg-emerald-400" : "bg-amber-400 animate-ping"}`} />
                      <span className="font-bold">
                        {isKioskSensorDetected
                          ? "KIOSK #01 PAIRED • DISPATCHING TO DUPLEX TRAY"
                          : "WAITING FOR KIOSK OPTICAL SCANNER"}
                      </span>
                    </div>

                    {isKioskSensorDetected && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/30 text-white font-bold">
                        PRINTING
                      </span>
                    )}
                  </div>

                  {isKioskSensorDetected && (
                    <div className="mt-2 text-left text-[11px] text-gray-300 font-sans">
                      Document <b>{fileName}</b> ({totalPages} pages, {colorMode === "color" ? "Color" : "B/W"}, {paperSize}) is spooling on HP PageWide Pro 777z. Output ready in ~18 seconds!
                    </div>
                  )}

                  {soundboxAlerted && (
                    <div className="mt-1 flex items-center gap-1.5 text-emerald-300 text-[10.5px]">
                      <Volume2 size={13} className="animate-pulse" />
                      <span>Soundbox Alert: "₹{totalAmount} Received on ePOGpay. Printing Job #{pinCode}."</span>
                    </div>
                  )}
                </div>

                {/* SENSOR SIMULATION & ACTIONS */}
                <div className="mt-3 space-y-2">
                  <button
                    onClick={handleSimulateKioskScan}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Zap size={14} />
                    <span>⚡ Simulate Kiosk Optical Sensor Detection (Test Print)</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => {
                        alert(`ePOG Print Pass PDF Ticket downloaded for Job #${pinCode}`);
                      }}
                      className="py-2 px-3 rounded-xl bg-[#11183c] hover:bg-[#1a255c] border border-[#232d5c] text-cyan-300 font-bold flex items-center justify-center gap-1.5"
                    >
                      <Download size={13} />
                      <span>Download QR Ticket</span>
                    </button>

                    <button
                      onClick={() => {
                        setStep(1);
                        setIsKioskSensorDetected(false);
                        setSoundboxAlerted(false);
                      }}
                      className="py-2 px-3 rounded-xl bg-[#11183c] hover:bg-[#1a255c] border border-[#232d5c] text-gray-300 hover:text-white font-bold flex items-center justify-center gap-1.5"
                    >
                      <Printer size={13} />
                      <span>Print Another Doc</span>
                    </button>
                  </div>
                </div>

                {/* PRIVACY SHREDDING NOTICE */}
                <div className="mt-3 p-2 rounded-xl bg-[#080d24] border border-[#1a244d] text-[10px] text-gray-400 flex items-center justify-center gap-1.5 font-mono">
                  <Lock size={11} className="text-cyan-400" />
                  <span>100% Zero-Trace DoD 5220.22-M memory shredding upon printing completion</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* QUICK ACCESS MODULE RIBBON */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <button
            onClick={onOpenKidzStudio}
            className="p-3 rounded-2xl bg-[#0b102b] border border-[#232d5c] hover:border-pink-400 text-left transition-all group"
          >
            <div className="text-pink-400 font-bold text-xs flex items-center justify-between mb-1">
              <span>ePOGkidz Studio</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-[10.5px] text-gray-400">Tracing, Math & Word Search</div>
          </button>

          <button
            onClick={onOpenKioskMap}
            className="p-3 rounded-2xl bg-[#0b102b] border border-[#232d5c] hover:border-cyan-400 text-left transition-all group"
          >
            <div className="text-cyan-300 font-bold text-xs flex items-center justify-between mb-1">
              <span>Find Nearby Kiosk</span>
              <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-[10.5px] text-gray-400">40+ Store pickup hubs</div>
          </button>

          <div className="p-3 rounded-2xl bg-[#0b102b] border border-[#232d5c] text-left">
            <div className="text-emerald-300 font-bold text-xs mb-1">DoD Zero-Trace</div>
            <div className="text-[10.5px] text-gray-400">7-pass memory shredder</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#0b102b] border border-[#232d5c] text-left">
            <div className="text-amber-300 font-bold text-xs mb-1">Instant Spooling</div>
            <div className="text-[10.5px] text-gray-400">&lt;30s counter release</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
