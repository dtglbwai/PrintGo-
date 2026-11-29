import React, { useState, useRef } from "react";
import {
  Sparkles, CheckCircle2, AlertTriangle, RefreshCw, Upload, Eye,
  Sliders, SlidersHorizontal, Check, X, ShieldCheck, Zap, Printer,
  FileText, Camera, Send, Layers, Sun, Contrast, Type, Palette, Lock
} from "lucide-react";
import confetti from "canvas-confetti";

export interface AIAnalysisIssue {
  type: "spot_defect" | "low_contrast" | "font_size" | "color_mismatch" | "alignment" | "paper_size";
  severity: "high" | "medium" | "low";
  description: string;
  recommendedFix: string;
}

export interface AIAdjustments {
  recommendedPaperSize: "A4" | "A3" | "Legal" | "PVC ID Card";
  brightnessAdjustment: number; // -50 to +50
  contrastAdjustment: number;   // -50 to +50
  fontFamily: string;
  fontSizePt: number;
  colorCombination: string;
  spotRemovalActive: boolean;
}

export interface AIAnalysisResult {
  detectedFormat: string;
  qualityScore: number;
  issuesFound: AIAnalysisIssue[];
  adjustments: AIAdjustments;
  printApprovalOutcome: "APPROVED_AUTOMATIC" | "APPROVED_WITH_AI_ADJUSTMENTS" | "NEEDS_MANUAL_REVIEW";
  approvalSummary: string;
}

export interface AgenticAIDocumentInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSpoolApprovedJob?: (job: any) => void;
}

export const AgenticAIDocumentInspectorModal: React.FC<AgenticAIDocumentInspectorModalProps> = ({
  isOpen,
  onClose,
  onSpoolApprovedJob,
}) => {
  const [fileDataUrl, setFileDataUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("Scanned_Aadhaar_Document.jpg");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);

  // User interactive adjustments state (synced with AI defaults)
  const [userPaperSize, setUserPaperSize] = useState<"A4" | "A3" | "Legal" | "PVC ID Card">("A4");
  const [userBrightness, setUserBrightness] = useState<number>(12);
  const [userContrast, setUserContrast] = useState<number>(20);
  const [userSpotRemoval, setUserSpotRemoval] = useState<boolean>(true);
  const [userFontFamily, setUserFontFamily] = useState<string>("Inter / Space Grotesk");
  const [userFontSizePt, setUserFontSizePt] = useState<number>(11);
  const [userColorCombo, setUserColorCombo] = useState<string>("Monochromatic High Contrast");

  const [activeTab, setActiveTab] = useState<"before_after" | "adjustments" | "approval">("before_after");

  if (!isOpen) return null;

  // Handle image/file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = () => {
        const resultStr = reader.result as string;
        setFileDataUrl(resultStr);
        runAgenticAIInspection(resultStr, file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  // Run Agentic AI Inspection via server endpoint
  const runAgenticAIInspection = async (imageDataUrl?: string, docName?: string) => {
    setAnalyzing(true);
    try {
      const response = await fetch("/api/gemini/analyze-document", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentName: docName || fileName,
          documentType: "Image / PDF Scan",
          imageBase64: imageDataUrl || fileDataUrl,
          customNotes: "Detect spots, contrast flaws, paper size, and font readability",
        }),
      });

      const data = await response.json();
      if (data.success && data.analysis) {
        const res: AIAnalysisResult = data.analysis;
        setAnalysisResult(res);
        if (res.adjustments) {
          setUserPaperSize(res.adjustments.recommendedPaperSize || "A4");
          setUserBrightness(res.adjustments.brightnessAdjustment || 10);
          setUserContrast(res.adjustments.contrastAdjustment || 15);
          setUserSpotRemoval(res.adjustments.spotRemovalActive !== false);
          setUserFontFamily(res.adjustments.fontFamily || "Inter");
          setUserFontSizePt(res.adjustments.fontSizePt || 11);
          setUserColorCombo(res.adjustments.colorCombination || "Monochromatic High Contrast");
        }
      }
    } catch (err) {
      console.error("Agentic AI inspection call failed:", err);
    } finally {
      setAnalyzing(false);
    }
  };

  // Handle final approval & spooling
  const handleConfirmApprovalAndSpool = () => {
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });

    if (onSpoolApprovedJob) {
      onSpoolApprovedJob({
        id: `AI-PRP-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "Agentic AI Inspector",
        file: `[AI_OPTIMIZED]_${fileName}`,
        pages: 1,
        copies: 1,
        color: userColorCombo.includes("Color") ? "Color" : "B/W",
        type: `${userPaperSize} (Brightness +${userBrightness}%, Contrast +${userContrast}%)`,
        status: "Printing",
        time: "Just now",
        isKyc: false,
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div className="bg-[#0b102b] border border-[#232d5c] rounded-3xl max-w-5xl w-full p-5 sm:p-6 shadow-2xl space-y-5 max-h-[92vh] overflow-y-auto text-slate-100">
        {/* HEADER */}
        <div className="flex items-center justify-between pb-3 border-b border-[#1c2654]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-cyan-500/20">
              <Sparkles size={22} className="animate-spin" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                  ePOG Agentic AI Document Quality Inspector & Prepress Optimizer
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  GEMINI-3.8-FLASH AGENT
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Detect spots/smudges, auto-adjust contrast/brightness, align fonts & paper sizes, and confirm print approval.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#141d45] hover:bg-[#1f2c68] text-gray-400 hover:text-white flex items-center justify-center"
          >
            <X size={16} />
          </button>
        </div>

        {/* UPLOAD & AGENTIC SCAN TRIGGER BAR */}
        <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <label className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-2 cursor-pointer shadow-md hover:brightness-110 transition-all">
              <Upload size={15} />
              <span>Upload Document / Scan</span>
              <input type="file" onChange={handleFileChange} className="hidden" accept="image/*,.pdf" />
            </label>

            <span className="text-xs text-gray-300 font-mono truncate max-w-xs">{fileName}</span>
          </div>

          <button
            onClick={() => runAgenticAIInspection()}
            disabled={analyzing}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#182352] hover:bg-[#202e6e] text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RefreshCw size={14} className={analyzing ? "animate-spin text-cyan-400" : ""} />
            <span>{analyzing ? "Scanning Document with Gemini AI..." : "Re-Scan & Inspect Document"}</span>
          </button>
        </div>

        {/* SCANNING RADAR ANIMATION IF ANALYZING */}
        {analyzing && (
          <div className="p-8 rounded-2xl bg-cyan-500/5 border border-cyan-400/30 text-center space-y-3 animate-pulse">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center mx-auto">
              <Sparkles size={24} className="animate-spin" />
            </div>
            <div className="text-sm font-bold text-cyan-300 font-mono">
              AGENTIC AI IS SCANNING MARGINS, SPOTS, FONT SIZES & CONTRAST...
            </div>
            <div className="text-xs text-gray-400">
              Running Gemini Vision Prepress Inspector over doc raster buffer...
            </div>
          </div>
        )}

        {/* RESULTS INTERFACE */}
        {analysisResult && !analyzing && (
          <div className="space-y-5">
            {/* QUALITY SCORE & APPROVAL OUTCOME HEADER */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Quality Score Meter */}
              <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-black text-xl font-mono border border-cyan-500/40">
                  {analysisResult.qualityScore}%
                </div>
                <div>
                  <div className="text-[10.5px] text-gray-400 font-mono font-bold">QUALITY RATING</div>
                  <div className="text-xs font-bold text-white">
                    {analysisResult.qualityScore >= 90 ? "🟢 Excellent Clarity" : "🟡 Minor Defect Detected"}
                  </div>
                </div>
              </div>

              {/* Detected Format */}
              <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold">
                  <FileText size={22} />
                </div>
                <div>
                  <div className="text-[10.5px] text-gray-400 font-mono font-bold">DETECTED FORMAT</div>
                  <div className="text-xs font-bold text-white">{analysisResult.detectedFormat}</div>
                </div>
              </div>

              {/* Approval Outcome */}
              <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                  analysisResult.printApprovalOutcome === "APPROVED_AUTOMATIC"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-blue-500/20 text-cyan-300 border border-cyan-500/40"
                }`}>
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div className="text-[10.5px] text-gray-400 font-mono font-bold">APPROVAL STATUS</div>
                  <div className="text-xs font-bold text-cyan-300">
                    {analysisResult.printApprovalOutcome.replace(/_/g, " ")}
                  </div>
                </div>
              </div>
            </div>

            {/* TAB SELECTION */}
            <div className="flex bg-[#11193d] p-1 rounded-xl border border-[#232d5c] text-xs max-w-md">
              <button
                onClick={() => setActiveTab("before_after")}
                className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${activeTab === "before_after" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
              >
                Before vs After
              </button>
              <button
                onClick={() => setActiveTab("adjustments")}
                className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${activeTab === "adjustments" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
              >
                AI Adjustments
              </button>
              <button
                onClick={() => setActiveTab("approval")}
                className={`flex-1 py-1.5 rounded-lg font-bold transition-all ${activeTab === "approval" ? "bg-cyan-400 text-black shadow" : "text-gray-400 hover:text-white"}`}
              >
                Approval & Spool
              </button>
            </div>

            {/* TAB 1: BEFORE VS AFTER COMPARISON */}
            {activeTab === "before_after" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Original Document / Image */}
                <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-300 border-b border-[#202c5c] pb-2">
                    <span className="text-rose-400">ORIGINAL SCAN (RAW)</span>
                    <span className="text-[10px] font-mono text-gray-400">Dust & Contrast Flaws</span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden bg-slate-200 p-2 min-h-[220px] flex items-center justify-center">
                    {fileDataUrl ? (
                      <img src={fileDataUrl} alt="Original Scan" className="max-h-48 object-contain rounded filter brightness-90 contrast-90" />
                    ) : (
                      <div className="text-slate-700 text-xs text-center font-mono">
                        <FileText size={36} className="mx-auto mb-1 text-slate-500" />
                        Original Document Preview
                      </div>
                    )}
                  </div>
                </div>

                {/* AI Enhanced Document */}
                <div className="bg-[#11193d] border border-cyan-500/40 rounded-2xl p-4 space-y-2 shadow-lg shadow-cyan-500/10">
                  <div className="flex items-center justify-between text-xs font-bold text-cyan-300 border-b border-[#202c5c] pb-2">
                    <span className="flex items-center gap-1">
                      <Sparkles size={14} /> AI OPTIMIZED PREPRESS
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">Spot Removal + Contrast Boosted</span>
                  </div>

                  <div className="relative rounded-xl overflow-hidden bg-white p-2 min-h-[220px] flex items-center justify-center">
                    {fileDataUrl ? (
                      <img
                        src={fileDataUrl}
                        alt="AI Optimized"
                        className="max-h-48 object-contain rounded"
                        style={{
                          filter: `brightness(${100 + userBrightness}%) contrast(${100 + userContrast}%)`,
                        }}
                      />
                    ) : (
                      <div className="text-slate-900 text-xs text-center font-mono font-bold">
                        <CheckCircle2 size={36} className="mx-auto mb-1 text-emerald-600" />
                        AI Enhanced Pure White Paper & High Contrast Text
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: AI ADJUSTMENTS & ISSUES FOUND */}
            {activeTab === "adjustments" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ISSUES DETECTED LIST */}
                <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 border-b border-[#202c5c] pb-2">
                    <AlertTriangle size={15} className="text-amber-400" />
                    <span>Quality Defects & Flaws Detected ({analysisResult.issuesFound.length})</span>
                  </div>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {analysisResult.issuesFound.map((iss, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-[#080d24] border border-[#1e2a56] text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-amber-300 uppercase text-[10.5px]">
                            {iss.type.replace(/_/g, " ")}
                          </span>
                          <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
                            {iss.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-300 text-[11px]">{iss.description}</p>
                        <div className="mt-1 text-[10.5px] font-mono text-cyan-300">
                          <b>Fix:</b> {iss.recommendedFix}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* MANUAL FINE-TUNING CONTROLS */}
                <div className="bg-[#11193d] border border-[#232d5c] rounded-2xl p-4 space-y-3">
                  <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 border-b border-[#202c5c] pb-2">
                    <SlidersHorizontal size={15} />
                    <span>Prepress Parameter Adjustments</span>
                  </div>

                  {/* Paper Size */}
                  <div>
                    <label className="text-[10.5px] font-bold text-gray-400 block mb-1">PAPER SIZE</label>
                    <select
                      value={userPaperSize}
                      onChange={(e) => setUserPaperSize(e.target.value as any)}
                      className="w-full bg-[#080d24] border border-[#232d5c] rounded-xl px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value="A4">A4 Standard (210 x 297 mm)</option>
                      <option value="A3">A3 Poster (297 x 420 mm)</option>
                      <option value="Legal">Legal Certificate (216 x 356 mm)</option>
                      <option value="PVC ID Card">CR80 PVC Smart ID (85.6 x 54 mm)</option>
                    </select>
                  </div>

                  {/* Brightness & Contrast Sliders */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="flex justify-between text-gray-400 text-[10.5px] font-bold mb-1">
                        <span>BRIGHTNESS</span>
                        <span className="text-cyan-300 font-mono">+{userBrightness}%</span>
                      </div>
                      <input
                        type="range"
                        min={-30}
                        max={50}
                        value={userBrightness}
                        onChange={(e) => setUserBrightness(Number(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-gray-400 text-[10.5px] font-bold mb-1">
                        <span>CONTRAST</span>
                        <span className="text-cyan-300 font-mono">+{userContrast}%</span>
                      </div>
                      <input
                        type="range"
                        min={-30}
                        max={50}
                        value={userContrast}
                        onChange={(e) => setUserContrast(Number(e.target.value))}
                        className="w-full accent-cyan-400"
                      />
                    </div>
                  </div>

                  {/* Font Family & Spot Removal Toggle */}
                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-gray-300 font-bold">Digital Spot & Smudge Removal</span>
                    <button
                      onClick={() => setUserSpotRemoval(!userSpotRemoval)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all ${
                        userSpotRemoval ? "bg-emerald-500/20 text-emerald-300 border-emerald-400" : "bg-[#080d24] text-gray-400 border-[#232d5c]"
                      }`}
                    >
                      {userSpotRemoval ? "🟢 Active" : "Disabled"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: APPROVAL SUMMARY & CONFIRM PRINT SPOOL */}
            <div className="bg-[#11193d] border border-cyan-500/40 rounded-2xl p-5 text-center space-y-4 shadow-xl">
              <div className="max-w-2xl mx-auto space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
                  <CheckCircle2 size={14} />
                  <span>AI Prepress Inspection Complete</span>
                </div>

                <p className="text-xs text-gray-200 leading-relaxed font-sans">
                  {analysisResult.approvalSummary}
                </p>

                <div className="p-2.5 rounded-xl bg-[#080d24] border border-[#1e2a56] text-[11px] font-mono text-cyan-300 flex items-center justify-center gap-2">
                  <ShieldCheck size={14} />
                  <span>Configured for {userPaperSize} • Brightness +{userBrightness}% • Contrast +{userContrast}% • Spot Removal {userSpotRemoval ? "ON" : "OFF"}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#141d45] hover:bg-[#1e2a60] text-gray-300 font-bold text-xs"
                >
                  Cancel
                </button>

                <button
                  onClick={handleConfirmApprovalAndSpool}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
                >
                  <Printer size={16} />
                  <span>Confirm Approval & Spool to Printer →</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgenticAIDocumentInspectorModal;
