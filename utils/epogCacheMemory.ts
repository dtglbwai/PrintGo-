// ePOG Ephemeral Cache Memory & Minimal Print Log Engine
// Temporary RAM + CacheStorage buffer for Images, Documents, and PDFs.
// Print Log strictly retains ONLY: Customer Mobile Number, B/W Prints, Colour Prints, and Paper Size.

export type CachedFileCategory = 'image' | 'pdf' | 'document';

export interface EpogCachedFileEntry {
  cacheId: string;
  fileCategory: CachedFileCategory;
  mimeType: string;
  sizeBytes: number;
  ttlSeconds: number;
  remainingSeconds: number;
  expiresAt: number;
  status: 'HELD_IN_CACHE';
  previewUrl: string | null;
  volatileLabel: string;
}

export interface MinimalPrintLogEntry {
  id: string;
  mobileNumber: string;
  bwPrints: number;
  colorPrints: number;
  paperSize: string;
}

export interface CacheMemorySnapshot {
  entries: EpogCachedFileEntry[];
  totalBytesHeld: number;
  cacheStorageSupported: boolean;
  purgedCount: number;
  logs: MinimalPrintLogEntry[];
}

const CACHE_STORAGE_NAME = 'epog-temp-print-cache-v1';
const MINIMAL_LOG_STORAGE_KEY = 'epog_minimal_print_log_v1';

interface InternalBufferRecord {
  entry: EpogCachedFileEntry;
  ramBuffer: Uint8Array;
}

const volatileRamStore = new Map<string, InternalBufferRecord>();
let purgedCount = 0;
let ttlTimer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<(snapshot: CacheMemorySnapshot) => void>();

function loadMinimalLogs(): MinimalPrintLogEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(MINIMAL_LOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: any, idx: number) => ({
      id: typeof item?.id === 'string' ? item.id : `LOG-${idx}`,
      mobileNumber: String(item?.mobileNumber || ''),
      bwPrints: Math.max(0, Number(item?.bwPrints) || 0),
      colorPrints: Math.max(0, Number(item?.colorPrints) || 0),
      paperSize: String(item?.paperSize || 'A4'),
    }));
  } catch {
    return [];
  }
}

let minimalPrintLogs: MinimalPrintLogEntry[] = loadMinimalLogs();

function saveMinimalLogs(logs: MinimalPrintLogEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MINIMAL_LOG_STORAGE_KEY, JSON.stringify(logs));
  } catch {
    // ignore storage quota failures
  }
}

export function normalizeMobileNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length >= 10) {
    return `+91 ${digits.slice(-10)}`;
  }
  return raw.trim() || '+91 0000000000';
}

export function normalizePaperSize(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('a3')) return 'A3';
  if (lower.includes('legal')) return 'Legal';
  if (lower.includes('letter')) return 'Letter';
  if (lower.includes('pvc') || lower.includes('cr80')) return 'CR80 PVC';
  if (lower.includes('210') || lower.includes('gloss') || lower.includes('photo') || lower.includes('4x6')) {
    return '4x6 / A4 Glossy';
  }
  if (lower.includes('100')) return 'A4 (100 GSM)';
  if (lower.includes('80mm') || lower.includes('thermal')) return '80mm Thermal';
  return 'A4 (75 GSM)';
}

function detectFileCategory(name: string, mime: string): CachedFileCategory {
  const lowerName = name.toLowerCase();
  const lowerMime = mime.toLowerCase();
  if (lowerMime.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif|bmp)$/i.test(lowerName)) {
    return 'image';
  }
  if (lowerMime === 'application/pdf' || lowerName.endsWith('.pdf')) {
    return 'pdf';
  }
  return 'document';
}

async function writeToCacheStorage(cacheId: string, bytes: Uint8Array, mimeType: string) {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(CACHE_STORAGE_NAME);
    const bufferCopy = new ArrayBuffer(bytes.byteLength);
    new Uint8Array(bufferCopy).set(bytes);
    const response = new Response(bufferCopy, {
      headers: {
        'Content-Type': mimeType || 'application/octet-stream',
        'Cache-Control': 'no-store, max-age=0',
      },
    });
    await cache.put(`https://epog.cache.local/${cacheId}`, response);
  } catch {
    // Cache API may be unavailable in restricted contexts; RAM store remains active
  }
}

async function deleteFromCacheStorage(cacheId: string) {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(CACHE_STORAGE_NAME);
    await cache.delete(`https://epog.cache.local/${cacheId}`);
  } catch {
    // ignore
  }
}

export function getCacheMemorySnapshot(): CacheMemorySnapshot {
  const entries = Array.from(volatileRamStore.values()).map((rec) => ({ ...rec.entry }));
  const totalBytesHeld = entries.reduce((sum, item) => sum + item.sizeBytes, 0);
  return {
    entries,
    totalBytesHeld,
    cacheStorageSupported: typeof window !== 'undefined' && 'caches' in window,
    purgedCount,
    logs: [...minimalPrintLogs],
  };
}

function notifyListeners() {
  const snapshot = getCacheMemorySnapshot();
  listeners.forEach((cb) => cb(snapshot));
}

function ensureTtlLoop() {
  if (ttlTimer) return;
  ttlTimer = setInterval(() => {
    const now = Date.now();
    let changed = false;
    for (const [cacheId, record] of volatileRamStore.entries()) {
      const remaining = Math.max(0, Math.ceil((record.entry.expiresAt - now) / 1000));
      if (remaining <= 0) {
        zeroAndDeleteRecord(cacheId);
        changed = true;
      } else if (remaining !== record.entry.remainingSeconds) {
        record.entry.remainingSeconds = remaining;
        changed = true;
      }
    }
    if (volatileRamStore.size === 0 && ttlTimer) {
      clearInterval(ttlTimer);
      ttlTimer = null;
    }
    if (changed) {
      notifyListeners();
    }
  }, 1000);
}

function zeroAndDeleteRecord(cacheId: string) {
  const record = volatileRamStore.get(cacheId);
  if (!record) return;
  // Overwrite temporary RAM bytes with zeros before releasing reference
  record.ramBuffer.fill(0);
  if (record.entry.previewUrl && typeof URL !== 'undefined') {
    try {
      URL.revokeObjectURL(record.entry.previewUrl);
    } catch {
      // ignore
    }
  }
  volatileRamStore.delete(cacheId);
  purgedCount += 1;
  void deleteFromCacheStorage(cacheId);
}

export function subscribeCacheMemory(listener: (snapshot: CacheMemorySnapshot) => void): () => void {
  listeners.add(listener);
  listener(getCacheMemorySnapshot());
  return () => {
    listeners.delete(listener);
  };
}

export async function holdFileInCache(
  file: File,
  options?: { ttlSeconds?: number; volatileLabel?: string }
): Promise<EpogCachedFileEntry> {
  const ttlSeconds = Math.max(15, options?.ttlSeconds ?? 300);
  const cacheId = `CACHE-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  const arrayBuffer = await file.arrayBuffer();
  const ramBuffer = new Uint8Array(arrayBuffer);
  const mimeType = file.type || 'application/octet-stream';
  const fileCategory = detectFileCategory(file.name, mimeType);
  const previewUrl =
    typeof URL !== 'undefined' && (fileCategory === 'image' || fileCategory === 'pdf')
      ? URL.createObjectURL(file)
      : null;

  const expiresAt = Date.now() + ttlSeconds * 1000;
  const entry: EpogCachedFileEntry = {
    cacheId,
    fileCategory,
    mimeType,
    sizeBytes: ramBuffer.byteLength,
    ttlSeconds,
    remainingSeconds: ttlSeconds,
    expiresAt,
    status: 'HELD_IN_CACHE',
    previewUrl,
    volatileLabel: options?.volatileLabel || file.name,
  };

  volatileRamStore.set(cacheId, { entry, ramBuffer });
  await writeToCacheStorage(cacheId, ramBuffer, mimeType);
  ensureTtlLoop();
  notifyListeners();
  return entry;
}

export async function holdVolatileSampleInCache(options: {
  name: string;
  mimeType: string;
  sizeBytes: number;
  ttlSeconds?: number;
}): Promise<EpogCachedFileEntry> {
  const ttlSeconds = Math.max(15, options.ttlSeconds ?? 300);
  const cacheId = `CACHE-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
  const safeSize = Math.min(Math.max(1024, options.sizeBytes), 64 * 1024);
  const ramBuffer = new Uint8Array(safeSize);
  const encoder = new TextEncoder();
  const header = encoder.encode(`EPOG_TEMP_CACHE:${options.name}`);
  ramBuffer.set(header.slice(0, ramBuffer.length));

  const fileCategory = detectFileCategory(options.name, options.mimeType);
  const expiresAt = Date.now() + ttlSeconds * 1000;
  const entry: EpogCachedFileEntry = {
    cacheId,
    fileCategory,
    mimeType: options.mimeType,
    sizeBytes: options.sizeBytes,
    ttlSeconds,
    remainingSeconds: ttlSeconds,
    expiresAt,
    status: 'HELD_IN_CACHE',
    previewUrl: null,
    volatileLabel: options.name,
  };

  volatileRamStore.set(cacheId, { entry, ramBuffer });
  await writeToCacheStorage(cacheId, ramBuffer, options.mimeType);
  ensureTtlLoop();
  notifyListeners();
  return entry;
}

export function purgeCachedFile(cacheId: string) {
  if (!volatileRamStore.has(cacheId)) return;
  zeroAndDeleteRecord(cacheId);
  if (volatileRamStore.size === 0 && ttlTimer) {
    clearInterval(ttlTimer);
    ttlTimer = null;
  }
  notifyListeners();
}

export function purgeAllCachedFiles() {
  const ids = Array.from(volatileRamStore.keys());
  ids.forEach((id) => zeroAndDeleteRecord(id));
  if (ttlTimer) {
    clearInterval(ttlTimer);
    ttlTimer = null;
  }
  notifyListeners();
}

// Records ONLY Customer Mobile Number, B/W Prints, Colour Prints, and Paper Size.
// No file names, images, or PDF payloads are ever stored in this log.
export function recordMinimalPrintLog(input: {
  mobileNumber: string;
  bwPrints: number;
  colorPrints: number;
  paperSize: string;
  purgeCacheId?: string;
}): MinimalPrintLogEntry {
  if (input.purgeCacheId) {
    purgeCachedFile(input.purgeCacheId);
  }

  const entry: MinimalPrintLogEntry = {
    id: `LOG-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
    mobileNumber: normalizeMobileNumber(input.mobileNumber),
    bwPrints: Math.max(0, Math.round(input.bwPrints)),
    colorPrints: Math.max(0, Math.round(input.colorPrints)),
    paperSize: normalizePaperSize(input.paperSize),
  };

  minimalPrintLogs = [entry, ...minimalPrintLogs].slice(0, 500);
  saveMinimalLogs(minimalPrintLogs);
  notifyListeners();
  return entry;
}

export function clearMinimalPrintLogs() {
  minimalPrintLogs = [];
  saveMinimalLogs(minimalPrintLogs);
  notifyListeners();
}
