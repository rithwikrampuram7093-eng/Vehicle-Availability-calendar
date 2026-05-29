import React from 'react';
import { ShieldCheck, Truck, Wrench, BarChart } from 'lucide-react';
import { Vehicle, Booking } from '../types';

interface DashboardStatsProps {
  vehicles: Vehicle[];
  bookings: Booking[];
  selectedDate: string;
}

export function DashboardStats({ vehicles, bookings, selectedDate }: DashboardStatsProps) {
  // Bookings touching selectedDate
  const todayStart = new Date(`${selectedDate}T00:00:00`).getTime();
  const todayEnd = new Date(`${selectedDate}T23:59:59`).getTime();

  let todayBooked = 0;
  let todayMaintenance = 0;

  bookings.forEach(b => {
    const bStart = new Date(b.startDate).getTime();
    const bEnd = new Date(b.endDate).getTime();
    const overlapsToday = bStart <= todayEnd && bEnd >= todayStart;

    if (overlapsToday) {
      if (b.type === 'booking') todayBooked++;
      if (b.type === 'maintenance') todayMaintenance++;
    }
  });

  const totalFleet = vehicles.length;
  const availableCount = Math.max(0, totalFleet - (todayBooked + todayMaintenance));
  const availabilityRate = totalFleet > 0 ? Math.round((availableCount / totalFleet) * 100) : 100;

  return (
    <div id="stats_panel" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Fleet Card */}
      <div id="stat_fleet" className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Fleet</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 font-mono">{totalFleet}</h3>
          <p className="text-xs text-slate-500 mt-1">Ready vehicles</p>
        </div>
        <div className="p-3 bg-slate-50 text-slate-600 rounded-xl">
          <Truck className="w-5 h-5" />
        </div>
      </div>

      {/* Booked Card */}
      <div id="stat_booked" className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Booked Today</p>
          <h3 className="text-2xl font-bold text-blue-600 mt-1 font-mono">{todayBooked}</h3>
          <p className="text-xs text-slate-500 mt-1">Reservations active</p>
        </div>
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <ShieldCheck className="w-5 h-5" />
        </div>
      </div>

      {/* Maintenance Card */}
      <div id="stat_service" className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">In Workshop</p>
          <h3 className="text-2xl font-bold text-amber-600 mt-1 font-mono">{todayMaintenance}</h3>
          <p className="text-xs text-slate-500 mt-1">Service blocks</p>
        </div>
        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
          <Wrench className="w-5 h-5" />
        </div>
      </div>

      {/* Availability Rate */}
      <div id="stat_availability" className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Availability</p>
          <h3 className="text-2xl font-bold text-emerald-600 mt-1 font-mono">{availabilityRate}%</h3>
          <p className="text-xs text-slate-500 mt-1">{availableCount} free today</p>
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
          <BarChart className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
