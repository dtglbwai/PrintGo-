import React, { useState } from "react";
import {
  Upload, FileText, CheckCircle2, ShieldCheck, Zap, QrCode,
  Smartphone, Copy, Printer, Sliders, AlertCircle, RefreshCw,
  Lock, ArrowRight, Clock, Award, ShieldAlert, Sparkles, Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { VendoprintKiosk } from "./VendoprintKioskNetwork";

interface VendoprintCloudPrintStationProps {
  selectedKiosk: VendoprintKiosk;
  onSpoolJob?: (jobData: {
    id: string;
    productName: string;
    specs: string;
    qty: number;
    totalAmount: number;
    kioskName: string;
  }) => void;
  onLaunchKioskSimulator?: (pinCode: string, token: string, jobDetails: any) => void;
}

export const VendoprintCloudPrintStation: React.FC<VendoprintCloudPrintStationProps> = ({
  selectedKiosk,
  onSpoolJob,
  onLaunchKioskSimulator
}) => {
  // Uploaded file state
  const [fileName, setFileName] = useState("Research_Report_Q3_Final.pdf");
  const [fileSizeMb, setFileSizeMb] = useState(4.2);
  const [totalPages, setTotalPages] = useState(14);
  const [colorPagesCount, setColorPagesCount] = useState(4);
  const [bwPagesCount, setBwPagesCount] = useState(10);
  
  // Print settings
  const [printColorMode, setPrintColorMode] = useState<"auto" | "all_bw" | "all_color">("auto");
  const [duplexMode, setDuplexMode] = useState<"double" | "single">("double");
  const [paperStock, setPaperStock] = useState<"75gsm" | "100gsm" | "210gsm">("75gsm");
  const [copies, setCopies] = useState(1);
  const [orientation, setOrientation] = useState<"auto" | "portrait" | "landscape">("auto");
  const [pageRange, setPageRange] = useState("All Pages (1-14)");

  // Payment & Release state
  const [isProcessing, setIsProcessing] = useState(false);
  const [jobGenerated, setJobGenerated] = useState(false);
  const [releasePin, setReleasePin] = useState("849201");
  const [releaseToken, setReleaseToken] = useState("VP-BLR-84920");
  const [selectedBay, setSelectedBay] = useState(3);
  const [paymentMethod, setPaymentMethod] = useState<"upi_qr" | "wallet" | "rfid">("upi_qr");
  const [copiedPin, setCopiedPin] = useState(false);

  // Pricing formula
  const getPageRate = (isColor: boolean) => {
    let base = isColor ? 8 : 2; // B&W ₹2, Color ₹8
    if (paperStock === "100gsm") base += isColor ? 2 : 1;
    if (paperStock === "210gsm") base += isColor ? 6 : 4;
    if (duplexMode === "double") base = base * 0.9; // 10% eco discount on double sided
    return Math.round(base * 10) / 10;
  };

  const effectiveColorPages = printColorMode === "all_bw" ? 0 : printColorMode === "all_color" ? totalPages : colorPagesCount;
  const effectiveBwPages = totalPages - effectiveColorPages;

  const costColor = effectiveColorPages * getPageRate(true) * copies;
  const costBw = effectiveBwPages * getPageRate(false) * copies;
  const subtotal = costColor + costBw;
  const gst = Math.round(subtotal * 0.18 * 10) / 10;
  const totalAmount = Math.round((subtotal + gst) * 10) / 10;

  // Handle Mock Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setFileSizeMb(Math.round((file.size / (1024 * 1024)) * 10) / 10 || 1.8);
      // Simulate intelligent preflight page detection
      const generatedPages = Math.floor(Math.random() * 12) + 6;
      const genColor = Math.floor(generatedPages * 0.3);
      setTotalPages(generatedPages);
      setColorPagesCount(genColor);
      setBwPagesCount(generatedPages - genColor);
      setPageRange(`All Pages (1-${generatedPages})`);
    }
  };

  // Generate Cloud Print Job & Reserve Smart Slot
  const handleGeneratePrintJob = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const pin = Math.floor(100000 + Math.random() * 900000).toString();
      const token = `VP-BLR-${Math.floor(10000 + Math.random() * 90000)}`;
      const randomBay = Math.floor(Math.random() * 6) + 1;
      setReleasePin(pin);
      setReleaseToken(token);
      setSelectedBay(randomBay);
      setIsProcessing(false);
      setJobGenerated(true);

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      if (onSpoolJob) {
        onSpoolJob({
          id: token,
          productName: `Vendoprint 60s Kiosk Print: ${fileName}`,
          specs: `${totalPages} Pages (${effectiveBwPages} B&W, ${effectiveColorPages} Color), ${paperStock.toUpperCase()}, ${duplexMode.toUpperCase()}`,
          qty: copies,
          totalAmount: totalAmount,
          kioskName: selectedKiosk.name
        });
      }
    }, 1200);
  };

  const handleCopyPin = () => {
    navigator.clipboard.writeText(releasePin);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-[#0c132f] border border-cyan-500/30 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-bold mb-2">
            <Zap className="w-3.5 h-3.5" />
            VENDOPRINT CLOUD PRINT STATION • DISPATCH TO ROBOTIC KIOSK
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white">
            Instant Cloud Print &amp; Smart-Slot Dispenser
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Printing to: <span className="text-cyan-300 font-bold">{selectedKiosk.name}</span> ({selectedKiosk.landmark})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-[#070d24] border border-[#1d2d5d] text-right">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Ready Speed</div>
            <div className="text-sm font-extrabold text-emerald-400">&lt;60 Seconds Laser</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#070d24] border border-[#1d2d5d] text-right">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Kiosk Privacy</div>
            <div className="text-sm font-extrabold text-amber-300">Servo-Locked Slot</div>
          </div>
        </div>
      </div>

      {!jobGenerated ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7 Columns: File Preflight & Print Engine Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* File Upload Zone */}
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center justify-between">
                <span>1. Document Preflight &amp; Auto Page Analyzer</span>
                <span className="text-xs font-mono text-cyan-400">PDF • DOCX • PPTX • PNG</span>
              </h3>

              <div className="relative border-2 border-dashed border-cyan-500/40 hover:border-cyan-400 rounded-2xl p-6 text-center transition-all bg-[#090f28]/60 cursor-pointer group">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,.pptx,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <div className="flex flex-col items-center gap-2.5">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 group-hover:bg-cyan-500/30 text-cyan-300 flex items-center justify-center transition-all">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Drop document or tap to browse
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      Cloud scanner will detect total pages, color splits, and orientation
                    </div>
                  </div>
                </div>
              </div>

              {/* Detected Document Telemetry Card */}
              <div className="p-4 rounded-xl bg-[#060b1c] border border-[#1a2857] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-white line-clamp-1">{fileName}</div>
                    <div className="text-gray-400 text-[11px]">{fileSizeMb} MB • 256-bit AES Encrypted</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="px-2.5 py-1 rounded bg-gray-800/80 border border-gray-700 text-gray-200 font-mono text-center">
                    <span className="font-bold text-white">{totalPages}</span> Total Pages
                  </div>
                  <div className="px-2 py-1 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-mono text-center">
                    <span className="font-bold">{bwPagesCount}</span> B&amp;W
                  </div>
                  <div className="px-2 py-1 rounded bg-pink-950 border border-pink-800 text-pink-300 font-mono text-center">
                    <span className="font-bold">{colorPagesCount}</span> Color
                  </div>
                </div>
              </div>
            </div>

            {/* Print Parameters & Substrate Customization */}
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-5">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                2. Hardware Output Settings &amp; Substrates
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Color Mode */}
                <div>
                  <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Color Mode</label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#070d24] border border-[#1b2a59] text-xs">
                    <button
                      type="button"
                      onClick={() => setPrintColorMode("auto")}
                      className={`py-1.5 rounded-lg font-semibold transition-all ${
                        printColorMode === "auto" ? "bg-cyan-500 text-gray-950 shadow" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Smart Auto
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrintColorMode("all_bw")}
                      className={`py-1.5 rounded-lg font-semibold transition-all ${
                        printColorMode === "all_bw" ? "bg-cyan-500 text-gray-950 shadow" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Pure B&amp;W
                    </button>
                    <button
                      type="button"
                      onClick={() => setPrintColorMode("all_color")}
                      className={`py-1.5 rounded-lg font-semibold transition-all ${
                        printColorMode === "all_color" ? "bg-cyan-500 text-gray-950 shadow" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      All Color
                    </button>
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    {printColorMode === "auto" ? "Prints B&W pages at ₹2 and Color pages at ₹8" : printColorMode === "all_bw" ? "Forces all pages to ₹2/page monochrome" : "High-density color laser on all pages"}
                  </span>
                </div>

                {/* Duplex (Two-Sided) */}
                <div>
                  <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Sides / Duplex</label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#070d24] border border-[#1b2a59] text-xs">
                    <button
                      type="button"
                      onClick={() => setDuplexMode("double")}
                      className={`py-1.5 rounded-lg font-semibold transition-all ${
                        duplexMode === "double" ? "bg-emerald-500 text-gray-950 shadow" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Double Sided (10% Eco)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDuplexMode("single")}
                      className={`py-1.5 rounded-lg font-semibold transition-all ${
                        duplexMode === "single" ? "bg-cyan-500 text-gray-950 shadow" : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Single Sided
                    </button>
                  </div>
                  <span className="text-[10px] text-emerald-400 mt-1 block">
                    {duplexMode === "double" ? "Saves 50% paper, includes eco-rebate" : "Standard 1-sided printing"}
                  </span>
                </div>

                {/* Paper Substrate */}
                <div>
                  <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Paper Substrate (Loaded in Kiosk Trays)</label>
                  <select
                    value={paperStock}
                    onChange={e => setPaperStock(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#060b1c] border border-[#213264] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="75gsm">Tray 1: 75 GSM High-Brightness Bond (Standard)</option>
                    <option value="100gsm">Tray 2: 100 GSM Executive Ultra-White Bond (+₹1)</option>
                    <option value="210gsm">Tray 3: 210 GSM Heavy Gloss Card / Photo (+₹4)</option>
                  </select>
                </div>

                {/* Copies & Page Range */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Copies</label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={copies}
                      onChange={e => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full px-3 py-2 bg-[#060b1c] border border-[#213264] rounded-xl text-xs text-white text-center font-bold focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Orientation</label>
                    <select
                      value={orientation}
                      onChange={e => setOrientation(e.target.value as any)}
                      className="w-full px-3 py-2 bg-[#060b1c] border border-[#213264] rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="auto">Auto Orient</option>
                      <option value="portrait">Portrait</option>
                      <option value="landscape">Landscape</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Cashless Checkout & Instant Job Token Dispatch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl space-y-5">
              <h3 className="text-sm font-bold text-white flex items-center justify-between">
                <span>3. Instant Cashless Settlement</span>
                <span className="text-xs text-emerald-400 font-semibold">Zero Surcharge</span>
              </h3>

              {/* Price Breakdown */}
              <div className="p-4 rounded-xl bg-[#060c20] border border-[#1b2b5d] space-y-2 text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>B&amp;W Pages ({effectiveBwPages} × ₹{getPageRate(false)}):</span>
                  <span className="font-mono text-white">₹{costBw.toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Color Pages ({effectiveColorPages} × ₹{getPageRate(true)}):</span>
                  <span className="font-mono text-white">₹{costColor.toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Duplex &amp; Eco Paper Rebate:</span>
                  <span className="font-mono text-emerald-400">{duplexMode === "double" ? "-10% Applied" : "None"}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Number of Copies:</span>
                  <span className="font-mono text-white">{copies} set(s)</span>
                </div>
                <div className="flex justify-between text-gray-300 pt-2 border-t border-[#16234b]">
                  <span>GST (18% ITC Eligible):</span>
                  <span className="font-mono text-white">₹{gst.toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-white font-extrabold text-base pt-1">
                  <span>Total Payable:</span>
                  <span className="text-cyan-300 font-mono">₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="text-xs text-gray-400 font-semibold mb-2 block">Select Cashless Rail</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi_qr")}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === "upi_qr"
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                        : "bg-[#060b1c] border-[#1f2f63] text-gray-400 hover:text-white"
                    }`}
                  >
                    <QrCode className="w-5 h-5" />
                    <span className="font-bold">Dynamic UPI</span>
                    <span className="text-[10px] text-gray-400">GPay / PhonePe</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === "wallet"
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                        : "bg-[#060b1c] border-[#1f2f63] text-gray-400 hover:text-white"
                    }`}
                  >
                    <Zap className="w-5 h-5 text-amber-400" />
                    <span className="font-bold">Cloud Wallet</span>
                    <span className="text-[10px] text-emerald-400">Bal: ₹240.00</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("rfid")}
                    className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === "rfid"
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                        : "bg-[#060b1c] border-[#1f2f63] text-gray-400 hover:text-white"
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-purple-400" />
                    <span className="font-bold">Campus RFID</span>
                    <span className="text-[10px] text-gray-400">Tap at Kiosk</span>
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleGeneratePrintJob}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm shadow-xl shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Encrypting &amp; Reserving Smart Bay...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-white" />
                    Pay ₹{totalAmount.toFixed(2)} &amp; Generate Kiosk Token
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 text-[11px] text-gray-400 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Patented privacy: Auto-purged 120s after kiosk collection</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Print Job Generated & Smart Slot Reserved Modal/Card */
        <div className="p-8 rounded-3xl bg-gradient-to-b from-[#0d1a3f] to-[#070e24] border-2 border-cyan-400 shadow-2xl max-w-3xl mx-auto space-y-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              JOB SPOOLED TO KIOSK • READY IN &lt;60 SECONDS
            </span>
            <h2 className="text-2xl font-black text-white">Your Smart Slot is Reserved</h2>
            <p className="text-xs text-gray-300 max-w-md mx-auto mt-1">
              Visit <span className="text-cyan-300 font-bold">{selectedKiosk.name}</span>, scan this QR code or enter your 6-digit release PIN on the kiosk touchscreen.
            </p>
          </div>

          {/* QR Code and PIN display */}
          <div className="p-6 rounded-2xl bg-[#040816] border border-[#1b2b5d] max-w-md mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs pb-3 border-b border-[#15234d]">
              <span className="text-gray-400">Reserved Smart Bay:</span>
              <span className="font-extrabold text-amber-400 px-2 py-0.5 rounded bg-amber-950 border border-amber-800">
                LOCKED BAY #{selectedBay}
              </span>
            </div>

            {/* Simulated Dynamic Release QR Code */}
            <div className="bg-white p-4 rounded-xl inline-block shadow-lg mx-auto">
              <div className="w-40 h-40 bg-gray-900 rounded-lg flex flex-col items-center justify-center text-white p-2 relative overflow-hidden">
                <QrCode className="w-28 h-28 text-white" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 mt-1">
                  {releaseToken}
                </span>
              </div>
            </div>

            {/* PIN Code Box */}
            <div>
              <div className="text-[11px] text-gray-400 uppercase font-semibold mb-1">
                Touchscreen 6-Digit Release PIN
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="font-mono text-3xl font-black text-cyan-300 tracking-[0.25em] bg-[#0c1638] px-5 py-2 rounded-xl border border-cyan-500/50">
                  {releasePin}
                </div>
                <button
                  onClick={handleCopyPin}
                  className="p-2.5 rounded-xl bg-[#13224d] hover:bg-[#1a2f6b] text-cyan-300 border border-cyan-500/30 transition-colors"
                  title="Copy PIN"
                >
                  {copiedPin ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5 pt-2">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Token expires in <span className="text-white font-bold">03:59:45</span> (auto-purged if unclaimed)</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {onLaunchKioskSimulator && (
              <button
                onClick={() => onLaunchKioskSimulator(releasePin, releaseToken, {
                  fileName,
                  totalPages,
                  totalAmount,
                  selectedBay,
                  kioskName: selectedKiosk.name
                })}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <Smartphone className="w-4 h-4" />
                Launch Live Kiosk Touchscreen Simulator
              </button>
            )}
            <button
              onClick={() => setJobGenerated(false)}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#0f1b3d] hover:bg-[#162757] border border-[#233872] text-gray-300 text-sm font-semibold transition-colors"
            >
              Print Another Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
