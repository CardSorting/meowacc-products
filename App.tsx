import React, { useState } from 'react';
import { GeneratorState, UserInput } from './types';
import { generateProductDetails, generateProductImage } from './services/geminiService';
import Button from './components/Button';
import Sparkles from './components/Sparkles';
import ProductDisplay from './components/ProductDisplay';

const SUGGESTED_VIBES = ["Sleepy Celestial", "Cyber Candy", "Forest Witch", "Pastel Goth", "Retro Pixel"];
const SUGGESTED_ITEMS = ["Mochi", "Soda", "Macarons", "Ramen", "Milk Tea"];

export default function App() {
  const [state, setState] = useState<GeneratorState>({
    isLoading: false,
    step: 'idle',
    error: null,
    product: null,
  });

  const [input, setInput] = useState<UserInput>({
    baseItem: '',
    vibe: '',
    colorPalette: 'Pink, Blue, White',
  });

  const handleGenerate = async () => {
    if (!input.baseItem || !input.vibe) return;

    setState({ ...state, isLoading: true, step: 'generating_text', error: null });

    try {
      // Step 1: Generate Text
      const productDetails = await generateProductDetails(input);
      setState(prev => ({ 
        ...prev, 
        product: productDetails, 
        step: 'generating_image' 
      }));

      // Step 2: Generate Image
      const imageUrl = await generateProductImage(productDetails, input);
      setState(prev => ({
        ...prev,
        isLoading: false,
        step: 'complete',
        product: { ...productDetails, imageUrl }
      }));

    } catch (error) {
      console.error(error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        step: 'error',
        error: "Oops! The magic fizzled out. Try again?"
      }));
    }
  };

  const handleReset = () => {
    setState({
      isLoading: false,
      step: 'idle',
      error: null,
      product: null
    });
    setInput({ baseItem: '', vibe: '', colorPalette: 'Pink, Blue, White' });
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-700 selection:bg-pink-200 selection:text-pink-900">
      <Sparkles />

      <main className="container mx-auto px-4 py-8 md:py-12 relative z-10 flex flex-col items-center justify-center min-h-[90vh]">
        
        {/* Header Logo Area */}
        <div className="text-center mb-12">
           <div className="inline-flex items-center justify-center p-4 mb-4 bg-white/30 backdrop-blur-md rounded-full shadow-lg border border-white/60 animate-bounce">
             <span className="text-4xl filter drop-shadow-md">🐱💫</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 drop-shadow-sm mb-3">
             Meowacc Factory
           </h1>
           <p className="text-slate-500 font-medium text-lg max-w-md mx-auto">
             Dream up cozy, kawaii fantasy treats for the digital soul.
           </p>
        </div>

        {state.step === 'idle' || state.step === 'generating_text' || state.step === 'generating_image' || state.step === 'error' ? (
           <div className="w-full max-w-lg">
             <div className="glass-panel p-8 rounded-[40px] shadow-xl border border-white/70 transition-all">
                
                {/* Input Fields */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-slate-500 font-bold mb-2 ml-2 text-sm uppercase tracking-wide">
                      What are we making?
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g., Stardust Mochi"
                      value={input.baseItem}
                      onChange={(e) => setInput({...input, baseItem: e.target.value})}
                      className="w-full bg-white/50 border border-white/50 rounded-2xl px-5 py-4 outline-none focus:ring-4 focus:ring-pink-100 focus:bg-white/80 transition-all font-display text-lg placeholder:text-slate-300"
                    />
                    <div className="flex gap-2 mt-2 overflow-x-auto pb-2 scrollbar-hide">
                       {SUGGESTED_ITEMS.map(item => (
                         <button 
                           key={item}
                           onClick={() => setInput({...input, baseItem: item})}
                           className="whitespace-nowrap px-3 py-1 bg-white/40 hover:bg-white/70 rounded-full text-xs font-bold text-slate-500 transition-colors"
                         >
                           {item}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-500 font-bold mb-2 ml-2 text-sm uppercase tracking-wide">
                      What's the vibe?
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g., Sleepy & Cozy"
                      value={input.vibe}
                      onChange={(e) => setInput({...input, vibe: e.target.value})}
                      className="w-full bg-white/50 border border-white/50 rounded-2xl px-5 py-4 outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white/80 transition-all font-display text-lg placeholder:text-slate-300"
                    />
                     <div className="flex gap-2 mt-2 overflow-x-auto pb-2 scrollbar-hide">
                       {SUGGESTED_VIBES.map(vibe => (
                         <button 
                           key={vibe}
                           onClick={() => setInput({...input, vibe: vibe})}
                           className="whitespace-nowrap px-3 py-1 bg-white/40 hover:bg-white/70 rounded-full text-xs font-bold text-slate-500 transition-colors"
                         >
                           {vibe}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-500 font-bold mb-2 ml-2 text-sm uppercase tracking-wide">
                      Colors (Optional)
                    </label>
                    <input 
                      type="text"
                      placeholder="Pink, Lavender, Cream"
                      value={input.colorPalette}
                      onChange={(e) => setInput({...input, colorPalette: e.target.value})}
                      className="w-full bg-white/50 border border-white/50 rounded-2xl px-5 py-4 outline-none focus:ring-4 focus:ring-purple-100 focus:bg-white/80 transition-all font-display text-lg placeholder:text-slate-300"
                    />
                  </div>
                </div>

                {state.error && (
                  <div className="mt-6 bg-red-100/50 text-red-500 p-4 rounded-2xl text-center text-sm font-bold border border-red-100">
                    {state.error}
                  </div>
                )}

                <div className="mt-8 flex justify-center">
                  <Button 
                    onClick={handleGenerate} 
                    isLoading={state.isLoading}
                    disabled={!input.baseItem || !input.vibe}
                    className="w-full md:w-auto text-lg"
                  >
                    ✨ Generate Magic ✨
                  </Button>
                </div>

                {state.isLoading && (
                  <div className="mt-4 text-center">
                     <p className="text-sm font-bold text-purple-400 animate-pulse">
                        {state.step === 'generating_text' ? "Dreaming up concepts..." : "Painting pixels..."}
                     </p>
                  </div>
                )}
             </div>
           </div>
        ) : (
          <ProductDisplay product={state.product!} onReset={handleReset} />
        )}
      </main>

      <footer className="absolute bottom-4 w-full text-center text-slate-400 text-xs font-bold opacity-60">
        Powered by Gemini • MEOWACC Aesthetics
      </footer>
    </div>
  );
}