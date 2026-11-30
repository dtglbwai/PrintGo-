import React, { useState } from "react";
import {
  Sparkles, Check, CheckCircle2, UserCheck, MessageSquare,
  FileCheck, ArrowRight, Printer, AlertCircle, RefreshCw,
  Send, Eye, Download, ShieldCheck
} from "lucide-react";
import confetti from "canvas-confetti";

export interface EpogHubDesignAssistModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStoreName?: string;
  onApproveProof?: (proofDetails: { proofId: string; designerName: string; product: string }) => void;
}

export function EpogHubDesignAssistModal({
  isOpen,
  onClose,
  selectedStoreName = "ePOG Hub Koramangala Hub",
  onApproveProof
}: EpogHubDesignAssistModalProps) {
  const [step, setStep] = useState<"brief" | "designer_assigned" | "proof_review" | "approved">("proof_review");
  const [productType, setProductType] = useState<string>("Visiting Cards (Spot UV & Foil)");
  const [designInstructions, setDesignInstructions] = useState<string>(
    "Create a minimalist executive design. Dark navy background, golden logo, center aligned name with 3mm bleed."
  );
  const [activeProofView, setActiveProofView] = useState<"before_after" | "final_cmyk">("before_after");
  const [revisionNotes, setRevisionNotes] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<
    { sender: "designer" | "user"; text: string; time: string }[]
  >([
    {
      sender: "designer",
      text: "Namaste! I am Rajesh from the Koramangala Hub DTP desk. I have vectorized your logo, applied 300 DPI CMYK profiles, and set 3mm safety bleeds. Please inspect the live proof below.",
      time: "10:14 AM"
    }
  ]);
  const [newMsg, setNewMsg] = useState<string>("");

  if (!isOpen) return null;

  const handleSendMessage = () => {
    if (!newMsg.trim()) return;
    setChatMessages(prev => [
      ...prev,
      { sender: "user", text: newMsg.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }
    ]);
    setNewMsg("");
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          sender: "designer",
          text: "Understood! Adjusting alignment and updating color curves now.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }, 1200);
  };

  const handleApprove = () => {
    setStep("approved");
    confetti({ particleCount: 50, spread: 75 });
    if (onApproveProof) {
      onApproveProof({
        proofId: "PRF-8921",
        designerName: "Rajesh Sharma (Senior DTP Artist)",
        product: productType
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn">
      <div className="bg-[#0b102b] border border-cyan-500/40 rounded-3xl max-w-4xl w-full p-5 sm:p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#1c2654]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-black border border-amber-500/40">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-white">
                  Hire a ePOG Hub Designer • Express Design Assist (₹299)
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  30-MIN TURNAROUND
                </span>
              </div>
              <p className="text-xs text-gray-400">
                In-store DTP specialist paired directly with your job at <strong>{selectedStoreName}</strong>.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#141d45] hover:bg-[#1f2c68] text-gray-400 hover:text-white flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Assigned Designer Strip */}
        <div className="p-3 rounded-xl bg-[#070b1e] border border-[#1a2550] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 flex items-center justify-center font-bold">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white flex items-center gap-2">
                <span>Rajesh Sharma</span>
                <span className="text-[10px] text-emerald-400 font-mono">• Online at Hub Desk</span>
              </div>
              <div className="text-[11px] text-gray-400">
                Senior Prepress Specialist • 12 Yrs ePOG Hub Experience • Adobe Certified
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-cyan-300 font-bold">Proof ID: #PRF-8921</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              READY FOR REVIEW
            </span>
          </div>
        </div>

        {/* Proof Review Main Body */}
        {step !== "approved" ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Left 7 Columns: Interactive Proof Canvas */}
            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-gray-300 uppercase">
                  HIGH-RESOLUTION ARTWORK PROOF:
                </span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveProofView("before_after")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      activeProofView === "before_after" ? "bg-cyan-500 text-black" : "bg-[#101738] text-gray-400"
                    }`}
                  >
                    Before / After Split
                  </button>
                  <button
                    onClick={() => setActiveProofView("final_cmyk")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                      activeProofView === "final_cmyk" ? "bg-cyan-500 text-black" : "bg-[#101738] text-gray-400"
                    }`}
                  >
                    300 DPI CMYK Proof
                  </button>
                </div>
              </div>

              {/* Visual Proof Display */}
              <div className="p-4 rounded-2xl bg-[#060a1a] border border-[#1e2a56] shadow-inner flex flex-col items-center justify-center min-h-[260px]">
                {activeProofView === "before_after" ? (
                  <div className="grid grid-cols-2 gap-3 w-full">
                    {/* Before (Client Rough Sketch) */}
                    <div className="p-3 rounded-xl bg-gray-900 border border-red-500/30 text-center space-y-2">
                      <span className="text-[10px] font-mono text-red-400 font-bold">ORIGINAL UPLOAD (72 DPI)</span>
                      <div className="w-full h-36 rounded bg-slate-800 p-3 flex flex-col justify-center items-center text-gray-400 text-[10px] italic border border-dashed border-gray-600">
                        <div className="line-through">Low-res pixelated logo</div>
                        <div>No 3mm bleed margin</div>
                        <div className="text-red-400">RGB gamut clipping risk</div>
                      </div>
                      <span className="text-[9px] text-gray-500 font-mono">Unsuitable for CTP Offset</span>
                    </div>

                    {/* After (ePOG Hub Designer Fixed Proof) */}
                    <div className="p-3 rounded-xl bg-[#0b163d] border border-emerald-500/50 text-center space-y-2 shadow-lg">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">EPOG DTP PROOF (300 DPI)</span>
                      <div className="w-full h-36 rounded bg-[#09153a] p-3 flex flex-col justify-between items-center text-white text-xs border border-cyan-400/50 relative overflow-hidden">
                        {/* 3mm Safety Guide */}
                        <div className="absolute inset-1 border border-dashed border-cyan-400/40 pointer-events-none" />
                        <div className="text-[11px] font-black text-amber-300 font-serif">APEX TECHNOLOGIES</div>
                        <div className="text-[9px] text-cyan-200">Aditya Rao • Director</div>
                        <div className="text-[8px] font-mono opacity-75">+91 98200 12345 • info@apex.in</div>
                      </div>
                      <span className="text-[9px] text-emerald-300 font-mono">Vector SVG • CMYK FOGRA39 Calibrated</span>
                    </div>
                  </div>
                ) : (
                  /* 300 DPI Proof Canvas */
                  <div className="w-80 h-44 rounded-xl bg-[#09153a] border-2 border-cyan-400 p-4 shadow-2xl flex flex-col justify-between text-white relative">
                    <div className="absolute top-1 right-2 text-[9px] font-mono text-cyan-400">300 DPI • 3mm Bleed OK</div>
                    <div>
                      <div className="text-sm font-black text-amber-300 font-serif">APEX CAPITAL & TECH</div>
                      <div className="text-[10px] text-gray-300">Executive Visiting Card (Velvet Spot UV)</div>
                    </div>
                    <div className="text-[9px] font-mono text-gray-400 border-t border-white/10 pt-2 flex justify-between">
                      <span>Font Outlines: LOCKED</span>
                      <span>Color Profile: ISO Coated v2</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Preflight Checklist Badges */}
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  ✓ 3mm Bleed Added
                </div>
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  ✓ Vector Logo Rebuilt
                </div>
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  ✓ CMYK Gamut Verified
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Live Chat with In-Store DTP Artist & Approval */}
            <div className="md:col-span-5 space-y-3 flex flex-col justify-between">
              {/* Chat Thread */}
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-gray-300 uppercase flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LIVE CHAT WITH DESIGNER</span>
                </span>

                <div className="h-48 rounded-xl bg-[#070b1a] border border-[#1b2552] p-3 overflow-y-auto space-y-2 text-xs">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`p-2.5 rounded-xl max-w-[85%] text-[11px] leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-cyan-500 text-black font-semibold rounded-br-none"
                            : "bg-[#121c45] text-gray-200 border border-[#23316e] rounded-bl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] font-mono text-gray-500 mt-0.5">{msg.time}</span>
                    </div>
                  ))}
                </div>

                {/* Send chat input */}
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newMsg}
                    onChange={e => setNewMsg(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSendMessage()}
                    placeholder="Type adjustment instruction..."
                    className="flex-1 px-3 py-1.5 rounded-xl bg-[#070b1a] border border-[#22336d] text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-3 py-1.5 rounded-xl bg-cyan-500 text-black font-black text-xs hover:bg-cyan-400 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#18234e] space-y-2">
                <button
                  onClick={handleApprove}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>1-Click Approve Proof & Send to Digital Press</span>
                </button>

                <div className="text-center text-[10.5px] text-gray-400">
                  Fixed design assist fee: <strong className="text-white">₹299</strong> included in job ticket.
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Approved State Screen */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-black text-white">Artwork Proof Approved by Client!</h3>
            <p className="text-xs text-gray-300 max-w-md mx-auto leading-relaxed">
              Proof <strong>#PRF-8921</strong> has been locked and forwarded directly to the Canon imagePRESS C810 digital press RIP queue at <strong>{selectedStoreName}</strong>.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 text-black font-black text-xs hover:bg-cyan-400 transition"
              >
                Close & View On-Spot Queue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
