import React from 'react';
import type { MatchEvent } from '../types';

interface MatchCardProps {
  match: MatchEvent;
}

const MatchCard: React.FC<MatchCardProps> = ({ match }) => {
  const isHome = match.locationType === 'HOME';

  return (
    <div className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border-l-8 ${isHome ? 'border-[#ae9142]' : 'border-gray-300'}`}>
      <div className="p-4 sm:p-6 flex flex-col h-full">
        {/* Date Row */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              {match.month}
            </span>
            <span className="text-2xl font-black text-[#003366] leading-none">
              {match.date}
            </span>
          </div>
          <div className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest ${isHome ? 'bg-[#ae9142] text-[#0c2340]' : 'bg-gray-100 text-gray-600'}`}>
            {match.locationType}
          </div>
        </div>

        {/* Opponent Row */}
        <div className="mb-4">
          <h3 className="text-xl font-oswald font-bold text-[#003366] leading-tight mb-1 uppercase">
            {match.opponent}
          </h3>

          {match.isTourney && (
             <span className="inline-flex items-center text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
               <i className="fa-solid fa-trophy mr-1"></i> TOURNAMENT
             </span>
          )}
        </div>

        {/* Times Row */}
        <div className="pt-4 border-t border-gray-50">
          <div className="flex items-start gap-2">
            <i className="fa-solid fa-clock mt-1 text-gray-300 text-sm"></i>
            <span className="text-sm font-bold text-gray-700 leading-tight">
              {match.times}
            </span>
          </div>
        </div>

        {/* NEW: Ticket Link Button (Only for Home Games) */}
        {isHome && match.ticketLink && (
          <a
            href={match.ticketLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-[#003366] text-white rounded-lg font-bold uppercase text-[10px] tracking-widest hover:bg-[#ae9142] hover:text-[#003366] transition-all duration-300 shadow-sm"
          >
            <i className="fa-solid fa-ticket"></i>
            Get Tickets
          </a>
        )}
      </div>
    </div>
  );
};

export default MatchCard;