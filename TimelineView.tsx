import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { Vehicle, Booking } from '../types';

interface TimelineViewProps {
  vehicles: Vehicle[];
  bookings: Booking[];
  selectedDate: string;
}

export function TimelineView({ vehicles, bookings, selectedDate }: TimelineViewProps) {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredVehicles = filterType === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.type === filterType);

  const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8:00 AM to 7:00 PM (12 hours)

  function formatTime(h: number) {
    return h < 10 ? `0${h}:00` : `${h}:00`;
  }

  function getActiveBlockForHour(vehicleId: string, hour: number): Booking | undefined {
    const startHStr = hour < 10 ? `0${hour}` : `${hour}`;
    const endHStr = (hour + 1) < 10 ? `0${hour + 1}` : `${hour + 1}`;

    const cellStartMs = new Date(`${selectedDate}T${startHStr}:00:00`).getTime();
    const cellEndMs = new Date(`${selectedDate}T${endHStr}:00:00`).getTime();

    return bookings.find(b => {
      if (b.vehicleId !== vehicleId) return false;
      const bStartMs = new Date(b.startDate).getTime();
      const bEndMs = new Date(b.endDate).getTime();
      // Overlap condition: b starts before cell ends, and b ends after cell starts
      return bStartMs < cellEndMs && bEndMs > cellStartMs;
    });
  }

  return (
    <div id="timeline_card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <span className="p-1 px-1.5 bg-slate-50 text-slate-700 rounded-lg text-sm font-sans">⚡</span> Timeline Visualizer
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hourly visual inspection for {new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-700 text-[11px] rounded-full font-medium border border-blue-100">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Booked
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-50 text-amber-700 text-[11px] rounded-full font-medium border border-amber-100">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span> Service Block
          </span>
        </div>
      </div>

      {/* Categories Filter Tabs */}
      <div id="vehicle_filter_bar" className="flex flex-wrap gap-1.5 mb-6">
        {['all', 'Sedan', 'SUV', 'Truck', 'Electric', 'Van'].map(type => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-all ${
              filterType === type 
                ? 'bg-slate-900 text-white shadow-sm' 
                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100'
            }`}
          >
            {type === 'all' ? 'All Vehicles' : `${type}s`}
          </button>
        ))}
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto border border-slate-100 rounded-xl custom-scrollbar">
        <div className="min-w-[760px] divide-y divide-slate-100">
          
          {/* Hour Headers */}
          <div className="flex bg-slate-50/75 text-[10px] text-slate-400 font-mono font-medium py-3">
            <div className="w-1/4 px-4 flex items-center shrink-0 min-w-[160px]">Vehicle Lane</div>
            <div className="w-3/4 grid grid-cols-12 px-2 text-center">
              {hours.map(h => (
                <div key={h} className="border-l border-slate-100/50 first:border-0">{formatTime(h)}</div>
              ))}
            </div>
          </div>

          {/* Lanes */}
          <div className="divide-y divide-slate-100 bg-white">
            {filteredVehicles.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-xs font-medium">
                No vehicles matching "{filterType}" registered in active fleet list.
              </div>
            ) : (
              filteredVehicles.map(v => {
                return (
                  <div key={v.id} className="flex items-center min-h-[56px] hover:bg-slate-50/20 transition-colors">
                    {/* Vehicle Info label */}
                    <div className="w-1/4 px-4 py-3 shrink-0 min-w-[160px]">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: v.color }}></span>
                        <span className="font-semibold text-slate-800 text-xs sm:text-sm tracking-tight truncate">{v.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 font-mono text-[9px]">
                        <span className="bg-slate-100 px-1 py-0.5 rounded text-slate-500 border border-slate-200/50">{v.plateNumber}</span>
                        <span className="text-slate-400 capitalize">{v.type}</span>
                      </div>
                    </div>

                    {/* Timeline row */}
                    <div className="w-3/4 grid grid-cols-12 gap-0.5 px-2">
                      {hours.map(h => {
                        const block = getActiveBlockForHour(v.id, h);
                        
                        if (block) {
                          const isM = block.type === 'maintenance';
                          const blockStyle = isM 
                            ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 border-amber-500/20' 
                            : 'bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 border-blue-600/20';

                          const initials = block.driverName
                            ? block.driverName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                            : 'S';

                          return (
                            <div 
                              key={h} 
                              className={`h-10 rounded m-0.5 border ${blockStyle} relative group flex flex-col items-center justify-center cursor-help transition-all duration-150`}
                            >
                              <span className="font-bold text-[9px] tracking-tight">{initials}</span>
                              
                              {/* Hover tooltip explanation */}
                              <div className="hidden group-hover:block absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-900 text-white text-[10px] rounded-lg px-2.5 py-2 shadow-xl border border-slate-800 space-y-1">
                                <p className="font-semibold text-[11px] text-blue-300">
                                  {isM ? '🔧 Workshop Service Block' : '🚗 Reservation Active'}
                                </p>
                                <p className="text-white/90 font-medium">Driver: {block.driverName}</p>
                                <p className="text-white/70 line-clamp-2">Task: "{block.purpose}"</p>
                                <p className="text-white/50 text-[9px] font-mono leading-none pt-0.5 border-t border-white/10 mt-1">
                                  {new Date(block.startDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} -
                                  {new Date(block.endDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                                </p>
                              </div>
                            </div>
                          );
                        }

                        // Free segment
                        return (
                          <div 
                            key={h} 
                            className="h-10 bg-slate-50/20 hover:bg-slate-50 rounded m-0.5 border border-dashed border-slate-100 flex items-center justify-center text-[9px] text-slate-300 transition duration-100"
                          >
                            <span>Free</span>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>
      <p className="text-[10px] text-slate-400 font-mono mt-3 text-right">
        Timesframe: 08:00 AM - 08:00 PM (12 Standard Operational Lanes)
      </p>
    </div>
  );
}
