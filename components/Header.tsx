import React, { useState, useEffect, useRef } from 'react';
import { 
  Printer, Landmark, CreditCard, BookOpen, Layers, FileText, Shirt, 
  Wallet, Store, Settings, Home, ChevronLeft, ChevronRight, Sparkles, QrCode, Database, Stamp
} from 'lucide-react';
import { EpogLogo } from './EpogLogo';

export interface HeaderProps {
  activeRole?: string;
  onSelectRole?: (roleKey: string) => void;
  onSelectCategory?: (catId: string) => void;
  activeCategory?: string;
  viewLayout?: string;
  onSelectViewLayout?: (layout: string) => void;
  onOpenAIInspector?: () => void;
}

const MENU_ITEMS = [
  { id: 'home', label: 'Explore', icon: Home, color: '#22d3ee', roleKey: 'customer', tag: 'All' },
  { id: 'estamp_govt', label: 'e-Stamp & Govt', icon: Stamp, color: '#10b981', roleKey: 'estamp_govt' },
  { id: 'demo_station', label: 'Demo Station', icon: QrCode, color: '#10b981', roleKey: 'demo_station' },
  { id: 'cache_memory', label: 'Temp Cache & Log', icon: Database, color: '#38bdf8', roleKey: 'cache_memory' },
  { id: 'epog_press', label: 'ePOG BrandPress', icon: Sparkles, color: '#06b6d4', roleKey: 'epog_press' },
  { id: 'xerox', label: 'Xerox & Prints', icon: Printer, color: '#22d3ee', roleKey: 'customer', catId: 'xerox' },
  { id: 'kyc_desk', label: 'Govt KYC', icon: Landmark, color: '#f59e0b', roleKey: 'kyc', catId: 'kyc_desk' },
  { id: 'idcards', label: 'PVC Cards', icon: CreditCard, color: '#8b5cf6', roleKey: 'customer', catId: 'idcards' },
  { id: 'spiral', label: 'Binding', icon: BookOpen, color: '#f59e0b', roleKey: 'customer', catId: 'spiral' },
  { id: 'lamination', label: 'Lamination', icon: Layers, color: '#8b5cf6', roleKey: 'customer', catId: 'lamination' },
  { id: 'project', label: 'Thesis & DTP', icon: FileText, color: '#22d3ee', roleKey: 'customer', catId: 'project' },
  { id: 'dtf', label: 'Apparel DTF', icon: Shirt, color: '#ec4899', roleKey: 'epog_merch' },
  { id: 'digipay', label: 'AEPS & Utility', icon: Wallet, color: '#10b981', roleKey: 'digipay' },
  { id: 'partner', label: 'Partner SaaS', icon: Store, color: '#eab308', roleKey: 'partner' },
  { id: 'settings', label: 'Settings', icon: Settings, color: '#a855f7', roleKey: 'settings' },
];

export const Header: React.FC<HeaderProps> = ({
  activeRole = 'customer',
  onSelectRole,
  onSelectCategory,
  activeCategory = 'home',
  viewLayout = 'grid_in_front',
  onSelectViewLayout,
  onOpenAIInspector,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleItemClick = (item: typeof MENU_ITEMS[0]) => {
    if (item.roleKey && onSelectRole) {
      onSelectRole(item.roleKey);
    }
    if (item.catId && onSelectCategory) {
      onSelectCategory(item.catId);
    }
    // Smooth scroll to top of content when clicking a top menu category
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#080b1a]/95 backdrop-blur-md border-b border-[#232d5c] shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center justify-between gap-2">
        {/* LEFT: Branding & Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <EpogLogo size="sm" showTagline={false} />
          <span className="hidden xl:inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            {activeRole === 'partner' ? 'STORE SAAS' : 'PRINT ON GO'}
          </span>
        </div>

        {/* CENTER: Fixed Horizontal Scrollable Icon Bar */}
        <div className="relative flex-1 max-w-3xl mx-2 flex items-center">
          {/* Scroll Left Button */}
          <button
            onClick={() => scroll('left')}
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-[#111a3d] border border-[#232d5c] text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all shrink-0 z-10 mr-1 shadow-md"
            aria-label="Scroll menu left"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Horizontally Scrollable Menu Container */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 px-1 no-scrollbar scroll-smooth w-full"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {MENU_ITEMS.map((item) => {
              const ItemIcon = item.icon;
              const isSelected =
                (item.roleKey && activeRole === item.roleKey) ||
                (item.catId && activeCategory === item.catId);

              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`flex flex-col items-center justify-center min-w-[70px] sm:min-w-[78px] px-2 py-1.5 rounded-xl transition-all duration-200 group shrink-0 ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#1b2754] to-[#12193b] border border-cyan-400 shadow-md shadow-cyan-500/20 scale-105'
                      : 'bg-[#0f1738]/70 hover:bg-[#16214d] border border-[#1e2a56] hover:border-gray-500'
                  }`}
                >
                  {/* ICON ON TOP */}
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${
                      isSelected ? 'bg-cyan-400 text-slate-950 font-bold' : 'bg-[#18234d] text-cyan-300'
                    }`}
                    style={!isSelected && item.color ? { color: item.color } : {}}
                  >
                    <ItemIcon size={16} />
                  </div>

                  {/* SHORT TEXT LABEL BELOW */}
                  <span
                    className={`text-[10px] font-bold mt-1 tracking-tight truncate max-w-[72px] ${
                      isSelected ? 'text-cyan-300 font-extrabold' : 'text-gray-300 group-hover:text-white'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => scroll('right')}
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-[#111a3d] border border-[#232d5c] text-cyan-300 hover:bg-cyan-400 hover:text-black transition-all shrink-0 z-10 ml-1 shadow-md"
            aria-label="Scroll menu right"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* RIGHT: Quick Action Buttons & Role Switcher */}
        <div className="flex items-center gap-1.5 shrink-0">
          {onOpenAIInspector && (
            <button
              onClick={onOpenAIInspector}
              className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
              title="Launch Agentic AI Prepress Document Quality Inspector"
            >
              <Sparkles size={13} className="text-purple-300 animate-pulse" />
              <span className="hidden lg:inline">AI Quality Inspector</span>
            </button>
          )}

          {onSelectRole && (
            <button
              onClick={() => onSelectRole(activeRole === 'partner' ? 'customer' : 'partner')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border shadow-sm transition-all active:scale-95 ${
                activeRole === 'partner'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30'
              }`}
            >
              <Store size={14} />
              <span className="hidden md:inline">
                {activeRole === 'partner' ? 'Switch to Customer' : 'Store SaaS'}
              </span>
            </button>
          )}

          {onSelectViewLayout && (
            <button
              onClick={() => onSelectViewLayout(viewLayout === 'grid_in_front' ? 'workspace_in_front' : 'grid_in_front')}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs flex items-center gap-1 hover:brightness-110 transition-all shadow-md active:scale-95"
            >
              <Sparkles size={13} />
              <span className="hidden sm:inline">
                {viewLayout === 'grid_in_front' ? 'Open Workspace' : 'Front Grid'}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

