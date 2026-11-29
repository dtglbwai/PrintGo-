import React, { useState, useEffect } from "react";
import {
  QrCode, Smartphone, Wallet, CreditCard, CheckCircle2, ShieldCheck,
  RefreshCw, Volume2, Copy, Check, ArrowRight, Zap, AlertCircle,
  IndianRupee, Lock, Sparkles, Building2, Fingerprint, X, Radio, VolumeX, Download, Printer, Settings
} from "lucide-react";
import confetti from "canvas-confetti";

interface UPIPaymentGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (paymentDetails: PaymentResult) => void;
  amount: number;
  orderDescription?: string;
  customerName?: string;
  customerPhone?: string;
  storeName?: string;
  onOpenGatewaySetup?: () => void;
}

export interface PaymentResult {
  transactionId: string;
  utrNumber: string;
  paymentMethod: string;
  amount: number;
  status: "SUCCESS" | "FAILED";
  timestamp: string;
  soundboxAnnounced: boolean;
  payerVpa?: string;
  walletProvider?: string;
}

// All Supported UPI Apps
const UPI_APPS = [
  { id: "gpay", name: "Google Pay", color: "#4285F4", icon: "GPay", popular: true },
  { id: "phonepe", name: "PhonePe", color: "#5f259f", icon: "PhonePe", popular: true },
  { id: "paytm_upi", name: "Paytm UPI", color: "#00b9f5", icon: "Paytm", popular: true },
  { id: "bhim", name: "BHIM UPI", color: "#0078d4", icon: "BHIM", popular: true },
  { id: "cred", name: "CRED UPI", color: "#000000", icon: "CRED", popular: true },
  { id: "amazon_upi", name: "Amazon Pay UPI", color: "#ff9900", icon: "Amazon" },
  { id: "whatsapp_pay", name: "WhatsApp Pay", color: "#25D366", icon: "WhatsApp" },
  { id: "navi", name: "Navi UPI", color: "#10b981", icon: "Navi" },
  { id: "super_money", name: "Super.money", color: "#ec4899", icon: "Super" },
  { id: "tata_pay", name: "Tata Neu / Pay", color: "#8b5cf6", icon: "Tata" },
];

// All Supported Digital Wallets
const DIGITAL_WALLETS = [
  { id: "paytm_wallet", name: "Paytm Wallet", balance: "₹1,420.00", icon: "Paytm", color: "#00b9f5" },
  { id: "amazon_pay_balance", name: "Amazon Pay Balance", balance: "₹850.50", icon: "Amazon", color: "#ff9900" },
  { id: "phonepe_wallet", name: "PhonePe Wallet", balance: "₹340.00", icon: "PhonePe", color: "#5f259f" },
  { id: "mobikwik", name: "Mobikwik Wallet & ZIP", balance: "₹2,500.00", icon: "MobiKwik", color: "#0066cc" },
  { id: "freecharge", name: "Freecharge Balance", balance: "₹190.00", icon: "Freecharge", color: "#fb641b" },
  { id: "airtel_money", name: "Airtel Money / Bank", balance: "₹1,120.00", icon: "Airtel", color: "#ed1c24" },
  { id: "jiomoney", name: "JioMoney Wallet", balance: "₹450.00", icon: "Jio", color: "#0a2885" },
  { id: "ola_money", name: "Ola Money Postpaid", balance: "₹1,200.00", icon: "Ola", color: "#000000" },
  { id: "sodexo_zeta", name: "Sodexo / Zeta Card", balance: "₹3,800.00", icon: "Zeta", color: "#e11d48" },
];

// Supported AePS Banks for biometric payment
const AEPS_BANKS = [
  "State Bank of India (SBI)",
  "Canara Bank",
  "HDFC Bank",
  "ICICI Bank",
  "Karnataka Bank",
  "Bank of Baroda",
  "Punjab National Bank",
  "Union Bank of India",
  "Airtel Payments Bank",
  "India Post Payments Bank (IPPB)",
];

export const UPIPaymentGatewayModal: React.FC<UPIPaymentGatewayModalProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
  amount = 150,
  orderDescription = "ePOGpay Retail DTP & Govt KYC Order",
  customerName = "Customer",
  customerPhone = "+91 98452 11201",
  storeName = "Sri Balaji DTP & Xerox Center",
  onOpenGatewaySetup,
}) => {
  const [activeTab, setActiveTab] = useState<"upi_qr" | "upi_apps" | "wallets" | "aeps_biometric">("upi_qr");
  const [selectedApp, setSelectedApp] = useState("gpay");
  const [selectedWallet, setSelectedWallet] = useState("paytm_wallet");
  const [vpaInput, setVpaInput] = useState("");
  const [copiedVpa, setCopiedVpa] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccessData, setPaymentSuccessData] = useState<PaymentResult | null>(null);

  // Soundbox State & Audio Settings
  const [soundboxEnabled, setSoundboxEnabled] = useState(true);
  const [soundboxLang, setSoundboxLang] = useState<"hi" | "en" | "kn">("hi");
  const [soundboxPlaying, setSoundboxPlaying] = useState(false);

  // AePS state
  const [aepsBank, setAepsBank] = useState(AEPS_BANKS[0]);
  const [aepsAadhaar, setAepsAadhaar] = useState("XXXX-XXXX-8472");

  const storeVpa = "printgo.dtp@icici";
  const upiDeepLink = `upi://pay?pa=${storeVpa}&pn=${encodeURIComponent(storeName)}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(orderDescription.substring(0, 30))}`;

  // Countdown timer for QR
  useEffect(() => {
    if (!isOpen || paymentSuccessData) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, paymentSuccessData]);

  // Reset state on open
  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setPaymentSuccessData(null);
      setTimeLeft(300);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopyVpa = () => {
    navigator.clipboard?.writeText(storeVpa);
    setCopiedVpa(true);
    setTimeout(() => setCopiedVpa(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(upiDeepLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Soundbox Voice Chime Generator
  const playSoundboxVoice = (amt: number, lang: "hi" | "en" | "kn" = soundboxLang) => {
    setSoundboxPlaying(true);

    // Play initial ding-dong chime using Web Audio
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc1.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.15); // E5
      osc1.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.3); // G5

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);

      osc1.connect(gain);
      gain.connect(audioCtx.destination);

      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn("Audio chime context error:", e);
    }

    // Voice announcement using SpeechSynthesis
    setTimeout(() => {
      if ("speechSynthesis" in window) {
        let text = "";
        let langCode = "hi-IN";

        if (lang === "hi") {
          text = `ePOGpay par ${amt} rupaye prapt hue. Dhanyavaad!`;
          langCode = "hi-IN";
        } else if (lang === "kn") {
          text = `ePOGpay alli ${amt} roopaayi barisalaagide.`;
          langCode = "kn-IN";
        } else {
          text = `Received payment of ${amt} rupees on ePOGpay. Thank you!`;
          langCode = "en-IN";
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95;
        utterance.pitch = 1.05;
        utterance.lang = langCode;

        utterance.onend = () => {
          setSoundboxPlaying(false);
        };
        utterance.onerror = () => {
          setSoundboxPlaying(false);
        };

        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => setSoundboxPlaying(false), 1200);
      }
    }, 450);
  };

  const handleSimulatePaymentApproval = (methodName: string) => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const txnId = `PG-UPI-${Math.floor(100000000 + Math.random() * 900000000)}`;
      const utr = `${Math.floor(400000000000 + Math.random() * 100000000000)}`;

      const result: PaymentResult = {
        transactionId: txnId,
        utrNumber: utr,
        paymentMethod: methodName,
        amount,
        status: "SUCCESS",
        timestamp: new Date().toLocaleTimeString(),
        soundboxAnnounced: soundboxEnabled,
        payerVpa: vpaInput || `${customerName.toLowerCase().replace(/\s+/g, "")}@okaxis`,
        walletProvider: activeTab === "wallets" ? selectedWallet : undefined,
      };

      setPaymentSuccessData(result);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {}

      // Play Soundbox Chime
      if (soundboxEnabled) {
        playSoundboxVoice(amount, soundboxLang);
      }
    }, 1200);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#0c1230] border border-[#232d5c] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header with Amount & Store Info */}
        <div className="px-5 py-4 border-b border-[#232d5c] bg-[#111a3d] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-mono font-bold text-lg">
              ₹
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white font-sans">
                  Universal UPI & Wallets Gateway
                </h3>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono flex items-center gap-1">
                  <ShieldCheck size={11} /> 256-Bit NPCI Encrypted
                </span>
              </div>
              <p className="text-xs text-gray-400">
                To: <strong className="text-white">{storeName}</strong> • {orderDescription}
              </p>
            </div>
          </div>

          {/* Amount Badge */}
          <div className="text-right">
            <div className="text-[10px] text-gray-400 font-mono">TOTAL PAYABLE</div>
            <div className="text-xl sm:text-2xl font-black text-cyan-300 font-mono">
              ₹{amount.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Dynamic Soundbox Status Bar */}
        <div className="px-4 py-2 bg-[#080b1a] border-b border-[#232d5c] flex items-center justify-between flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span className="font-bold text-gray-300 flex items-center gap-1 text-[11px] font-mono">
              <Volume2 size={13} className="text-cyan-400" />
              ePOGpay 4G SMART SOUNDBOX (ACTIVE)
            </span>
            <span className="text-[10px] bg-[#161f4a] px-1.5 py-0.5 rounded text-gray-400 font-mono">
              📶 4G SIM • 92% BATTERY
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={soundboxLang}
              onChange={(e) => setSoundboxLang(e.target.value as any)}
              className="bg-[#111a3d] border border-[#232d5c] text-[10.5px] rounded-lg px-2 py-0.5 text-gray-300 focus:outline-none focus:border-cyan-400 font-mono"
            >
              <option value="hi">Hindi Voice (हिंदी)</option>
              <option value="en">English Voice</option>
              <option value="kn">Kannada Voice (ಕನ್ನಡ)</option>
            </select>

            <button
              onClick={() => playSoundboxVoice(amount, soundboxLang)}
              disabled={soundboxPlaying}
              className="px-2 py-0.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/40 text-[10.5px] font-bold flex items-center gap-1 transition-all active:scale-95"
            >
              <Volume2 size={11} className={soundboxPlaying ? "animate-bounce" : ""} />
              <span>{soundboxPlaying ? "Announcing..." : "Test Voice Chime"}</span>
            </button>

            {onOpenGatewaySetup && (
              <button
                onClick={() => {
                  onClose();
                  onOpenGatewaySetup();
                }}
                className="px-2 py-0.5 rounded bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-400/40 text-[10.5px] font-bold flex items-center gap-1 transition-all active:scale-95"
                title="Configure Payment Gateways & API Keys"
              >
                <Settings size={11} />
                <span>PG Setup</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        {!paymentSuccessData ? (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Navigation */}
            <div className="w-full md:w-52 border-b md:border-b-0 md:border-r border-[#232d5c] bg-[#0c1230] p-2 flex md:flex-col gap-1 overflow-x-auto">
              <button
                onClick={() => setActiveTab("upi_qr")}
                className={`flex-1 md:flex-none p-2.5 rounded-xl flex items-center gap-2.5 text-xs font-bold transition-all ${
                  activeTab === "upi_qr"
                    ? "bg-cyan-400 text-black shadow-md"
                    : "text-gray-400 hover:text-white hover:bg-[#111a3d]"
                }`}
              >
                <QrCode size={16} />
                <span>Dynamic UPI QR</span>
              </button>

              <button
                onClick={() => setActiveTab("upi_apps")}
                className={`flex-1 md:flex-none p-2.5 rounded-xl flex items-center gap-2.5 text-xs font-bold transition-all ${
                  activeTab === "upi_apps"
                    ? "bg-cyan-400 text-black shadow-md"
                    : "text-gray-400 hover:text-white hover:bg-[#111a3d]"
                }`}
              >
                <Smartphone size={16} />
                <span>UPI Apps & ID</span>
              </button>

              <button
                onClick={() => setActiveTab("wallets")}
                className={`flex-1 md:flex-none p-2.5 rounded-xl flex items-center gap-2.5 text-xs font-bold transition-all ${
                  activeTab === "wallets"
                    ? "bg-cyan-400 text-black shadow-md"
                    : "text-gray-400 hover:text-white hover:bg-[#111a3d]"
                }`}
              >
                <Wallet size={16} />
                <span>Digital Wallets ({DIGITAL_WALLETS.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("aeps_biometric")}
                className={`flex-1 md:flex-none p-2.5 rounded-xl flex items-center gap-2.5 text-xs font-bold transition-all ${
                  activeTab === "aeps_biometric"
                    ? "bg-cyan-400 text-black shadow-md"
                    : "text-gray-400 hover:text-white hover:bg-[#111a3d]"
                }`}
              >
                <Fingerprint size={16} />
                <span>AePS Biometric Debit</span>
              </button>
            </div>

            {/* Right Panel Body */}
            <div className="flex-1 p-5 overflow-y-auto bg-[#080b1a]">
              {/* TAB 1: Dynamic UPI QR Code */}
              {activeTab === "upi_qr" && (
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-between w-full mb-3 text-xs">
                    <span className="text-gray-400">Scan with any UPI App</span>
                    <span className="font-mono text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                      ⏱ Expires in {formatTimer(timeLeft)}
                    </span>
                  </div>

                  {/* QR Code Container */}
                  <div className="relative p-4 rounded-3xl bg-white shadow-2xl border-4 border-cyan-400/80 mb-3 group">
                    {/* Simulated High-Res UPI QR Pattern */}
                    <div className="w-48 h-48 sm:w-52 sm:h-52 bg-white flex flex-col items-center justify-between p-2">
                      {/* Top corners */}
                      <div className="w-full flex justify-between">
                        <div className="w-12 h-12 border-4 border-black p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                        <div className="w-12 h-12 border-4 border-black p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                      </div>

                      {/* Center Brand Hologram */}
                      <div className="relative z-10 w-12 h-12 rounded-xl bg-[#0c1230] border-2 border-cyan-400 flex flex-col items-center justify-center shadow-lg">
                        <span className="text-[10px] font-black text-cyan-300 font-mono">PRINT</span>
                        <span className="text-[8px] font-bold text-amber-300 font-mono leading-none">GO</span>
                      </div>

                      {/* Bottom corner & dots grid simulation */}
                      <div className="w-full flex justify-between items-end">
                        <div className="w-12 h-12 border-4 border-black p-1">
                          <div className="w-full h-full bg-black" />
                        </div>
                        <div className="text-[9px] font-mono font-bold text-black bg-gray-100 px-1 py-0.5 rounded">
                          BHIM • UPI 2.0
                        </div>
                      </div>
                    </div>

                    {/* Laser Scanner Line */}
                    <div className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse top-1/2 -translate-y-1/2" />
                  </div>

                  {/* VPA Details & Copy */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3 w-full max-w-sm mb-3">
                    <div className="text-[10px] text-gray-400 font-mono">OFFICIAL MERCHANT UPI ID (VPA)</div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className="font-mono font-bold text-sm text-cyan-300">{storeVpa}</span>
                      <button
                        onClick={handleCopyVpa}
                        className="px-2 py-1 rounded-lg bg-[#161f4a] border border-[#232d5c] text-[11px] text-gray-300 hover:text-white flex items-center gap-1 font-semibold"
                      >
                        {copiedVpa ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                        <span>{copiedVpa ? "Copied!" : "Copy"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Fast Action Buttons */}
                  <div className="w-full max-w-sm space-y-2">
                    <button
                      onClick={() => handleSimulatePaymentApproval("UPI QR Scan")}
                      disabled={isProcessing}
                      className="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 active:scale-95"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Awaiting UPI Network Confirmation...</span>
                        </>
                      ) : (
                        <>
                          <Zap size={14} />
                          <span>Simulate Instant UPI QR Payment Approval →</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: UPI Apps (1-Click Intent & Custom UPI ID) */}
              {activeTab === "upi_apps" && (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-bold text-gray-300 mb-2 font-mono">
                      POPULAR UPI APPS (1-CLICK DIRECT INTENT)
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {UPI_APPS.map((app) => (
                        <div
                          key={app.id}
                          onClick={() => setSelectedApp(app.id)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                            selectedApp === app.id
                              ? "bg-cyan-500/10 border-cyan-400 text-white shadow-md"
                              : "bg-[#111a3d] border-[#232d5c] text-gray-300 hover:border-gray-500"
                          }`}
                        >
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold text-white shadow"
                            style={{ background: app.color }}
                          >
                            {app.icon.charAt(0)}
                          </div>
                          <div>
                            <div className="text-xs font-bold leading-tight">{app.name}</div>
                            <div className="text-[10px] text-gray-400">1-Click Pay</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Or Enter Custom VPA */}
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3.5 space-y-2">
                    <label className="text-[11px] font-bold text-gray-300 font-mono block">
                      OR ENTER CUSTOM UPI ID / VPA
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. 9845211201@okhdfcbank"
                        value={vpaInput}
                        onChange={(e) => setVpaInput(e.target.value)}
                        className="flex-1 bg-[#080b1a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
                      />
                      <button
                        onClick={() => handleSimulatePaymentApproval(`UPI ID: ${vpaInput || "user@upi"}`)}
                        disabled={isProcessing}
                        className="px-4 py-2 rounded-xl bg-cyan-400 text-black font-black text-xs hover:bg-cyan-300 active:scale-95"
                      >
                        Request OTP/Pay
                      </button>
                    </div>
                  </div>

                  {/* Action CTA */}
                  <button
                    onClick={() =>
                      handleSimulatePaymentApproval(
                        UPI_APPS.find((a) => a.id === selectedApp)?.name || "UPI App"
                      )
                    }
                    disabled={isProcessing}
                    className="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
                  >
                    {isProcessing ? (
                      <RefreshCw size={14} className="animate-spin" />
                    ) : (
                      <Smartphone size={14} />
                    )}
                    <span>Pay ₹{amount.toFixed(2)} via {UPI_APPS.find((a) => a.id === selectedApp)?.name} →</span>
                  </button>
                </div>
              )}

              {/* TAB 3: Digital Wallets */}
              {activeTab === "wallets" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-300 font-mono">
                      SELECT DIGITAL WALLET
                    </h4>
                    <span className="text-[10px] text-cyan-300 font-mono">Auto-OTP / Linked Balance</span>
                  </div>

                  <div className="space-y-2">
                    {DIGITAL_WALLETS.map((w) => (
                      <div
                        key={w.id}
                        onClick={() => setSelectedWallet(w.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          selectedWallet === w.id
                            ? "bg-cyan-500/10 border-cyan-400 text-white shadow-md"
                            : "bg-[#111a3d] border-[#232d5c] text-gray-300 hover:border-gray-500"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold text-white shadow"
                            style={{ background: w.color }}
                          >
                            {w.icon.charAt(0)}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white">{w.name}</div>
                            <div className="text-[10.5px] text-gray-400 font-mono">
                              Available Balance: <span className="text-emerald-400 font-bold">{w.balance}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            checked={selectedWallet === w.id}
                            onChange={() => setSelectedWallet(w.id)}
                            className="accent-cyan-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      handleSimulatePaymentApproval(
                        DIGITAL_WALLETS.find((w) => w.id === selectedWallet)?.name || "Wallet"
                      )
                    }
                    disabled={isProcessing}
                    className="w-full py-3 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95 mt-2"
                  >
                    {isProcessing ? (
                      <RefreshCw size={14} className="animate-spin" />
                    ) : (
                      <Wallet size={14} />
                    )}
                    <span>
                      Pay ₹{amount.toFixed(2)} with {DIGITAL_WALLETS.find((w) => w.id === selectedWallet)?.name} →
                    </span>
                  </button>
                </div>
              )}

              {/* TAB 4: AePS (Aadhaar Enabled Payment System) */}
              {activeTab === "aeps_biometric" && (
                <div className="space-y-4">
                  <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-3.5 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                        <Fingerprint size={18} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">AePS Biometric Account Debit</h4>
                        <p className="text-[10.5px] text-gray-400">Direct debit from citizen's Aadhaar linked bank</p>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-400 font-mono block mb-1">SELECT CITIZEN BANK</label>
                      <select
                        value={aepsBank}
                        onChange={(e) => setAepsBank(e.target.value)}
                        className="w-full bg-[#080b1a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                      >
                        {AEPS_BANKS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-400 font-mono block mb-1">AADHAAR / VID NUMBER</label>
                      <input
                        type="text"
                        value={aepsAadhaar}
                        onChange={(e) => setAepsAadhaar(e.target.value)}
                        className="w-full bg-[#080b1a] border border-[#232d5c] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      handleSimulatePaymentApproval(
                        `AePS Biometric Debit (${aepsBank})`
                      )
                    }
                    disabled={isProcessing}
                    className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Fingerprint size={16} />
                    <span>Authorize Biometric AePS Debit of ₹{amount.toFixed(2)} →</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* PAYMENT SUCCESS & SOUNDBOX RECEIPT VIEW */
          <div className="p-6 text-center overflow-y-auto space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <span className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                PAYMENT CONFIRMED • 200 OK
              </span>
              <h3 className="text-xl font-black text-white mt-1">
                ₹{paymentSuccessData.amount.toFixed(2)} Received Successfully!
              </h3>
              <p className="text-xs text-gray-400">
                Paid via {paymentSuccessData.paymentMethod} • Soundbox Audio Chime Triggered
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#111a3d] border border-[#232d5c] rounded-2xl p-4 max-w-md mx-auto text-left space-y-2 text-xs font-mono">
              <div className="flex justify-between border-b border-[#232d5c] pb-2">
                <span className="text-gray-400">Transaction ID:</span>
                <span className="text-cyan-300 font-bold">{paymentSuccessData.transactionId}</span>
              </div>
              <div className="flex justify-between border-b border-[#232d5c] pb-2">
                <span className="text-gray-400">UPI / Bank UTR:</span>
                <span className="text-white font-bold">{paymentSuccessData.utrNumber}</span>
              </div>
              <div className="flex justify-between border-b border-[#232d5c] pb-2">
                <span className="text-gray-400">Store Beneficiary:</span>
                <span className="text-white">{storeName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Time & Status:</span>
                <span className="text-emerald-400 font-bold">COMPLETED @ {paymentSuccessData.timestamp}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  onPaymentSuccess(paymentSuccessData);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-black text-xs hover:bg-cyan-300 transition-all shadow-lg active:scale-95"
              >
                Proceed to Instant Print Fulfillment →
              </button>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-[#232d5c] bg-[#0c1230] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-gray-400">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="font-mono text-[11px]">NPCI & RBI Compliant Gateway</span>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-[#161f4a] border border-[#232d5c] text-gray-300 hover:text-white text-xs font-semibold"
          >
            Cancel / Close
          </button>
        </div>
      </div>
    </div>
  );
};
