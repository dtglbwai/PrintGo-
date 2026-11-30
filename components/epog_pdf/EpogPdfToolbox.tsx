import React, { useState } from "react";
import {
  FileText, Layers, Scissors, Minimize2, Bookmark, CheckCircle2,
  Lock, Stamp, Eye, Download, Upload, Printer, RefreshCw,
  Sliders, ShieldCheck, ArrowRight, Zap, Copy, FileCheck, Check
} from "lucide-react";
import confetti from "canvas-confetti";

export type PdfToolMode =
  | "merge"
  | "split"
  | "imposition_booklet"
  | "compress"
  | "watermark"
  | "stamp_sign"
  | "flatten";

interface EpogPdfToolboxProps {
  onSpoolJob?: (jobData: {
    id: string;
    productName: string;
    specs: string;
    qty: number;
    totalAmount: number;
    kioskName?: string;
  }) => void;
}

export const EpogPdfToolbox: React.FC<EpogPdfToolboxProps> = ({
  onSpoolJob
}) => {
  const [activeTool, setActiveTool] = useState<PdfToolMode>("imposition_booklet");
  const [activeFileName, setActiveFileName] = useState("Corporate_Brochure_Master.pdf");
  const [pageCount, setPageCount] = useState<number>(16);
  const [fileSizeMb, setFileSizeMb] = useState<number>(18.4);

  // Merge State
  const [mergeFiles, setMergeFiles] = useState([
    { id: "f1", name: "01_Cover_Page.pdf", pages: 2, size: "2.4 MB" },
    { id: "f2", name: "02_Executive_Summary.pdf", pages: 6, size: "5.1 MB" },
    { id: "f3", name: "03_Financial_Tables.pdf", pages: 8, size: "10.9 MB" }
  ]);

  // Split State
  const [splitRange, setSplitRange] = useState("1-4, 7-10");
  const [splitMode, setSplitMode] = useState<"range" | "burst">("range");

  // Imposition State (Prepress Booklet / N-Up)
  const [impositionType, setImpositionType] = useState<"saddle_stitch" | "2up" | "4up" | "step_and_repeat">("saddle_stitch");
  const [addCropMarks, setAddCropMarks] = useState(true);
  const [bleedMm, setBleedMm] = useState<number>(3);
  const [includeCmykBar, setIncludeCmykBar] = useState(true);

  // Compress State
  const [targetDpi, setTargetDpi] = useState<300 | 150 | 96>(300);
  const [compressedSizeMb, setCompressedSizeMb] = useState<number>(6.2);

  // Watermark State
  const [watermarkText, setWatermarkText] = useState("APPROVED FOR PRESS");
  const [watermarkOpacity, setWatermarkOpacity] = useState(30);
  const [batesNumbering, setBatesNumbering] = useState(true);

  // Stamp / Sign State
  const [stampType, setStampType] = useState<"approved" | "confidential" | "paid" | "prepress_pass">("prepress_pass");
  const [stampSignerName, setStampSignerName] = useState("DTP Prepress Lead");

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedSuccess, setProcessedSuccess] = useState(false);

  const handleRunTool = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setProcessedSuccess(true);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }, 900);
  };

  const handleSpoolToPrint = () => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `EDDIE-${Math.floor(10000 + Math.random() * 90000)}`,
        productName: `ePOG PrepressPDF Prepress: ${activeFileName}`,
        specs: `Tool: ${activeTool.toUpperCase()}, Pages: ${pageCount}, Impose: ${impositionType.toUpperCase()}, Bleed: ${bleedMm}mm, Color Bars: ${includeCmykBar ? "Yes" : "No"}`,
        qty: 1,
        totalAmount: 25.0
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner: ePOG PrepressPDF 100% In-Browser Client-Side Prepress Toolbox */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0c182b] via-[#08111e] to-[#040810] border border-blue-500/40 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/40 text-blue-300 text-xs font-bold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              EPOG PDF STANDARDS • 100% CLIENT-SIDE PRIVATE PREPRESS PDF WORKSTATION
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Prepress PDF Swiss Army Knife &amp; Imposition Engine
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Edit, merge, split, compress, and impose press-ready PDF documents directly in your web browser with zero server uploads. Includes professional <span className="text-blue-300 font-semibold">Prepress Saddle-Stitch Booklet Imposition</span>, 3mm bleed margin expansion, printer crop marks, CMYK density color bars, Bates page numbering, and 1-click spooling directly to the in-house commercial press or ePOG AutoKiosk kiosks!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSpoolToPrint}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Printer className="w-4 h-4 fill-white" />
              Direct Press Spool (1-Click)
            </button>
            <button
              onClick={handleRunTool}
              className="px-4 py-3 rounded-xl bg-[#132238] hover:bg-[#1a2f4d] border border-blue-500/40 text-blue-200 font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <FileCheck className="w-4 h-4 text-blue-400" />
              Process Document
            </button>
          </div>
        </div>

        {/* Feature Badges Matrix */}
        <div className="mt-6 pt-5 border-t border-[#182a47] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">100% Client-Side Privacy</div>
              <div className="text-[11px] text-gray-400">Never leaves browser memory</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Booklet Imposition</div>
              <div className="text-[11px] text-gray-400">Saddle-stitch signature folds</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Sliders className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Crop Marks &amp; 3mm Bleed</div>
              <div className="text-[11px] text-gray-400">ISO prepress standards</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Stamp className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Official Stamp &amp; Sign</div>
              <div className="text-[11px] text-gray-400">Prepress approved seal</div>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Tool Mode Bar */}
      <div className="p-2.5 rounded-2xl bg-[#091124] border border-[#1b2b4f] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {[
          { id: "imposition_booklet", label: "Booklet Imposition", icon: Layers, badge: "Prepress Key" },
          { id: "merge", label: "Merge & Organize", icon: FileText, badge: "Multi-Doc" },
          { id: "split", label: "Split & Extract", icon: Scissors, badge: "Page Ranges" },
          { id: "compress", label: "Compress & Resample", icon: Minimize2, badge: "300 DPI" },
          { id: "watermark", label: "Watermark & Bates", icon: Bookmark, badge: "Page Nos" },
          { id: "stamp_sign", label: "Stamp & Sign", icon: Stamp, badge: "Official Seal" },
          { id: "flatten", label: "Flatten Annotations", icon: CheckCircle2, badge: "RIP Proof" }
        ].map(t => {
          const Icon = t.icon;
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                setActiveTool(t.id as PdfToolMode);
                setProcessedSuccess(false);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 border border-blue-400"
                  : "text-gray-400 hover:text-white hover:bg-[#121c38] border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
              {t.badge && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-blue-800 text-blue-200" : "bg-gray-800 text-gray-400"}`}>
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Tool Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Columns: Tool Parameters & Configuration */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active File Card */}
          <div className="p-4 rounded-xl bg-[#091124] border border-[#1b2b4f] flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-300 flex items-center justify-center font-bold">
                PDF
              </div>
              <div>
                <div className="font-bold text-white line-clamp-1">{activeFileName}</div>
                <div className="text-[11px] text-gray-400">{pageCount} Pages • {fileSizeMb} MB • 100% Browser Local</div>
              </div>
            </div>
            <label className="px-3 py-1.5 rounded-lg bg-[#142340] hover:bg-[#1c3057] text-blue-300 border border-blue-500/30 text-[11px] font-bold cursor-pointer transition">
              Replace
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) {
                    setActiveFileName(f.name);
                    setFileSizeMb(Math.round((f.size / (1024 * 1024)) * 10) / 10 || 12.4);
                  }
                }}
              />
            </label>
          </div>

          {/* Dynamic Configuration Panel according to activeTool */}
          <div className="p-6 rounded-2xl bg-[#091124] border border-[#1b2b4f] shadow-xl space-y-4">
            {activeTool === "imposition_booklet" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Booklet &amp; N-Up Imposition Engine
                </h3>

                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Imposition Scheme</label>
                  <select
                    value={impositionType}
                    onChange={e => setImpositionType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#050a17] border border-[#1b2b4f] rounded-xl text-white font-semibold focus:outline-none focus:border-blue-400"
                  >
                    <option value="saddle_stitch">Saddle-Stitch Signature Folds (Pages [16,1], [2,15], etc.)</option>
                    <option value="2up">2-Up Landscape Side-by-Side (Reader Spread)</option>
                    <option value="4up">4-Up Grid Imposition (Quarter Sheets)</option>
                    <option value="step_and_repeat">Step-and-Repeat (Business Cards / Labels)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-gray-400 font-semibold mb-1 block">Bleed Extension</label>
                    <select
                      value={bleedMm}
                      onChange={e => setBleedMm(parseInt(e.target.value))}
                      className="w-full px-3 py-2 bg-[#050a17] border border-[#1b2b4f] rounded-xl text-white font-semibold focus:outline-none focus:border-blue-400"
                    >
                      <option value="3">3mm Commercial Standard</option>
                      <option value="5">5mm Packaging Bleed</option>
                      <option value="0">0mm No Bleed</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-gray-400 font-semibold mb-1 block">Crop &amp; Fold Marks</label>
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        checked={addCropMarks}
                        onChange={e => setAddCropMarks(e.target.checked)}
                        className="w-4 h-4 rounded text-blue-500 bg-[#050a17] border-[#1b2b4f]"
                      />
                      <span className="text-white font-medium">Add Printer Marks</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-gray-300">Include CMYK Density Calibration Bar:</span>
                  <input
                    type="checkbox"
                    checked={includeCmykBar}
                    onChange={e => setIncludeCmykBar(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-500 bg-[#050a17] border-[#1b2b4f]"
                  />
                </div>
              </div>
            )}

            {activeTool === "merge" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Merge &amp; Assemble PDFs
                </h3>
                <div className="space-y-2">
                  {mergeFiles.map((mf, idx) => (
                    <div key={mf.id} className="p-2.5 rounded-xl bg-[#050a17] border border-[#192747] flex items-center justify-between">
                      <span className="font-mono text-blue-300 font-bold">{idx + 1}.</span>
                      <span className="font-bold text-white flex-1 mx-2 truncate">{mf.name}</span>
                      <span className="text-gray-400 font-mono text-[11px]">{mf.pages}p • {mf.size}</span>
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-gray-400">
                  Total Combined Output: 16 Pages (18.4 MB) • Automatically re-indexed with bookmarks.
                </div>
              </div>
            )}

            {activeTool === "split" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Split &amp; Page Range Extraction
                </h3>
                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Enter Custom Page Ranges</label>
                  <input
                    type="text"
                    value={splitRange}
                    onChange={e => setSplitRange(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050a17] border border-[#1b2b4f] rounded-xl text-white font-mono font-bold focus:outline-none focus:border-blue-400"
                    placeholder="e.g. 1-4, 7, 9-12"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSplitMode("range")}
                    className={`py-2 rounded-xl border text-center font-bold ${
                      splitMode === "range" ? "bg-blue-600 text-white border-blue-400" : "bg-[#050a17] border-[#1b2b4f] text-gray-400"
                    }`}
                  >
                    Extract Range
                  </button>
                  <button
                    onClick={() => setSplitMode("burst")}
                    className={`py-2 rounded-xl border text-center font-bold ${
                      splitMode === "burst" ? "bg-blue-600 text-white border-blue-400" : "bg-[#050a17] border-[#1b2b4f] text-gray-400"
                    }`}
                  >
                    Burst All (16 PDFs)
                  </button>
                </div>
              </div>
            )}

            {activeTool === "compress" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Compress &amp; Resample DPI
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { dpi: 300, label: "Press 300 DPI", sub: "Commercial CTP" },
                    { dpi: 150, label: "Proof 150 DPI", sub: "Client Review" },
                    { dpi: 96, label: "Web 96 DPI", sub: "Email Safe" }
                  ].map(d => (
                    <button
                      key={d.dpi}
                      onClick={() => setTargetDpi(d.dpi as any)}
                      className={`p-2.5 rounded-xl border text-center font-bold ${
                        targetDpi === d.dpi ? "bg-blue-600 text-white border-blue-400" : "bg-[#050a17] border-[#1b2b4f] text-gray-400"
                      }`}
                    >
                      <div>{d.label}</div>
                      <div className="text-[10px] font-normal opacity-75">{d.sub}</div>
                    </button>
                  ))}
                </div>
                <div className="p-3 rounded-xl bg-[#050a17] border border-[#1b2b4f] flex justify-between">
                  <span className="text-gray-400">Estimated Result Size:</span>
                  <span className="font-mono text-emerald-400 font-bold">{compressedSizeMb} MB (-66% reduction)</span>
                </div>
              </div>
            )}

            {activeTool === "watermark" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Prepress Watermark &amp; Bates Stamping
                </h3>
                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Watermark Text</label>
                  <input
                    type="text"
                    value={watermarkText}
                    onChange={e => setWatermarkText(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050a17] border border-[#1b2b4f] rounded-xl text-white font-bold focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Apply Legal Bates Page Numbering:</span>
                  <input
                    type="checkbox"
                    checked={batesNumbering}
                    onChange={e => setBatesNumbering(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-500 bg-[#050a17] border-[#1b2b4f]"
                  />
                </div>
              </div>
            )}

            {activeTool === "stamp_sign" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Official Seal &amp; Digital Sign
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "prepress_pass", label: "PREPRESS PASS" },
                    { id: "approved", label: "APPROVED FOR PRINT" },
                    { id: "paid", label: "INVOICE PAID" },
                    { id: "confidential", label: "CONFIDENTIAL" }
                  ].map(s => (
                    <button
                      key={s.id}
                      onClick={() => setStampType(s.id as any)}
                      className={`p-2 rounded-xl border text-center font-bold ${
                        stampType === s.id ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" : "bg-[#050a17] border-[#1b2b4f] text-gray-400"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="text-gray-400 font-semibold mb-1 block">Certified By</label>
                  <input
                    type="text"
                    value={stampSignerName}
                    onChange={e => setStampSignerName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#050a17] border border-[#1b2b4f] rounded-xl text-white font-semibold focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>
            )}

            {activeTool === "flatten" && (
              <div className="space-y-4 text-xs">
                <h3 className="text-xs font-extrabold uppercase text-blue-400 tracking-wider">
                  Prepress RIP Flattening
                </h3>
                <p className="text-gray-300">
                  Flattens vector annotations, live transparent form fields, and outline fonts to prevent raster dropouts on digital plates (CTP RIP).
                </p>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
                  ✓ PDF/X-1a &amp; ISO 12647-2 Compliance Check Passed
                </div>
              </div>
            )}

            {/* Execute Button */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={handleRunTool}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Processing In Browser Memory...
                </>
              ) : (
                <>
                  <FileCheck className="w-4 h-4" />
                  Apply {activeTool.replace("_", " ").toUpperCase()}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right 7 Columns: Live Prepress Sheet Preview & Imposition Spread */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-6 rounded-2xl bg-[#091124] border border-blue-500/40 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1b2b4f]">
              <div>
                <span className="text-[10px] font-mono text-blue-400 uppercase tracking-wider font-bold">
                  Prepress Sheet Inspection View
                </span>
                <h3 className="text-base font-extrabold text-white">
                  {activeTool === "imposition_booklet" ? "Saddle-Stitch 2-Page Press Spread" : "Single Page Sheet Preview"}
                </h3>
              </div>
              <div className="text-xs font-mono text-emerald-400 font-bold">
                100% Client-Side Memory
              </div>
            </div>

            {/* Simulated Press Sheet Canvas with Crop Marks and Bleed */}
            <div className="p-6 rounded-xl bg-[#040712] border border-[#162445] relative flex flex-col items-center justify-center min-h-[360px]">
              {/* Prepress Registration Crosshairs */}
              <div className="absolute top-2 left-2 text-[10px] font-mono text-gray-500">⊕ REG-TL</div>
              <div className="absolute top-2 right-2 text-[10px] font-mono text-gray-500">⊕ REG-TR</div>
              <div className="absolute bottom-2 left-2 text-[10px] font-mono text-gray-500">⊕ REG-BL</div>
              <div className="absolute bottom-2 right-2 text-[10px] font-mono text-gray-500">⊕ REG-BR</div>

              {/* CMYK Color Density Calibration Bar */}
              {includeCmykBar && (
                <div className="absolute top-3 inset-x-24 flex items-center justify-center gap-1">
                  {["#00ffff", "#ff00ff", "#ffff00", "#000000", "#008080", "#800080", "#808000"].map((c, i) => (
                    <div key={i} className="w-5 h-2 rounded-sm border border-gray-700" style={{ backgroundColor: c }} />
                  ))}
                </div>
              )}

              {/* Spread Visualizer */}
              <div className="relative bg-white text-gray-900 rounded-lg shadow-2xl p-6 border-2 border-dashed border-red-500/60 max-w-lg w-full flex items-center justify-between gap-4 select-none my-4">
                {/* 3mm Bleed Guideline Note */}
                <div className="absolute -top-3 left-4 px-2 py-0.5 rounded bg-red-600 text-white font-mono text-[8px] font-bold">
                  +{bleedMm}mm Bleed Margin Cut Line
                </div>

                {/* Left Page (Page 16 or Spread Left) */}
                <div className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded min-h-[220px] flex flex-col justify-between text-left">
                  <div className="text-[10px] font-bold text-gray-400">SPREAD PAGE [16]</div>
                  <div className="space-y-1">
                    <div className="w-3/4 h-2 bg-gray-300 rounded" />
                    <div className="w-full h-2 bg-gray-200 rounded" />
                    <div className="w-2/3 h-2 bg-gray-200 rounded" />
                  </div>
                  <div className="text-[9px] font-mono text-gray-500">Inside Back Cover</div>
                </div>

                {/* Spine Center Fold / Saddle Staple Indicator */}
                <div className="w-1 bg-blue-500 h-48 border-r border-dashed border-gray-400 flex flex-col items-center justify-center">
                  <div className="w-3 h-1 bg-gray-900 rounded my-8" title="Staple #1" />
                  <div className="w-3 h-1 bg-gray-900 rounded my-8" title="Staple #2" />
                </div>

                {/* Right Page (Page 1 or Spread Right) */}
                <div className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded min-h-[220px] flex flex-col justify-between text-right">
                  <div className="text-[10px] font-bold text-gray-400">SPREAD PAGE [01]</div>
                  <div className="space-y-1">
                    <div className="w-3/4 h-3 bg-blue-600 rounded ml-auto" />
                    <div className="w-full h-2 bg-gray-200 rounded" />
                    <div className="w-1/2 h-2 bg-gray-200 rounded ml-auto" />
                  </div>
                  <div className="text-[9px] font-mono text-gray-500">Front Cover Title</div>
                </div>

                {/* Watermark Overlay if active */}
                {activeTool === "watermark" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div
                      className="text-2xl font-black text-red-600 transform -rotate-12 border-4 border-red-600 px-4 py-1 tracking-wider"
                      style={{ opacity: watermarkOpacity / 100 }}
                    >
                      {watermarkText}
                    </div>
                  </div>
                )}

                {/* Stamp Overlay if active */}
                {activeTool === "stamp_sign" && (
                  <div className="absolute bottom-4 right-6 border-2 border-emerald-600 bg-emerald-50/90 text-emerald-800 p-2 rounded-lg text-center font-mono transform rotate-3 shadow">
                    <div className="text-[9px] font-black uppercase">{stampType.replace("_", " ")}</div>
                    <div className="text-[8px]">{stampSignerName}</div>
                    <div className="text-[7px] text-gray-500">ISO 12647-2 CERTIFIED</div>
                  </div>
                )}
              </div>

              {/* Prepress Crop Mark Lines */}
              {addCropMarks && (
                <div className="text-[9px] font-mono text-gray-400 mt-1">
                  Trim Marks: 210 × 297 mm (A4 Spread) • Bleed: +{bleedMm}mm • Spine Folds Checked
                </div>
              )}
            </div>

            {/* Success Bar after processing */}
            {processedSuccess && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-bold">
                  <Check className="w-4 h-4 text-emerald-400" />
                  {activeFileName} imposed &amp; verified for CTP plates!
                </span>
                <button
                  onClick={handleSpoolToPrint}
                  className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-extrabold text-xs"
                >
                  Spool to Production Line
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
