
import React, { useState, useEffect } from 'react';
import { CartItem } from '../types';
import { getSmartSuggestions } from '../geminiService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onToggleSubscription: (id: string, type: CartItem['subscription']) => void;
}

export const CartDrawer: React.FC<Props> = ({ isOpen, onClose, items, onUpdateQty, onToggleSubscription }) => {
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (isOpen && items.length > 0) {
      handleGetSuggestions();
    }
  }, [isOpen, items.length]);

  const handleGetSuggestions = async () => {
    setLoadingAi(true);
    const names = items.map(i => i.name);
    const suggestion = await getSmartSuggestions(names);
    setAiTip(suggestion);
    setLoadingAi(false);
  };

  const total = items.reduce((acc, curr) => acc + curr.f2fPrice * curr.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b flex justify-between items-center bg-forest text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            My Basket
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="font-medium text-gray-600">Your basket is empty.<br/>Start adding fresh produce!</p>
            </div>
          ) : (
            <>
              {/* AI Suggestion Box */}
              <div className="bg-harvest/10 border border-harvest/30 p-4 rounded-2xl relative overflow-hidden group">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">✨</span>
                  <span className="text-xs font-bold text-harvest uppercase tracking-wider">Smart Meal Suggestion</span>
                </div>
                {loadingAi ? (
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 bg-harvest/20 rounded w-full"></div>
                    <div className="h-4 bg-harvest/20 rounded w-2/3"></div>
                  </div>
                ) : (
                  <p className="text-sm text-forest/80 italic leading-relaxed">{aiTip}</p>
                )}
                <div className="absolute top-0 right-0 p-1">
                  <button onClick={handleGetSuggestions} className="text-xs text-harvest hover:underline">Refresh</button>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-cream p-4 rounded-2xl space-y-3">
                    <div className="flex gap-4">
                      <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt={item.name} />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-forest">{item.name}</h4>
                          <span className="font-black text-forest">₹{item.f2fPrice * item.quantity}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">{item.unit}</p>
                        
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-8 h-8 flex items-center justify-center border border-forest rounded-lg hover:bg-forest hover:text-white transition-all"
                          >-</button>
                          <span className="font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-8 h-8 flex items-center justify-center border border-forest rounded-lg hover:bg-forest hover:text-white transition-all"
                          >+</button>
                        </div>
                      </div>
                    </div>
                    
                    {/* Subscription Toggle */}
                    <div className="pt-2 border-t border-forest/5">
                      <div className="flex gap-1">
                        {(['Once', 'Daily', 'Alternate'] as const).map((type) => (
                          <button
                            key={type}
                            onClick={() => onToggleSubscription(item.id, type)}
                            className={`flex-1 text-[10px] py-1.5 rounded-lg font-bold transition-all ${
                              (item.subscription || 'Once') === type 
                                ? 'bg-forest text-white' 
                                : 'bg-white text-gray-400 hover:text-forest'
                            }`}
                          >
                            {type === 'Once' ? 'Buy Once' : type === 'Daily' ? 'Daily' : 'Alt Days'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-cream space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-2xl font-black text-forest">₹{total}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-green-600 font-bold uppercase tracking-widest bg-green-50 p-2 rounded-lg">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              Standard Batch Delivery: Tomorrow, 7 AM
            </div>
            <button className="w-full bg-harvest text-forest py-4 rounded-2xl font-black text-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 shadow-lg shadow-harvest/20">
              Checkout Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
