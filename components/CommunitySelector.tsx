
import React, { useState } from 'react';
import { COMMUNITIES } from '../constants';
import { Community } from '../types';

interface Props {
  onSelect: (community: Community) => void;
}

export const CommunitySelector: React.FC<Props> = ({ onSelect }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4">
      <div className="bg-cream rounded-[50px] shadow-2xl max-w-lg w-full p-10 text-center animate-in fade-in zoom-in duration-500 border-8 border-white">
        <div className="mb-8">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-forest leading-none tracking-tighter uppercase">Farm2Flat</span>
            <span className="text-[14px] text-harvest font-bold uppercase tracking-[0.3em] mt-1">Gated Freshness</span>
          </div>
        </div>
        
        <h2 className="text-3xl font-black text-forest mb-3">Select Your Community</h2>
        <p className="text-gray-600 mb-10 text-base font-medium">Get access to exclusive batch prices for your society.</p>
        
        <div className="space-y-4 max-h-[350px] overflow-y-auto no-scrollbar pr-1 px-2">
          {COMMUNITIES.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                onSelect(c);
                setIsOpen(false);
              }}
              className="w-full py-5 px-8 text-left border-2 border-gray-50 bg-white hover:border-harvest hover:bg-harvest/5 rounded-[30px] flex justify-between items-center transition-all duration-300 group shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              <div>
                <span className="font-black text-forest block text-xl">{c.name}</span>
                <span className="text-sm text-harvest font-bold">{c.ordersToday} families ordered today</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-forest/5 flex items-center justify-center group-hover:bg-harvest group-hover:text-forest transition-all text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
        
        <div className="mt-10 pt-8 border-t border-forest/5">
          <p className="text-sm text-gray-500 font-medium">
            Not seeing your apartment? <br/>
            <button className="text-forest underline font-black hover:text-harvest transition-colors mt-1 uppercase text-xs tracking-wider">Request your society</button>
          </p>
        </div>
      </div>
    </div>
  );
};
