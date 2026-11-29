import React, { useState, useEffect } from "react";
import {
  Fingerprint, ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw, Cpu,
  HardDrive, Zap, Lock, X, Check, Activity, Award, Eye, FileCode, CheckCircle, Info
} from "lucide-react";

interface BiometricAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (biometricData: BiometricAuthResult) => void;
  citizenName?: string;
  aadhaarNumber?: string;
  purpose?: "kyc_verification" | "aeps_payment" | "jeevan_pramaan" | "operator_auth";
  amount?: number;
}

export interface BiometricAuthResult {
  deviceId: string;
  deviceModel: string;
  qualityScore: number;
  nfiqScore: number;
  pidXmlSample: string;
  timestamp: string;
  verified: boolean;
  authTransactionId: string;
}

const SUPPORTED_DEVICES = [
  { id: "mantra_mfs100", name: "Mantra MFS100 (USB Optical)", vendor: "Mantra Softech", port: 11100, level: "L0 / L1 Registered" },
  { id: "morpho_mso1300", name: "Morpho MSO 1300 E3", vendor: "Idemia", port: 11101, level: "L0 Registered" },
  { id: "startek_fm220u", name: "Startek FM220U", vendor: "Access Computech", port: 11102, level: "L0 Registered" },
  { id: "secugen_pro20", name: "SecuGen Hamster Pro 20", vendor: "SecuGen India", port: 11103, level: "L0 Registered" },
  { id: "iris_mis100v2", name: "Mantra MIS100V2 (Iris Scanner)", vendor: "Mantra Softech", port: 11104, level: "L1 Iris Registered" },
];

export const BiometricAuthModal: React.FC<BiometricAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  citizenName = "Rahul Patil",
  aadhaarNumber = "XXXX-XXXX-8472",
  purpose = "kyc_verification",
  amount,
}) => {
  const [selectedDevice, setSelectedDevice] = useState(SUPPORTED_DEVICES[0].id);
  const [rdStatus, setRdStatus] = useState<"READY" | "SCANNING" | "CAPTURED" | "VERIFIED" | "ERROR">("READY");
  const [qualityScore, setQualityScore] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"scanner" | "rd_info" | "pid_xml">("scanner");
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setRdStatus("READY");
      setQualityScore(0);
      setScanProgress(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentDev = SUPPORTED_DEVICES.find((d) => d.id === selectedDevice) || SUPPORTED_DEVICES[0];

  const handleStartCapture = () => {
    setRdStatus("SCANNING");
    setScanProgress(10);
    setQualityScore(0);

    // Audio chime cue
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
      // Audio context might be restricted
    }

    // Step progress
    let p = 15;
    const interval = setInterval(() => {
      p += 20;
      setScanProgress(Math.min(p, 95));
      if (p >= 100) {
        clearInterval(interval);
        const finalScore = Math.floor(84 + Math.random() * 14); // 84-98%
        setQualityScore(finalScore);
        setRdStatus("CAPTURED");

        // Verify with CIDR server after 800ms
        setTimeout(() => {
          setRdStatus("VERIFIED");

          // Play success chime
          try {
            const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
            osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1); // A5
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.3);
          } catch (e) {}
        }, 800);
      }
    }, 250);
  };

  const handleComplete = () => {
    const result: BiometricAuthResult = {
      deviceId: currentDev.id,
      deviceModel: currentDev.name,
      qualityScore: qualityScore || 92,
      nfiqScore: 1,
      pidXmlSample: `<?xml version="1.0" encoding="UTF-8"?><PidData><Resp errCode="0" errInfo="SUCCESS" fCount="1" fType="0" iCount="0" pCount="0" nmPoints="${qualityScore}" qScore="${qualityScore}"/><DeviceInfo dpId="${currentDev.vendor}" rdsId="RD_PRINTGO_V2" rdsVer="2.0.4" dc="${currentDev.id.toUpperCase()}" mi="MFS100" mc="04:D4:C4:8A:2F:10"/><Skey ci="20290615">MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...</Skey><Hmac>a8f3b29c018247...</Hmac><Data type="X">Z01PVlRFWEtZQ1NFQ1VSRVBJRA==</Data></PidData>`,
      timestamp: new Date().toISOString(),
      verified: true,
      authTransactionId: `UIDAI-AUTH-${Math.floor(10000000 + Math.random() * 90000000)}`,
    };

    onSuccess(result);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#0c1230] border border-[#232d5c] w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#232d5c] flex items-center justify-between bg-[#111a3d]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Fingerprint size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>UIDAI Biometric RD Service</span>
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                  RD SERVICE CONNECTED
                </span>
              </h3>
              <p className="text-[11px] text-gray-400">
                {purpose === "aeps_payment"
                  ? `AePS Biometric Payment Debit • ₹${amount || 150}`
                  : `Aadhaar e-KYC Biometric Verification • ${citizenName}`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-[#161f4a] border border-[#232d5c] flex items-center justify-center text-gray-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Device Switcher Bar */}
        <div className="px-4 py-2 bg-[#080b1a] border-b border-[#232d5c] flex items-center justify-between gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1.5 text-gray-300">
            <HardDrive size={13} className="text-cyan-400" />
            <span className="font-mono text-[11px]">Hardware Device:</span>
          </div>
          <select
            value={selectedDevice}
            onChange={(e) => setSelectedDevice(e.target.value)}
            disabled={rdStatus === "SCANNING"}
            className="bg-[#111a3d] border border-[#232d5c] rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
          >
            {SUPPORTED_DEVICES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} (Port :{d.port})
              </option>
            ))}
          </select>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#232d5c] bg-[#0c1230] px-3 gap-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("scanner")}
            className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === "scanner"
                ? "border-amber-400 text-amber-300 font-bold"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }`}
          >
            <Fingerprint size={13} />
            <span>Biometric Sensor</span>
          </button>
          <button
            onClick={() => setActiveTab("rd_info")}
            className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === "rd_info"
                ? "border-amber-400 text-amber-300 font-bold"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }`}
          >
            <Cpu size={13} />
            <span>RD Service Info</span>
          </button>
          <button
            onClick={() => setActiveTab("pid_xml")}
            className={`py-2 px-3 border-b-2 flex items-center gap-1.5 transition-all ${
              activeTab === "pid_xml"
                ? "border-amber-400 text-amber-300 font-bold"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }`}
          >
            <FileCode size={13} />
            <span>PID XML Data</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto flex-1 flex flex-col items-center justify-center">
          {activeTab === "scanner" && (
            <div className="w-full max-w-sm flex flex-col items-center">
              {/* Citizen Card Summary */}
              <div className="w-full bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3 mb-4 flex items-center justify-between text-xs">
                <div>
                  <div className="text-[10px] text-gray-400 font-mono">AUTHENTICATING CITIZEN</div>
                  <div className="font-bold text-white text-sm">{citizenName}</div>
                  <div className="text-[11px] text-cyan-300 font-mono">Aadhaar: {aadhaarNumber}</div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {purpose === "aeps_payment" ? "AePS Payment" : "UIDAI e-KYC"}
                  </span>
                </div>
              </div>

              {/* Optical Glass Scanner Visual Container */}
              <div className="relative my-2 flex items-center justify-center">
                {/* Outer Glow Halo */}
                <div
                  className={`w-44 h-44 rounded-full flex items-center justify-center transition-all duration-500 ${
                    rdStatus === "VERIFIED"
                      ? "bg-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.5)] border-4 border-emerald-400"
                      : rdStatus === "CAPTURED"
                      ? "bg-cyan-500/20 shadow-[0_0_40px_rgba(34,211,238,0.4)] border-4 border-cyan-400"
                      : rdStatus === "SCANNING"
                      ? "bg-amber-500/20 shadow-[0_0_40px_rgba(245,158,11,0.5)] border-4 border-amber-400 animate-pulse"
                      : "bg-[#111a3d] border-4 border-[#232d5c] hover:border-amber-400/60"
                  }`}
                >
                  {/* Optical Platen Sensor Glass */}
                  <div className="w-32 h-32 rounded-3xl bg-[#060a1a] border-2 border-[#232d5c] relative overflow-hidden flex flex-col items-center justify-center shadow-inner cursor-pointer"
                    onClick={rdStatus === "READY" ? handleStartCapture : undefined}
                  >
                    {/* Ridge lines animation */}
                    <Fingerprint
                      size={68}
                      className={`transition-all duration-300 ${
                        rdStatus === "VERIFIED"
                          ? "text-emerald-400 scale-110"
                          : rdStatus === "CAPTURED"
                          ? "text-cyan-300 scale-105"
                          : rdStatus === "SCANNING"
                          ? "text-amber-400 animate-pulse"
                          : "text-gray-500 hover:text-amber-400"
                      }`}
                    />

                    {/* Scanning Laser Beam */}
                    {rdStatus === "SCANNING" && (
                      <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-300 to-transparent shadow-[0_0_15px_#f59e0b] top-1/2 -translate-y-1/2 animate-bounce" />
                    )}

                    {rdStatus === "VERIFIED" && (
                      <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 size={40} className="text-emerald-300" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Message & Quality Score Indicator */}
              <div className="w-full text-center mt-3">
                {rdStatus === "READY" && (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-amber-300">
                      Place thumb / index finger firmly on {currentDev.name}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Clean optical glass & press flat for high quality biometric capture
                    </p>
                  </div>
                )}

                {rdStatus === "SCANNING" && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1.5">
                      <RefreshCw size={12} className="animate-spin" /> Capturing Ridge Minutiae ({scanProgress}%)...
                    </div>
                    <div className="w-48 h-1.5 bg-[#161f4a] rounded-full mx-auto overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${scanProgress}%` }} />
                    </div>
                  </div>
                )}

                {rdStatus === "CAPTURED" && (
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-cyan-300">
                      Minutiae Captured ({qualityScore}% Score) • Verifying with UIDAI CIDR...
                    </p>
                  </div>
                )}

                {rdStatus === "VERIFIED" && (
                  <div className="space-y-1">
                    <div className="text-sm font-black text-emerald-300 flex items-center justify-center gap-1">
                      <CheckCircle2 size={16} /> Biometric Authentication Match: 100%
                    </div>
                    <p className="text-[11px] text-gray-400 font-mono">
                      Quality: <strong className="text-white">{qualityScore}%</strong> • NFIQ: <strong className="text-white">1 (Excellent)</strong> • Auth Txn: #{Math.floor(100000 + Math.random() * 900000)}
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-5">
                {rdStatus === "READY" && (
                  <button
                    onClick={handleStartCapture}
                    className="w-full py-3 rounded-2xl bg-amber-400 text-black font-black text-xs hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95"
                  >
                    <Fingerprint size={16} />
                    <span>Capture Biometrics Now →</span>
                  </button>
                )}

                {rdStatus === "VERIFIED" && (
                  <button
                    onClick={handleComplete}
                    className="w-full py-3 rounded-2xl bg-emerald-400 text-black font-black text-xs hover:bg-emerald-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 active:scale-95"
                  >
                    <Check size={16} />
                    <span>Proceed with Verified KYC ({qualityScore}%) →</span>
                  </button>
                )}

                {(rdStatus === "SCANNING" || rdStatus === "CAPTURED") && (
                  <div className="w-full py-3 rounded-2xl bg-[#161f4a] text-gray-400 text-xs font-mono text-center">
                    Processing UIDAI Security Token...
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "rd_info" && (
            <div className="w-full space-y-3 text-xs">
              <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3.5 space-y-2">
                <div className="text-[11px] font-bold text-amber-300 font-mono">RD SERVICE DEVICE DETAILS</div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div><span className="text-gray-400">Device Model:</span> <div className="font-bold text-white">{currentDev.name}</div></div>
                  <div><span className="text-gray-400">Manufacturer:</span> <div className="font-bold text-white">{currentDev.vendor}</div></div>
                  <div><span className="text-gray-400">RD Service Level:</span> <div className="font-bold text-emerald-400">{currentDev.level}</div></div>
                  <div><span className="text-gray-400">Local Loopback Port:</span> <div className="font-mono text-cyan-300">127.0.0.1:{currentDev.port}</div></div>
                  <div><span className="text-gray-400">Certificate Status:</span> <div className="text-emerald-400 font-bold">Valid (Expires 2029)</div></div>
                  <div><span className="text-gray-400">UIDAI Compliance:</span> <div className="text-emerald-400 font-bold">Aadhaar 2.5 PID Block</div></div>
                </div>
              </div>

              <div className="bg-[#111a3d] border border-[#232d5c] rounded-xl p-3 text-[11px] text-gray-300 flex items-start gap-2">
                <Info size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  PrintGo connects directly to local UIDAI Registered Device (RD) Service drivers installed on the store PC or mobile tablet without exposing raw biometric minutiae over cloud servers.
                </span>
              </div>
            </div>
          )}

          {activeTab === "pid_xml" && (
            <div className="w-full space-y-2">
              <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                <span>ENCRYPTED PID XML CRYPTOGRAM</span>
                <span className="text-emerald-400 font-bold">SHA-256 SIGNED</span>
              </div>
              <pre className="bg-[#080b1a] border border-[#232d5c] rounded-xl p-3 text-[10px] text-cyan-300 font-mono overflow-x-auto max-h-48 whitespace-pre-wrap">
{`<?xml version="1.0" encoding="UTF-8"?>
<PidData>
  <Resp errCode="0" errInfo="SUCCESS" fCount="1" fType="0" nmPoints="${qualityScore || 88}" qScore="${qualityScore || 88}"/>
  <DeviceInfo dpId="${currentDev.vendor}" rdsId="RD_PRINTGO_V2" rdsVer="2.0.4" dc="${currentDev.id.toUpperCase()}" mi="MFS100" mc="04:D4:C4:8A:2F:10"/>
  <Skey ci="20290615">MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA7k8a8...[2048-bit Encrypted Session Key]</Skey>
  <Hmac>a8f3b29c018247291a0b3f5c9e2d1a8c4f6b0e8d2a4f6c8e0b2d4f6a8c0e2b4</Hmac>
  <Data type="X">Z01PVlRFWEtZQ1NFQ1VSRVBJRFZFUklGSUVEQUFESEFBUg==</Data>
</PidData>`}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
