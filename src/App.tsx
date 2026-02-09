
import React, { useState, useMemo } from 'react';
import { MUSTANGS_SCHEDULE } from './constants';
import type { ScheduleFilter } from './types';
import MatchCard from './components/MatchCard';

const App: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ScheduleFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchedule = useMemo(() => {
    return MUSTANGS_SCHEDULE.filter(match => {
      const matchesSearch = match.opponent.toLowerCase().includes(searchQuery.toLowerCase());

      if (activeFilter === 'Home') return match.locationType === 'HOME' && matchesSearch;
      if (activeFilter === 'Away') return match.locationType === 'AWAY' && matchesSearch;
      if (activeFilter === 'Tourney') return !!match.isTourney && matchesSearch;

      return matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Dynamic Sports Header */}
      <header className="mustang-gradient text-white relative overflow-hidden">
        {/* Subtle Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FFCC00]/10 rounded-full -ml-40 -mb-40 blur-3xl"></div>

        <div className="max-w-full mx-auto px-6 py-12 md:py-20 relative z-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-4 mb-6">

               <div className="h-12 w-1 bg-[#FFCC00]/50"></div>
               <div>
                  <h1 className="text-5xl md:text-7xl font-oswald font-bold tracking-tighter leading-none mb-1">
                    MUSTANGS <span className="text-[#ae9142]">SOCCER</span>
                  </h1>
                  <p className="text-lg md:text-xl font-bold text-[#ae9142]/80 tracking-[0.2em] uppercase">
                    2026 Season Schedule
                  </p>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* Control Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full mx-auto px-6 h-20 flex flex-col md:flex-row items-center justify-between gap-4 py-2 md:py-0">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
            {(['All', 'Home', 'Away', 'Tourney'] as ScheduleFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeFilter === filter
                    ? 'bg-[#003366] text-white'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Filter by opponent..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#003366]/10 focus:border-[#003366] outline-none transition-all text-sm font-bold"
            />
          </div>
        </div>
      </nav>

      {/* Main Grid */}
      <main className="max-w-full mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSchedule.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}

          {filteredSchedule.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
              <i className="fa-solid fa-shield-halved text-6xl mb-4 opacity-20"></i>
              <p className="text-lg font-bold">No matches found matching those criteria.</p>
              <button
                onClick={() => {setActiveFilter('All'); setSearchQuery('');}}
                className="mt-4 text-[#003366] hover:underline font-bold"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </main>


    </div>
  );
};

export default App;
