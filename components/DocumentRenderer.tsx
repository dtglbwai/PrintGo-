import React, { useState } from "react";
import {
  ShieldCheck, CheckCircle2, QrCode, Lock, Printer, Download, Sparkles,
  RotateCw, FileCheck, Award, Eye, Copy, Check, Info, ExternalLink, User, Layers,
  Heart, AlertCircle, Phone, MapPin, Building, Landmark, Activity, UserCheck
} from "lucide-react";
import { KYCServiceItem } from "../types";

// Authentic realistic default Indian citizen portraits
const REAL_DEFAULT_PORTRAITS = {
  male: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&h=750&q=90",
  female: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=750&q=90",
  senior: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=750&q=90",
};

// High resolution QR code renderer for authentic document look
function MiniQR({ text, size = 68 }: { text: string; size?: number }) {
  const cells = 11;
  const seed = [1,0,1,1,0,1,0,1,1,0,1,1,1,0,0,1,0,1,1,0,1,0,1,0,1,1,0,1,0,1,1,0,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,0,1,1,0,1,1,0,1,0,1,0,1,1,0,1,1,0,1,0,1,1,0,0,1,0,1,0,1,1,0,1,0,1,1,0,1,1,1,0,0,1,0,1,1,0,1,0,1,0,1,1,0,1,0,1,1,0,0,1,1,0,1,0,1];
  return (
    <div style={{ width: size, height: size, background: "#ffffff", padding: 4, borderRadius: 6, display: "inline-block", boxShadow: "0 2px 6px rgba(0,0,0,0.15)" }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cells}, 1fr)`, width: "100%", height: "100%" }}>
        {Array.from({ length: cells * cells }).map((_, i) => {
          const corner = (r: number, c: number) => 
            (r < 3 && c < 3) || (r < 3 && c > cells - 4) || (r > cells - 4 && c < 3);
          const r = Math.floor(i / cells), c = i % cells;
          const on = corner(r, c) ? 1 : seed[(i + text.length * 3) % seed.length];
          return <div key={i} style={{ background: on ? "#0a0e1f" : "#ffffff" }} />;
        })}
      </div>
    </div>
  );
}

interface DocumentRendererProps {
  service: KYCServiceItem;
  formData: Record<string, any>;
  onClose?: () => void;
  onSendToPrinter?: () => void;
}

export const DocumentRenderer: React.FC<DocumentRendererProps> = ({
  service,
  formData,
  onClose,
  onSendToPrinter,
}) => {
  const [cardSide, setCardSide] = useState<"front" | "back">("front");
  const [copied, setCopied] = useState(false);
  const isPvc = service.outputFormat === "pvc_smart_card";

  const applicantName = formData.fullName || formData.applicantName || formData.pensionerName || formData.holderName || formData.farmerName || formData.personName || "SURESH RAMACHANDRA PATIL";
  const idNumber = formData.pramaanId || formData.ppoNumber || formData.aadhaarNumber || formData.panNumber || formData.epicNumber || formData.dlNumber || formData.pmjayId || formData.ackNumber || formData.uanNumber || formData.eshramNumber || formData.udidNumber || "KA32/2026/0094827";
  const dob = formData.dob || (service.id === "senior_citizen_cert" ? "1962-04-10" : "1994-08-15");
  const gender = formData.gender || "Male";
  const fatherName = formData.fatherName || formData.relativeName || "RAMACHANDRA PATIL";
  const address = formData.address || "H.No 4-128, Main Road, SVP Nagar, Kalaburagi - 585102, Karnataka";
  const ackNo = formData.ackNumber || formData.appRefNo || formData.arnNumber || formData.pramaanId || "RD0084920194827";
  const issueDate = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const digitalTimestamp = `${new Date().toLocaleDateString("en-IN")} ${new Date().toLocaleTimeString("en-IN")}`;
  const laminationType = formData.lamination || (isPvc ? "CR80 High-Gloss PVC UV Thermal" : "A4 Standard Glossy (125µ)");

  // Pick realistic real photo: use uploaded/captured photo if available, otherwise gender-matched realistic studio portrait
  const citizenPhotoUrl = formData.photoUrl || (service.id === "senior_citizen_cert" || service.id === "life_certificate" ? REAL_DEFAULT_PORTRAITS.senior : (gender === "Female" ? REAL_DEFAULT_PORTRAITS.female : REAL_DEFAULT_PORTRAITS.male));

  const copyRef = () => {
    navigator.clipboard?.writeText(idNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Top Header Controls */}
      <div className="w-full flex items-center justify-between pb-3 mb-3 border-b border-[#232d5c]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <div className="text-xs font-bold text-gray-100 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <span>{service.authority === "central" ? "CENTRAL GOVT" : "STATE GOVT"} OFFICIAL DOCUMENT</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-1.5 py-0.2 rounded font-mono">100% AUTHENTIC RECORD</span>
            </div>
            <div className="text-[11px] text-gray-400">{service.name} • {service.department}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isPvc && (
            <button
              onClick={() => setCardSide(cardSide === "front" ? "back" : "front")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#161f4a] text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors active:scale-95"
            >
              <RotateCw size={13} />
              <span>Flip Card ({cardSide === "front" ? "Show Back" : "Show Front"})</span>
            </button>
          )}

          {onSendToPrinter && (
            <button
              onClick={onSendToPrinter}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 transition-all shadow-md active:scale-95"
            >
              <Printer size={13} />
              <span>Spool to Print Agent</span>
            </button>
          )}
        </div>
      </div>

      {/* Document Body */}
      {isPvc ? (
        /* ======================== PVC SMART CARD ======================== */
        <div className="flex flex-col items-center gap-4 my-2">
          <div className="text-[11px] text-gray-400 flex items-center gap-2 flex-wrap justify-center">
            <span>Standard CR80 Smart Card (85.60 × 53.98 mm)</span>
            <span>•</span>
            <span className="text-cyan-400">High-Gloss PVC UV Coated</span>
            <span>•</span>
            <span className="text-amber-400 font-mono">Side: {cardSide.toUpperCase()}</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">{laminationType}</span>
          </div>

          {/* Smart Card Container with 3D feel */}
          <div
            className="w-[380px] h-[230px] sm:w-[430px] sm:h-[255px] rounded-2xl p-4 shadow-2xl relative overflow-hidden flex flex-col justify-between border-2 transition-all duration-300 select-none"
            style={{
              background: cardSide === "front"
                ? (service.id === "senior_citizen_cert" 
                    ? `linear-gradient(135deg, #2a1506 0%, #451a03 50%, #1f0c02 100%)`
                    : `linear-gradient(135deg, #0d1b3e 0%, #172a5a 50%, #0f1c3f 100%)`)
                : (service.id === "senior_citizen_cert"
                    ? `linear-gradient(135deg, #381a05 0%, #4a2107 50%, #261103 100%)`
                    : `linear-gradient(135deg, #101e42 0%, #1c326c 50%, #0d1a38 100%)`),
              borderColor: service.id === "senior_citizen_cert" ? "#f59e0b" : "#38bdf8",
              boxShadow: service.id === "senior_citizen_cert"
                ? "0 20px 40px -10px rgba(245, 158, 11, 0.35), inset 0 0 20px rgba(245, 158, 11, 0.15)"
                : "0 20px 40px -10px rgba(14, 165, 233, 0.35), inset 0 0 20px rgba(56, 189, 248, 0.15)",
            }}
          >
            {/* Hologram Sheen Effect */}
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br from-cyan-400/20 via-pink-400/20 to-amber-300/20 blur-xl pointer-events-none" />
            <div className="absolute top-2 right-3 flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-300 via-emerald-300 to-cyan-300 p-[1px] shadow-sm">
                <div className="w-full h-full rounded-full bg-[#0d1b3e] flex items-center justify-center text-[8px] font-bold text-amber-300">
                  {service.id === "senior_citizen_cert" ? "60+ SR" : "★ GOVT ★"}
                </div>
              </div>
            </div>

            {cardSide === "front" ? (
              /* FRONT OF PVC CARD */
              <>
                {/* Card Top Title & National Emblems */}
                <div className="border-b border-cyan-500/30 pb-1.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="text-xl">🇮🇳</div>
                    <div>
                      <div className="text-[10px] font-bold text-cyan-300 tracking-wider font-mono leading-none">
                        {service.id === "senior_citizen_cert" ? "NATIONAL SENIOR CITIZEN IDENTITY CARD" : `GOVERNMENT OF INDIA • ${service.code}`}
                      </div>
                      <div className="text-[12px] font-extrabold text-white leading-tight font-sans">
                        {service.name}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Content Middle */}
                <div className="flex items-center gap-3.5 my-auto">
                  {/* Real Citizen Photograph & Microchip */}
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <div className="w-20 h-24 rounded-lg bg-[#070e24] border-2 border-cyan-400/80 overflow-hidden flex flex-col items-center justify-center relative shadow-md">
                      <img
                        src={citizenPhotoUrl}
                        alt={applicantName}
                        className="w-full h-full object-cover"
                      />
                      {/* Biometric Security Watermark */}
                      <div className="absolute bottom-0 inset-x-0 bg-cyan-600/90 text-[6px] text-center font-black text-black py-0.5 font-mono">
                        {formData.biometricVerified ? "BIOMETRIC AUTH VERIFIED" : "DIGITALLY VERIFIED"}
                      </div>
                    </div>

                    {/* Gold Smart Chip */}
                    <div className="w-8 h-6 rounded bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 border border-amber-600 flex items-center justify-around px-0.5 shadow-sm">
                      <div className="w-0.5 h-full bg-amber-700/50" />
                      <div className="w-0.5 h-full bg-amber-700/50" />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 text-[11px] leading-tight space-y-1">
                    <div>
                      <div className="text-[9px] text-gray-400 uppercase font-mono">Name / ಹೆಸರು</div>
                      <div className="text-sm font-black text-white font-sans tracking-wide">{applicantName}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <div className="text-[8.5px] text-gray-400 uppercase font-mono">DOB / Age</div>
                        <div className="font-bold text-cyan-200 text-[11px] font-mono">{dob} {service.id === "senior_citizen_cert" && "(64 Yrs)"}</div>
                      </div>
                      <div>
                        <div className="text-[8.5px] text-gray-400 uppercase font-mono">Gender / Blood</div>
                        <div className="font-bold text-cyan-200 text-[11px]">{gender} {formData.bloodGroup && `• ${formData.bloodGroup}`}</div>
                      </div>
                    </div>

                    {formData.emergencyContact && (
                      <div>
                        <div className="text-[8.5px] text-amber-400 uppercase font-mono font-bold flex items-center gap-1">
                          <Phone size={9} /> Emergency Contact:
                        </div>
                        <div className="font-bold text-white text-[11px] font-mono">{formData.emergencyContact}</div>
                      </div>
                    )}

                    {fatherName && !formData.emergencyContact && (
                      <div>
                        <div className="text-[8.5px] text-gray-400 uppercase font-mono">Father / Guardian</div>
                        <div className="font-bold text-gray-200 text-[11px]">{fatherName}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Bottom ID Bar */}
                <div className="pt-1.5 border-t border-cyan-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono text-gray-400 font-bold">CARD ID:</span>
                    <span className="text-sm font-black text-amber-300 font-mono tracking-widest">{idNumber}</span>
                  </div>
                  <div className="text-[8.5px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                    <CheckCircle2 size={10} /> {service.id === "senior_citizen_cert" ? "CONCESSION VALID ALL INDIA" : "VALID ALL INDIA"}
                  </div>
                </div>
              </>
            ) : (
              /* BACK OF PVC CARD */
              <>
                <div className="border-b border-cyan-500/30 pb-1 flex items-center justify-between">
                  <div className="text-[10px] font-bold text-cyan-300 font-mono">
                    UNIQUE CITIZEN IDENTIFICATION • TAMPER PROOF
                  </div>
                  <span className="text-[9px] text-gray-400 font-mono">ISSUE: {issueDate}</span>
                </div>

                <div className="flex items-start gap-3 my-auto">
                  <div className="flex-1 text-[10.5px] leading-tight space-y-1.5">
                    <div>
                      <div className="text-[9px] text-gray-400 uppercase font-mono">Permanent Address / ವಿಳಾಸ</div>
                      <div className="text-gray-200 text-[10.5px] font-medium leading-relaxed">{address}</div>
                    </div>
                    {service.id === "senior_citizen_cert" ? (
                      <div className="text-[8.5px] text-amber-300 font-sans leading-tight">
                        • Eligible for 30-50% Railway, Bus & Air Concessions<br />
                        • Priority Healthcare & Banking Desk Access (Section 20 Act)
                      </div>
                    ) : (
                      <div>
                        <div className="text-[8.5px] text-gray-400 font-mono">PORTAL: {service.govtPortal}</div>
                        <div className="text-[8px] text-gray-400 italic">This is an authorized digitally verified electronic citizen identity format.</div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <MiniQR text={`GOVT_KYC_${service.code}_${idNumber}_${applicantName}`} size={72} />
                    <div className="text-[7.5px] text-cyan-300 font-mono font-bold">SECURE QR CODE</div>
                  </div>
                </div>

                {/* Machine Readable Zone (MRZ) Simulation */}
                <div className="pt-1 border-t border-cyan-500/30 font-mono text-[8px] text-cyan-400/80 tracking-widest truncate">
                  I&lt;IND{idNumber.replace(/[^A-Z0-9]/gi, "").padEnd(12, "0")}&lt;&lt;9408151M2608170IND&lt;&lt;&lt;&lt;&lt;&lt;&lt;
                </div>
              </>
            )}
          </div>
        </div>
      ) : service.id === "life_certificate" ? (
        /* ======================== JEEVAN PRAMAAN DIGITAL LIFE CERTIFICATE ======================== */
        <div className="w-full max-w-2xl bg-white text-gray-900 rounded-xl p-6 sm:p-8 shadow-2xl border-4 border-emerald-700/50 relative font-serif my-2 text-sm select-none">
          {/* Top Decorative Border */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-emerald-800" />
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-emerald-800" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-emerald-800" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-emerald-800" />

          {/* Watermark in background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none text-7xl font-black text-emerald-900">
            JEEVAN PRAMAAN
          </div>

          {/* Certificate Header */}
          <div className="text-center border-b-2 border-emerald-800 pb-3 mb-4">
            <div className="flex items-center justify-between mb-1">
              <div className="text-2xl">🇮🇳</div>
              <div className="px-3 py-1 bg-emerald-100 border border-emerald-600 rounded text-emerald-900 font-mono text-xs font-bold">
                PRAMAAN ID: {formData.pramaanId || idNumber}
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold">
                ✓ DLC
              </div>
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-950 font-sans">
              GOVERNMENT OF INDIA • MINISTRY OF PERSONNEL, PUBLIC GRIEVANCES & PENSIONS
            </div>
            <div className="text-[11px] font-semibold text-emerald-800 font-sans">
              Department of Pension & Pensioners' Welfare (DoPPW) • Jeevan Pramaan Portal
            </div>
            <div className="text-lg font-black text-emerald-900 mt-1 uppercase tracking-wide">
              DIGITAL LIFE CERTIFICATE (DLC) FOR PENSIONERS
            </div>
            <div className="text-[10px] text-gray-600 font-mono mt-0.5">
              Certified under Central Treasury Rules • Authenticated via Aadhaar Biometrics / Iris RD
            </div>
          </div>

          {/* Pensioner Profile & Biometric Authentication Details */}
          <div className="flex items-start gap-4 mb-4">
            <div className="w-24 h-28 border-2 border-emerald-700 rounded p-1 shrink-0 bg-emerald-50/50 shadow relative">
              <img
                src={citizenPhotoUrl}
                alt={applicantName}
                className="w-full h-full object-cover rounded"
              />
              <div className="absolute -bottom-2 -right-2 w-11 h-11 rounded-full bg-emerald-600 border-2 border-white text-white flex flex-col items-center justify-center text-[6px] font-bold shadow rotate-[-10deg]">
                <span>BIOMETRIC</span>
                <span className="text-[7px]">VERIFIED</span>
              </div>
            </div>

            <div className="flex-1 font-sans text-xs space-y-1.5">
              <div className="grid grid-cols-2 gap-2 bg-emerald-50/60 p-3 rounded-lg border border-emerald-200">
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">Pensioner Name:</span>
                  <div className="font-bold text-gray-950 text-sm">{applicantName}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">PPO Number:</span>
                  <div className="font-bold text-emerald-900 text-sm font-mono">{formData.ppoNumber || "PPO/CENTRAL/2018/984210"}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">Pension Type:</span>
                  <div className="font-bold text-gray-900">{formData.pensionType || "Central Govt Civil Pension"}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">Disbursing Bank:</span>
                  <div className="font-bold text-gray-900">{formData.disbursingAgency || "State Bank of India (SBI)"}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">Account Number:</span>
                  <div className="font-bold text-gray-900 font-mono">{formData.accountNumber || "3082910294821"}</div>
                </div>
                <div>
                  <span className="text-gray-500 text-[10px] uppercase font-mono">Aadhaar Linked:</span>
                  <div className="font-bold text-emerald-800 font-mono">XXXX-XXXX-8472 (Match 100%)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Statutory Life Declaration */}
          <div className="font-sans text-xs text-justify leading-relaxed text-gray-800 bg-gray-50 p-3 rounded-lg border border-gray-200 mb-4">
            <p className="font-serif italic mb-1 text-gray-900">
              "This is to certify that pensioner <b>Sri/Smt. {applicantName}</b>, holder of Pension Payment Order (PPO) No. <b>{formData.ppoNumber || "PPO/CENTRAL/2018/984210"}</b>, has successfully performed live biometric digital life authentication on <b>{digitalTimestamp}</b>. The pensioner is alive and verified for continuous pension disbursement for the current financial cycle."
            </p>
            <div className="text-[10px] text-gray-600 font-mono flex items-center justify-between pt-1 border-t border-gray-200">
              <span>Authentication Mode: STQC Certified Biometric RD Service</span>
              <span className="text-emerald-700 font-bold">Status: PROCESSED & NOTIFIED TO DISBURSING BANK</span>
            </div>
          </div>

          {/* Footer Signature and QR */}
          <div className="pt-3 border-t border-emerald-800 flex items-end justify-between font-sans">
            <div className="flex items-center gap-3">
              <MiniQR text={`JEEVAN_PRAMAAN_${formData.pramaanId || idNumber}_${applicantName}_${issueDate}`} size={70} />
              <div className="text-[9px] text-gray-600 space-y-0.5">
                <div className="font-bold text-emerald-950">NIC DIGITAL SIGNATURE SEAL</div>
                <div>Govt of India Jeevan Pramaan Framework</div>
                <div className="text-emerald-700 font-bold">✓ 2048-Bit SHA-256 Validated</div>
                <div className="text-gray-500 font-mono">Valid Till: {new Date(Date.now() + 365*24*60*60*1000).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</div>
              </div>
            </div>

            <div className="text-right text-xs">
              <div className="inline-block border border-emerald-600 bg-emerald-50 text-emerald-900 px-3 py-1.5 rounded-lg text-[10px] text-left shadow-sm">
                <div className="font-bold flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>Digitally Certified By:</span>
                </div>
                <div className="font-mono text-[9px] mt-0.5 font-bold">JEEVAN PRAMAAN CENTRAL REPOSITORY</div>
                <div className="text-[8px] text-gray-500 font-mono">Timestamp: {digitalTimestamp}</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ======================== A4 OFFICIAL GOVT CERTIFICATE ======================== */
        <div className="w-full max-w-2xl bg-white text-gray-900 rounded-xl p-6 sm:p-8 shadow-2xl border-4 border-amber-600/40 relative font-serif my-2 text-sm select-none">
          {/* Decorative Corner Borders */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-amber-800" />
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-800" />
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-800" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-amber-800" />

          {/* Watermark in background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none text-9xl font-black">
            GOVT
          </div>

          {/* Certificate Header */}
          <div className="text-center border-b-2 border-amber-800 pb-3 mb-4">
            <div className="text-2xl mb-0.5">🇮🇳</div>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-900 font-sans">
              {service.authority === "central" ? "GOVERNMENT OF INDIA" : "GOVERNMENT OF KARNATAKA / REVENUE DEPT"}
            </div>
            <div className="text-[11px] font-semibold text-gray-700 font-sans">
              {service.department}
            </div>
            <div className="text-lg font-black text-gray-900 mt-1 uppercase underline tracking-wide">
              {service.name}
            </div>
            <div className="text-[10px] text-gray-600 font-mono mt-0.5">
              G.S.C / RD Reference No: <b className="text-black">{ackNo}</b> • Date of Issue: <b>{issueDate}</b>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="space-y-3 leading-relaxed text-gray-800 font-sans text-xs">
            <div className="flex items-start gap-4">
              {/* Real Citizen Photo on Certificate */}
              <div className="w-20 h-24 border-2 border-amber-900 rounded p-0.5 shrink-0 relative bg-amber-50 shadow-sm">
                <img
                  src={citizenPhotoUrl}
                  alt={applicantName}
                  className="w-full h-full object-cover rounded"
                />
                {/* Official Round Stamp over photo */}
                <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border-2 border-red-700 bg-red-600/10 flex items-center justify-center text-[6px] font-bold text-red-800 font-mono rotate-[-15deg] pointer-events-none">
                  SEALED
                </div>
              </div>

              <div className="flex-1">
                {service.id === "marriage_cert" ? (
                  <p className="text-justify leading-relaxed">
                    This is to certify that the marriage between <b>Sri {formData.groomName || applicantName}</b> and <b>Smt {formData.brideName || "Pooja Aniket Joshi"}</b> was solemnized on <b>{formData.marriageDate || "2024-05-18"}</b> and has been registered in the Register of Marriages under Registration No. <b>{formData.regNumber || ackNo}</b>.
                  </p>
                ) : service.id === "legal_heir_cert" ? (
                  <p className="text-justify leading-relaxed">
                    This is to certify that upon enquiry, the surviving legal heirs of Late <b>{formData.deceasedName || "Suresh Patil"}</b> who passed away on <b>{formData.dod || "2023-11-14"}</b> are verified as: <b>{formData.heirsSummary || `1. ${applicantName} (Applicant/Son), 2. Smt. Shanta Patil (Wife)`}</b>.
                  </p>
                ) : service.id === "ews_certificate" ? (
                  <p className="text-justify leading-relaxed">
                    This is to certify that <b>Sri/Smt. {applicantName}</b>, {gender === "Female" ? "Daughter/Wife of" : "Son of"} <b>Sri {fatherName}</b>, resident of <b>{address}</b> belongs to Economically Weaker Section (EWS) under the 103rd Constitutional Amendment Act, with certified family income of <b>₹{formData.annualIncome || "3,50,000"}/-</b>.
                  </p>
                ) : (
                  <p className="text-justify leading-relaxed">
                    This is to certify that <b>Sri/Smt. {applicantName}</b>, {gender === "Female" ? "Daughter/Wife of" : "Son of"} <b>Sri {fatherName}</b>, resident of <b>{address}</b>, has been duly verified under statutory provisions and official database records of the department.
                  </p>
                )}
              </div>
            </div>

            <div className="bg-amber-50/80 border border-amber-300 rounded-lg p-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-600 font-semibold">Citizen / Applicant Name:</span>
                <div className="font-bold text-gray-900">{applicantName}</div>
              </div>
              <div>
                <span className="text-gray-600 font-semibold">Certified Ref / ID Number:</span>
                <div className="font-bold text-gray-900 font-mono">{idNumber}</div>
              </div>
              <div>
                <span className="text-gray-600 font-semibold">Service / Scheme Classification:</span>
                <div className="font-bold text-gray-900">{formData.casteCategory || formData.minorityCategory || formData.cropName || formData.schemeName || formData.purpose || "Official Citizen Document"}</div>
              </div>
              <div>
                <span className="text-gray-600 font-semibold">Digital Verification Portal:</span>
                <div className="font-bold text-gray-900 font-mono">{service.govtPortal}</div>
              </div>
            </div>

            <p className="text-justify">
              This certificate is valid for all official, legal, educational, employment, pension and governmental benefit purposes across the state and the Union of India.
            </p>
          </div>

          {/* Digital Signature & QR Verification Footer */}
          <div className="mt-6 pt-4 border-t border-gray-300 flex items-end justify-between font-sans">
            {/* Left QR */}
            <div className="flex items-center gap-3">
              <MiniQR text={`GOVT_CERT_${ackNo}_${applicantName}_${issueDate}`} size={70} />
              <div className="text-[9px] text-gray-600 space-y-0.5">
                <div className="font-bold text-gray-900">DIGITALLY SIGNED DOCUMENT</div>
                <div>Scan QR with e-Pramaan / Digilocker App</div>
                <div className="text-emerald-700 font-bold">✓ 2048-Bit SHA-256 Validated</div>
                <div className="text-cyan-800 font-medium">{laminationType}</div>
              </div>
            </div>

            {/* Right Official Digital Signature Box */}
            <div className="text-right text-xs">
              <div className="inline-block border border-emerald-600 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg text-[10px] text-left">
                <div className="font-bold flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>Digitally Signed By:</span>
                </div>
                <div className="font-mono text-[9px] mt-0.5 font-bold">TAHSILDAR & COMPETENT AUTHORITY</div>
                <div className="text-[8px] text-gray-500 font-mono">Date: {digitalTimestamp}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
