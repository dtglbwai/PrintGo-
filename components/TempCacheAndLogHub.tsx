import React, { useEffect, useMemo, useState } from "react";
import {
  Database,
  Upload,
  Trash2,
  Printer,
  Search,
  Download,
  Eye,
  FileText,
  Image as ImageIcon,
  File,
  Clock,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CacheMemorySnapshot,
  EpogCachedFileEntry,
  clearMinimalPrintLogs,
  getCacheMemorySnapshot,
  holdFileInCache,
  purgeAllCachedFiles,
  purgeCachedFile,
  recordMinimalPrintLog,
  subscribeCacheMemory,
} from "../utils/epogCacheMemory";

export interface TempCacheAndLogHubProps {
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

const PAPER_SIZES = [
  "A4 (75 GSM)",
  "A4 (100 GSM)",
  "A3",
  "Legal",
  "Letter",
  "4x6 / A4 Glossy",
  "CR80 PVC",
  "80mm Thermal",
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const TempCacheAndLogHub: React.FC<TempCacheAndLogHubProps> = ({
  onSpoolJob,
  onClose,
}) => {
  const [snapshot, setSnapshot] = useState<CacheMemorySnapshot>(() =>
    getCacheMemorySnapshot()
  );
  const [ttlSeconds, setTtlSeconds] = useState<number>(300);
  const [previewEntry, setPreviewEntry] = useState<EpogCachedFileEntry | null>(null);
  const [statusNotice, setStatusNotice] = useState<string>("");

  // Release-from-cache print form
  const [selectedCacheId, setSelectedCacheId] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState<string>("9876543210");
  const [bwPrints, setBwPrints] = useState<number>(2);
  const [colorPrints, setColorPrints] = useState<number>(0);
  const [paperSize, setPaperSize] = useState<string>("A4 (75 GSM)");

  // Log search filter
  const [searchMobile, setSearchMobile] = useState<string>("");

  useEffect(() => {
    return subscribeCacheMemory((next) => {
      setSnapshot(next);
      setPreviewEntry((curr) =>
        curr && next.entries.some((e) => e.cacheId === curr.cacheId) ? curr : null
      );
      setSelectedCacheId((curr) => {
        if (curr && next.entries.some((e) => e.cacheId === curr)) return curr;
        return next.entries[0]?.cacheId || "";
      });
    });
  }, []);

  const flashNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(""), 3500);
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    let added = 0;
    for (const file of Array.from(files)) {
      const entry = await holdFileInCache(file, { ttlSeconds });
      setSelectedCacheId(entry.cacheId);
      added++;
    }
    flashNotice(
      `Held ${added} file${added > 1 ? "s" : ""} in temporary RAM & CacheStorage (auto-purge in ${Math.round(
        ttlSeconds / 60
      )} min).`
    );
  };

  const handlePrintAndPurge = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDigits = mobileNumber.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      flashNotice("Enter a valid 10-digit customer mobile number.");
      return;
    }
    if (bwPrints <= 0 && colorPrints <= 0) {
      flashNotice("Specify at least 1 B/W or Colour print.");
      return;
    }

    const activeCached = snapshot.entries.find((item) => item.cacheId === selectedCacheId);
    const totalPrints = Math.max(0, bwPrints) + Math.max(0, colorPrints);

    recordMinimalPrintLog({
      mobileNumber,
      bwPrints,
      colorPrints,
      paperSize,
      purgeCacheId: activeCached?.cacheId,
    });

    if (onSpoolJob) {
      onSpoolJob({
        id: `CCH-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "Temp Cache",
        file: activeCached ? `${activeCached.fileCategory.toUpperCase()} Buffer` : "Counter Print",
        pages: totalPrints,
        copies: 1,
        color:
          bwPrints > 0 && colorPrints > 0
            ? `B/W (${bwPrints}) + Color (${colorPrints})`
            : colorPrints > 0
            ? "Color"
            : "B/W",
        type: paperSize,
        status: "Printed & Purged",
        time: "Just now",
      });
    }

    flashNotice(
      activeCached
        ? "Print logged (mobile, counts, paper size only) and cached file zero-wiped from memory."
        : "Print logged (mobile, B/W & colour counts, paper size)."
    );
  };

  const filteredLogs = useMemo(() => {
    const q = searchMobile.replace(/\D/g, "");
    if (!q) return snapshot.logs;
    return snapshot.logs.filter((row) =>
      row.mobileNumber.replace(/\D/g, "").includes(q)
    );
  }, [snapshot.logs, searchMobile]);

  const totals = useMemo(() => {
    return filteredLogs.reduce(
      (acc, row) => ({
        bw: acc.bw + row.bwPrints,
        color: acc.color + row.colorPrints,
      }),
      { bw: 0, color: 0 }
    );
  }, [filteredLogs]);

  const handleExportCsv = () => {
    const header = "Customer Mobile Number,B/W Prints,Colour Prints,Paper Size";
    const rows = filteredLogs.map(
      (r) => `"${r.mobileNumber}",${r.bwPrints},${r.colorPrints},"${r.paperSize}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `epog_customer_print_log_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 text-slate-100">
      {/* HEADER */}
      <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-cyan-400">
            Volatile RAM &amp; CacheStorage Buffer · Zero-Document-Retention Audit Log
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Temporary File Cache &amp; Customer Print Log
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Images, documents, and PDFs are held strictly in temporary volatile cache until printed or expired. Only customer mobile number, B/W or colour print count, and paper size are logged.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {snapshot.entries.length > 0 && (
            <button
              onClick={() => {
                purgeAllCachedFiles();
                flashNotice("All temporary cached images, documents, and PDFs zero-wiped.");
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Trash2 size={14} />
              <span>Purge All Cache ({snapshot.entries.length})</span>
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#141b3e] hover:bg-[#1c2656] border border-[#232d5c] text-xs font-semibold text-slate-200"
            >
              Back to Hub
            </button>
          )}
        </div>
      </div>

      {statusNotice && (
        <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-xl px-4 py-2.5 text-xs text-emerald-200 flex items-center justify-between">
          <span>{statusNotice}</span>
          <button onClick={() => setStatusNotice("")} className="text-emerald-300 hover:text-white">
            <X size={14} />
          </button>
        </div>
      )}

      {/* VOLATILE CACHE STATS STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
          <div className="text-xs text-slate-400">Files Held in Temp Cache</div>
          <div className="text-2xl font-mono tabular-nums font-bold text-white mt-1">
            {snapshot.entries.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {formatBytes(snapshot.totalBytesHeld)} active RAM
          </div>
        </div>

        <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
          <div className="text-xs text-slate-400">Zero-Wiped From Cache</div>
          <div className="text-2xl font-mono tabular-nums font-bold text-cyan-300 mt-1">
            {snapshot.purgedCount}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {snapshot.cacheStorageSupported ? "RAM + CacheStorage synced" : "RAM volatile buffer"}
          </div>
        </div>

        <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
          <div className="text-xs text-slate-400">Total B/W Prints Logged</div>
          <div className="text-2xl font-mono tabular-nums font-bold text-white mt-1">
            {totals.bw}
          </div>
          <div className="text-xs text-slate-500 mt-1">Across {filteredLogs.length} log entries</div>
        </div>

        <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-4">
          <div className="text-xs text-slate-400">Total Colour Prints Logged</div>
          <div className="text-2xl font-mono tabular-nums font-bold text-amber-300 mt-1">
            {totals.color}
          </div>
          <div className="text-xs text-slate-500 mt-1">No files or content stored in log</div>
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT (6 COLS): TEMPORARY CACHE BUFFER + RELEASE TO PRINT */}
        <div className="lg:col-span-6 space-y-5">
          {/* UPLOAD INTO TEMP CACHE */}
          <div className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Database size={16} className="text-cyan-400" />
                <h2 className="text-sm font-bold text-white">
                  1. Temporary Cache Holding Buffer
                </h2>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-400">Auto-wipe TTL:</span>
                {[
                  { label: "1 min", val: 60 },
                  { label: "5 min", val: 300 },
                  { label: "15 min", val: 900 },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setTtlSeconds(opt.val)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                      ttlSeconds === opt.val
                        ? "bg-cyan-400 text-slate-950 font-semibold"
                        : "bg-[#070b1f] text-slate-300 hover:text-white border border-[#1f2957]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block border-2 border-dashed border-cyan-500/40 hover:border-cyan-400 bg-[#070b1f] rounded-xl p-6 text-center cursor-pointer transition-colors">
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt,.rtf"
                onChange={(e) => {
                  void handleFilesSelected(e.target.files);
                  e.target.value = "";
                }}
                className="hidden"
              />
              <Upload size={22} className="mx-auto text-cyan-400 mb-2" />
              <div className="text-sm font-semibold text-white">
                Add Image, Document, or PDF to Temporary Cache
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Held in volatile memory only · Auto-purged on print completion or TTL expiry
              </div>
            </label>

            {/* ACTIVE CACHED ITEMS */}
            {snapshot.entries.length === 0 ? (
              <div className="bg-[#070b1f] border border-[#1a2248] rounded-xl p-4 text-xs text-slate-400 text-center">
                Temporary cache memory is empty. No images, documents, or PDFs are currently held.
              </div>
            ) : (
              <div className="space-y-2.5">
                {snapshot.entries.map((item) => {
                  const isSelected = selectedCacheId === item.cacheId;
                  const CategoryIcon =
                    item.fileCategory === "image"
                      ? ImageIcon
                      : item.fileCategory === "pdf"
                      ? FileText
                      : File;

                  return (
                    <div
                      key={item.cacheId}
                      onClick={() => setSelectedCacheId(item.cacheId)}
                      className={`bg-[#070b1f] border rounded-xl p-3.5 cursor-pointer transition-colors flex items-center justify-between gap-3 ${
                        isSelected
                          ? "border-cyan-400"
                          : "border-[#1d2754] hover:border-[#324388]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#11193d] flex items-center justify-center text-cyan-300 shrink-0">
                          <CategoryIcon size={17} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {item.volatileLabel}
                          </div>
                          <div className="text-[11px] font-mono tabular-nums text-slate-400 mt-0.5 flex items-center gap-2">
                            <span>{item.fileCategory.toUpperCase()}</span>
                            <span aria-hidden="true">·</span>
                            <span>{formatBytes(item.sizeBytes)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-300 inline-flex items-center gap-1">
                              <Clock size={11} />
                              {formatCountdown(item.remainingSeconds)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.previewUrl && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewEntry(item);
                            }}
                            className="p-2 rounded-lg bg-[#11193d] hover:bg-[#1a2559] text-cyan-300"
                            title="Preview cached file"
                          >
                            <Eye size={14} />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            purgeCachedFile(item.cacheId);
                            flashNotice("Cached item zero-filled and purged from RAM.");
                          }}
                          className="p-2 rounded-lg bg-[#1a152e] hover:bg-rose-500/20 text-rose-300"
                          title="Purge from cache immediately"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* INLINE VOLATILE PREVIEWER */}
            {previewEntry && previewEntry.previewUrl && (
              <div className="bg-[#070b1f] border border-cyan-500/40 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-cyan-300 truncate">
                    Volatile Preview · {previewEntry.volatileLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewEntry(null)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                </div>
                {previewEntry.fileCategory === "image" ? (
                  <img
                    src={previewEntry.previewUrl}
                    alt="Cached preview"
                    className="max-h-56 mx-auto rounded-lg object-contain"
                  />
                ) : (
                  <iframe
                    src={previewEntry.previewUrl}
                    title="Cached PDF preview"
                    className="w-full h-60 rounded-lg bg-white"
                  />
                )}
              </div>
            )}
          </div>

          {/* RELEASE PRINT & RECORD MINIMAL 4-FIELD LOG */}
          <form
            onSubmit={handlePrintAndPurge}
            className="bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Printer size={16} className="text-emerald-400" />
                <span>2. Print, Purge Cache &amp; Save Minimal Log</span>
              </h2>
              <span className="text-[11px] text-slate-400 font-mono">4-Field Log Only</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1">Customer Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Paper Size</label>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value)}
                  className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-cyan-400"
                >
                  {PAPER_SIZES.map((sz) => (
                    <option key={sz} value={sz}>
                      {sz}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">No. of B/W Prints Taken</label>
                <input
                  type="number"
                  min={0}
                  value={bwPrints}
                  onChange={(e) => setBwPrints(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-white font-mono tabular-nums focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">No. of Colour Prints Taken</label>
                <input
                  type="number"
                  min={0}
                  value={colorPrints}
                  onChange={(e) => setColorPrints(Math.max(0, Number(e.target.value)))}
                  className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl px-3 py-2 text-amber-300 font-mono tabular-nums focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <Printer size={15} />
              <span>
                {selectedCacheId
                  ? "Complete Print, Purge Cached File & Log Entry"
                  : "Log Customer Print Entry"}
              </span>
            </button>
          </form>
        </div>

        {/* RIGHT (6 COLS): STRICT 4-FIELD CUSTOMER MOBILE PRINT LOG */}
        <div className="lg:col-span-6 bg-[#0c1230] border border-[#232d5c] rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                <span>Customer Mobile Print Log</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Retains only mobile number, B/W prints, colour prints, and paper size.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredLogs.length === 0}
                className="px-3 py-1.5 rounded-lg bg-[#070b1f] hover:bg-[#11193d] border border-[#1e2854] text-xs font-medium text-cyan-300 flex items-center gap-1.5 disabled:opacity-40"
              >
                <Download size={13} />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  clearMinimalPrintLogs();
                  flashNotice("Customer print log cleared.");
                }}
                disabled={snapshot.logs.length === 0}
                className="px-3 py-1.5 rounded-lg bg-[#070b1f] hover:bg-rose-500/15 border border-[#1e2854] text-xs font-medium text-rose-300 disabled:opacity-40"
              >
                Clear Log
              </button>
            </div>
          </div>

          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchMobile}
              onChange={(e) => setSearchMobile(e.target.value)}
              placeholder="Filter log by customer mobile number..."
              className="w-full bg-[#070b1f] border border-[#1e2854] rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="overflow-x-auto border border-[#1a2248] rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#070b1f] text-slate-400 border-b border-[#1a2248]">
                <tr>
                  <th className="py-2.5 px-3 font-semibold">Customer Mobile</th>
                  <th className="py-2.5 px-3 font-semibold text-right">B/W Prints</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Colour Prints</th>
                  <th className="py-2.5 px-3 font-semibold">Paper Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#151d40] font-mono tabular-nums">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 px-4 text-center text-slate-500 font-sans">
                      No print log entries recorded yet.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((row) => (
                    <tr key={row.id} className="hover:bg-[#10183a] transition-colors">
                      <td className="py-2.5 px-3 text-white font-semibold">
                        {row.mobileNumber}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-200">
                        {row.bwPrints}
                      </td>
                      <td className="py-2.5 px-3 text-right text-amber-300">
                        {row.colorPrints}
                      </td>
                      <td className="py-2.5 px-3 text-cyan-300 font-sans">
                        {row.paperSize}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempCacheAndLogHub;
