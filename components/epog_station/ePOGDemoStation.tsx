import React, { useState, useEffect, useMemo } from "react";
import {
  Printer, QrCode, Upload, FileText, CheckCircle2, Smartphone,
  Sliders, ShieldCheck, RefreshCw, Copy, Download, IndianRupee,
  Lock, ArrowRight, Layers, Monitor, Settings, Zap, AlertTriangle,
  Eye, Trash2, KeyRound, Activity, BarChart3, Check, Wifi, Store
} from "lucide-react";
import confetti from "canvas-confetti";
import { PrintQR } from "../PrintQR";
import { EpogLogo } from "../EpogLogo";
import {
  holdFileInCache,
  holdVolatileSampleInCache,
  purgeCachedFile,
  recordMinimalPrintLog,
} from "../../utils/epogCacheMemory";

export interface DemoStationJob {
  id: string;
  pin: string;
  fileName: string;
  pages: number;
  selectedPages: number[];
  bwPages: number;
  colorPages: number;
  copies: number;
  colorMode: "auto" | "bw" | "color";
  duplex: "single" | "duplex_long" | "duplex_short";
  paperStock: "75gsm" | "100gsm" | "210gsm_gloss";
  nUp: 1 | 2;
  finishing: "loose" | "staple" | "spiral";
  amount: number;
  paymentStatus: "paid" | "pending";
  status: "queued" | "rasterizing" | "printing" | "completed" | "shredded";
  progress: number;
  shredSecondsLeft: number;
  source: "Web Upload" | "Phone QR Scan" | "Station Express";
  createdAt: string;
  customerMobile: string;
  cacheId?: string;
  cacheIds?: string[];
}

export interface DemoBatchDoc {
  docId: string;
  fileName: string;
  fileSizeMb: number;
  totalPages: number;
  pageColorMap: Record<number, boolean>;
  selectedPages: number[];
  rangeInput: string;
  cacheId?: string;
}

export interface EPOGDemoStationProps {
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
  onClose?: () => void;
}

const SAMPLE_FILES = [
  { name: "Semester_Project_Thesis.pdf", sizeMb: 3.4, pages: 8, colorIndices: [1, 4, 7] },
  { name: "Boarding_Pass_&_Hotel_Voucher.pdf", sizeMb: 0.9, pages: 3, colorIndices: [1] },
  { name: "Property_Agreement_Draft.docx", sizeMb: 1.6, pages: 6, colorIndices: [] },
  { name: "Event_Poster_Color_Proof.png", sizeMb: 4.1, pages: 2, colorIndices: [1, 2] },
];

export const EPOGDemoStation: React.FC<EPOGDemoStationProps> = ({
  onSpoolJob,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"customer_flow" | "kiosk_terminal" | "operator_console">("customer_flow");

  // Station Configuration & Live Hardware Telemetry
  const [stationId] = useState("EPOG-STN-01");
  const [stationName, setStationName] = useState("ePOG Demo Station • Express Cloud Counter #01");
  const [stationCity, setStationCity] = useState("SVP Nagar Civic Hub");
  const [bwRate, setBwRate] = useState(2);
  const [colorRate, setColorRate] = useState(8);
  const [duplexDiscountPct, setDuplexDiscountPct] = useState(10);

  // Live Paper Tray & Toner Telemetry
  const [trayA4Plain, setTrayA4Plain] = useState(420);
  const [trayA4Bond, setTrayA4Bond] = useState(185);
  const [trayGlossy, setTrayGlossy] = useState(90);
  const [tonerLevels, setTonerLevels] = useState({ black: 86, cyan: 74, magenta: 79, yellow: 82 });

  // Customer Multiple Document Upload & Configuration State
  const [customerMobile, setCustomerMobile] = useState("9876543210");
  const [batchDocs, setBatchDocs] = useState<DemoBatchDoc[]>(() => {
    const first = SAMPLE_FILES[0];
    const map: Record<number, boolean> = {};
    for (let i = 1; i <= first.pages; i++) {
      map[i] = first.colorIndices.includes(i);
    }
    return [
      {
        docId: "DOC-INIT-1",
        fileName: first.name,
        fileSizeMb: first.sizeMb,
        totalPages: first.pages,
        pageColorMap: map,
        selectedPages: Array.from({ length: first.pages }, (_, i) => i + 1),
        rangeInput: `1-${first.pages}`,
      },
    ];
  });
  const [activeDocId, setActiveDocId] = useState<string>("DOC-INIT-1");

  const activeDoc = useMemo(
    () => batchDocs.find((d) => d.docId === activeDocId) || batchDocs[0],
    [batchDocs, activeDocId]
  );

  const fileName = activeDoc?.fileName || "No file selected";
  const fileSizeMb = activeDoc?.fileSizeMb || 0;
  const totalPages = activeDoc?.totalPages || 0;
  const pageColorMap = activeDoc?.pageColorMap || {};
  const selectedPages = activeDoc?.selectedPages || [];
  const rangeInput = activeDoc?.rangeInput || "";
  const activeCacheId = activeDoc?.cacheId;

  const [colorMode, setColorMode] = useState<"auto" | "bw" | "color">("auto");
  const [duplex, setDuplex] = useState<"single" | "duplex_long" | "duplex_short">("duplex_long");
  const [paperStock, setPaperStock] = useState<"75gsm" | "100gsm" | "210gsm_gloss">("75gsm");
  const [nUp, setNUp] = useState<1 | 2>(1);
  const [copies, setCopies] = useState(1);
  const [finishing, setFinishing] = useState<"loose" | "staple" | "spiral">("loose");

  // Payment & Release Workflow
  const [checkoutStep, setCheckoutStep] = useState<"configure" | "pay_upi" | "ready_pin">("configure");
  const [latestCreatedJob, setLatestCreatedJob] = useState<DemoStationJob | null>(null);
  const [copiedPin, setCopiedPin] = useState(false);

  // Kiosk Terminal Keypad & Queue State
  const [keypadPin, setKeypadPin] = useState("");
  const [stationQueue, setStationQueue] = useState<DemoStationJob[]>([
    {
      id: "STN-8841",
      pin: "4921",
      fileName: "Aadhaar_Update_Form.pdf",
      pages: 2,
      selectedPages: [1, 2],
      bwPages: 1,
      colorPages: 1,
      copies: 1,
      colorMode: "auto",
      duplex: "single",
      paperStock: "100gsm",
      nUp: 1,
      finishing: "loose",
      amount: 12,
      paymentStatus: "paid",
      status: "queued",
      progress: 0,
      shredSecondsLeft: 60,
      source: "Phone QR Scan",
      createdAt: "1 min ago",
      customerMobile: "+91 9876543210",
    },
  ]);

  // Rotation token for station QR pairing
  const [stationToken, setStationToken] = useState(() => `EPOG-DM-${Math.floor(1000 + Math.random() * 9000)}`);
  const [qrCountdown, setQrCountdown] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setQrCountdown((prev) => {
        if (prev <= 1) {
          setStationToken(`EPOG-DM-${Math.floor(1000 + Math.random() * 9000)}`);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Active printing & zero-trace auto-shred simulation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setStationQueue((prev) =>
        prev.map((job) => {
          if (job.status === "rasterizing") {
            const next = job.progress + 25;
            if (next >= 100) {
              return { ...job, status: "printing", progress: 15 };
            }
            return { ...job, progress: next };
          }
          if (job.status === "printing") {
            const next = job.progress + 20;
            if (next >= 100) {
              return { ...job, status: "completed", progress: 100, shredSecondsLeft: 15 };
            }
            return { ...job, progress: next };
          }
          if (job.status === "completed") {
            if (job.shredSecondsLeft <= 1) {
              if (job.cacheId) purgeCachedFile(job.cacheId);
              if (job.cacheIds) job.cacheIds.forEach((cid) => purgeCachedFile(cid));
              return { ...job, status: "shredded", shredSecondsLeft: 0 };
            }
            return { ...job, shredSecondsLeft: job.shredSecondsLeft - 1 };
          }
          return job;
        })
      );
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // Parse selective page range input for active document
  const handleRangeChange = (val: string) => {
    if (!activeDoc) return;
    const parsed = new Set<number>();
    val.split(",").forEach((part) => {
      const trimmed = part.trim();
      if (trimmed.includes("-")) {
        const [startStr, endStr] = trimmed.split("-");
        const start = Math.max(1, parseInt(startStr, 10) || 1);
        const end = Math.min(activeDoc.totalPages, parseInt(endStr, 10) || activeDoc.totalPages);
        for (let i = start; i <= end; i++) parsed.add(i);
      } else {
        const single = parseInt(trimmed, 10);
        if (!isNaN(single) && single >= 1 && single <= activeDoc.totalPages) {
          parsed.add(single);
        }
      }
    });
    setBatchDocs((prev) =>
      prev.map((d) =>
        d.docId === activeDoc.docId
          ? {
              ...d,
              rangeInput: val,
              selectedPages: parsed.size > 0 ? Array.from(parsed).sort((a, b) => a - b) : d.selectedPages,
            }
          : d
      )
    );
  };

  const toggleSinglePage = (pageNum: number) => {
    if (!activeDoc) return;
    setBatchDocs((prev) =>
      prev.map((d) => {
        if (d.docId !== activeDoc.docId) return d;
        const exists = d.selectedPages.includes(pageNum);
        if (exists && d.selectedPages.length === 1) return d;
        const next = exists
          ? d.selectedPages.filter((p) => p !== pageNum)
          : [...d.selectedPages, pageNum].sort((a, b) => a - b);
        return { ...d, selectedPages: next, rangeInput: next.join(", ") };
      })
    );
  };

  const loadSampleFile = async (sample: typeof SAMPLE_FILES[0]) => {
    const map: Record<number, boolean> = {};
    for (let i = 1; i <= sample.pages; i++) {
      map[i] = sample.colorIndices.includes(i);
    }
    const all = Array.from({ length: sample.pages }, (_, i) => i + 1);
    const cached = await holdVolatileSampleInCache({
      name: sample.name,
      mimeType: sample.name.endsWith(".png")
        ? "image/png"
        : sample.name.endsWith(".docx")
        ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        : "application/pdf",
      sizeBytes: Math.round(sample.sizeMb * 1024 * 1024),
      ttlSeconds: 300,
    });
    const newDoc: DemoBatchDoc = {
      docId: `DOC-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
      fileName: sample.name,
      fileSizeMb: sample.sizeMb,
      totalPages: sample.pages,
      pageColorMap: map,
      selectedPages: all,
      rangeInput: `1-${sample.pages}`,
      cacheId: cached.cacheId,
    };
    setBatchDocs((prev) => [...prev, newDoc]);
    setActiveDocId(newDoc.docId);
    setCheckoutStep("configure");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const addedDocs: DemoBatchDoc[] = [];
    for (const file of Array.from(files) as File[]) {
      const isImage = /\.(jpg|jpeg|png|webp|gif|bmp)$/i.test(file.name);
      const detectedPages = isImage ? 1 : Math.floor(Math.random() * 6) + 3;
      const map: Record<number, boolean> = {};
      for (let i = 1; i <= detectedPages; i++) {
        map[i] = isImage || i === 1;
      }
      const all = Array.from({ length: detectedPages }, (_, i) => i + 1);
      const cached = await holdFileInCache(file, { ttlSeconds: 300 });
      addedDocs.push({
        docId: `DOC-${Date.now().toString(36)}-${Math.floor(100 + Math.random() * 900)}`,
        fileName: file.name,
        fileSizeMb: Math.max(0.1, Math.round((file.size / (1024 * 1024)) * 10) / 10),
        totalPages: detectedPages,
        pageColorMap: map,
        selectedPages: all,
        rangeInput: detectedPages === 1 ? "1" : `1-${detectedPages}`,
        cacheId: cached.cacheId,
      });
    }

    setBatchDocs((prev) => [...prev, ...addedDocs]);
    if (addedDocs.length > 0) {
      setActiveDocId(addedDocs[addedDocs.length - 1].docId);
    }
    setCheckoutStep("configure");
    e.target.value = "";
  };

  const removeBatchDoc = (docId: string) => {
    const target = batchDocs.find((d) => d.docId === docId);
    if (target?.cacheId) {
      purgeCachedFile(target.cacheId);
    }
    setBatchDocs((prev) => {
      const remaining = prev.filter((d) => d.docId !== docId);
      if (activeDocId === docId && remaining.length > 0) {
        setActiveDocId(remaining[0].docId);
      }
      return remaining;
    });
  };

  // Cost calculation engine across all documents in batch
  const pricing = useMemo(() => {
    let bwCount = 0;
    let colorCount = 0;
    let totalSelectedPages = 0;
    let totalBatchPages = 0;

    batchDocs.forEach((doc) => {
      totalBatchPages += doc.totalPages;
      totalSelectedPages += doc.selectedPages.length;
      doc.selectedPages.forEach((p) => {
        if (colorMode === "bw") {
          bwCount++;
        } else if (colorMode === "color") {
          colorCount++;
        } else {
          if (doc.pageColorMap[p]) colorCount++;
          else bwCount++;
        }
      });
    });

    const effectiveSheetsFactor = nUp === 2 ? 0.5 : 1;
    const paperSurchargePerSheet = paperStock === "100gsm" ? 1 : paperStock === "210gsm_gloss" ? 5 : 0;

    let pagesSubtotal =
      (bwCount * bwRate + colorCount * colorRate) * effectiveSheetsFactor +
      totalSelectedPages * effectiveSheetsFactor * paperSurchargePerSheet;

    if (duplex !== "single" && totalSelectedPages > 1) {
      pagesSubtotal = pagesSubtotal * (1 - duplexDiscountPct / 100);
    }

    const finishingCost = finishing === "staple" ? 3 : finishing === "spiral" ? 35 : 0;
    const perCopyCost = totalSelectedPages > 0 ? Math.max(2, Math.round(pagesSubtotal + finishingCost)) : 0;
    const totalPayable = perCopyCost * copies;
    const physicalSheetsNeeded =
      totalSelectedPages > 0
        ? Math.ceil((totalSelectedPages * effectiveSheetsFactor) / (duplex === "single" ? 1 : 2)) * copies
        : 0;

    return {
      bwCount,
      colorCount,
      totalSelectedPages,
      totalBatchPages,
      perCopyCost,
      totalPayable,
      physicalSheetsNeeded,
    };
  }, [batchDocs, colorMode, bwRate, colorRate, nUp, paperStock, duplex, duplexDiscountPct, finishing, copies]);

  const handleConfirmAndGeneratePin = () => {
    if (batchDocs.length === 0) return;
    const newPin = Math.floor(1000 + Math.random() * 9000).toString();
    const jobId = `STN-${Math.floor(1000 + Math.random() * 9000)}`;
    const batchLabel =
      batchDocs.length === 1
        ? batchDocs[0].fileName
        : `${batchDocs[0].fileName} (+${batchDocs.length - 1} more files)`;
    const allCacheIds = batchDocs.map((d) => d.cacheId).filter(Boolean) as string[];

    const newJob: DemoStationJob = {
      id: jobId,
      pin: newPin,
      fileName: batchLabel,
      pages: pricing.totalSelectedPages,
      selectedPages: batchDocs.flatMap((d) => d.selectedPages),
      bwPages: pricing.bwCount,
      colorPages: pricing.colorCount,
      copies,
      colorMode,
      duplex,
      paperStock,
      nUp,
      finishing,
      amount: pricing.totalPayable,
      paymentStatus: "paid",
      status: "queued",
      progress: 0,
      shredSecondsLeft: 60,
      source: "Web Upload",
      createdAt: "Just now",
      customerMobile,
      cacheId: allCacheIds[0],
      cacheIds: allCacheIds,
    };

    setStationQueue((prev) => [newJob, ...prev]);
    setLatestCreatedJob(newJob);
    setCheckoutStep("ready_pin");
    setKeypadPin(newPin);
    confetti({ particleCount: 65, spread: 70, origin: { y: 0.6 } });

    if (onSpoolJob) {
      onSpoolJob({
        id: jobId,
        source: "ePOG Demo Station",
        file: batchLabel,
        pages: pricing.totalSelectedPages,
        copies,
        color: pricing.colorCount > 0 ? "Smart Color/B&W" : "B/W",
        type: `${paperStock.toUpperCase()} • ${duplex === "single" ? "Single" : "Duplex"} • PIN ${newPin}`,
        status: "Queued",
        time: "Just now",
      });
    }
  };

  // Release a queued job on the Kiosk Terminal
  const handleReleaseByPin = (pinToRelease: string) => {
    const target = stationQueue.find((j) => j.pin === pinToRelease && j.status === "queued");
    if (!target) return false;

    // Deduct hardware consumables realistically
    if (target.paperStock === "75gsm") {
      setTrayA4Plain((p) => Math.max(0, p - target.pages * target.copies));
    } else if (target.paperStock === "100gsm") {
      setTrayA4Bond((p) => Math.max(0, p - target.pages * target.copies));
    } else {
      setTrayGlossy((p) => Math.max(0, p - target.pages * target.copies));
    }

    setTonerLevels((t) => ({
      black: Math.max(10, t.black - 1),
      cyan: target.colorPages > 0 ? Math.max(10, t.cyan - 1) : t.cyan,
      magenta: target.colorPages > 0 ? Math.max(10, t.magenta - 1) : t.magenta,
      yellow: target.colorPages > 0 ? Math.max(10, t.yellow - 1) : t.yellow,
    }));

    // Record strict minimal log (mobile number, B/W prints, colour prints, paper size) and purge temp cache
    recordMinimalPrintLog({
      mobileNumber: target.customerMobile || customerMobile,
      bwPrints: target.bwPages * target.copies,
      colorPrints: target.colorPages * target.copies,
      paperSize: target.paperStock,
      purgeCacheId: target.cacheId,
    });
    if (target.cacheIds) {
      target.cacheIds.forEach((cid) => purgeCachedFile(cid));
    }

    setStationQueue((prev) =>
      prev.map((j) => (j.id === target.id ? { ...j, status: "rasterizing", progress: 25 } : j))
    );
    setKeypadPin("");
    confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
    return true;
  };

  const stationScanUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}?mode=mobile_customer&session=${stationToken}&kiosk=${stationId}`
      : `https://epog.print/?mode=mobile_customer&session=${stationToken}&kiosk=${stationId}`;

  const totalRevenue = useMemo(
    () => stationQueue.reduce((acc, j) => acc + j.amount, 0),
    [stationQueue]
  );

  const totalPrintedPages = useMemo(
    () => stationQueue.filter((j) => j.status === "completed" || j.status === "shredded").reduce((acc, j) => acc + j.pages * j.copies, 0),
    [stationQueue]
  );

  return (
    <div className="space-y-6 text-slate-100">
      {/* STATION HEADER BAR */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-4 flex-wrap sm:flex-nowrap">
          <EpogLogo size="md" className="shrink-0" />
          <div>
            <div className="text-xs font-mono text-cyan-400 font-semibold">
              {stationId} · {stationCity} · Zero-Trace Cloud Spooler
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              {stationName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              Walk-up self-service print station: upload from browser or phone QR, selectively pick pages, auto-detect B&amp;W vs color pricing, pay via UPI, and release prints with a 4-digit security PIN.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex bg-[#070b1f] p-1 rounded-xl border border-[#1d2754] text-xs font-semibold">
            <button
              onClick={() => setActiveTab("customer_flow")}
              className={`px-3.5 py-2 rounded-lg transition-colors ${
                activeTab === "customer_flow"
                  ? "bg-cyan-400 text-slate-950 font-bold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              1. Customer Upload &amp; Print
            </button>
            <button
              onClick={() => setActiveTab("kiosk_terminal")}
              className={`px-3.5 py-2 rounded-lg transition-colors ${
                activeTab === "kiosk_terminal"
                  ? "bg-cyan-400 text-slate-950 font-bold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              2. Kiosk Release Screen ({stationQueue.filter((j) => j.status === "queued").length})
            </button>
            <button
              onClick={() => setActiveTab("operator_console")}
              className={`px-3.5 py-2 rounded-lg transition-colors ${
                activeTab === "operator_console"
                  ? "bg-cyan-400 text-slate-950 font-bold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              3. Station Hardware &amp; Rates
            </button>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-[#141b3e] hover:bg-[#1c2656] border border-[#232d5c] text-xs font-semibold text-slate-200"
            >
              Back to Hub
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: CUSTOMER SELF-SERVICE UPLOAD, PAGE PICKER & UPI PAYMENT            */}
      {/* ========================================================================= */}
      {activeTab === "customer_flow" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: DOCUMENT UPLOAD, PAGE SELECTOR & PRINT SETTINGS (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Upload Dropzone + Preset Samples */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-white">Document Input &amp; Temp Cache</h2>
                <span className="text-xs font-mono text-slate-400">PDF · DOCX · JPG · PNG</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Customer Mobile (Logged Only)</label>
                  <input
                    type="tel"
                    value={customerMobile}
                    onChange={(e) => setCustomerMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 flex flex-col justify-center">
                  <span className="text-[11px] text-slate-400">Temp Cache Status</span>
                  <span className="font-mono text-emerald-300 truncate">
                    {activeCacheId ? `Held (${activeCacheId.slice(0, 12)}…) · Auto-wipes after print` : "Volatile RAM ready"}
                  </span>
                </div>
              </div>

              <label className="block border-2 border-dashed border-cyan-500/40 hover:border-cyan-400 bg-[#080c22] rounded-xl p-6 text-center cursor-pointer transition-colors">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                />
                <Upload size={24} className="mx-auto text-cyan-400 mb-2" />
                <div className="text-sm font-bold text-white">Drop multiple PDFs, documents, or images here</div>
                <div className="text-xs text-slate-400 mt-1">
                  {batchDocs.length} document{batchDocs.length !== 1 ? "s" : ""} queued · {pricing.totalSelectedPages} total pages selected
                </div>
              </label>

              {/* UPLOADED MULTIPLE DOCUMENTS QUEUE */}
              {batchDocs.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 flex items-center justify-between">
                    <span>Batch Documents ({batchDocs.length}) · Click a file to inspect pages</span>
                    <button
                      type="button"
                      onClick={() => {
                        batchDocs.forEach((d) => {
                          if (d.cacheId) purgeCachedFile(d.cacheId);
                        });
                        setBatchDocs([]);
                      }}
                      className="text-rose-300 hover:text-rose-200 font-semibold"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {batchDocs.map((doc) => {
                      const isCurrent = activeDoc?.docId === doc.docId;
                      return (
                        <div
                          key={doc.docId}
                          onClick={() => setActiveDocId(doc.docId)}
                          className={`p-2.5 rounded-xl border cursor-pointer flex items-center justify-between gap-2 text-xs transition-colors ${
                            isCurrent
                              ? "bg-[#111b45] border-cyan-400 text-white"
                              : "bg-[#070b1f] border-[#1d2754] text-slate-300 hover:border-slate-500"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold truncate">{doc.fileName}</div>
                            <div className="text-[11px] font-mono text-slate-400">
                              {doc.selectedPages.length}/{doc.totalPages} pg · {doc.fileSizeMb} MB
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeBatchDoc(doc.docId);
                            }}
                            className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-300 shrink-0"
                            title="Remove document from print batch"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Add sample docs:</span>
                {SAMPLE_FILES.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => loadSampleFile(s)}
                    className="px-2.5 py-1 rounded-lg border bg-[#080c22] border-[#1f2957] text-slate-300 hover:text-white hover:border-cyan-400 transition-colors"
                  >
                    + {s.name.split("_")[0]} ({s.pages}p)
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Page Range & Per-Page Inspector */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-white">Page Selection &amp; Smart Color Detection</h2>
                  <p className="text-xs text-slate-400">
                    Click individual pages to include/exclude, or type a page range. Auto mode bills B&amp;W pages at ₹{bwRate} and color pages at ₹{colorRate}.
                  </p>
                </div>
                <input
                  type="text"
                  value={rangeInput}
                  onChange={(e) => handleRangeChange(e.target.value)}
                  placeholder="e.g. 1-3, 5"
                  className="w-36 bg-[#070b1f] border border-[#232d5c] rounded-lg px-3 py-1.5 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {totalPages === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400 border border-dashed border-[#1d2754] rounded-xl">
                  Upload or add one or more documents above to inspect and select pages.
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                    const isSelected = selectedPages.includes(pageNum);
                    const hasColorContent = pageColorMap[pageNum];
                    const effectiveColor = colorMode === "color" || (colorMode === "auto" && hasColorContent);
                    return (
                      <button
                        key={pageNum}
                        onClick={() => toggleSinglePage(pageNum)}
                        className={`p-2 rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-[#111b45] border-cyan-400 text-white"
                            : "bg-[#070a1c] border-[#182046] text-slate-500 opacity-60"
                        }`}
                      >
                        <div className="text-xs font-mono font-bold">Pg {pageNum}</div>
                        <div className={`text-[10px] font-mono mt-1 ${effectiveColor ? "text-amber-300" : "text-slate-400"}`}>
                          {effectiveColor ? "Color" : "B&W"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Print Options Matrix */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-bold text-white">Print Parameters &amp; Finishing</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1.5">Color Billing Mode</label>
                  <div className="grid grid-cols-3 gap-1 bg-[#070b1f] p-1 rounded-xl border border-[#1e2854]">
                    {[
                      { id: "auto", label: "Auto Smart" },
                      { id: "bw", label: "All B&W" },
                      { id: "color", label: "All Color" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setColorMode(m.id as any)}
                        className={`py-1.5 rounded-lg font-semibold ${
                          colorMode === m.id ? "bg-cyan-400 text-slate-950 font-bold" : "text-slate-300"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1.5">Sides &amp; Duplex Flip</label>
                  <select
                    value={duplex}
                    onChange={(e) => setDuplex(e.target.value as any)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  >
                    <option value="duplex_long">Double-Sided (Long Edge Flip · -{duplexDiscountPct}%)</option>
                    <option value="duplex_short">Double-Sided (Short Edge Flip · -{duplexDiscountPct}%)</option>
                    <option value="single">Single-Sided</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1.5">Paper Stock</label>
                  <select
                    value={paperStock}
                    onChange={(e) => setPaperStock(e.target.value as any)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  >
                    <option value="75gsm">75 GSM Standard Copier (Included)</option>
                    <option value="100gsm">100 GSM Executive Bond (+₹1/sheet)</option>
                    <option value="210gsm_gloss">210 GSM Glossy Photo Card (+₹5/sheet)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1.5">Copies &amp; Pages/Sheet</label>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-[#070b1f] border border-[#1e2854] rounded-xl p-1 flex-1">
                      <button
                        onClick={() => setCopies(Math.max(1, copies - 1))}
                        className="w-7 h-7 rounded-lg bg-[#141c42] text-white font-bold"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center font-mono font-bold text-white">{copies}x</span>
                      <button
                        onClick={() => setCopies(copies + 1)}
                        className="w-7 h-7 rounded-lg bg-cyan-400 text-slate-950 font-bold"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => setNUp(nUp === 1 ? 2 : 1)}
                      className={`px-3 py-2 rounded-xl border font-semibold ${
                        nUp === 2
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                          : "bg-[#070b1f] border-[#1e2854] text-slate-300"
                      }`}
                    >
                      {nUp === 2 ? "2-Up Eco" : "1-Up Full"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#1b244e] flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="text-slate-400">Finishing Option:</span>
                <div className="flex gap-2">
                  {[
                    { id: "loose", label: "Loose Sheets (₹0)" },
                    { id: "staple", label: "Corner Staple (+₹3)" },
                    { id: "spiral", label: "Spiral Binding (+₹35)" },
                  ].map((fin) => (
                    <button
                      key={fin.id}
                      onClick={() => setFinishing(fin.id as any)}
                      className={`px-3 py-1.5 rounded-lg border font-semibold ${
                        finishing === fin.id
                          ? "bg-cyan-400 text-slate-950 border-cyan-400 font-bold"
                          : "bg-[#070b1f] text-slate-300 border-[#1e2854]"
                      }`}
                    >
                      {fin.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: STATION QR PAIRING + LIVE BILLING & INSTANT PICKUP PIN (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Step 1: Pricing & Checkout Box */}
            {checkoutStep === "configure" && (
              <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#1b244e]">
                  <h2 className="text-sm font-bold text-white">Instant Cost Summary</h2>
                  <span className="font-mono text-xs text-cyan-300">{pricing.physicalSheetsNeeded} Physical Sheets</span>
                </div>

                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>Batch Documents</span>
                    <span>{batchDocs.length} files · {pricing.totalSelectedPages} of {pricing.totalBatchPages} pages</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>B&amp;W Pages (₹{bwRate}/pg)</span>
                    <span>{pricing.bwCount} pg × {copies}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Color Pages (₹{colorRate}/pg)</span>
                    <span>{pricing.colorCount} pg × {copies}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Finishing ({finishing})</span>
                    <span>{finishing === "loose" ? "₹0" : finishing === "staple" ? "₹3" : "₹35"}</span>
                  </div>
                  <div className="pt-2 border-t border-[#1b244e] flex justify-between items-baseline">
                    <span className="font-sans font-bold text-white text-sm">Total Payable</span>
                    <span className="text-2xl font-bold text-cyan-300">₹{pricing.totalPayable}</span>
                  </div>
                </div>

                <button
                  onClick={() => setCheckoutStep("pay_upi")}
                  disabled={batchDocs.length === 0 || pricing.totalSelectedPages === 0}
                  className="w-full py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to UPI Payment (₹{pricing.totalPayable})</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* Step 2: Dynamic UPI Payment QR */}
            {checkoutStep === "pay_upi" && (
              <div className="bg-[#0c1230] border border-cyan-500/40 rounded-2xl p-5 text-center space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">Scan UPI QR to Pay</span>
                  <button
                    onClick={() => setCheckoutStep("configure")}
                    className="text-cyan-300 hover:underline"
                  >
                    Edit Settings
                  </button>
                </div>

                <div className="flex justify-center">
                  <PrintQR
                    value={`upi://pay?pa=epogstation@npci&pn=ePOG+Demo+Station&am=${pricing.totalPayable}&cu=INR`}
                    size={160}
                  />
                </div>

                <div className="text-xs text-slate-300">
                  Amount: <span className="font-mono font-bold text-cyan-300 text-base">₹{pricing.totalPayable}</span> · Supports GPay, PhonePe, Paytm, BHIM
                </div>

                <button
                  onClick={handleConfirmAndGeneratePin}
                  className="w-full py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  <span>Confirm UPI Paid &amp; Generate Pickup PIN</span>
                </button>
              </div>
            )}

            {/* Step 3: Release PIN Issued */}
            {checkoutStep === "ready_pin" && latestCreatedJob && (
              <div className="bg-[#0c1230] border border-emerald-500/40 rounded-2xl p-5 text-center space-y-4">
                <div className="text-xs font-mono text-emerald-400 font-bold">
                  JOB SPOOLED TO {stationId}
                </div>
                <h3 className="text-lg font-bold text-white">Your 4-Digit Kiosk Release PIN</h3>

                <div className="bg-[#070b1f] border border-cyan-500/40 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-3xl font-mono font-bold text-cyan-300 tracking-widest">
                    {latestCreatedJob.pin}
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(latestCreatedJob.pin);
                      setCopiedPin(true);
                      setTimeout(() => setCopiedPin(false), 1800);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#141c42] text-cyan-300 text-xs font-semibold flex items-center gap-1"
                  >
                    <Copy size={13} />
                    <span>{copiedPin ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setActiveTab("kiosk_terminal");
                    }}
                    className="py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs hover:bg-cyan-300"
                  >
                    Open Kiosk Release Screen
                  </button>
                  <button
                    onClick={() => setCheckoutStep("configure")}
                    className="py-2.5 rounded-xl bg-[#141c42] text-white font-semibold text-xs hover:bg-[#1b2758]"
                  >
                    Print Another File
                  </button>
                </div>
              </div>
            )}

            {/* Station Mobile QR Companion Card */}
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Scan with Smartphone</h3>
                <span className="text-xs font-mono text-slate-400">Rotates in {qrCountdown}s</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="shrink-0">
                  <PrintQR value={stationScanUrl} size={110} />
                </div>
                <div className="text-xs text-slate-300 space-y-1.5">
                  <div className="font-semibold text-white">Pair Phone to {stationId}</div>
                  <p className="text-slate-400 leading-relaxed">
                    Customers at the counter scan this dynamic QR to upload WhatsApp PDFs or gallery photos straight to this station without installing any app.
                  </p>
                  <div className="font-mono text-[11px] text-cyan-300">Token: {stationToken}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: WALK-UP KIOSK RELEASE SCREEN & PIN KEYPAD                          */}
      {/* ========================================================================= */}
      {activeTab === "kiosk_terminal" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: NUMERIC KEYPAD TO UNLOCK PRINT JOB */}
          <div className="lg:col-span-5 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Walk-Up Release PIN Keypad</h2>
            <p className="text-xs text-slate-400">
              Enter your 4-digit release PIN on the station touchscreen to trigger instant duplex printing and tray dispense.
            </p>

            <div className="bg-[#070b1f] border-2 border-cyan-500/40 rounded-xl py-3 px-4 text-center text-3xl font-mono font-bold tracking-[0.5em] text-cyan-300 min-h-[60px]">
              {keypadPin || "----"}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "Print"].map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    if (key === "Clear") setKeypadPin("");
                    else if (key === "Print") {
                      if (!handleReleaseByPin(keypadPin)) {
                        alert("No queued print job matches PIN: " + keypadPin);
                      }
                    } else if (keypadPin.length < 4) {
                      setKeypadPin((p) => p + key);
                    }
                  }}
                  className={`py-3 rounded-xl font-bold text-sm transition-colors ${
                    key === "Print"
                      ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                      : key === "Clear"
                      ? "bg-[#1a1f44] text-rose-300 hover:bg-[#242b5c]"
                      : "bg-[#11193d] text-white hover:bg-[#1a2559]"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: LIVE QUEUE, RASTERIZATION PROGRESS & ZERO-TRACE SHREDDER */}
          <div className="lg:col-span-7 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white">Station Print Spooler &amp; Privacy Shredder</h2>
              <span className="text-xs font-mono text-slate-400">DoD 5220.22-M Auto-Wipe</span>
            </div>

            <div className="space-y-3">
              {stationQueue.map((job) => (
                <div
                  key={job.id}
                  className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">{job.fileName}</div>
                      <div className="text-xs font-mono text-slate-400">
                        PIN {job.pin} · {job.pages} pg × {job.copies} · ₹{job.amount} · {job.source}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {job.status === "queued" && (
                        <button
                          onClick={() => handleReleaseByPin(job.pin)}
                          className="px-3.5 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs"
                        >
                          Release Now
                        </button>
                      )}
                      {job.status === "rasterizing" && (
                        <span className="text-xs font-mono text-amber-300 font-semibold">
                          Rasterizing PDF ({job.progress}%)
                        </span>
                      )}
                      {job.status === "printing" && (
                        <span className="text-xs font-mono text-cyan-300 font-semibold">
                          Printing Sheets ({job.progress}%)
                        </span>
                      )}
                      {job.status === "completed" && (
                        <span className="text-xs font-mono text-emerald-400 font-semibold">
                          Ready in Output Tray · Shred in {job.shredSecondsLeft}s
                        </span>
                      )}
                      {job.status === "shredded" && (
                        <span className="text-xs font-mono text-slate-400">
                          Printed &amp; Securely Wiped
                        </span>
                      )}
                    </div>
                  </div>

                  {(job.status === "rasterizing" || job.status === "printing") && (
                    <div className="w-full h-2 bg-[#11193d] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 transition-all duration-300"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: OPERATOR CONSOLE, HARDWARE TELEMETRY & PRICING CONTROL             */}
      {/* ========================================================================= */}
      {activeTab === "operator_console" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: CONSUMABLES & HARDWARE TRAYS */}
          <div className="lg:col-span-6 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-bold text-white">Hardware Trays &amp; Toner Telemetry</h2>

            <div className="space-y-3 text-xs">
              {[
                { label: "Tray 1 · A4 75 GSM Copier", count: trayA4Plain, max: 500, onRefill: () => setTrayA4Plain(500) },
                { label: "Tray 2 · A4 100 GSM Bond", count: trayA4Bond, max: 250, onRefill: () => setTrayA4Bond(250) },
                { label: "Tray 3 · 210 GSM Photo Card", count: trayGlossy, max: 100, onRefill: () => setTrayGlossy(100) },
              ].map((tray) => (
                <div key={tray.label} className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-white">{tray.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-cyan-300">{tray.count} / {tray.max} sheets</span>
                      <button
                        onClick={tray.onRefill}
                        className="px-2 py-0.5 rounded bg-[#141c42] hover:bg-[#1e2a5c] text-cyan-300 text-[11px] font-semibold"
                      >
                        Refill
                      </button>
                    </div>
                  </div>
                  <div className="w-full h-2 bg-[#11193d] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400"
                      style={{ width: `${Math.min(100, (tray.count / tray.max) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2 pt-2 text-center font-mono text-xs">
              <div className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-2.5">
                <div className="text-slate-400">Black K</div>
                <div className="text-white font-bold mt-1">{tonerLevels.black}%</div>
              </div>
              <div className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-2.5">
                <div className="text-cyan-400">Cyan C</div>
                <div className="text-white font-bold mt-1">{tonerLevels.cyan}%</div>
              </div>
              <div className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-2.5">
                <div className="text-pink-400">Magenta M</div>
                <div className="text-white font-bold mt-1">{tonerLevels.magenta}%</div>
              </div>
              <div className="bg-[#070b1f] border border-[#1e2854] rounded-xl p-2.5">
                <div className="text-amber-300">Yellow Y</div>
                <div className="text-white font-bold mt-1">{tonerLevels.yellow}%</div>
              </div>
            </div>
          </div>

          {/* RIGHT: STATION PRICING ENGINE & DAILY Z-REPORT */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-bold text-white">Operator Rate Card &amp; Station Identity</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Station Display Name</label>
                  <input
                    type="text"
                    value={stationName}
                    onChange={(e) => setStationName(e.target.value)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Hub Location</label>
                  <input
                    type="text"
                    value={stationCity}
                    onChange={(e) => setStationCity(e.target.value)}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-semibold"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">B&amp;W Rate (₹ / page)</label>
                  <input
                    type="number"
                    min={1}
                    value={bwRate}
                    onChange={(e) => setBwRate(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-cyan-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Color Rate (₹ / page)</label>
                  <input
                    type="number"
                    min={2}
                    value={colorRate}
                    onChange={(e) => setColorRate(Math.max(2, Number(e.target.value)))}
                    className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-cyan-300 font-mono font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="text-xs text-slate-400 font-mono">Station Shift Summary</div>
                <div className="text-xl font-mono font-bold text-white mt-1">
                  ₹{totalRevenue} Collected · {totalPrintedPages} Pages Printed
                </div>
              </div>

              <button
                onClick={() => {
                  confetti({ particleCount: 40, spread: 55 });
                  if (onSpoolJob) {
                    onSpoolJob({
                      id: `CAL-${Math.floor(100 + Math.random() * 900)}`,
                      source: "ePOG Demo Station",
                      file: "ePOG_Station_Calibration_ZReport.pdf",
                      pages: 1,
                      copies: 1,
                      color: "Color",
                      type: "Station Hardware Calibration",
                      status: "Printing",
                      time: "Just now",
                    });
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
              >
                <Printer size={14} />
                <span>Print Calibration Sheet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EPOGDemoStation;
