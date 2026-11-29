import React, { useState, useEffect } from "react";
import {
  Lock, Unlock, Cpu, CheckCircle2, ShieldCheck, Zap,
  QrCode, Clock, ArrowRight, RefreshCw, AlertTriangle,
  FileText, Smartphone, Check, Eye
} from "lucide-react";
import confetti from "canvas-confetti";

interface VendoprintSmartSlotSimulatorProps {
  initialPin?: string;
  initialToken?: string;
  jobDetails?: {
    fileName: string;
    totalPages: number;
    totalAmount: number;
    selectedBay: number;
    kioskName: string;
  };
  onClose?: () => void;
}

export const VendoprintSmartSlotSimulator: React.FC<VendoprintSmartSlotSimulatorProps> = ({
  initialPin = "849201",
  initialToken = "VP-BLR-84920",
  jobDetails = {
    fileName: "Annual_Report_Presentation.pdf",
    totalPages: 12,
    totalAmount: 48,
    selectedBay: 3,
    kioskName: "Vendoprint Kiosk - Manyata Embassy Business Park"
  },
  onClose
}) => {
  const [pinInput, setPinInput] = useState(initialPin || "");
  const [activeStep, setActiveStep] = useState<"enter_pin" | "sorting_robotic" | "bay_unlocked" | "collected">("enter_pin");
  const [purgeTimer, setPurgeTimer] = useState(120);
  const [isPurgingActive, setIsPurgingActive] = useState(false);
  const [activeUnlockedBay, setActiveUnlockedBay] = useState(jobDetails.selectedBay || 3);

  // Kiosk Bay Matrix state
  const [bays, setBays] = useState([
    { id: 1, status: "OCCUPIED", label: "Bay #1" },
    { id: 2, status: "EMPTY", label: "Bay #2" },
    { id: 3, status: "ACTIVE_JOB", label: "Bay #3" }, // User's bay
    { id: 4, status: "EMPTY", label: "Bay #4" },
    { id: 5, status: "OCCUPIED", label: "Bay #5" },
    { id: 6, status: "EMPTY", label: "Bay #6" },
    { id: 7, status: "EMPTY", label: "Bay #7" },
    { id: 8, status: "EMPTY", label: "Bay #8" }
  ]);

  // Handle Purge countdown
  useEffect(() => {
    let interval: any;
    if (isPurgingActive && purgeTimer > 0) {
      interval = setInterval(() => {
        setPurgeTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPurgingActive, purgeTimer]);

  const handleKeypadPress = (val: string) => {
    if (pinInput.length < 6) {
      setPinInput(prev => prev + val);
    }
  };

  const handleClearPin = () => {
    setPinInput("");
  };

  const handleVerifyAndRelease = () => {
    if (pinInput.length < 6) return;
    setActiveStep("sorting_robotic");

    // Simulate internal robotic slot carousel sorting & servo motor unlock
    setTimeout(() => {
      setActiveStep("bay_unlocked");
      confetti({
        particleCount: 60,
        spread: 50,
        origin: { y: 0.5 }
      });
    }, 1800);
  };

  const handleCollectPrints = () => {
    setActiveStep("collected");
    setIsPurgingActive(true);
    // Update bay to empty
    setBays(prev => prev.map(b => b.id === activeUnlockedBay ? { ...b, status: "EMPTY" } : b));
  };

  return (
    <div className="space-y-6">
      {/* Top Simulator Header */}
      <div className="p-6 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-bold mb-2">
            <Cpu className="w-3.5 h-3.5" />
            PATENTED HARDWARE SIMULATOR • SMART SLOT-SORTING ENGINE
          </div>
          <h2 className="text-xl md:text-2xl font-black text-white">
            Vendoprint Kiosk Physical Touchscreen &amp; Servo Dispenser
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Simulating live hardware at: <span className="text-cyan-300 font-bold">{jobDetails.kioskName}</span>
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#0e183b] hover:bg-[#162557] border border-[#203163] text-gray-300 text-xs font-semibold"
          >
            Exit Kiosk Simulator
          </button>
        )}
      </div>

      {/* Main Kiosk Chassis Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 6 Columns: Interactive Touchscreen Terminal */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-gradient-to-b from-[#0b1433] via-[#070d24] to-[#040816] border-4 border-gray-700 shadow-2xl relative space-y-6">
          {/* Kiosk Bezel Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#1b2b5d]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-xs font-black tracking-wider text-cyan-300">VENDOPRINT OS v4.2</span>
            </div>
            <div className="text-[11px] font-mono text-gray-400">
              TOUCHSCREEN READY • 24/7 ONLINE
            </div>
          </div>

          {activeStep === "enter_pin" && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-white">Enter 6-Digit Release PIN</h3>
                <p className="text-xs text-gray-400">
                  Or scan your QR code on the camera below the screen
                </p>
              </div>

              {/* PIN Screen Output */}
              <div className="flex justify-center">
                <div className="flex items-center gap-2 font-mono text-3xl font-black text-cyan-300 bg-[#060c20] px-6 py-3 rounded-2xl border-2 border-cyan-500/50 tracking-[0.3em] min-w-[240px] justify-center shadow-inner">
                  {pinInput || "------"}
                </div>
              </div>

              {/* Pinpad (0-9) */}
              <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "CLR", "0", "GO"].map(key => {
                  if (key === "CLR") {
                    return (
                      <button
                        key={key}
                        onClick={handleClearPin}
                        className="p-4 rounded-xl bg-[#16224d] hover:bg-[#1e2f6b] text-red-300 font-black text-sm transition-all active:scale-95 border border-red-500/30"
                      >
                        CLEAR
                      </button>
                    );
                  }
                  if (key === "GO") {
                    return (
                      <button
                        key={key}
                        onClick={handleVerifyAndRelease}
                        disabled={pinInput.length !== 6}
                        className="p-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-gray-950 font-black text-sm transition-all active:scale-95 disabled:opacity-30 shadow-lg shadow-emerald-500/20"
                      >
                        UNLOCK
                      </button>
                    );
                  }
                  return (
                    <button
                      key={key}
                      onClick={() => handleKeypadPress(key)}
                      className="p-4 rounded-xl bg-[#0f1b3f] hover:bg-[#172759] text-white font-black text-lg transition-all active:scale-95 border border-[#21356e] shadow"
                    >
                      {key}
                    </button>
                  );
                })}
              </div>

              {/* Quick Preset helper button */}
              <div className="text-center">
                <button
                  onClick={() => setPinInput(initialPin)}
                  className="text-xs text-cyan-400 hover:text-cyan-300 underline font-mono"
                >
                  Fill Active Token PIN ({initialPin})
                </button>
              </div>
            </div>
          )}

          {activeStep === "sorting_robotic" && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center mx-auto animate-spin">
                <RefreshCw className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-white">Robotic Sorter Operating</h3>
              <p className="text-xs text-gray-300 max-w-sm mx-auto">
                Validating cryptographic token <span className="font-mono text-cyan-300">{initialToken}</span>... Routing document to Smart Bay #{activeUnlockedBay}...
              </p>
              <div className="w-48 bg-gray-800 h-2 rounded-full mx-auto overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full animate-pulse w-3/4" />
              </div>
            </div>
          )}

          {activeStep === "bay_unlocked" && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <Unlock className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold mb-1">
                  SERVO UNLATCHED
                </span>
                <h3 className="text-2xl font-black text-white">
                  Smart Bay #{activeUnlockedBay} is Open!
                </h3>
                <p className="text-xs text-gray-300 mt-1">
                  Retrieve your {jobDetails.totalPages}-page document from compartment #{activeUnlockedBay} on the right panel.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleCollectPrints}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-gray-950 font-extrabold text-sm shadow-xl flex items-center gap-2 mx-auto active:scale-95 transition-all"
                >
                  <Check className="w-5 h-5" />
                  Take Prints &amp; Close Bay
                </button>
              </div>
            </div>
          )}

          {activeStep === "collected" && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">Prints Retrieved Successfully</h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Compartment #{activeUnlockedBay} re-latched and sanitized for next user.
                </p>
              </div>

              {/* Cryptographic Zero Document Storage Purge Countdown */}
              <div className="p-4 rounded-2xl bg-[#030612] border border-cyan-500/40 max-w-sm mx-auto space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                    Zero Document Storage Auto-Purge:
                  </span>
                  <span className="font-mono text-cyan-300 font-bold">{purgeTimer}s remaining</span>
                </div>
                <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full transition-all"
                    style={{ width: `${(purgeTimer / 120) * 100}%` }}
                  />
                </div>
                <div className="text-[10px] font-mono text-gray-400 text-left truncate">
                  SHA256 shred: 8f3a92...e491c [MEMORY WIPED]
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveStep("enter_pin");
                  setPinInput("");
                }}
                className="px-4 py-2 rounded-xl bg-[#121f47] hover:bg-[#1a2c63] text-cyan-300 text-xs font-semibold"
              >
                Simulate Another Collection
              </button>
            </div>
          )}
        </div>

        {/* Right 6 Columns: Patented Smart Slot-Sorting Physical Bay Carousel */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-[#0a122e] border-2 border-cyan-500/40 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#1b2b5d]">
            <div>
              <div className="text-xs font-bold text-cyan-400 uppercase tracking-wide">
                Patented Hardware Carousel
              </div>
              <h3 className="text-base font-black text-white">
                8-Compartment Smart Slot-Sorting Array
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-amber-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Independent Servo Locks</span>
            </div>
          </div>

          <p className="text-xs text-gray-300">
            Each printed job is mechanically segregated inside a locked steel compartment. Bystanders cannot view or touch your documents.
          </p>

          {/* 8 Smart Bays Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {bays.map(bay => {
              const isTargetBay = bay.id === activeUnlockedBay;
              const isUnlocked = isTargetBay && activeStep === "bay_unlocked";

              return (
                <div
                  key={bay.id}
                  className={`p-4 rounded-2xl border transition-all text-center relative overflow-hidden flex flex-col justify-between h-36 ${
                    isUnlocked
                      ? "bg-gradient-to-b from-emerald-950 via-[#0a2e1d] to-[#04140c] border-emerald-400 ring-2 ring-emerald-400 shadow-xl shadow-emerald-500/30 animate-pulse"
                      : isTargetBay && activeStep === "sorting_robotic"
                      ? "bg-amber-950/40 border-amber-400/80 animate-pulse"
                      : bay.status === "OCCUPIED"
                      ? "bg-[#080d22] border-gray-700 opacity-60"
                      : "bg-[#060b1c] border-[#182754]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-extrabold text-gray-300">
                      {bay.label}
                    </span>
                    {isUnlocked ? (
                      <Unlock className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-gray-400" />
                    )}
                  </div>

                  {/* Physical Slot Visual */}
                  <div className="my-auto py-2">
                    {isUnlocked ? (
                      <div className="space-y-1">
                        <div className="w-12 h-6 bg-white/90 rounded border border-gray-300 mx-auto shadow-md flex items-center justify-center text-[8px] font-bold text-gray-900">
                          {jobDetails.totalPages}p DOC
                        </div>
                        <span className="text-[10px] font-extrabold text-emerald-300 block">
                          DOOR OPEN
                        </span>
                      </div>
                    ) : isTargetBay && activeStep === "enter_pin" ? (
                      <div className="text-[10px] font-mono text-cyan-300">
                        Awaiting PIN...
                      </div>
                    ) : bay.status === "OCCUPIED" ? (
                      <div className="text-[10px] text-gray-400">
                        In Use
                      </div>
                    ) : (
                      <div className="text-[10px] text-gray-400">
                        Empty / Locked
                      </div>
                    )}
                  </div>

                  <div className="pt-1.5 border-t border-white/5 flex items-center justify-center gap-1 text-[10px]">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isUnlocked
                          ? "bg-emerald-400 animate-ping"
                          : bay.status === "OCCUPIED"
                          ? "bg-amber-400"
                          : "bg-gray-400"
                      }`}
                    />
                    <span className="font-semibold text-gray-300">
                      {isUnlocked ? "UNLATCHED" : bay.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Technology Explanation Footer */}
          <div className="p-4 rounded-xl bg-[#060c20] border border-[#1b2b5d] space-y-2 text-xs text-gray-300">
            <div className="font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              Vendoprint Patented Hardware Innovations:
            </div>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-1">
              <li>Smart Slot-Sorting System delivers printouts directly into isolated compartments.</li>
              <li>Dual optical sensors detect document removal before triggering compartment lock.</li>
              <li>High-speed thermal duplex engine outputs at 45 pages per minute.</li>
              <li>100% cashless, zero human clerk contact, 24/7 autonomous uptime.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
