import React from 'react';
import { Shirt, Coffee, ShoppingBag } from 'lucide-react';

export interface MerchProduct {
  id: string;
  name: string;
  category: 'apparel' | 'hardgoods';
  price: number;
  icon: React.ReactNode;
}

export const MERCH_PRODUCTS: MerchProduct[] = [
  { id: 'tshirt-classic', name: 'Classic Crewneck T-Shirt', category: 'apparel', price: 499, icon: <Shirt className="w-8 h-8" /> },
  { id: 'hoodie-street', name: 'Oversized Streetwear Hoodie', category: 'apparel', price: 1299, icon: <Shirt className="w-8 h-8" /> },
  { id: 'mug-ceramic', name: 'Premium Ceramic Mug', category: 'hardgoods', price: 299, icon: <Coffee className="w-8 h-8" /> },
  { id: 'tote-canvas', name: 'Heavy Canvas Tote', category: 'apparel', price: 399, icon: <ShoppingBag className="w-8 h-8" /> },
];

export const MerchProductCatalog: React.FC<{ onSelect: (product: MerchProduct) => void }> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {MERCH_PRODUCTS.map(product => (
        <button
          key={product.id}
          onClick={() => onSelect(product)}
          className="p-6 rounded-2xl bg-[#0f0806] border border-[#2d180f] hover:border-orange-500/50 transition-all text-left space-y-3 group"
        >
          <div className="text-orange-400 group-hover:scale-110 transition-transform">
            {product.icon}
          </div>
          <div>
            <h3 className="font-bold text-white">{product.name}</h3>
            <p className="text-sm text-gray-400">₹{product.price}</p>
          </div>
        </button>
      ))}
    </div>
  );
};
