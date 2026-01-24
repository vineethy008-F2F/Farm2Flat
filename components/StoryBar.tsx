
import React from 'react';

interface Status {
  id: string;
  name: string;
  image: string;
  update: string;
  isLive?: boolean;
}

const VENDOR_STATUSES: Status[] = [
  { id: 's1', name: 'Ravi', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=150&h=150&fit=crop', update: 'Harvesting Tomatoes', isLive: true },
  { id: 's2', name: 'Anitha', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop', update: 'Milk Dispatching' },
  { id: 's3', name: 'Venkat', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', update: 'Mango Sorting', isLive: true },
  { id: 's4', name: 'Suresh', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', update: 'Leafy Greens Fresh' },
  { id: 's5', name: 'Mohan', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop', update: 'Carrot Cleaning' },
  { id: 's6', name: 'Lakshmi', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop', update: 'Butter Churning', isLive: true },
  { id: 's7', name: 'Balu', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop', update: 'Farm Gate Open' },
];

export const StoryBar: React.FC = () => {
  return (
    <div className="w-full py-6">
      <div className="flex gap-6 overflow-x-auto no-scrollbar px-2">
        {VENDOR_STATUSES.map((status) => (
          <div key={status.id} className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group">
            <div className="relative">
              {/* Gradient Ring */}
              <div className={`p-1 rounded-full bg-gradient-to-tr ${status.isLive ? 'from-harvest via-leaf to-forest' : 'from-gray-200 to-gray-300'} group-hover:scale-105 transition-transform duration-300`}>
                <div className="bg-white p-0.5 rounded-full">
                  <img 
                    src={status.image} 
                    alt={status.name} 
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 border-white"
                  />
                </div>
              </div>
              
              {/* Live Tag */}
              {status.isLive && (
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-leaf text-white text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter border-2 border-white">
                  Live
                </div>
              )}
            </div>
            
            <div className="text-center">
              <span className="block text-[11px] font-black text-forest uppercase tracking-tight leading-none">
                {status.name}
              </span>
              <span className="block text-[8px] text-gray-400 font-bold uppercase tracking-tighter mt-1 max-w-[80px] truncate">
                {status.update}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
