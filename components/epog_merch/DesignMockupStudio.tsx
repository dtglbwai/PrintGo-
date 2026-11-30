import React, { useState } from 'react';
import { Upload, Shirt, Image as ImageIcon, Zap, CheckCircle2 } from 'lucide-react';
import { MerchProductCatalog, MerchProduct } from './MerchProductCatalog';

export const DesignMockupStudio: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<MerchProduct | null>(null);
  const [designImage, setDesignImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => setDesignImage(e.target.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  if (!selectedProduct) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Select Product for Mockup</h2>
        <MerchProductCatalog onSelect={setSelectedProduct} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Designer Controls */}
      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-[#0f0806] border border-[#2d180f]">
          <h2 className="text-xl font-bold text-white mb-4">Design: {selectedProduct.name}</h2>
          
          <div className="space-y-4">
            <label className="block p-8 border-2 border-dashed border-[#2d180f] hover:border-orange-500 rounded-2xl cursor-pointer transition-colors text-center group">
              <Upload className="mx-auto w-10 h-10 text-gray-500 group-hover:text-orange-400" />
              <span className="block mt-2 text-sm text-gray-400 group-hover:text-white">Upload your design</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Mockup View */}
      <div className="p-6 rounded-2xl bg-[#0f0806] border border-[#2d180f] flex flex-col items-center justify-center">
        <div className="relative w-full max-w-sm aspect-square bg-gray-900 rounded-2xl flex items-center justify-center overflow-hidden border-2 border-white/10">
          {/* Mockup Icon Placeholder */}
          <div className="text-white/20 scale-[4]">
            {selectedProduct.icon}
          </div>
          
          {/* Overlay Design */}
          {designImage && (
            <img 
              src={designImage} 
              alt="Design" 
              className="absolute w-1/2 h-1/2 object-contain shadow-2xl z-10"
            />
          )}
        </div>
        <button className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold flex items-center gap-2">
          <Zap className="w-4 h-4" /> Finalize Mockup & Spool
        </button>
      </div>
    </div>
  );
};
