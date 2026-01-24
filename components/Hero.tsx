
import React, { useState, useEffect } from 'react';

export const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(prev => (prev === 0 ? 1 : 0)), 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mt-8 group">
      <div className="relative overflow-hidden rounded-[40px] shadow-2xl h-[240px] md:h-[320px]">
        <div 
          className="flex h-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Slide 1: Light Orange */}
          <div className="w-full h-full flex-shrink-0 bg-light-orange relative overflow-hidden flex items-center justify-center">
            <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply">
              <source src="https://assets.mixkit.co/videos/preview/mixkit-delivery-man-carrying-a-box-of-vegetables-41164-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-light-orange via-transparent to-transparent"></div>
            <div className="relative z-10 text-center px-4">
              <span className="bg-forest text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block shadow-lg">Batch Delivery Active</span>
              <h2 className="text-3xl md:text-5xl font-black text-forest uppercase tracking-tighter leading-none mb-2">Hyderabad's <br/><span className="text-leaf">Direct Farm</span></h2>
              <p className="text-forest/80 text-xs md:text-base font-bold">Harvested at 5 AM. On your table by 7 AM.</p>
            </div>
          </div>

          {/* Slide 2: Light Brown */}
          <div className="w-full h-full flex-shrink-0 bg-light-brown relative overflow-hidden flex items-center justify-center">
            <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale mix-blend-multiply">
              <source src="https://assets.mixkit.co/videos/preview/mixkit-fresh-vegetables-in-a-basket-41160-large.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-light-brown via-transparent to-transparent"></div>
            <div className="relative z-10 text-center px-4">
              <span className="bg-white/60 backdrop-blur-md text-forest px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Telangana's Finest</span>
              <h2 className="text-3xl md:text-5xl font-black text-forest uppercase tracking-tighter leading-none mb-2">Skip the <br/><span className="text-leaf">Middleman</span></h2>
              <p className="text-forest/80 text-xs md:text-base font-bold">100% savings passed to your gated society.</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {[0, 1].map(i => (
            <button key={i} onClick={() => setCurrentSlide(i)} className={`h-1.5 transition-all duration-300 rounded-full ${currentSlide === i ? 'w-10 bg-forest' : 'w-3 bg-forest/20'}`} />
          ))}
        </div>
      </div>
    </div>
  );
};
