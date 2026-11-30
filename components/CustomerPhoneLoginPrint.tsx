import React, { useState, useEffect } from 'react';
import {
  Smartphone, Lock, ArrowRight, CheckCircle2, ShieldCheck, Printer,
  FileText, Upload, RefreshCw, Zap, Store, CreditCard, ChevronRight,
  Eye, Check, Copy, AlertCircle, Sparkles, User, KeyRound, Award,
  Clock, Flame, HelpCircle, ArrowLeft, Layers, Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PrintQR } from './PrintQR';
import { EpogLogo } from './EpogLogo';
import { holdFileInCache, purgeCachedFile, recordMinimalPrintLog } from '../utils/epogCacheMemory';

export interface CustomerPhoneLoginPrintProps {
  initialSessionId?: string;
  initialKioskId?: string;
  initialKioskName?: string;
  onJobSpoolComplete?: (job: {
    id: string;
    source: string;
    file: string;
    pages: number;
    copies: number;
    color: string;
    type: string;
    status: string;
    time: string;
    phone?: string;
  }) => void;
  onExitToKiosk?: () => void;
  isStandaloneMobile?: boolean;
}

interface UploadedDoc {
  id: string;
  name: string;
  size: string;
  pages: number;
  type: string;
  previewUrl?: string;
  cacheId?: string;
}

const PRESET_DEMO_DOCS: UploadedDoc[] = [
  { id: 'preset-1', name: 'College_Notes_Unit4.pdf', size: '1.8 MB', pages: 6, type: 'PDF Document' },
  { id: 'preset-2', name: 'eAadhaar_PVC_SmartCard.pdf', size: '640 KB', pages: 1, type: 'Govt KYC Card' },
  { id: 'preset-3', name: 'Resume_Job_Application.docx', size: '420 KB', pages: 2, type: 'Word Document' },
  { id: 'preset-4', name: 'Passport_Size_Photos_8Pack.jpg', size: '3.2 MB', pages: 1, type: 'Photo Sheet' },
];

export const CustomerPhoneLoginPrint: React.FC<CustomerPhoneLoginPrintProps> = ({
  initialSessionId = 'EPOG-742918',
  initialKioskId = 'kiosk-01',
  initialKioskName = 'Counter #01 - Front Desk Express Xerox',
  onJobSpoolComplete,
  onExitToKiosk,
  isStandaloneMobile = false,
}) => {
  // Navigation steps: 'login' | 'otp' | 'upload_config' | 'payment' | 'printing_success'
  const [step, setStep] = useState<'login' | 'otp' | 'upload_config' | 'payment' | 'printing_success'>('login');

  // Login credentials
  const [phone, setPhone] = useState('9876543210');
  const [otp, setOtp] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState<{ name: string; phone: string; walletBalance: number } | null>(null);

  // Kiosk connection details
  const [sessionId] = useState(initialSessionId);
  const [kioskId] = useState(initialKioskId);
  const [kioskName] = useState(initialKioskName);

  // Multiple Document Queue
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDoc[]>([PRESET_DEMO_DOCS[0]]);
  const [colorMode, setColorMode] = useState<'bw' | 'color'>('bw');
  const [copies, setCopies] = useState<number>(1);
  const [duplex, setDuplex] = useState<'single' | 'double'>('double');
  const [paperType, setPaperType] = useState<'standard' | 'bond' | 'glossy'>('standard');
  const [binding, setBinding] = useState<'none' | 'staple' | 'spiral' | 'lamination'>('none');

  // Spooling animation state
  const [spoolProgress, setSpoolProgress] = useState(0);
  const [spoolStatusText, setSpoolStatusText] = useState('Initiating Handshake...');
  const [releasePin, setReleasePin] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());
  const [copiedPin, setCopiedPin] = useState(false);

  // Auto-login if guest pass clicked
  const handleGuestLogin = () => {
    setIsLoggedIn(true);
    setUserProfile({
      name: 'Guest Customer',
      phone: '+91 ' + phone,
      walletBalance: 120,
    });
    setStep('upload_config');
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '8421' || otp.length >= 4) {
      setIsLoggedIn(true);
      setUserProfile({
        name: 'Rahul Sharma',
        phone: '+91 ' + phone,
        walletBalance: 250,
      });
      setStep('upload_config');
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.7 } });
    } else {
      alert('Invalid OTP. Please enter 8421 or click "Auto-fill Demo OTP"');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newEntries: UploadedDoc[] = [];
    for (const file of Array.from(files) as File[]) {
      const isImage = /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);
      const estimatedPages = isImage ? 1 : Math.floor(Math.random() * 5) + 2;
      const cached = await holdFileInCache(file, { ttlSeconds: 300 });
      newEntries.push({
        id: `MOBDOC-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
        name: file.name,
        size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
        pages: estimatedPages,
        type: file.type || 'Custom Upload',
        cacheId: cached.cacheId,
      });
    }
    setUploadedDocs((prev) => [...prev, ...newEntries]);
    e.target.value = '';
  };

  const togglePresetDoc = (doc: UploadedDoc) => {
    setUploadedDocs((prev) => {
      const exists = prev.some((d) => d.name === doc.name);
      if (exists && prev.length > 1) {
        return prev.filter((d) => d.name !== doc.name);
      }
      if (!exists) {
        return [...prev, { ...doc, id: `${doc.id}-${Date.now()}` }];
      }
      return prev;
    });
  };

  const totalDocPages = uploadedDocs.reduce((sum, d) => sum + d.pages, 0);

  // Pricing calculation in Indian Rupees (₹)
  const calculateTotal = () => {
    if (totalDocPages === 0) return 0;
    const pageRate = colorMode === 'bw' ? 2 : 10;
    let base = totalDocPages * pageRate * copies;
    if (duplex === 'double' && totalDocPages > 1) {
      base = Math.max(2, Math.round(base * 0.9)); // 10% eco discount
    }
    if (paperType === 'bond') base += totalDocPages * copies * 2;
    if (paperType === 'glossy') base += totalDocPages * copies * 15;
    if (binding === 'staple') base += 2 * copies;
    if (binding === 'spiral') base += 35 * copies;
    if (binding === 'lamination') base += 15 * totalDocPages * copies;
    return base;
  };

  const totalAmount = calculateTotal();

  // Spooling to Kiosk
  const handleSendAndPrint = () => {
    if (uploadedDocs.length === 0) return;
    setStep('payment');
    setSpoolProgress(15);
    setSpoolStatusText(`Handshaking with ${kioskName.split(' - ')[0]}...`);

    setTimeout(() => {
      setSpoolProgress(45);
      setSpoolStatusText(`Uploading ${uploadedDocs.length} file${uploadedDocs.length > 1 ? 's' : ''} over encrypted TLS channel...`);
    }, 700);

    setTimeout(() => {
      setSpoolProgress(75);
      setSpoolStatusText('Rasterizing pages & spooling to counter queue...');
    }, 1500);

    setTimeout(() => {
      setSpoolProgress(100);
      setSpoolStatusText('Print job accepted! Generating Pickup PIN...');
      setStep('printing_success');
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });

      const batchLabel =
        uploadedDocs.length === 1
          ? uploadedDocs[0].name
          : `${uploadedDocs[0].name} (+${uploadedDocs.length - 1} more)`;

      const newJob = {
        id: `MOB-${releasePin}`,
        source: 'Phone QR Scan',
        file: batchLabel,
        pages: totalDocPages,
        copies: copies,
        color: colorMode === 'bw' ? 'B/W' : 'Color',
        type: `${paperType.toUpperCase()} • ${duplex === 'double' ? 'Duplex' : 'Single'}${binding !== 'none' ? ` +${binding}` : ''}`,
        status: 'Queued',
        time: 'Just now',
        phone: userProfile?.phone || `+91 ${phone}`,
      };

      // Notify parent app
      if (onJobSpoolComplete) {
        onJobSpoolComplete(newJob);
      }

      // Log strictly Customer Mobile Number, B/W or Colour prints, Paper Size & purge temp file caches
      const totalPrints = totalDocPages * copies;
      recordMinimalPrintLog({
        mobileNumber: userProfile?.phone || phone,
        bwPrints: colorMode === 'bw' ? totalPrints : 0,
        colorPrints: colorMode === 'color' ? totalPrints : 0,
        paperSize: paperType,
        purgeCacheId: uploadedDocs[0]?.cacheId,
      });
      uploadedDocs.forEach((d) => {
        if (d.cacheId) {
          purgeCachedFile(d.cacheId);
        }
      });

      // Also dispatch cross-tab event
      try {
        window.dispatchEvent(new CustomEvent('epog-remote-print-job', { detail: newJob }));
        const currentQueued = JSON.parse(localStorage.getItem('epog_spool_queue') || '[]');
        currentQueued.unshift(newJob);
        localStorage.setItem('epog_spool_queue', JSON.stringify(currentQueued));
      } catch (err) {
        // ignore storage quota issues
      }
    }, 2400);
  };

  const handleCopyReleasePin = () => {
    navigator.clipboard?.writeText(releasePin);
    setCopiedPin(true);
    setTimeout(() => setCopiedPin(false), 2000);
  };

  return (
    <div className={`w-full max-w-md mx-auto ${isStandaloneMobile ? 'min-h-screen' : 'my-4'} flex flex-col bg-[#070b1e] border border-[#1d2753] rounded-[2.5rem] shadow-2xl text-slate-100 overflow-hidden relative font-sans`}>
      {/* PHONE STATUS NOTCH BAR */}
      <div className="bg-[#050816] px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-mono text-gray-400 border-b border-[#12193b]">
        <div className="flex items-center gap-2 font-bold text-white">
          <EpogLogo size="sm" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">5G READY</span>
          <span>100%</span>
        </div>
      </div>

      {/* PAIRED KIOSK BANNER */}
      <div className="bg-gradient-to-r from-cyan-950/80 via-[#0d173d] to-indigo-950/80 px-4 py-2.5 border-b border-[#1e2a58] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
          <div className="truncate">
            <div className="text-[10px] text-cyan-300 font-mono font-bold uppercase tracking-wider">
              PAIRED TO COUNTER
            </div>
            <div className="font-bold text-white text-[11.5px] truncate">
              {kioskName}
            </div>
          </div>
        </div>

        {onExitToKiosk && (
          <button
            onClick={onExitToKiosk}
            className="shrink-0 px-2.5 py-1 rounded-lg bg-[#141d44] hover:bg-[#1a275e] border border-cyan-500/30 text-cyan-300 text-[10px] font-bold transition-all"
            title="Return to Kiosk Terminal"
          >
            Exit Phone
          </button>
        )}
      </div>

      {/* BODY CONTENT CONTAINER */}
      <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
        {/* ========================================================================= */}
        {/* STEP 1: PHONE LOGIN                                                       */}
        {/* ========================================================================= */}
        {step === 'login' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center pt-2">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mx-auto mb-2.5 shadow-lg shadow-cyan-500/10">
                <Smartphone size={28} />
              </div>
              <h2 className="text-xl font-black text-white">Login to Print from Phone</h2>
              <p className="text-xs text-gray-400 mt-1">
                Enter your mobile number to pair with <b>{kioskName.split(' - ')[0]}</b> and upload documents instantly.
              </p>
            </div>

            <form onSubmit={handleRequestOtp} className="space-y-3 bg-[#0c1230] p-4 rounded-2xl border border-[#1f2b5c]">
              <div>
                <label className="text-[10.5px] font-bold text-gray-300 block mb-1 uppercase tracking-wider">
                  Mobile Number (India)
                </label>
                <div className="flex rounded-xl bg-[#070b20] border-2 border-cyan-500/40 focus-within:border-cyan-400 overflow-hidden">
                  <div className="px-3 flex items-center gap-1.5 bg-[#10183e] border-r border-[#1e2a58] text-xs font-bold text-white">
                    <span>🇮🇳</span>
                    <span>+91</span>
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className="w-full px-3 py-2.5 text-base font-mono font-bold text-cyan-300 bg-transparent focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/25 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <span>Get 4-Digit OTP</span>
                <ArrowRight size={15} />
              </button>
            </form>

            {/* QUICK 1-TAP GUEST ACCESS */}
            <div className="relative text-center my-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#1a2350]" />
              </div>
              <span className="relative px-3 bg-[#070b1e] text-[10px] text-gray-500 uppercase font-mono">
                OR ZERO-WAIT OPTION
              </span>
            </div>

            <button
              onClick={handleGuestLogin}
              className="w-full py-3 rounded-xl bg-[#10183e] hover:bg-[#162152] border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-98 shadow-md"
            >
              <Zap size={15} className="text-amber-400 animate-pulse" />
              <span>⚡ 1-Tap Instant Guest Pass (Skip OTP)</span>
            </button>

            {/* SECURITY PILL */}
            <div className="p-2.5 rounded-xl bg-[#090e29] border border-[#16204a] flex items-center justify-center gap-1.5 text-[10.5px] text-gray-400">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>Session: <b className="text-white font-mono">{sessionId}</b> • Auto-cleans upon logout</span>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: OTP VERIFICATION                                                  */}
        {/* ========================================================================= */}
        {step === 'otp' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center pt-2">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-300 flex items-center justify-center mx-auto mb-2.5 shadow-lg shadow-amber-500/10">
                <Lock size={26} />
              </div>
              <h2 className="text-xl font-black text-white">Enter 4-Digit OTP</h2>
              <p className="text-xs text-gray-400 mt-1">
                Sent to <b className="text-cyan-300">+91 {phone}</b>
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-3 bg-[#0c1230] p-4 rounded-2xl border border-[#1f2b5c]">
              <div className="text-center">
                <input
                  type="text"
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="8421"
                  className="w-44 mx-auto text-center text-3xl font-mono font-black tracking-widest py-2 rounded-xl bg-[#070b20] border-2 border-cyan-400 text-cyan-300 focus:outline-none"
                  autoFocus
                />
              </div>

              {/* QUICK DEMO AUTOFILL */}
              <button
                type="button"
                onClick={() => setOtp('8421')}
                className="w-full py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold hover:bg-cyan-500/25 transition-colors"
              >
                ⚡ Click to Auto-Fill Demo OTP: 8421
              </button>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={16} />
                <span>Verify & Enter Print Hub</span>
              </button>

              <button
                type="button"
                onClick={() => setStep('login')}
                className="w-full text-center text-[11px] text-gray-400 hover:text-white pt-1"
              >
                ← Change Mobile Number
              </button>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: UPLOAD & CONFIGURE PRINT JOB                                      */}
        {/* ========================================================================= */}
        {step === 'upload_config' && (
          <div className="space-y-4 animate-fadeIn">
            {/* USER LOGGED IN HEADER */}
            <div className="bg-[#0b102b] border border-[#1d2754] rounded-2xl p-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-300 font-bold flex items-center justify-center font-mono">
                  {userProfile?.name.charAt(0) || 'U'}
                </div>
                <div>
                  <div className="font-bold text-white text-[11.5px]">{userProfile?.name}</div>
                  <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 size={10} />
                    <span>Logged In • {userProfile?.phone}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[9px] text-gray-400 font-mono">BALANCE</div>
                <div className="text-xs font-mono font-bold text-cyan-300">₹{userProfile?.walletBalance}</div>
              </div>
            </div>

            {/* NATIVE MULTIPLE FILE PICKER ZONE */}
            <div className="bg-[#0c1230] border-2 border-dashed border-cyan-400/50 hover:border-cyan-400 rounded-2xl p-4 text-center relative group cursor-pointer transition-all">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
              />
              <Upload size={24} className="text-cyan-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-xs text-white">Tap to Add Multiple Files from Phone</div>
              <div className="text-[10px] text-gray-400 mt-0.5">Select multiple PDFs, Photos &amp; Docs</div>
            </div>

            {/* OR 1-TAP DEMO PRESET PICKER */}
            <div>
              <div className="text-[10.5px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>Tap to Add / Toggle Preset Docs</span>
                <span className="text-[9.5px] text-cyan-400 font-mono">Multi-Select</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {PRESET_DEMO_DOCS.map((doc) => {
                  const isChosen = uploadedDocs.some((d) => d.name === doc.name);
                  return (
                    <button
                      key={doc.name}
                      onClick={() => togglePresetDoc(doc)}
                      className={`p-2 rounded-xl text-left border transition-all ${
                        isChosen
                          ? 'bg-cyan-500/15 border-cyan-400 shadow-md shadow-cyan-500/10'
                          : 'bg-[#090d24] border-[#18234e] hover:border-gray-600'
                      }`}
                    >
                      <div className="text-[10.5px] font-bold text-white truncate">{doc.name}</div>
                      <div className="text-[9.5px] text-gray-400 font-mono mt-0.5">
                        {doc.pages} pg • {doc.size}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* QUEUED MULTIPLE DOCUMENTS LIST */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10.5px] text-gray-400 font-mono">
                <span>Queued Files ({uploadedDocs.length})</span>
                <span className="text-cyan-300 font-bold">{totalDocPages} Total Pages</span>
              </div>
              {uploadedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-[#0e163b] border border-[#232f62] rounded-xl p-2.5 flex items-center justify-between text-xs gap-2"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                      <FileText size={14} />
                    </div>
                    <div className="truncate">
                      <div className="font-bold text-white text-[11px] truncate">{doc.name}</div>
                      <div className="text-[10px] text-cyan-300 font-mono">
                        {doc.pages} Pages • {doc.size}
                      </div>
                    </div>
                  </div>
                  {uploadedDocs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (doc.cacheId) purgeCachedFile(doc.cacheId);
                        setUploadedDocs((prev) => prev.filter((d) => d.id !== doc.id));
                      }}
                      className="text-rose-300 hover:text-rose-200 text-[10px] font-bold px-2 py-1 rounded bg-rose-500/10 shrink-0"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* PRINT SETTINGS MATRIX */}
            <div className="bg-[#0b102b] border border-[#1b2552] rounded-2xl p-3.5 space-y-3 text-xs">
              {/* COLOR VS B/W */}
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  Color Output
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setColorMode('bw')}
                    className={`py-2 px-2 rounded-xl font-bold border flex items-center justify-center gap-1.5 transition-all ${
                      colorMode === 'bw'
                        ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black'
                        : 'bg-[#070b20] border-[#1e2a56] text-gray-300'
                    }`}
                  >
                    <span>Black & White</span>
                    <span className="text-[10px] font-mono">₹2/pg</span>
                  </button>
                  <button
                    onClick={() => setColorMode('color')}
                    className={`py-2 px-2 rounded-xl font-bold border flex items-center justify-center gap-1.5 transition-all ${
                      colorMode === 'color'
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black'
                        : 'bg-[#070b20] border-[#1e2a56] text-gray-300'
                    }`}
                  >
                    <span>Full Color</span>
                    <span className="text-[10px] font-mono">₹10/pg</span>
                  </button>
                </div>
              </div>

              {/* COPIES & DUPLEX */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Copies
                  </label>
                  <div className="flex items-center bg-[#070b20] border border-[#1e2a56] rounded-xl p-1">
                    <button
                      onClick={() => setCopies(Math.max(1, copies - 1))}
                      className="w-7 h-7 rounded-lg bg-[#141c42] text-white font-bold flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-mono font-bold text-white text-xs">{copies}</span>
                    <button
                      onClick={() => setCopies(copies + 1)}
                      className="w-7 h-7 rounded-lg bg-cyan-400 text-black font-bold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Print Sides
                  </label>
                  <div className="grid grid-cols-2 gap-1 bg-[#070b20] p-1 rounded-xl border border-[#1e2a56]">
                    <button
                      onClick={() => setDuplex('single')}
                      className={`py-1.5 rounded-lg text-[10.5px] font-bold transition-all ${
                        duplex === 'single' ? 'bg-cyan-400 text-black' : 'text-gray-400'
                      }`}
                    >
                      Single
                    </button>
                    <button
                      onClick={() => setDuplex('double')}
                      className={`py-1.5 rounded-lg text-[10.5px] font-bold transition-all ${
                        duplex === 'double' ? 'bg-cyan-400 text-black' : 'text-gray-400'
                      }`}
                    >
                      Duplex
                    </button>
                  </div>
                </div>
              </div>

              {/* PAPER TYPE & FINISHING */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Paper
                  </label>
                  <select
                    value={paperType}
                    onChange={(e) => setPaperType(e.target.value as any)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl py-2 px-2 text-xs font-bold text-white focus:outline-none"
                  >
                    <option value="standard">Standard 75 GSM</option>
                    <option value="bond">100 GSM Bond (+₹2)</option>
                    <option value="glossy">Glossy Photo (+₹15)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Finishing
                  </label>
                  <select
                    value={binding}
                    onChange={(e) => setBinding(e.target.value as any)}
                    className="w-full bg-[#070b20] border border-[#1e2a56] rounded-xl py-2 px-2 text-xs font-bold text-white focus:outline-none"
                  >
                    <option value="none">No Finishing</option>
                    <option value="staple">Corner Staple (+₹2)</option>
                    <option value="spiral">Spiral Binding (+₹35)</option>
                    <option value="lamination">Lamination (+₹15/pg)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* LIVE PRICE SUMMARY & INSTANT SPOOL BUTTON */}
            <div className="bg-gradient-to-r from-[#0d163e] to-[#09102c] border border-cyan-500/40 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="text-[9.5px] font-mono text-gray-400 font-bold uppercase">TOTAL PAYABLE</div>
                <div className="text-2xl font-black text-cyan-300 font-mono">₹{totalAmount}</div>
                <div className="text-[9.5px] text-gray-400">
                  {uploadedDocs.length} file{uploadedDocs.length > 1 ? 's' : ''} · {totalDocPages * copies} pages • {colorMode === 'bw' ? 'B/W' : 'Color'}
                </div>
              </div>

              <button
                onClick={handleSendAndPrint}
                className="py-3 px-5 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 font-black text-xs shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-98 transition-all flex items-center gap-2"
              >
                <span>Send & Print</span>
                <Send size={15} />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 4: SPOOLING / HARDWARE RASTERIZATION PROGRESS                         */}
        {/* ========================================================================= */}
        {step === 'payment' && (
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-3xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mx-auto border border-cyan-400/40 shadow-xl shadow-cyan-500/20">
              <RefreshCw size={32} className="animate-spin text-cyan-400" />
            </div>

            <div>
              <h3 className="text-lg font-black text-white">Transmitting to {kioskName.split(' - ')[0]}</h3>
              <p className="text-xs text-cyan-300 font-mono mt-1">{spoolStatusText}</p>
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full bg-[#0a0f2b] h-3 rounded-full overflow-hidden border border-[#1b2552] max-w-xs mx-auto p-0.5">
              <div
                className="bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${spoolProgress}%` }}
              />
            </div>

            <div className="text-[11px] font-mono text-gray-400">
              Encrypted Spool Token: <span className="text-white font-bold">{sessionId}</span>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 5: PRINTING SUCCESS & PICKUP PASS                                     */}
        {/* ========================================================================= */}
        {step === 'printing_success' && (
          <div className="space-y-4 text-center animate-fadeIn">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-400/40 shadow-lg shadow-emerald-500/20">
              <CheckCircle2 size={30} />
            </div>

            <div>
              <h2 className="text-xl font-black text-white">Print Job Released!</h2>
              <p className="text-xs text-gray-300 mt-1">
                Your document is now printing at <b>{kioskName}</b>
              </p>
            </div>

            {/* PICKUP PIN & BARCODE CARD */}
            <div className="bg-[#0b102b] border-2 border-emerald-500/40 rounded-3xl p-4 space-y-3 relative overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-[#1b2756]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-mono text-white font-bold text-[11px]">STATUS: PRINTING</span>
                </div>
                <div className="text-[10px] font-mono text-emerald-300">EST. 15 SECONDS</div>
              </div>

              <div className="text-left">
                <div className="text-[9.5px] font-mono font-bold text-gray-400 uppercase">
                  Counter Pickup PIN Code
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="text-3xl font-black font-mono text-cyan-300 tracking-widest">
                    {releasePin}
                  </div>
                  <button
                    onClick={handleCopyReleasePin}
                    className="px-2.5 py-1.5 rounded-lg bg-[#141d48] text-cyan-300 text-xs font-bold border border-cyan-500/30 flex items-center gap-1 hover:bg-[#1a255c]"
                  >
                    <Copy size={12} />
                    <span>{copiedPin ? 'Copied!' : 'Copy PIN'}</span>
                  </button>
                </div>
              </div>

              {/* OPTIONAL MINI PICKUP QR */}
              <div className="bg-white p-2.5 rounded-xl inline-block shadow-inner">
                <PrintQR
                  value={`epog://pickup?pin=${releasePin}&kiosk=${kioskId}&files=${uploadedDocs.length}`}
                  size={100}
                />
              </div>

              <div className="text-[10px] text-gray-400">
                Show this PIN or QR code to the counter operator if collection requires manual verification.
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  setStep('upload_config');
                  setReleasePin(Math.floor(1000 + Math.random() * 9000).toString());
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Printer size={15} />
                <span>Print Another Document</span>
              </button>

              {onExitToKiosk && (
                <button
                  onClick={onExitToKiosk}
                  className="w-full py-2.5 rounded-xl bg-[#11183c] hover:bg-[#172250] border border-[#222e5a] text-cyan-300 text-xs font-bold transition-colors"
                >
                  Return to Kiosk Terminal View
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER BAR WITH COMPLIANCE BADGE */}
      <div className="bg-[#050816] px-4 py-2 border-t border-[#12193b] flex items-center justify-between text-[10px] text-gray-400 font-mono">
        <div className="flex items-center gap-1">
          <ShieldCheck size={11} className="text-emerald-400" />
          <span>DoD 5220.22-M Zero Trace</span>
        </div>
        <div className="text-cyan-300 font-bold">ePOG Cloud 5G</div>
      </div>
    </div>
  );
};

export default CustomerPhoneLoginPrint;
