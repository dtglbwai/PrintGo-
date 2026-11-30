import React, { useState } from "react";
import {
  MapPin, Clock, Phone, Navigation, ShieldCheck, CheckCircle2,
  Calendar, Search, Filter, Sparkles, Building2, ExternalLink,
  Zap, Award, Check
} from "lucide-react";
import confetti from "canvas-confetti";

export interface EpogHubStore {
  id: string;
  name: string;
  city: "Bengaluru" | "Chennai" | "Hyderabad" | "NCR" | "Pune";
  area: string;
  address: string;
  landmark: string;
  phone: string;
  hours: string;
  sameDayCutoff: string; // e.g. "Order by 6:00 PM for pickup by 8:00 PM"
  isOpenNow: boolean;
  machineryOnSite: string[];
  counterBays: number;
  expressPickupMinutes: number; // e.g. 120 (2 hours)
  hasParking: boolean;
  managerName: string;
}

export const EPOG_HUB_STORES: EpogHubStore[] = [
  // BENGALURU
  {
    id: "blr-koramangala",
    name: "ePOG Hub Koramangala Flagship Hub",
    city: "Bengaluru",
    area: "Koramangala 80 Feet Road",
    address: "#320, 80 Feet Road, 7th Block, Koramangala, Bengaluru 560095",
    landmark: "Opposite Raheja Arcade & Near Sony World Junction",
    phone: "+91 80 4646 6601",
    hours: "9:00 AM - 9:00 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:30 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon imagePRESS C810", "Duplo DC-616 Auto Slitter", "Dual Sublimation Heat Press", "Laser Engraving Rotary"],
    counterBays: 4,
    expressPickupMinutes: 90,
    hasParking: true,
    managerName: "Santhosh Kumar"
  },
  {
    id: "blr-indiranagar",
    name: "ePOG Hub Indiranagar Store",
    city: "Bengaluru",
    area: "100 Feet Road",
    address: "#543, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    landmark: "Near Domlur Flyover & 12th Main Crossing",
    phone: "+91 80 4646 6602",
    hours: "9:30 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Xerox Versant 180 Press", "Duplo Card Cutter", "Mug & Shirt Heat Press", "Graphtec Plotter"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Meenakshi Sundaram"
  },
  {
    id: "blr-whitefield",
    name: "ePOG Hub Whitefield ITPL Hub",
    city: "Bengaluru",
    area: "ITPL Main Road",
    address: "Unit 12, Ground Floor, Forum Shantiniketan Mall, Whitefield, Bengaluru 560067",
    landmark: "Inside Forum Shantiniketan, Opposite Manipal Hospital",
    phone: "+91 80 4646 6603",
    hours: "10:00 AM - 9:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 7:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon imagePRESS C810", "Auto Document Binder", "Sublimation Heat Press"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Deepak Hegde"
  },
  {
    id: "blr-hsr",
    name: "ePOG Hub HSR Layout Store",
    city: "Bengaluru",
    area: "Sector 1, 27th Main",
    address: "#1088, 27th Main Road, Sector 1, HSR Layout, Bengaluru 560102",
    landmark: "Near NIFT & Parangi Palya Junction",
    phone: "+91 80 4646 6604",
    hours: "9:30 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Konica Minolta AccurioPress", "Auto Guillotine", "Thesis Hardbinder"],
    counterBays: 2,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Vinay Gowda"
  },
  {
    id: "blr-mg-road",
    name: "ePOG Hub MG Road Corporate Center",
    city: "Bengaluru",
    area: "MG Road / Brigade Road",
    address: "#44, Dickenson Road, Off MG Road, Bengaluru 560042",
    landmark: "Next to Manipal Centre & Trinity Metro Station",
    phone: "+91 80 4646 6605",
    hours: "9:00 AM - 8:30 PM (Mon - Sat)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon C810 Press", "Duplo DC-616", "High-Volume Document Finisher", "Wire-O Binder"],
    counterBays: 4,
    expressPickupMinutes: 90,
    hasParking: false,
    managerName: "Arun Prasad"
  },
  // CHENNAI
  {
    id: "chn-tnagar",
    name: "ePOG Hub Chennai T. Nagar Store",
    city: "Chennai",
    area: "Gopathy Narayana Road",
    address: "#18, Gopathy Narayana Road, T. Nagar, Chennai 600017",
    landmark: "Near Vani Mahal & Panagal Park",
    phone: "+91 44 4646 7701",
    hours: "9:30 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon imagePRESS C810", "Duplo Auto Slitter", "Sublimation Heat Press", "Thesis Foil Finisher"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Karthik Subramanian"
  },
  {
    id: "chn-adyar",
    name: "ePOG Hub Chennai Adyar Hub",
    city: "Chennai",
    area: "LB Road",
    address: "#82, Lattice Bridge Road, Adyar, Chennai 600020",
    landmark: "Opposite Adyar Ananda Bhavan & Near Depot",
    phone: "+91 44 4646 7702",
    hours: "9:30 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 5:30 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Xerox Versant Press", "Contour Vinyl Cutter", "Hardcover Book Binder"],
    counterBays: 2,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Praveen V."
  },
  // HYDERABAD
  {
    id: "hyd-madhapur",
    name: "ePOG Hub Hyderabad Madhapur Hub",
    city: "Hyderabad",
    area: "Hitec City / Madhapur",
    address: "#2-48/1, Ground Floor, Kavuri Hills, Madhapur, Hyderabad 500081",
    landmark: "Near D-Mart & Cyber Towers Crossing",
    phone: "+91 40 4646 8801",
    hours: "9:30 AM - 9:00 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:30 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon imagePRESS C810", "Duplo DC-616", "Fiber Laser Engraver", "Dual Mug Press"],
    counterBays: 4,
    expressPickupMinutes: 90,
    hasParking: true,
    managerName: "Raghavendra Rao"
  },
  {
    id: "hyd-banjara",
    name: "ePOG Hub Banjara Hills Store",
    city: "Hyderabad",
    area: "Road No. 12, Banjara Hills",
    address: "#8-2-686, Road No. 12, Banjara Hills, Hyderabad 500034",
    landmark: "Near Century Super Speciality Hospital",
    phone: "+91 40 4646 8802",
    hours: "10:00 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Konica Minolta AccurioPress", "Auto Slitter", "Photo Book Layflat Station"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Sunitha Reddy"
  },
  // NCR
  {
    id: "ncr-cybercity",
    name: "ePOG Hub Gurugram Cyber City Corporate Hub",
    city: "NCR",
    area: "DLF Cyber City, Phase 2",
    address: "Shop 14, Building 10-A, DLF Cyber City, Gurugram 122002",
    landmark: "DLF Cyber Hub Ground Level, Near Rapid Metro",
    phone: "+91 124 4646 9901",
    hours: "9:00 AM - 8:30 PM (Mon - Sat)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon C810 Production Press", "High-Speed Duplo Slitter", "Laser Engraving Rotary", "Thesis Gold Foil Binder"],
    counterBays: 4,
    expressPickupMinutes: 90,
    hasParking: true,
    managerName: "Vikas Aggarwal"
  },
  {
    id: "ncr-cp",
    name: "ePOG Hub New Delhi Connaught Place Store",
    city: "NCR",
    area: "Inner Circle, Connaught Place",
    address: "#F-22, Inner Circle, Connaught Place, New Delhi 110001",
    landmark: "Near Rajiv Chowk Metro Gate 5",
    phone: "+91 11 4646 9902",
    hours: "10:00 AM - 8:00 PM (Mon - Sun)",
    sameDayCutoff: "Order by 5:30 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Xerox Color Press", "Auto Creaser", "Hardbound Thesis Press"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: false,
    managerName: "Rohan Malhotra"
  },
  // PUNE
  {
    id: "pune-vimannagar",
    name: "ePOG Hub Pune Viman Nagar Hub",
    city: "Pune",
    area: "Viman Nagar",
    address: "#35, Phoenix Marketcity Road, Viman Nagar, Pune 411014",
    landmark: "Opposite Dutta Mandir & Near Symbiosis Campus",
    phone: "+91 20 4646 5501",
    hours: "9:30 AM - 8:30 PM (Mon - Sun)",
    sameDayCutoff: "Order by 6:00 PM for 2-Hr Pickup",
    isOpenNow: true,
    machineryOnSite: ["Canon imagePRESS C810", "Duplo DC-616", "Sublimation Heat Press", "Thesis Hardbinder"],
    counterBays: 3,
    expressPickupMinutes: 120,
    hasParking: true,
    managerName: "Aditya Deshpande"
  }
];

export interface EpogHubStoreLocatorProps {
  selectedStore: EpogHubStore;
  onSelectStore: (store: EpogHubStore) => void;
  onClose?: () => void;
}

export function EpogHubStoreLocator({
  selectedStore,
  onSelectStore,
  onClose
}: EpogHubStoreLocatorProps) {
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [pickupSlot, setPickupSlot] = useState<string>("today_express");

  const filteredStores = EPOG_HUB_STORES.filter(store => {
    const matchesCity = cityFilter === "all" || store.city === cityFilter;
    const matchesSearch =
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c132f] via-[#09102b] to-[#060a1d] border border-[#202e64] shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-bold mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>40+ Retail Stores Across India • Same-Day Store Pickup</span>
            </div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              ePOG Hub Store Locator & 2-Hour Kiosk Pickup Hub
            </h2>
            <p className="text-xs text-gray-300 max-w-2xl mt-1">
              Order online and collect your fresh prints directly at a nearby ePOG Hub retail store within 90 to 120 minutes.
              Enjoy <strong>₹0 shipping fees</strong>, live on-spot paper inspection, and direct counter handoff.
            </p>
          </div>

          {/* Active Store Capsule */}
          <div className="p-4 rounded-xl bg-[#091230] border border-cyan-500/40 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-black">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] text-gray-400 uppercase font-mono font-bold">CURRENT PICKUP OUTLET</div>
              <div className="text-xs font-black text-white">{selectedStore.name}</div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3" />
                <span>Ready in {selectedStore.expressPickupMinutes} Mins • Counter Bay #{selectedStore.counterBays}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-5 pt-4 border-t border-[#1b2756] flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* City Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {["all", "Bengaluru", "Chennai", "Hyderabad", "NCR", "Pune"].map(c => (
              <button
                key={c}
                onClick={() => setCityFilter(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  cityFilter === c
                    ? "bg-cyan-500 text-black shadow-md shadow-cyan-500/20"
                    : "bg-[#0c1538] text-gray-300 hover:text-white border border-[#1e2a5a]"
                }`}
              >
                {c === "all" ? "All Cities (40+)" : c}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search store, landmark or area..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#070b1c] border border-[#23336d] text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Store Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStores.map(store => {
          const isSelected = selectedStore.id === store.id;
          return (
            <div
              key={store.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                isSelected
                  ? "bg-[#0b163d] border-cyan-400 ring-2 ring-cyan-400/30 shadow-xl"
                  : "bg-[#080d24] border-[#1b2652] hover:border-[#2d3e7e]"
              }`}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      {store.city.toUpperCase()} • {store.area}
                    </span>
                    <h3 className="text-sm font-black text-white mt-1.5">{store.name}</h3>
                  </div>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500 text-black flex items-center gap-1">
                      <Check className="w-3 h-3 stroke-[3]" /> ACTIVE
                    </span>
                  )}
                </div>

                {/* Address & Landmark */}
                <div className="text-xs text-gray-300 space-y-1">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{store.address}</span>
                  </div>
                  <div className="text-[11px] text-gray-400 pl-5">
                    Landmark: <span className="text-gray-300 font-medium">{store.landmark}</span>
                  </div>
                </div>

                {/* Timings & Cutoff */}
                <div className="p-3 rounded-xl bg-[#060a1c] border border-[#162148] space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-gray-300">
                    <span className="flex items-center gap-1 text-[11px]">
                      <Clock className="w-3 h-3 text-amber-400" /> {store.hours}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400">OPEN NOW</span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-[#121c3f] text-[11px]">
                    <span className="text-amber-300 font-semibold flex items-center gap-1">
                      <Zap className="w-3 h-3" /> {store.sameDayCutoff}
                    </span>
                    <span className="text-cyan-400 font-mono font-bold">~{store.expressPickupMinutes} mins SLA</span>
                  </div>
                </div>

                {/* In-House Machinery Badge List */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase text-gray-400">On-Site Production Machinery:</div>
                  <div className="flex flex-wrap gap-1">
                    {store.machineryOnSite.map((m, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-[#0c1438] text-gray-300 border border-[#1d2754]">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-[#151f44] flex items-center justify-between gap-2">
                <a
                  href={`tel:${store.phone}`}
                  className="px-3 py-1.5 rounded-lg bg-[#0e173d] hover:bg-[#16245e] border border-[#202f68] text-gray-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition"
                  title="Call Store Front Desk"
                >
                  <Phone className="w-3 h-3 text-cyan-400" />
                  <span>Call Store</span>
                </a>

                <button
                  onClick={() => {
                    onSelectStore(store);
                    confetti({ particleCount: 30, spread: 60 });
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-cyan-500 text-black hover:bg-cyan-400 shadow-md shadow-cyan-500/20"
                      : "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" /> Selected Hub
                    </>
                  ) : (
                    <>
                      <MapPin className="w-3.5 h-3.5" /> Select for Pickup
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Same-Day Guarantee Footnote */}
      <div className="p-4 rounded-xl bg-[#091230] border border-[#1b2858] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>
            <strong>ePOG Hub Express Store Pickup Guarantee:</strong> If your order is placed before the store cutoff time,
            your printed batch will be packaged and ready for collection at Counter Bay within 2 hours. Zero delivery charges apply.
          </span>
        </div>
        <span className="text-cyan-400 font-mono font-bold whitespace-nowrap">40+ LOCATIONS NATIONWIDE</span>
      </div>
    </div>
  );
}
