import React from 'react';
import { GeneratedProduct } from '../types';

interface ProductDisplayProps {
  product: GeneratedProduct;
  onReset: () => void;
}

const ProductDisplay: React.FC<ProductDisplayProps> = ({ product, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-float">
      <div className="glass-panel rounded-[40px] p-8 md:p-12 shadow-2xl border border-white relative overflow-hidden">
        {/* Cat Ear Decoration Top Left */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
        {/* Cat Ear Decoration Top Right */}
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Image Side */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-200 to-blue-200 rounded-[30px] rotate-3 opacity-50 group-hover:rotate-6 transition-transform duration-500"></div>
            <div className="relative bg-white/40 p-4 rounded-[30px] shadow-inner backdrop-blur-sm border border-white/60">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-auto rounded-2xl shadow-lg object-cover aspect-square"
                />
              ) : (
                <div className="w-full aspect-square bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
                  Image generating...
                </div>
              )}
              {/* Sticker Decor */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-2 shadow-lg border border-pink-100 rotate-12">
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>

          {/* Info Side */}
          <div className="space-y-6 text-left">
            <div>
              <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-purple-500 text-sm font-bold tracking-wider mb-3 shadow-sm border border-white">
                NEW ARRIVAL
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-700 leading-tight">
                {product.name}
              </h2>
              <p className="text-purple-400 font-medium text-lg mt-2">
                {product.flavorProfile}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6 border-white/60">
              <p className="text-slate-600 font-sans leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-700">
                <span className="text-xl">🪄</span>
                <span className="font-bold text-sm uppercase tracking-wide opacity-70">Side Effect</span>
              </div>
              <p className="text-sm bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 text-indigo-800">
                {product.magicEffect}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
               {product.nutritionFacts.slice(0, 4).map((fact, idx) => (
                 <div key={idx} className="bg-white/50 rounded-lg p-2 text-center border border-white/50">
                    <div className="text-xs text-slate-500 uppercase font-bold">{fact.label}</div>
                    <div className="text-slate-700 font-display font-medium">{fact.value}</div>
                 </div>
               ))}
            </div>

            <div className="pt-4">
               <button 
                onClick={onReset}
                className="text-slate-500 hover:text-pink-500 text-sm font-bold transition-colors flex items-center gap-2"
               >
                 <span className="text-lg">↺</span> Create Another
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;