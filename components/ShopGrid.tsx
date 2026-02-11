
import React from 'react';
import { Plus, Heart } from 'lucide-react';
import { Product } from '../types';

const PRODUCTS: Product[] = [
  { id: '1', name: 'Premium Elite Watch', price: 450, image: 'https://picsum.photos/seed/watch/400/400', category: 'Accessories' },
  { id: '2', name: 'Cyber Silk Suit', price: 1200, image: 'https://picsum.photos/seed/suit/400/400', category: 'Apparel' },
  { id: '3', name: 'MNFP Signature Perfume', price: 185, image: 'https://picsum.photos/seed/perfume/400/400', category: 'Fragrance' },
  { id: '4', name: 'Luxe Leather Briefcase', price: 320, image: 'https://picsum.photos/seed/bag/400/400', category: 'Business' },
  { id: '5', name: 'Titanium Desk Set', price: 95, image: 'https://picsum.photos/seed/desk/400/400', category: 'Lifestyle' },
  { id: '6', name: 'Smart Ecosystem Hub', price: 299, image: 'https://picsum.photos/seed/hub/400/400', category: 'Tech' },
];

const ShopGrid: React.FC = () => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500 pb-12">
      <div className="space-y-2 px-2">
        <h2 className="text-3xl font-black italic tracking-tighter uppercase">Ecosystem Shop</h2>
        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Exclusive Business Collections</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {PRODUCTS.map(product => (
          <div key={product.id} className="glass rounded-[2.5rem] p-4 flex flex-col group relative">
            <div className="absolute top-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Heart size={16} />
              </button>
            </div>
            
            <div className="aspect-square w-full rounded-3xl overflow-hidden mb-5 bg-zinc-900">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
            </div>
            
            <div className="space-y-3 px-1">
              <div className="space-y-0.5">
                <p className="text-[9px] font-black text-indigo-500 uppercase tracking-widest">{product.category}</p>
                <h4 className="text-xs font-bold leading-tight group-hover:text-indigo-400 transition-colors uppercase truncate">{product.name}</h4>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-lg font-black tracking-tight">${product.price}.00</span>
                <button className="bg-white text-black p-2.5 rounded-2xl hover:bg-zinc-200 active:scale-90 transition-all shadow-lg shadow-white/10">
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopGrid;
