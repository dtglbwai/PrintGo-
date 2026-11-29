import React, { useState } from "react";
import {
  Cpu, MapPin, Zap, ShieldCheck, Clock, CheckCircle2,
  AlertTriangle, RefreshCw, Smartphone, QrCode, Search,
  Sliders, BatteryCharging, Check, Lock, ChevronRight
} from "lucide-react";

export interface VendoprintKiosk {
  id: string;
  name: string;
  location: string;
  area: string;
  city: string;
  landmark: string;
  hours: string;
  distanceKm: number;
  status: "ONLINE" | "BUSY" | "MAINTENANCE";
  paperTrays: {
    tray1_75gsm: number; // percentage
    tray2_100gsm: number;
    tray3_210gsmPhoto: number;
  };
  tonerLevels: {
    black: number;
    cyan: number;
    magenta: number;
    yellow: number;
  };
  smartSlots: {
    total: number;
    available: number;
    occupied: number;
  };
  thermalCelsius: number;
  queueCount: number;
  avgPrintTimeSec: number;
  lat: number;
  lng: number;
}

export const VENDOPRINT_KIOSKS: VendoprintKiosk[] = [
  {
    id: "VP-BLR-01",
    name: "Vendoprint Kiosk - Manyata Embassy Business Park",
    location: "Block G3, Ground Floor Concierge, Outer Ring Rd",
    area: "Nagavara / Hebbal",
    city: "Bangalore",
    landmark: "Opposite Starbucks & Food Court",
    hours: "24 Hours / 7 Days",
    distanceKm: 1.2,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 92, tray2_100gsm: 85, tray3_210gsmPhoto: 78 },
    tonerLevels: { black: 88, cyan: 94, magenta: 91, yellow: 86 },
    smartSlots: { total: 8, available: 6, occupied: 2 },
    thermalCelsius: 38.4,
    queueCount: 1,
    avgPrintTimeSec: 42,
    lat: 13.0494,
    lng: 77.6203
  },
  {
    id: "VP-BLR-02",
    name: "Vendoprint Kiosk - Kempegowda International Airport (T2)",
    location: "Departure Hall Check-In Bay 4, Near Gate 12",
    area: "Devanahalli",
    city: "Bangalore",
    landmark: "Adjacent to Fast Security & DigiYatra Desk",
    hours: "24 Hours / 7 Days",
    distanceKm: 3.4,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 98, tray2_100gsm: 96, tray3_210gsmPhoto: 90 },
    tonerLevels: { black: 95, cyan: 92, magenta: 94, yellow: 90 },
    smartSlots: { total: 8, available: 7, occupied: 1 },
    thermalCelsius: 36.8,
    queueCount: 0,
    avgPrintTimeSec: 35,
    lat: 13.1986,
    lng: 77.7066
  },
  {
    id: "VP-BLR-03",
    name: "Vendoprint Kiosk - WeWork Galaxy Residency Road",
    location: "43 Residency Rd, Shanthala Nagar, Atrium L1",
    area: "Residency Road / MG Road",
    city: "Bangalore",
    landmark: "Main Member Lounge Entryway",
    hours: "24 Hours / 7 Days",
    distanceKm: 2.1,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 81, tray2_100gsm: 74, tray3_210gsmPhoto: 89 },
    tonerLevels: { black: 79, cyan: 83, magenta: 80, yellow: 77 },
    smartSlots: { total: 8, available: 5, occupied: 3 },
    thermalCelsius: 39.1,
    queueCount: 2,
    avgPrintTimeSec: 48,
    lat: 12.9719,
    lng: 77.6012
  },
  {
    id: "VP-BLR-04",
    name: "Vendoprint Kiosk - Indiranagar 100ft Metro Station",
    location: "Platform 1 Concourse Level, Near Smart Gate B",
    area: "Indiranagar",
    city: "Bangalore",
    landmark: "Directly opposite Ticket Vending Machine",
    hours: "05:00 AM - 11:30 PM",
    distanceKm: 4.8,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 88, tray2_100gsm: 90, tray3_210gsmPhoto: 70 },
    tonerLevels: { black: 84, cyan: 88, magenta: 86, yellow: 82 },
    smartSlots: { total: 8, available: 6, occupied: 2 },
    thermalCelsius: 37.9,
    queueCount: 0,
    avgPrintTimeSec: 39,
    lat: 12.9784,
    lng: 77.6439
  },
  {
    id: "VP-BLR-05",
    name: "Vendoprint Kiosk - Forum Rex Walk Brigade Road",
    location: "Ground Floor Atrium, Gaming & Food Zone Corridor",
    area: "Brigade Road / Ashok Nagar",
    city: "Bangalore",
    landmark: "Near PVR Cinema escalator",
    hours: "10:00 AM - 11:00 PM",
    distanceKm: 2.7,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 76, tray2_100gsm: 82, tray3_210gsmPhoto: 94 },
    tonerLevels: { black: 73, cyan: 85, magenta: 81, yellow: 79 },
    smartSlots: { total: 8, available: 4, occupied: 4 },
    thermalCelsius: 40.2,
    queueCount: 3,
    avgPrintTimeSec: 52,
    lat: 12.9741,
    lng: 77.6074
  },
  {
    id: "VP-BLR-06",
    name: "Vendoprint Kiosk - IISc Indian Institute of Science",
    location: "JRD Tata Memorial Library, Ground Concourse",
    area: "Malleshwaram",
    city: "Bangalore",
    landmark: "Academic Resource Wing East Gate",
    hours: "24 Hours / 7 Days",
    distanceKm: 6.2,
    status: "ONLINE",
    paperTrays: { tray1_75gsm: 95, tray2_100gsm: 91, tray3_210gsmPhoto: 68 },
    tonerLevels: { black: 91, cyan: 89, magenta: 90, yellow: 88 },
    smartSlots: { total: 8, available: 7, occupied: 1 },
    thermalCelsius: 36.4,
    queueCount: 1,
    avgPrintTimeSec: 36,
    lat: 13.0169,
    lng: 77.5671
  }
];

interface VendoprintKioskNetworkProps {
  selectedKiosk: VendoprintKiosk;
  onSelectKiosk: (kiosk: VendoprintKiosk) => void;
  onLaunchCloudPrint: () => void;
  onLaunchSimulator: () => void;
}

export const VendoprintKioskNetwork: React.FC<VendoprintKioskNetworkProps> = ({
  selectedKiosk,
  onSelectKiosk,
  onLaunchCloudPrint,
  onLaunchSimulator
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCity] = useState("Bangalore");
  const [filterAvailability, setFilterAvailability] = useState<"all" | "available_now" | "24hrs">("all");

  const filteredKiosks = VENDOPRINT_KIOSKS.filter(k => {
    const matchesSearch =
      k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.landmark.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (filterAvailability === "24hrs" && !k.hours.includes("24 Hours")) return false;
    if (filterAvailability === "available_now" && k.smartSlots.available === 0) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Hero Banner: Patented 24/7 Automated Cloud Printing Kiosks */}
      <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#0c1938] via-[#09132d] to-[#050b1d] border border-cyan-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold tracking-wide">
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              PATENTED SMART SLOT-SORTING KIOSKS • VENDOPRINT.IN TECHNOLOGY
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              24/7 Automated Self-Service Cloud Printing Network
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Upload from your phone or laptop, pick your nearest automated Vendoprint kiosk, and retrieve your laser prints in <span className="text-cyan-300 font-semibold">under 60 seconds</span> from a private, servo-motor locked <span className="text-amber-300 font-semibold">Smart Slot</span> with zero human intervention and 100% military-grade file auto-purge.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onLaunchCloudPrint}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Zap className="w-4 h-4 fill-white" />
              Print in 60s (Cloud Upload)
            </button>
            <button
              onClick={onLaunchSimulator}
              className="px-4 py-3 rounded-xl bg-[#132047] hover:bg-[#1b2d63] border border-cyan-500/40 text-cyan-200 font-semibold text-sm flex items-center gap-2 transition-colors"
            >
              <Smartphone className="w-4 h-4 text-cyan-400" />
              Live Kiosk Simulator
            </button>
          </div>
        </div>

        {/* Feature Badges Matrix */}
        <div className="mt-6 pt-5 border-t border-[#1e2f65] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">&lt;60 Seconds</div>
              <div className="text-[11px] text-gray-400">Ultra-fast laser duplex</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Smart Slot-Sorting</div>
              <div className="text-[11px] text-gray-400">Patented locked privacy bay</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">Zero Document Storage</div>
              <div className="text-[11px] text-gray-400">Auto-shred after collection</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-gray-300">
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <QrCode className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-bold text-white">100% Cashless</div>
              <div className="text-[11px] text-gray-400">Dynamic UPI & Tap Card</div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Kiosk Live Telemetry Dashboard */}
      <div className="p-6 rounded-2xl bg-[#0c132f] border border-cyan-500/40 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1b2652]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
              <Cpu className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Active Kiosk Node:</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700">
                  {selectedKiosk.id}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-500/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {selectedKiosk.status}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">{selectedKiosk.name}</h3>
              <p className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {selectedKiosk.location} • {selectedKiosk.landmark}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onLaunchCloudPrint}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold text-xs flex items-center gap-1.5 shadow transition-all"
            >
              <Zap className="w-3.5 h-3.5 fill-gray-950" />
              Upload & Print to this Kiosk
            </button>
          </div>
        </div>

        {/* Real-time Hardware Telemetry Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 text-xs">
          {/* Smart Slot Availability */}
          <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2f65]">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span>Smart Slots</span>
              <Lock className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-base font-extrabold text-white">
              {selectedKiosk.smartSlots.available} <span className="text-xs font-normal text-gray-400">/ {selectedKiosk.smartSlots.total} Free</span>
            </div>
            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full"
                style={{ width: `${(selectedKiosk.smartSlots.available / selectedKiosk.smartSlots.total) * 100}%` }}
              />
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold block mt-1">Ready for pickup</span>
          </div>

          {/* Paper Trays Level */}
          <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2f65]">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span>Paper Stock</span>
              <BatteryCharging className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-base font-extrabold text-white">
              {selectedKiosk.paperTrays.tray1_75gsm}% <span className="text-xs font-normal text-gray-400">Tray 1 (75g)</span>
            </div>
            <div className="flex gap-1 mt-2">
              <div className="flex-1 bg-gray-800 h-1.5 rounded-full overflow-hidden" title="Tray 1 (75g Standard)">
                <div className="bg-cyan-400 h-full" style={{ width: `${selectedKiosk.paperTrays.tray1_75gsm}%` }} />
              </div>
              <div className="flex-1 bg-gray-800 h-1.5 rounded-full overflow-hidden" title="Tray 2 (100g Bond)">
                <div className="bg-blue-400 h-full" style={{ width: `${selectedKiosk.paperTrays.tray2_100gsm}%` }} />
              </div>
              <div className="flex-1 bg-gray-800 h-1.5 rounded-full overflow-hidden" title="Tray 3 (210g Photo)">
                <div className="bg-purple-400 h-full" style={{ width: `${selectedKiosk.paperTrays.tray3_210gsmPhoto}%` }} />
              </div>
            </div>
            <span className="text-[10px] text-gray-400 block mt-1">3 Trays Loaded</span>
          </div>

          {/* CMYK Laser Toner */}
          <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2f65]">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span>CMYK Toner</span>
              <span className="text-[10px] font-mono text-cyan-300">Laser Jet</span>
            </div>
            <div className="flex items-center justify-between gap-1 text-[11px] font-mono font-bold mt-1">
              <span className="text-gray-200">K:{selectedKiosk.tonerLevels.black}%</span>
              <span className="text-cyan-400">C:{selectedKiosk.tonerLevels.cyan}%</span>
              <span className="text-pink-400">M:{selectedKiosk.tonerLevels.magenta}%</span>
              <span className="text-yellow-400">Y:{selectedKiosk.tonerLevels.yellow}%</span>
            </div>
            <div className="flex gap-1 mt-2">
              <div className="w-1/4 bg-gray-800 h-1.5 rounded-full overflow-hidden"><div className="bg-gray-300 h-full" style={{ width: `${selectedKiosk.tonerLevels.black}%` }} /></div>
              <div className="w-1/4 bg-gray-800 h-1.5 rounded-full overflow-hidden"><div className="bg-cyan-400 h-full" style={{ width: `${selectedKiosk.tonerLevels.cyan}%` }} /></div>
              <div className="w-1/4 bg-gray-800 h-1.5 rounded-full overflow-hidden"><div className="bg-pink-400 h-full" style={{ width: `${selectedKiosk.tonerLevels.magenta}%` }} /></div>
              <div className="w-1/4 bg-gray-800 h-1.5 rounded-full overflow-hidden"><div className="bg-yellow-400 h-full" style={{ width: `${selectedKiosk.tonerLevels.yellow}%` }} /></div>
            </div>
            <span className="text-[10px] text-emerald-400 block mt-1">Optimal Density</span>
          </div>

          {/* Thermal & Head Health */}
          <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2f65]">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span>Engine Temp</span>
              <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-base font-extrabold text-white">
              {selectedKiosk.thermalCelsius}°C <span className="text-xs font-normal text-emerald-400">Normal</span>
            </div>
            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${(selectedKiosk.thermalCelsius / 60) * 100}%` }} />
            </div>
            <span className="text-[10px] text-gray-400 block mt-1">Auto-cooling fan active</span>
          </div>

          {/* Queue Wait Time */}
          <div className="p-3 rounded-xl bg-[#080d22] border border-[#1e2f65] col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center justify-between text-gray-400 mb-1">
              <span>Queue Status</span>
              <Zap className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-base font-extrabold text-white">
              {selectedKiosk.queueCount === 0 ? "Instant (0 in queue)" : `${selectedKiosk.queueCount} ahead`}
            </div>
            <div className="text-[11px] text-cyan-300 font-semibold mt-1">
              Avg Print: ~{selectedKiosk.avgPrintTimeSec}s
            </div>
            <span className="text-[10px] text-emerald-400 block mt-0.5">Zero wait time</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-[#091129] border border-[#1c2957]">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search kiosks by tech park, metro, airport, or area..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#050b1c] border border-[#23356e] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-gray-400 font-medium">Filter:</span>
          <div className="inline-flex rounded-lg bg-[#050b1c] p-0.5 border border-[#203163] text-xs">
            <button
              onClick={() => setFilterAvailability("all")}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                filterAvailability === "all" ? "bg-cyan-500 text-gray-950 font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              All Kiosks ({VENDOPRINT_KIOSKS.length})
            </button>
            <button
              onClick={() => setFilterAvailability("available_now")}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                filterAvailability === "available_now" ? "bg-cyan-500 text-gray-950 font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              Slots Free
            </button>
            <button
              onClick={() => setFilterAvailability("24hrs")}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                filterAvailability === "24hrs" ? "bg-cyan-500 text-gray-950 font-bold" : "text-gray-400 hover:text-white"
              }`}
            >
              24/7 Only
            </button>
          </div>
        </div>
      </div>

      {/* Kiosk Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredKiosks.map(kiosk => {
          const isSelected = kiosk.id === selectedKiosk.id;
          return (
            <div
              key={kiosk.id}
              onClick={() => onSelectKiosk(kiosk)}
              className={`p-5 rounded-2xl cursor-pointer transition-all border text-left relative flex flex-col justify-between ${
                isSelected
                  ? "bg-gradient-to-br from-[#0e1c42] to-[#0a1433] border-cyan-400 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-400"
                  : "bg-[#0a122e] hover:bg-[#0e193d] border-[#1b2857] hover:border-cyan-500/50"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                    {kiosk.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-cyan-400 font-bold">{kiosk.distanceKm} km away</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>

                <h4 className="text-base font-bold text-white leading-snug line-clamp-1">{kiosk.name}</h4>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                  {kiosk.location}
                </p>

                <div className="mt-3 py-2 px-3 rounded-lg bg-[#060c20] border border-[#172552] space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="text-gray-400">Smart Privacy Slots:</span>
                    <span className="font-bold text-emerald-400">{kiosk.smartSlots.available} of {kiosk.smartSlots.total} open</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="text-gray-400">Hours:</span>
                    <span className="font-semibold text-white">{kiosk.hours}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="text-gray-400">Queue Time:</span>
                    <span className="text-cyan-300 font-semibold">~{kiosk.avgPrintTimeSec} seconds</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#1a2754] flex items-center justify-between">
                <span className="text-xs text-gray-400 font-medium">
                  {kiosk.landmark}
                </span>
                <span className={`text-xs font-bold flex items-center gap-1 ${isSelected ? "text-cyan-400" : "text-gray-400"}`}>
                  {isSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cyan-400" />
                      Active Kiosk
                    </>
                  ) : (
                    <>
                      Select
                      <ChevronRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
