import React, { useState } from "react";
import {
  Landmark, Globe, Search, ExternalLink, ShieldCheck, CheckCircle2,
  FileCheck, CreditCard, Sparkles, MapPin, ArrowRight, Layers, Award,
  Building, ChevronRight, Check
} from "lucide-react";
import { STATE_APPLICATION_PLATFORMS, StatePlatformItem } from "../data/statePlatforms";
import { KYCServiceItem } from "../types";
import { getTranslation } from "../data/languages";

interface StatePlatformDirectoryProps {
  currentLang: string;
  onSelectStateService?: (serviceName: string, stateName: string) => void;
}

export const StatePlatformDirectory: React.FC<StatePlatformDirectoryProps> = ({
  currentLang,
  onSelectStateService,
}) => {
  const [selectedStateId, setSelectedStateId] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStates = STATE_APPLICATION_PLATFORMS.filter((st) => {
    if (selectedStateId !== "ALL" && st.stateId !== selectedStateId) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      st.stateName.toLowerCase().includes(q) ||
      st.nativeStateName.toLowerCase().includes(q) ||
      st.portalName.toLowerCase().includes(q) ||
      st.popularServices.some((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="w-full bg-[#0a0e24] border border-[#232d5c] rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
      {/* Directory Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#232d5c]">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-rose-500 p-[1px] flex items-center justify-center shadow">
              <div className="w-full h-full bg-[#0c1230] rounded-xl flex items-center justify-center text-amber-400">
                <Landmark size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <span>{getTranslation("stateGovtServices", currentLang)}</span>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded-full font-mono">
                  {STATE_APPLICATION_PLATFORMS.length} STATES & UTs
                </span>
              </h3>
              <p className="text-xs text-gray-400">
                Official state-level citizen portals, land records (RTC, 7/12, Patta, Khatauni), certificates & welfare smart cards
              </p>
            </div>
          </div>
        </div>

        {/* State Search Bar */}
        <div className="relative min-w-[240px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search state, portal, RTC, 7/12..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#0c1230] border border-[#232d5c] text-xs text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors font-sans"
          />
        </div>
      </div>

      {/* State Quick Switcher Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => setSelectedStateId("ALL")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
            selectedStateId === "ALL"
              ? "bg-cyan-400 text-black shadow-md"
              : "bg-[#111a3d] border border-[#232d5c] text-gray-400 hover:text-white hover:border-cyan-500/30"
          }`}
        >
          All States ({STATE_APPLICATION_PLATFORMS.length})
        </button>
        {STATE_APPLICATION_PLATFORMS.map((st) => {
          const isSelected = selectedStateId === st.stateId;
          return (
            <button
              key={st.stateId}
              onClick={() => setSelectedStateId(st.stateId)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 ${
                isSelected
                  ? "bg-amber-400 text-black shadow-md"
                  : "bg-[#111a3d] border border-[#232d5c] text-gray-300 hover:text-white hover:border-amber-400/40"
              }`}
            >
              <span>{st.stateName}</span>
              <span className="text-[10px] opacity-70 font-sans">({st.nativeStateName})</span>
            </button>
          );
        })}
      </div>

      {/* State Platforms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStates.map((platform) => (
          <div
            key={platform.stateId}
            className="bg-[#0f1638] border border-[#232d5c] hover:border-cyan-500/40 rounded-2xl p-4 transition-all duration-200 hover:shadow-xl flex flex-col justify-between group"
          >
            {/* Top State Banner */}
            <div>
              <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#1f2954]">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-md shrink-0 font-mono"
                    style={{ background: platform.iconBg }}
                  >
                    {platform.stateId}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-white">{platform.stateName}</span>
                      <span className="text-xs text-amber-300 font-sans font-bold">({platform.nativeStateName})</span>
                    </div>
                    <div className="text-[11px] font-bold text-cyan-300 font-mono line-clamp-1">
                      {platform.portalName}
                    </div>
                  </div>
                </div>

                <span className="text-[9.5px] bg-[#1a2554] text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full font-mono shrink-0">
                  {platform.badge}
                </span>
              </div>

              <p className="text-[11px] text-gray-400 mt-2 line-clamp-2">
                {platform.tagline}
              </p>

              {/* Official Portal URL Link */}
              <div className="mt-2.5 flex items-center justify-between bg-[#080d24] px-2.5 py-1.5 rounded-lg border border-[#1d2754]">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-300 font-mono truncate">
                  <Globe size={11} className="text-cyan-400 shrink-0" />
                  <span className="truncate">{platform.portalUrl}</span>
                </div>
                <span className="text-[9px] text-emerald-400 font-mono font-bold shrink-0">
                  100% ONLINE
                </span>
              </div>

              {/* Flagship State Welfare Schemes */}
              {platform.flagshipSchemes && platform.flagshipSchemes.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center justify-between">
                    <span>Flagship DBT Schemes ({platform.flagshipSchemes.length})</span>
                    <span className="text-emerald-400 font-bold">Direct DBT Cash</span>
                  </div>

                  {platform.flagshipSchemes.slice(0, 2).map((scheme) => (
                    <div
                      key={scheme.id}
                      onClick={() => onSelectStateService?.(scheme.name, platform.stateName)}
                      className="p-2 rounded-xl bg-amber-950/20 border border-amber-500/30 hover:border-amber-400 cursor-pointer transition-colors text-left"
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="text-xs font-bold text-amber-200 line-clamp-1">
                          {scheme.name}
                        </div>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono font-bold shrink-0">
                          DBT
                        </span>
                      </div>
                      <div className="text-[10px] text-emerald-300 font-mono font-bold mt-0.5">
                        {scheme.benefit}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Popular State Services List */}
              <div className="mt-3 space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono flex items-center justify-between">
                  <span>Available State Services ({platform.popularServices.length})</span>
                  <span className="text-cyan-400">Instant Issue</span>
                </div>

                {platform.popularServices.map((srv, idx) => (
                  <div
                    key={idx}
                    onClick={() => onSelectStateService?.(srv.name, platform.stateName)}
                    className="p-2 rounded-xl bg-[#141e47]/60 border border-[#232f63] hover:bg-cyan-500/10 hover:border-cyan-500/40 cursor-pointer transition-colors text-left"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="text-xs font-bold text-gray-100 group-hover:text-white flex items-center gap-1">
                        <span className="text-amber-400">▸</span>
                        <span>{srv.name}</span>
                      </div>
                      <span className="text-[9px] bg-black/40 text-cyan-300 px-1.5 py-0.2 rounded font-mono shrink-0">
                        {srv.type === "land_record" ? "LAND" : srv.type === "pvc_card" ? "PVC" : "CERT"}
                      </span>
                    </div>
                    <div className="text-[10px] text-gray-400 line-clamp-1 mt-0.5 pl-3">
                      {srv.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 pt-3 border-t border-[#1f2954] flex items-center justify-between gap-2">
              <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                <CheckCircle2 size={11} /> Digilocker Linked
              </span>

              <button
                onClick={() => onSelectStateService?.(platform.popularServices[0].name, platform.stateName)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-400 text-black hover:bg-cyan-300 transition-all active:scale-95 shadow-sm"
              >
                <span>Fulfill & Print</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
