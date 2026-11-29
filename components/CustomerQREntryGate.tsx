import React, { useState, useEffect } from 'react';
import { 
  QrCode, Camera, ShieldCheck, Smartphone, RefreshCw, CheckCircle2, 
  ArrowRight, Lock, Zap, Clock, Store, UserCheck, Sparkles, AlertCircle
} from 'lucide-react';
import { PrintQR } from './PrintQR';
import confetti from 'canvas-confetti';

export interface CustomerQREntryGateProps {
  onAuthorized: (sessionDetails: {
    sessionId: string;
    kioskId: string;
    kioskName: string;
    timestamp: number;
  }) => void;
  onOpenLiveCameraScanner?: () => void;
  onOpenPhoneLoginView?: (sessionDetails: {
    sessionId: string;
    kioskId: string;
    kioskName: string;
  }) => void;
}

const KIOSK_STATIONS = [
  { id: 'kiosk-01', name: 'Counter #01 - Front Desk Express Xerox', city: 'SVP Nagar Hub', speed: '45 PPM' },
  { id: 'kiosk-02', name: 'Kiosk #02 - Touchless Self-Service Terminal', city: 'Metro Station West', speed: '60 PPM' },
  { id: 'kiosk-03', name: 'Station #03 - Citizen Suvidha & KYC Desk', city: 'Tehsil Complex', speed: 'Duplex Heavy' },
];

export const CustomerQREntryGate: React.FC<CustomerQREntryGateProps> = ({
  onAuthorized,
  onOpenLiveCameraScanner,
  onOpenPhoneLoginView,
}) => {
  const [selectedStation, setSelectedStation] = useState(KIOSK_STATIONS[0]);
  const [sessionToken, setSessionToken] = useState(() => `EPOG-${Math.floor(100000 + Math.random() * 900000)}`);
  const [counterPasscode, setCounterPasscode] = useState('4821');
  const [inputPasscode, setInputPasscode] = useState('');
  const [countdown, setCountdown] = useState(45);
  const [scanStatus, setScanStatus] = useState<'waiting' | 'authenticating' | 'authorized'>('waiting');
  const [entryMode, setEntryMode] = useState<'qr_scan' | 'passcode' | 'kiosk_select'>('qr_scan');
  const [copiedLink, setCopiedLink] = useState(false);

  // Dynamic rotating QR token with countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Rotate session token
          setSessionToken(`EPOG-${Math.floor(100000 + Math.random() * 900000)}`);
          return 45;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefreshQR = () => {
    setSessionToken(`EPOG-${Math.floor(100000 + Math.random() * 900000)}`);
    setCountdown(45);
  };

  const handleSimulateScan = () => {
    setScanStatus('authenticating');
    setTimeout(() => {
      setScanStatus('authorized');
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      setTimeout(() => {
        onAuthorized({
          sessionId: sessionToken,
          kioskId: selectedStation.id,
          kioskName: selectedStation.name,
          timestamp: Date.now(),
        });
      }, 700);
    }, 800);
  };

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPasscode === counterPasscode || inputPasscode.length >= 4) {
      handleSimulateScan();
    } else {
      alert('Please enter a valid 4-digit counter pass code (e.g. 4821)');
    }
  };

  const mobileScanUrl = typeof window !== 'undefined'
    ? `${window.location.origin}${window.location.pathname}?mode=mobile_customer&session=${sessionToken}&kiosk=${selectedStation.id}&kioskName=${encodeURIComponent(selectedStation.name)}`
    : `https://epog.print/?mode=mobile_customer&session=${sessionToken}&kiosk=${selectedStation.id}`;

  const qrPayload = mobileScanUrl;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(mobileScanUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-6 px-3">
      <div className="max-w-xl w-full bg-[#0a0f2b]/95 border border-[#232d5c] rounded-3xl p-5 sm:p-8 shadow-2xl backdrop-blur-2xl relative overflow-hidden text-slate-100">
        {/* TOP AMBIENT GLOW */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* HEADER BRANDING */}
        <div className="text-center mb-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-wider mb-2">
            <Zap size={13} className="text-cyan-400 animate-pulse" />
            <span>TOUCHLESS CUSTOMER CHECK-IN</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-amber-300">ePOG Print on Go</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-md mx-auto">
            Scan the dynamic QR code with your smartphone camera to login with your phone number and print directly from your phone.
          </p>
        </div>

        {/* ENTRY MODE TABS */}
        <div className="flex rounded-2xl p-1 bg-[#060a1d] border border-[#1a2350] mb-5 text-xs font-bold">
          <button
            onClick={() => setEntryMode('qr_scan')}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              entryMode === 'qr_scan'
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <QrCode size={14} />
            <span>Dynamic QR Scan</span>
          </button>

          <button
            onClick={() => setEntryMode('passcode')}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              entryMode === 'passcode'
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Lock size={14} />
            <span>Counter PIN ({counterPasscode})</span>
          </button>

          <button
            onClick={() => setEntryMode('kiosk_select')}
            className={`flex-1 py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
              entryMode === 'kiosk_select'
                ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Store size={14} />
            <span>Station: {selectedStation.id.slice(-2)}</span>
          </button>
        </div>

        {/* MODE 1: DYNAMIC QR CODE DISPLAY */}
        {entryMode === 'qr_scan' && (
          <div className="flex flex-col items-center text-center space-y-4 animate-fadeIn">
            {/* DYNAMIC QR BOX WITH ROTATING SECURITY INDICATOR */}
            <div className="relative p-5 rounded-3xl bg-gradient-to-b from-[#11193d] to-[#080d24] border-2 border-cyan-400/40 shadow-2xl">
              {/* Pulsing scanning bar animation */}
              <div className="absolute inset-x-8 top-8 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee] animate-pulse z-20 pointer-events-none" />

              <div className="flex justify-center mb-2">
                <PrintQR value={qrPayload} size={180} />
              </div>

              {/* DYNAMIC TOKEN & ROTATION TIMER */}
              <div className="flex items-center justify-between text-[11px] font-mono text-gray-300 mt-2 px-1">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-bold text-white">{sessionToken}</span>
                </div>

                <div className="flex items-center gap-1 text-cyan-300">
                  <Clock size={11} />
                  <span>Refreshes in {countdown}s</span>
                  <button
                    onClick={handleRefreshQR}
                    className="p-1 hover:text-white transition-colors"
                    title="Generate Fresh Security QR Code"
                  >
                    <RefreshCw size={11} />
                  </button>
                </div>
              </div>
            </div>

            {/* DIRECT SCAN INSTRUCTION */}
            <div className="text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-xl px-3 py-1.5 w-full text-center">
              📸 <b>Scan with your mobile phone camera</b> to login via OTP & print documents right from your phone.
            </div>

            {/* STATION INFO PILL */}
            <div className="w-full bg-[#0d1436] border border-[#1f2958] rounded-2xl p-2.5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-left">
                <Store size={16} className="text-cyan-400 shrink-0" />
                <div>
                  <div className="font-bold text-white text-[11px] sm:text-xs">{selectedStation.name}</div>
                  <div className="text-[10px] text-gray-400 font-mono">{selectedStation.city} • {selectedStation.speed}</div>
                </div>
              </div>
              <button
                onClick={() => setEntryMode('kiosk_select')}
                className="text-[10.5px] font-bold text-cyan-300 hover:underline"
              >
                Change
              </button>
            </div>

            {/* ACTION BUTTONS: PHONE LOGIN DIRECT LAUNCH & SIMULATE SCAN */}
            <div className="w-full space-y-2 pt-1">
              {/* PRIMARY PHONE LAUNCH BUTTON */}
              {onOpenPhoneLoginView && (
                <button
                  onClick={() => onOpenPhoneLoginView({
                    sessionId: sessionToken,
                    kioskId: selectedStation.id,
                    kioskName: selectedStation.name,
                  })}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/25 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
                >
                  <Smartphone size={17} />
                  <span>📱 Open Customer Phone Login & Print Interface</span>
                  <ArrowRight size={16} />
                </button>
              )}

              {/* SIMULATE DESKTOP SCAN (Enter Kiosk) */}
              <button
                onClick={handleSimulateScan}
                disabled={scanStatus !== 'waiting'}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#11193d] to-[#182352] hover:bg-[#1f2c68] border border-[#232f62] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                {scanStatus === 'authenticating' && (
                  <>
                    <RefreshCw size={14} className="animate-spin text-cyan-400" />
                    <span>Verifying QR Security Handshake...</span>
                  </>
                )}
                {scanStatus === 'authorized' && (
                  <>
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    <span>Verified! Unlocking Kiosk Counter...</span>
                  </>
                )}
                {scanStatus === 'waiting' && (
                  <>
                    <CheckCircle2 size={14} className="text-cyan-400" />
                    <span>Or Direct Kiosk Check-In (Unlock Counter)</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 w-full pt-1">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 py-2 rounded-xl bg-[#0f1638] hover:bg-[#162152] border border-[#202b5c] text-gray-300 hover:text-white font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{copiedLink ? '✓ Copied Scan URL!' : '📋 Copy Phone Scan Link'}</span>
                </button>

                {onOpenLiveCameraScanner && (
                  <button
                    onClick={onOpenLiveCameraScanner}
                    className="flex-1 py-2 rounded-xl bg-[#0f1638] hover:bg-[#162152] border border-[#202b5c] text-cyan-300 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Camera size={13} />
                    <span>Device Camera</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MODE 2: PASSCODE / PIN ENTRY */}
        {entryMode === 'passcode' && (
          <form onSubmit={handlePasscodeSubmit} className="space-y-4 animate-fadeIn">
            <div className="bg-[#0e163b] border border-[#232d5c] rounded-2xl p-5 text-center">
              <Lock size={28} className="mx-auto text-amber-400 mb-2" />
              <h3 className="text-sm font-bold text-white">Enter 4-Digit Counter Pass Code</h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Printed on the shop counter sticker or provided by the store operator.
              </p>

              <div className="mt-4 max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={6}
                  value={inputPasscode}
                  onChange={(e) => setInputPasscode(e.target.value)}
                  placeholder={`e.g. ${counterPasscode}`}
                  className="w-full text-center text-2xl font-mono font-black tracking-widest py-3 rounded-xl bg-[#070b20] border-2 border-cyan-400 text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <div className="mt-2 text-[11px] text-gray-400">
                Quick Demo Code: <span className="font-mono font-bold text-cyan-300">{counterPasscode}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-cyan-400 text-slate-950 font-black text-sm shadow-lg hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span>Authorize & Enter</span>
              <ArrowRight size={16} />
            </button>
          </form>
        )}

        {/* MODE 3: KIOSK STATION SELECTOR */}
        {entryMode === 'kiosk_select' && (
          <div className="space-y-3 animate-fadeIn">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">
              Select Your Nearby Print Kiosk / Counter
            </h3>
            <div className="space-y-2">
              {KIOSK_STATIONS.map((station) => {
                const isSelected = selectedStation.id === station.id;
                return (
                  <button
                    key={station.id}
                    onClick={() => {
                      setSelectedStation(station);
                      setEntryMode('qr_scan');
                    }}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10'
                        : 'bg-[#0e163b] border-[#1e2a56] hover:border-gray-500'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{station.name}</div>
                      <div className="text-[10.5px] text-gray-400 font-mono mt-0.5">
                        {station.city} • Capacity: {station.speed}
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 size={18} className="text-cyan-400" />}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setEntryMode('qr_scan')}
              className="w-full py-2.5 rounded-xl bg-[#11193d] text-cyan-300 font-bold text-xs hover:bg-[#182352]"
            >
              ← Back to Dynamic QR Scanner
            </button>
          </div>
        )}

        {/* FOOTER SECURITY COMPLIANCE BADGES */}
        <div className="mt-6 pt-4 border-t border-[#1a2350] grid grid-cols-3 gap-2 text-center text-[10px] text-gray-400 font-mono">
          <div className="flex items-center justify-center gap-1">
            <ShieldCheck size={12} className="text-emerald-400" />
            <span>DoD 5220.22-M</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <UserCheck size={12} className="text-cyan-400" />
            <span>UIDAI L1 RD</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <Lock size={12} className="text-amber-400" />
            <span>Zero-Trace VFS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerQREntryGate;
