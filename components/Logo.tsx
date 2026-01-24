
import React from 'react';

interface Props {
  className?: string;
  showText?: boolean;
  light?: boolean;
}

export const Logo: React.FC<Props> = ({ className = "w-12 h-12", showText = false, light = false }) => {
  if (!showText) return null;

  return (
    <div className={`flex flex-col ${className}`}>
      <span className={`text-2xl font-black leading-none tracking-tighter uppercase ${light ? 'text-white' : 'text-forest'}`}>
        Farm2Flat
      </span>
      <span className={`text-[11px] font-black uppercase tracking-[0.2em] leading-tight ${light ? 'text-white/80' : 'text-forest/70'}`}>
        Gated Freshness
      </span>
    </div>
  );
};
