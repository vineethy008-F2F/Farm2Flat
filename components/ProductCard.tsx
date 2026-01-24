
import React, { useState, useMemo } from 'react';
import { Product } from '../types';

interface Props {
  product: Product;
  onAddToCart: (p: Product) => void;
}

export const ProductCard: React.FC<Props> = ({ product, onAddToCart }) => {
  // Logic to determine if weight selection is applicable
  const isWeightBased = product.unit.toLowerCase().includes('g') || product.unit.toLowerCase().includes('kg');
  
  // Weights to display
  const availableWeights = ['250g', '500g', '1000g'];
  const [selectedWeight, setSelectedWeight] = useState(isWeightBased ? (availableWeights.includes(product.unit) ? product.unit : '500g') : product.unit);

  // Helper to parse weight into grams for calculation
  const parseToGrams = (unitStr: string): number => {
    const val = parseFloat(unitStr);
    if (unitStr.toLowerCase().includes('kg')) return val * 1000;
    return val;
  };

  const baseGrams = useMemo(() => parseToGrams(product.unit), [product.unit]);

  // Calculate prices based on selected weight
  const currentPrices = useMemo(() => {
    if (!isWeightBased || !availableWeights.includes(selectedWeight)) {
      return { market: product.marketPrice, f2f: product.f2fPrice };
    }
    const selectedGrams = parseToGrams(selectedWeight);
    const ratio = selectedGrams / baseGrams;
    return {
      market: Math.round(product.marketPrice * ratio),
      f2f: Math.round(product.f2fPrice * ratio)
    };
  }, [selectedWeight, product, isWeightBased, baseGrams]);

  const savings = Math.round(((currentPrices.market - currentPrices.f2f) / currentPrices.market) * 100);

  const handleAdd = () => {
    onAddToCart({
      ...product,
      unit: selectedWeight,
      marketPrice: currentPrices.market,
      f2fPrice: currentPrices.f2f
    });
  };

  return (
    <div className="bg-white rounded-[32px] border border-gray-100 hover:border-forest/20 hover:shadow-2xl transition-all duration-500 group overflow-hidden flex flex-col h-full w-full">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.isOrganic && (
          <span className="absolute top-3 left-3 bg-forest text-white text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider">
            Organic
          </span>
        )}
        <span className="absolute top-3 right-3 bg-harvest text-forest text-[10px] font-black px-2.5 py-1 rounded-lg shadow-sm">
          SAVE {savings}%
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1 gap-4">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <h3 className="font-bold text-forest text-lg leading-tight">{product.name}</h3>
          </div>
          <div className="text-right flex flex-col">
            <span className="text-xs text-gray-400 line-through">₹{currentPrices.market}</span>
            <span className="text-xl font-black text-forest">₹{currentPrices.f2f}</span>
          </div>
        </div>

        {/* Premium Dropdown Weight Selector */}
        {isWeightBased ? (
          <div className="relative w-full">
            <select 
              value={selectedWeight}
              onChange={(e) => setSelectedWeight(e.target.value)}
              className="appearance-none w-full bg-cream border-2 border-transparent focus:border-forest/10 text-forest font-black text-sm py-2.5 px-4 rounded-2xl cursor-pointer hover:bg-forest/5 transition-all outline-none pr-10"
            >
              {availableWeights.map((w) => (
                <option key={w} value={w}>
                  {w === '1000g' ? '1kg' : w}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-forest">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-2xl py-2.5 px-4">
             <span className="text-xs font-black text-forest opacity-40 uppercase tracking-[0.2em]">{product.unit}</span>
          </div>
        )}

        <div className="mt-auto">
          <button 
            onClick={handleAdd}
            className="w-full bg-forest text-white font-black py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 group/btn shadow-lg shadow-forest/10 hover:shadow-forest/20 active:scale-[0.98]"
          >
            <span className="text-sm">Add to Basket</span>
            <svg className="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
