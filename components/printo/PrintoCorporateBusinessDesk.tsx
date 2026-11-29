import React, { useState } from "react";
import {
  Building2, ShieldCheck, FileText, CheckCircle2, CreditCard,
  Download, Upload, Sparkles, Users, Award, ExternalLink,
  Zap, Copy, ArrowRight, Printer, AlertTriangle, Check
} from "lucide-react";
import confetti from "canvas-confetti";

export interface PrintoCorporateBusinessDeskProps {
  selectedStoreName?: string;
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
}

export function PrintoCorporateBusinessDesk({
  selectedStoreName = "Printo Koramangala Hub",
  onSpoolJob
}: PrintoCorporateBusinessDeskProps) {
  const [activeTab, setActiveTab] = useState<"brand_vault" | "gst_invoicing" | "po_credit" | "quote_generator">("brand_vault");

  // Corporate Brand Asset Vault State
  const [companyName, setCompanyName] = useState<string>("Swiggy Technologies Pvt Ltd");
  const [corporateGstin, setCorporateGstin] = useState<string>("29AAGCS4120N1ZW");
  const [primaryBrandColor, setPrimaryBrandColor] = useState<string>("#fc8019");
  const [secondaryBrandColor, setSecondaryBrandColor] = useState<string>("#020617");
  const [brandFont, setBrandFont] = useState<string>("Proxima Nova / Montserrat (Clean Sans)");
  const [brandAssetsLocked, setBrandAssetsLocked] = useState<boolean>(true);

  // Credit PO State
  const [creditLimitApproved, setCreditLimitApproved] = useState<number>(500000);
  const [creditAvailable, setCreditAvailable] = useState<number>(342000);
  const [poNumber, setPoNumber] = useState<string>("PO-SWIG-2026-0881");
  const [poAmount, setPoAmount] = useState<number>(85000);
  const [poSubmitted, setPoSubmitted] = useState<boolean>(false);

  // Bulk Quote State
  const [quoteProduct, setQuoteProduct] = useState<string>("Welcome Kits + Visiting Cards + Lanyards");
  const [quoteQty, setQuoteQty] = useState<number>(250);
  const [quoteTurnaround, setQuoteTurnaround] = useState<string>("Express 48-Hour In-Store Batch");
  const [quoteDiscount, setQuoteDiscount] = useState<number>(28);

  const rawQuoteAmount = 145000;
  const itcSaving = Math.round(rawQuoteAmount * 0.18);
  const netEffectiveCost = rawQuoteAmount - itcSaving;

  const handleApplyPo = () => {
    setPoSubmitted(true);
    confetti({ particleCount: 30, spread: 60 });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c132f] via-[#09102b] to-[#060a1d] border border-[#202e64] shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>Printo for Business • Enterprise Print & Gifting Procurement</span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              Corporate Brand Asset Vault & Procurement Desk
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl mt-1">
              End-to-end printing solutions for 500+ enterprises, unicorn startups, and universities across India.
              Brand guideline asset enforcement, centralized multi-store GST invoicing with 100% ITC recovery, and Net-30 PO credit lines.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#091230] border border-cyan-500/40 text-xs space-y-1">
            <div className="text-gray-400 font-mono text-[10px]">ENTERPRISE ACCOUNT TIER:</div>
            <div className="font-black text-emerald-400 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Platinum Corporate Trade Partner</span>
            </div>
            <div className="text-[11px] text-gray-300">Dedicated RM: Ananya S. (+91 80 4646 6699)</div>
          </div>
        </div>

        {/* Sub-Nav Pills */}
        <div className="mt-5 pt-4 border-t border-[#1b2756] flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "brand_vault", label: "1. Brand Asset Vault", icon: ShieldCheck },
            { id: "gst_invoicing", label: "2. GST Tax & ITC Reconciliation", icon: FileText },
            { id: "po_credit", label: "3. Purchase Order & Net-30 Credit", icon: CreditCard },
            { id: "quote_generator", label: "4. Instant Corporate Quote PDF", icon: Download }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  isActive
                    ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20"
                    : "bg-[#0c1438] text-gray-300 hover:text-white border border-[#1e2a5a]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. BRAND ASSET VAULT */}
      {activeTab === "brand_vault" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4 text-xs">
              <div className="font-bold text-white text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Brand Identity Safeguards (Auto-Applied to All Store Orders)</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-gray-400 mb-1 font-semibold">Corporate Legal Entity Name:</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-white font-bold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Primary Pantone / Hex Color:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={primaryBrandColor}
                        onChange={e => setPrimaryBrandColor(e.target.value)}
                        className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={primaryBrandColor}
                        onChange={e => setPrimaryBrandColor(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-[#070b1c] border border-[#22336d] text-white font-mono text-xs uppercase"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1 font-semibold">Secondary Accent Color:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={secondaryBrandColor}
                        onChange={e => setSecondaryBrandColor(e.target.value)}
                        className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-0"
                      />
                      <input
                        type="text"
                        value={secondaryBrandColor}
                        onChange={e => setSecondaryBrandColor(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-xl bg-[#070b1c] border border-[#22336d] text-white font-mono text-xs uppercase"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 mb-1 font-semibold">Mandated Corporate Font Family:</label>
                  <input
                    type="text"
                    value={brandFont}
                    onChange={e => setBrandFont(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-cyan-300 font-semibold"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#070b1c] border border-emerald-500/30 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Brand Enforcement Protocol Active</span>
                  </div>
                  <div className="text-[11px] text-gray-400">
                    All branch orders at 40+ Printo stores automatically inherit these calibrated vector files and Pantone values.
                  </div>
                </div>
                <button
                  onClick={() => {
                    setBrandAssetsLocked(prev => !prev);
                    confetti({ particleCount: 20, spread: 45 });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
                >
                  {brandAssetsLocked ? "Locked" : "Unlocked"}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-[#0a0f26] border border-[#202d63] shadow-xl space-y-4">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase">
                BRAND ASSET VAULT STORAGE:
              </span>

              <div className="space-y-2 text-xs">
                {[
                  { file: "swiggy_master_logo_vector.svg", type: "Vector SVG", size: "48 KB", date: "Locked 2026" },
                  { file: "swiggy_brand_guidelines_v4.pdf", type: "PDF Manual", size: "8.4 MB", date: "Approved" },
                  { file: "pantone_coated_icc_profile.icc", type: "ICC Profile", size: "1.2 MB", date: "FOGRA39" },
                  { file: "proxima_nova_commercial_license.otf", type: "OpenType Font", size: "220 KB", date: "Embedded" }
                ].map((f, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#070b1a] border border-[#1b2652] flex items-center justify-between text-gray-300"
                  >
                    <div>
                      <div className="font-bold text-white text-[11px]">{f.file}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5">{f.type} • {f.size}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {f.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. GST TAX & ITC RECONCILIATION */}
      {activeTab === "gst_invoicing" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4 text-xs">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Input Tax Credit (ITC) Calculator</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Registered Corporate GSTIN:</label>
                <input
                  type="text"
                  value={corporateGstin}
                  onChange={e => setCorporateGstin(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-cyan-300 font-mono font-bold uppercase"
                />
              </div>

              <div className="p-4 rounded-xl bg-[#070b1a] border border-[#1b2652] space-y-2">
                <div className="flex justify-between text-gray-300">
                  <span>Gross Order Value (Printed Materials):</span>
                  <span className="font-mono font-bold text-white">₹{rawQuoteAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-amber-300 font-semibold">
                  <span>GST Component @ 18% (CGST 9% + SGST 9%):</span>
                  <span className="font-mono font-bold">₹{itcSaving.toLocaleString("en-IN")}</span>
                </div>
                <div className="pt-2 border-t border-[#172248] flex justify-between text-emerald-400 font-bold">
                  <span>Input Tax Credit (ITC) Claimable:</span>
                  <span className="font-mono text-sm">₹{itcSaving.toLocaleString("en-IN")} (100% Offset)</span>
                </div>
                <div className="flex justify-between text-gray-300 pt-1">
                  <span>Net Effective Cost to Company:</span>
                  <span className="font-mono font-bold text-cyan-300">₹{netEffectiveCost.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="text-[11px] text-gray-400 leading-relaxed">
                Printo issues automated B2B GST tax invoices synchronized directly with the GSTN portal for instant GSTR-2B reflection.
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0f26] border border-[#202d63] shadow-lg space-y-4 text-xs">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Multi-Store Centralized Billing</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Consolidate employee orders placed at any of Printo's 40+ outlets in Bengaluru, Chennai, Hyderabad, NCR, or Pune into a single monthly corporate invoice billable to your registered headquarters.
            </p>

            <div className="p-3.5 rounded-xl bg-[#070b1c] border border-[#1b2652] space-y-1 font-mono text-[11px]">
              <div className="text-gray-400">STATE GST MAPPING:</div>
              <div className="text-white">Karnataka (29) • Tamil Nadu (33) • Telangana (36) • Haryana (06) • Maharashtra (27)</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PURCHASE ORDER & NET-30 CREDIT */}
      {activeTab === "po_credit" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-lg space-y-4 text-xs">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-cyan-400" />
              <span>Net-30 Corporate Revolving Credit Line</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#070b1a] border border-[#1b2652]">
                <div className="text-[10px] text-gray-400 font-mono">SANCTIONED CREDIT:</div>
                <div className="text-lg font-black text-white font-mono mt-0.5">₹{creditLimitApproved.toLocaleString("en-IN")}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#070b1a] border border-[#1b2652]">
                <div className="text-[10px] text-gray-400 font-mono">AVAILABLE CREDIT:</div>
                <div className="text-lg font-black text-emerald-400 font-mono mt-0.5">₹{creditAvailable.toLocaleString("en-IN")}</div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-gray-400 mb-1 font-semibold">Internal Corporate PO Number:</label>
                <input
                  type="text"
                  value={poNumber}
                  onChange={e => setPoNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-white font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-semibold">PO Authorized Billing Amount:</label>
                <input
                  type="number"
                  value={poAmount}
                  onChange={e => setPoAmount(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl bg-[#070b1c] border border-[#22336d] text-emerald-400 font-mono font-bold"
                />
              </div>

              <button
                onClick={handleApplyPo}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black text-xs transition"
              >
                {poSubmitted ? "PO Submitted & Invoiced to Corporate Account" : "Submit Corporate PO for Instant Production Dispatch"}
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0f26] border border-[#202d63] shadow-lg space-y-4 text-xs">
            <span className="font-bold text-white text-sm">Corporate Terms & SLA Highlights:</span>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Zero advance deposit needed for pre-approved Net-30 enterprise accounts.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Priority queue routing directly onto production presses across Bangalore, Chennai, Hyderabad, Delhi NCR & Pune hubs.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Consolidated monthly statements with digital proof attachments.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. INSTANT CORPORATE QUOTE PDF */}
      {activeTab === "quote_generator" && (
        <div className="p-6 rounded-2xl bg-[#0c132f] border border-[#202d63] shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1b2652]">
            <div>
              <h3 className="text-base font-black text-white">Instant Formal Proforma Quotation</h3>
              <p className="text-xs text-gray-400">Download branded PDF estimate with GST breakdown for finance approval.</p>
            </div>

            <button
              onClick={() => {
                window.print();
                confetti({ particleCount: 30, spread: 50 });
              }}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs flex items-center gap-1.5 transition"
            >
              <Download className="w-4 h-4" />
              <span>Download Proforma Invoice PDF</span>
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white text-slate-900 font-sans shadow-inner space-y-4 text-xs">
            <div className="flex justify-between items-start border-b border-gray-300 pb-4">
              <div>
                <div className="text-lg font-black text-cyan-700 tracking-wider">PRINTO FOR BUSINESS</div>
                <div className="text-[10px] text-gray-600 font-mono">PRINTO CENTRUM SOLUTIONS PRIVATE LIMITED</div>
                <div className="text-[10px] text-gray-500">GSTIN: 29AABCP1892Q1ZT • HSN: 4911 / 7323 / 6109</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-sm">PROFORMA ESTIMATE</div>
                <div className="font-mono text-[10px] text-gray-600">REF: PRINTO-CORP-2026-9481</div>
                <div className="font-mono text-[10px] text-gray-500">DATE: {new Date().toLocaleDateString("en-IN")}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] font-bold text-gray-500 uppercase">BILLED TO:</div>
                <div className="font-bold text-xs">{companyName}</div>
                <div className="font-mono text-[10px] text-gray-600">GSTIN: {corporateGstin}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-gray-500 uppercase">STORE HUB PICKUP:</div>
                <div className="font-bold text-xs">{selectedStoreName}</div>
                <div className="text-[10px] text-emerald-700 font-bold">Zero Freight / Pickup Charge</div>
              </div>
            </div>

            <table className="w-full text-left border-collapse mt-2">
              <thead>
                <tr className="border-b-2 border-gray-300 text-[10.5px] uppercase text-gray-600">
                  <th className="py-2">Item Description</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2">Unit Rate</th>
                  <th className="py-2 text-right">Total (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-[11px]">
                <tr>
                  <td className="py-2.5 font-semibold">Custom Corporate Onboarding Welcome Hamper Kits (Laser Engraved Flask + Debossed Journal + Pen + Tee)</td>
                  <td className="py-2.5 font-mono">{quoteQty}</td>
                  <td className="py-2.5 font-mono">₹480.00</td>
                  <td className="py-2.5 text-right font-mono font-bold">₹{(quoteQty * 480).toLocaleString("en-IN")}</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold">Executive Visiting Cards (350 GSM Velvet Soft Touch + Raised Spot UV)</td>
                  <td className="py-2.5 font-mono">500</td>
                  <td className="py-2.5 font-mono">₹2.40</td>
                  <td className="py-2.5 text-right font-mono font-bold">₹1,200.00</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold">Custom Satin Lanyards with Magnetic PVC Cards</td>
                  <td className="py-2.5 font-mono">{quoteQty}</td>
                  <td className="py-2.5 font-mono">₹95.00</td>
                  <td className="py-2.5 text-right font-mono font-bold">₹{(quoteQty * 95).toLocaleString("en-IN")}</td>
                </tr>
              </tbody>
            </table>

            <div className="border-t-2 border-gray-300 pt-3 flex justify-between font-bold text-sm">
              <span>TOTAL ESTIMATED B2B AMOUNT (INCL. GST):</span>
              <span className="font-mono text-cyan-800">₹{(quoteQty * 575 + 1200).toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
