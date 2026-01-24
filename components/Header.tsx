
import React from 'react';
import { Community } from '../types';
import { Logo } from './Logo';

interface Props {
  selectedCommunity: Community | null;
  onOpenCart: () => void;
  cartCount: number;
}

export const Header: React.FC<Props> = ({ selectedCommunity, onOpenCart, cartCount }) => {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-forest via-leaf to-parrot shadow-lg border-b border-white/20 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Identity - Start (Dark Side) */}
          <Logo className="w-auto" showText={true} light={true} />

          {/* Search - Center (Transitioning Side) */}
          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search Tomatoes, Milk, Mangoes..." 
                className="w-full bg-white/20 border border-white/20 rounded-full py-2 px-12 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white text-forest placeholder:text-white font-medium transition-all backdrop-blur-sm"
              />
              <svg className="w-5 h-5 text-white absolute left-4 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* User Controls - End (Light Green Side) */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-forest bg-white px-4 py-2 rounded-full border border-white/30 hover:bg-gray-50 transition-all shadow-md">
              <svg className="w-4 h-4 text-harvest" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs font-black uppercase tracking-wider whitespace-nowrap">
                {selectedCommunity?.name || 'Select Society'}
              </span>
            </button>
            
            <button className="p-2 text-forest bg-white/50 hover:bg-white/70 rounded-full transition-colors backdrop-blur-md border border-white/30">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            <button 
              onClick={onOpenCart}
              className="relative p-2 text-forest bg-white hover:bg-gray-100 rounded-full transition-all shadow-md group border border-white/30"
            >
              <svg className="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-harvest text-forest text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-forest">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
