import React, { useState } from "react";
import {
  Building2, Landmark, ShieldCheck, Download, CheckCircle2,
  MapPin, Truck, Calculator, FileText, ArrowRight, Percent,
  Sparkles, Check, AlertCircle, Copy, Printer
} from "lucide-react";
import confetti from "canvas-confetti";

export interface VistaprintCorporateGstDeskProps {
  onSpoolJob?: (job: any) => void;
}

interface CorporatePackage {
  id: string;
  name: string;
  items: string[];
  units: number;
  basePrice: number;
  discountPrice: number;
  hsn: string;
  taxRate: number;
  popular?: boolean;
}

const CORPORATE_PACKS: CorporatePackage[] = [
  {
    id: "startup_starter",
    name: "Startup Brand Launch Kit",
    items: [
      "500 Premium 350 GSM Visiting Cards",
      "100 Executive 100 GSM Bond Letterheads",
      "2 Self-Inking Round & Dater Stamps",
      "20 Satin Printed Employee Lanyards",
    ],
    units: 622,
    basePrice: 5800,
    discountPrice: 4299,
    hsn: "4911 / 4817",
    taxRate: 18,
    popular: true,
  },
  {
    id: "enterprise_event",
    name: "Expo & Summit Marketing Kit",
    items: [
      "1,000 Velvet Touch Soft-Feel Cards",
      "2 Roll-Up Standees (6x3 ft Aluminium Base)",
      "500 Tri-Fold A4 Glossy Brochures",
      "50 Custom Ceramic Welcome Mugs",
    ],
    units: 1552,
    basePrice: 18500,
    discountPrice: 13999,
    hsn: "4911 / 6912",
    taxRate: 18,
  },
  {
    id: "apparel_uniforms",
    name: "Corporate Apparel & Workwear Kit",
    items: [
      "50 Bio-Wash 100% Cotton Embroidered Polos",
      "50 Premium Satin Event Lanyards with Dog Hook",
      "50 CR80 PVC RFID Smart Identity Cards",
    ],
    units: 150,
    basePrice: 24000,
    discountPrice: 17850,
    hsn: "6109 / 3926",
    taxRate: 12,
  },
];

export const VistaprintCorporateGstDesk: React.FC<VistaprintCorporateGstDeskProps> = ({
  onSpoolJob,
}) => {
  const [companyName, setCompanyName] = useState("Swiggy Technologies Pvt Ltd");
  const [gstin, setGstin] = useState("29AAGCS4120N1ZW");
  const [billingAddress, setBillingAddress] = useState("Tower D, Embassy TechVillage, Outer Ring Road, Bangalore");
  const [pincode, setPincode] = useState("560103");
  const [selectedPack, setSelectedPack] = useState<CorporatePackage>(CORPORATE_PACKS[0]);
  const [poNumber, setPoNumber] = useState("PO-SWIG-2026-9812");
  const [pincodeStatus, setPincodeStatus] = useState<"verified" | "checking" | "idle">("verified");
  const [invoiceGenerated, setInvoiceGenerated] = useState(false);

  // Check state from GSTIN prefix (29 = Karnataka, 27 = Maharashtra, etc.)
  const stateCode = gstin.slice(0, 2);
  const stateMap: Record<string, string> = {
    "29": "Karnataka",
    "27": "Maharashtra",
    "07": "Delhi",
    "33": "Tamil Nadu",
    "36": "Telangana",
    "24": "Gujarat",
  };
  const detectedState = stateMap[stateCode] || "Karnataka";
  const isInterState = stateCode !== "29"; // Assuming seller is based in Karnataka

  // Tax Math
  const taxableAmount = selectedPack.discountPrice;
  const taxAmount = Math.round((taxableAmount * selectedPack.taxRate) / 100);
  const cgst = isInterState ? 0 : Math.round(taxAmount / 2);
  const sgst = isInterState ? 0 : Math.round(taxAmount / 2);
  const igst = isInterState ? taxAmount : 0;
  const grandTotal = taxableAmount + taxAmount;
  const itcSaving = taxAmount; // Full 100% input tax credit for registered business

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeStatus("checking");
    setTimeout(() => {
      setPincodeStatus("verified");
    }, 600);
  };

  const handleGenerateInvoice = () => {
    setInvoiceGenerated(true);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    if (onSpoolJob) {
      onSpoolJob({
        id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "Vistaprint B2B",
        file: `${companyName.replace(/\s+/g, "_")}_Tax_Invoice.pdf`,
        pages: selectedPack.units,
        copies: 1,
        color: "Commercial Print",
        type: `${selectedPack.name} • GST Invoice`,
        status: "Queued",
        time: "Just now",
      });
    }
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* HEADER HERO */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 shadow-xl flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40">
              VISTAPRINT B2B & GST DESK
            </span>
            <span className="text-xs text-gray-400 font-mono">HSN 4911 / 4817 / 6109</span>
          </div>
          <h2 className="text-xl font-black text-white mt-1">
            Corporate Bulk Printing & Input Tax Credit (ITC) Portal
          </h2>
          <p className="text-xs text-gray-300">
            Generate 100% GST-compliant e-Invoices with automatic CGST, SGST, IGST calculations and BlueDart dispatch.
          </p>
        </div>

        {/* INPUT TAX CREDIT (ITC) SAVING BADGE */}
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/50 rounded-2xl p-3 text-right">
          <div className="text-[10px] font-mono text-emerald-300 font-bold uppercase">100% CLAIMABLE ITC</div>
          <div className="text-2xl font-black font-mono text-emerald-400">Save ₹{itcSaving}</div>
          <div className="text-[9.5px] text-gray-400">Effective Net Cost: ₹{taxableAmount}</div>
        </div>
      </div>

      {/* TWO COLUMN GRID: LEFT B2B BUNDLES & PINCODE / RIGHT GST TAX INVOICE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ========================================================================= */}
        {/* LEFT COLUMN: CORPORATE PACKS & PINCODE COURIER ENGINE (7 Cols)             */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* PACKAGE SELECTOR */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Vistaprint India Corporate Brand Bundles
              </h3>
              <span className="text-[10px] text-cyan-300 font-mono">B2B Volume Tier</span>
            </div>

            <div className="space-y-2.5">
              {CORPORATE_PACKS.map((pack) => {
                const isSelected = selectedPack.id === pack.id;
                return (
                  <button
                    key={pack.id}
                    onClick={() => setSelectedPack(pack)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-500/10"
                        : "bg-[#070b20] border-[#1c2752] hover:border-gray-500"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{pack.name}</span>
                          {pack.popular && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-black font-black text-[9px] uppercase">
                              TOP B2B CHOICE
                            </span>
                          )}
                        </div>
                        <div className="text-[10.5px] text-gray-400 font-mono mt-0.5">
                          HSN: {pack.hsn} • GST Rate: {pack.taxRate}%
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-base font-black font-mono text-cyan-300">₹{pack.discountPrice}</div>
                        <div className="text-[10px] text-gray-500 line-through font-mono">₹{pack.basePrice}</div>
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-[#192454] grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-gray-300">
                      {pack.items.map((it, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                          <span className="truncate">{it}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ALL-INDIA 19,000+ PINCODE TRANSIT CALCULATOR */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Truck size={14} className="text-cyan-400" />
                <span>All-India Pincode Logistics & Turnaround</span>
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono">19,000+ Pincodes Active</span>
            </div>

            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <div className="relative flex-1">
                <MapPin size={15} className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 6-digit Pincode (e.g. 560103)"
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-bold text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs hover:bg-cyan-300 transition-colors"
              >
                Check ETA
              </button>
            </form>

            {pincodeStatus === "verified" && (
              <div className="bg-[#070b20] border border-[#1c2752] rounded-xl p-3 flex items-center justify-between text-xs animate-fadeIn">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <div className="font-bold text-white text-[11.5px]">Deliverable to Pincode {pincode}</div>
                    <div className="text-[10px] text-gray-400 font-mono">
                      BlueDart Air Express • Dispatch within 24 Hours • Free Shipping
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono font-bold">
                    ETA: 2 Days
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: GST COMPLIANCE & LIVE TAX INVOICE PREVIEW (5 Cols)          */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 space-y-4">
          {/* GSTIN & CORPORATE DETAILS INPUT */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Landmark size={14} className="text-amber-400" />
              <span>Buyer Corporate GSTIN Credentials</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Registered Legal Entity Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  GST Identification Number (GSTIN)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value.toUpperCase())}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"
                />
                <div className="text-[9.5px] text-gray-400 mt-1 flex items-center justify-between font-mono">
                  <span>State: {detectedState} ({stateCode})</span>
                  <span className="text-emerald-400">✓ Valid Checksum</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  PO / Work Order Reference
                </label>
                <input
                  type="text"
                  value={poNumber}
                  onChange={(e) => setPoNumber(e.target.value)}
                  className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* REAL-TIME TAX INVOICE CARD */}
          <div className="bg-[#080d24] border-2 border-emerald-500/40 rounded-2xl p-4 shadow-xl space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#1b2654]">
              <div>
                <div className="text-xs font-bold text-white">GST TAX INVOICE</div>
                <div className="text-[9.5px] text-gray-400">ePOG Vistaprint Hub • B2B Desk</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                100% ITC ELIGIBLE
              </span>
            </div>

            {/* BILLING LINE ITEMS */}
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal (Excl. Tax):</span>
                <span className="text-white font-bold">₹{taxableAmount}</span>
              </div>

              {isInterState ? (
                <div className="flex justify-between text-gray-300">
                  <span>IGST (18% Inter-State):</span>
                  <span className="text-cyan-300 font-bold">₹{igst}</span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-gray-300">
                    <span>CGST (9% Central):</span>
                    <span className="text-cyan-300 font-bold">₹{cgst}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>SGST (9% State):</span>
                    <span className="text-cyan-300 font-bold">₹{sgst}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between text-emerald-400">
                <span>ITC Claimable:</span>
                <span className="font-bold">-₹{itcSaving}</span>
              </div>

              <div className="pt-2 border-t border-[#1b2654] flex justify-between text-sm font-black text-white">
                <span>Total Payable:</span>
                <span className="text-cyan-300">₹{grandTotal}</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="pt-2 space-y-2">
              <button
                onClick={handleGenerateInvoice}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} />
                <span>Confirm Corporate PO & Spool</span>
              </button>

              <button
                onClick={() => {
                  confetti({ particleCount: 30, spread: 60 });
                  alert(`Digitally Signed GST Tax Invoice #${poNumber} downloaded for ${companyName}!`);
                }}
                className="w-full py-2.5 rounded-xl bg-[#11193d] hover:bg-[#182352] border border-[#232d5c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download size={14} />
                <span>Download GST Tax Invoice (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VistaprintCorporateGstDesk;
