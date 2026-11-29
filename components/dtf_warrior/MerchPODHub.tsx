import React, { useState } from 'react';
import { MerchProductCatalog, MerchProduct } from './MerchProductCatalog';
import { DesignMockupStudio } from './DesignMockupStudio';
import { MyPrintWarriorStudio } from './MyPrintWarriorStudio';

export const MerchPODHub: React.FC = () => {
  const [activeView, setActiveView] = useState<'catalog' | 'studio' | 'gang_sheet'>('catalog');
  const [selectedProduct, setSelectedProduct] = useState<MerchProduct | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex gap-4 border-b border-[#2d180f] pb-4">
        <button onClick={() => setActiveView('catalog')} className={`px-4 py-2 rounded-xl font-bold ${activeView === 'catalog' ? 'bg-orange-600 text-white' : 'text-gray-400'}`}>Catalog</button>
        <button onClick={() => setActiveView('studio')} className={`px-4 py-2 rounded-xl font-bold ${activeView === 'studio' ? 'bg-orange-600 text-white' : 'text-gray-400'}`}>Design Mockup</button>
        <button onClick={() => setActiveView('gang_sheet')} className={`px-4 py-2 rounded-xl font-bold ${activeView === 'gang_sheet' ? 'bg-orange-600 text-white' : 'text-gray-400'}`}>Gang Sheet Studio</button>
      </div>

      {activeView === 'catalog' && <MerchProductCatalog onSelect={(p) => { setSelectedProduct(p); setActiveView('studio'); }} />}
      {activeView === 'studio' && <DesignMockupStudio />}
      {activeView === 'gang_sheet' && <MyPrintWarriorStudio />}
    </div>
  );
};
