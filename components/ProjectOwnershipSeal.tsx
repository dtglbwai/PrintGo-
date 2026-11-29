import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Copy, CheckCircle2, Award, Mail, Fingerprint } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ProjectOwnershipSeal: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const ownershipCode = "SGSR14061977820DLVR";
  const ownerEmail = "dtglbw@gmail.com";

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(ownershipCode);
    setCopied(true);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* DISCREET BOTTOM-FIXED OR FOOTER OWNERSHIP WATERMARK BAR */}
      <div className="bg-[#050816] border-t border-[#1e2a58] py-3 px-4 text-center text-xs text-slate-400 font-mono relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-cyan-400 animate-pulse" />
            <span className="text-white font-bold">Encapsulated IP Protection & Ownership Seal</span>
            <span className="text-gray-500">•</span>
            <span className="text-cyan-300 font-semibold">{ownershipCode}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-gray-400 flex items-center gap-1">
              <Mail size={12} className="text-amber-400" />
              <span>{ownerEmail}</span>
            </span>
            <button
              onClick={() => setShowModal(true)}
              className="px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 font-bold text-[11px] transition-all flex items-center gap-1"
            >
              <Lock size={11} />
              <span>View Legal Rights</span>
            </button>
          </div>
        </div>
      </div>

      {/* DETAILED LEGAL OWNERSHIP & ENCAPSULATION MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="max-w-2xl w-full bg-[#0a0f2b] border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative text-slate-100 overflow-hidden">
            {/* AMBIENT GLOW */}
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between pb-4 border-b border-[#232d5c]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-400/40">
                  <Fingerprint size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">Cryptographic Ownership & IP Seal</h3>
                  <div className="text-xs text-cyan-300 font-mono">Protected Under International Copyright & IP Law</div>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-[#121a3d] hover:bg-[#1a2559] text-gray-400 hover:text-white flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="my-5 space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
              <div className="bg-[#0e163b] border border-[#232f62] rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                  <span>PROJECT OWNERSHIP CODE:</span>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 text-[11px]"
                  >
                    <Copy size={11} />
                    <span>{copied ? "Copied Code!" : "Copy Code"}</span>
                  </button>
                </div>
                <div className="text-xl font-black font-mono text-white tracking-wider bg-[#06091d] p-3 rounded-xl border border-cyan-500/30 text-center">
                  {ownershipCode}
                </div>
                <div className="text-[11px] font-mono text-gray-400 flex items-center justify-center gap-1.5 pt-1">
                  <Mail size={12} className="text-amber-400" />
                  <span>Registered Custodian Email: <b className="text-white">{ownerEmail}</b></span>
                </div>
              </div>

              <div className="space-y-3 font-normal text-gray-300">
                <h4 className="font-bold text-white uppercase tracking-wider text-xs">
                  Legal Encapsulation & Anti-Replication Notice
                </h4>
                <p>
                  All source code, software architecture, structural designs, core features, functional modules, tools, workflow techniques, system technology pipelines, user interface assets, and proprietary logic embedded within this application are strictly encapsulated under project ownership code <b className="text-cyan-300 font-mono">{ownershipCode}</b>.
                </p>
                <p>
                  No portion of this codebase, algorithms, data structures, UI layouts, or proprietary workflows may be copied, distributed, replicated, reverse-engineered, or resold in any form without explicit prior written authorization and licensing from the registered owner at <b className="text-cyan-300 font-mono">{ownerEmail}</b>.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#232d5c] flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <ShieldCheck size={14} />
                <span>Cryptographically Timestamped & Encapsulated</span>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 transition-all"
              >
                Understood & Acknowledged
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectOwnershipSeal;
