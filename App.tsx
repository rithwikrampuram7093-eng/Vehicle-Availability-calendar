import React, { useState, useEffect } from 'react';
import { Calendar, RefreshCw, Trash2, HelpCircle, ShieldCheck, AlertCircle } from 'lucide-react';
import { Vehicle, Booking } from './types';
import { DEFAULT_VEHICLES, DEFAULT_BOOKINGS } from './data/mockData';
import { DashboardStats } from './components/DashboardStats';
import { TimelineView } from './components/TimelineView';
import { BookingForm } from './components/BookingForm';
import { VehicleManager } from './components/VehicleManager';
import { ExportHtmlButton } from './components/ExportHtmlButton';

const STORAGE_KEY_VEHICLES = 'fleet_v_calendar_vehicles';
const STORAGE_KEY_BOOKINGS = 'fleet_v_calendar_bookings';

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-29');

  // Load state from localStorage on mount
  useEffect(() => {
    const storedVehicles = localStorage.getItem(STORAGE_KEY_VEHICLES);
    const storedBookings = localStorage.getItem(STORAGE_KEY_BOOKINGS);

    if (storedVehicles) {
      setVehicles(JSON.parse(storedVehicles));
    } else {
      setVehicles(DEFAULT_VEHICLES);
      localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(DEFAULT_VEHICLES));
    }

    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    } else {
      setBookings(DEFAULT_BOOKINGS);
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
    }
  }, []);

  // Update localStorage when state changes
  const saveVehicles = (newVehicles: Vehicle[]) => {
    setVehicles(newVehicles);
    localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(newVehicles));
  };

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(newBookings));
  };

  const handleAddVehicle = (vehicle: Vehicle) => {
    saveVehicles([...vehicles, vehicle]);
  };

  const handleAddBooking = (booking: Booking) => {
    saveBookings([...bookings, booking]);
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm('Are you sure you want to release this booking slot? This will clear the vehicle window.')) {
      const filtered = bookings.filter(b => b.id !== id);
      saveBookings(filtered);
    }
  };

  const handleResetData = () => {
    if (window.confirm('Reset local calendar records back to demo starter values? All your custom records will be overwritten.')) {
      setVehicles(DEFAULT_VEHICLES);
      setBookings(DEFAULT_BOOKINGS);
      setSelectedDate('2026-05-29');
      localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(DEFAULT_VEHICLES));
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(DEFAULT_BOOKINGS));
    }
  };

  // Helper date controls
  const adjustDate = (daysOffset: number) => {
    const dateObj = new Date(selectedDate + 'T12:00:00');
    dateObj.setDate(dateObj.getDate() + daysOffset);
    const formatted = dateObj.toISOString().split('T')[0];
    setSelectedDate(formatted);
  };

  // Human friendly displayed date format in standard viewports
  const displayDateFriendly = new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-blue-100 selection:text-blue-800">
      
      {/* Primary Header Container */}
      <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-blue-600 text-white rounded-xl shadow-md shadow-blue-500/15">
              <Calendar className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-md sm:text-lg font-bold text-slate-900 tracking-tight leading-none">Fleet Scheduler</h1>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">Vehicle Calendar System</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleResetData}
              title="Reset Demo Database"
              className="px-3 py-1.5 text-xs text-rose-600 bg-rose-50 hover:bg-rose-100 font-semibold rounded-xl transition flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Reset DB
            </button>
          </div>

        </div>
      </header>

      {/* Main Workspace Frame */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Academic Notice Alert / Description banner */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
              <span className="text-base leading-none">👨‍🎓</span> Standing Student Code Solution
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
              Equipped with non-conflict double-booking guarantees, custom fleet color codes, and a fully interactive hourly timeline lanes check. Easily export the self-contained HTML/CSS/Javascript package to hand in digitally or operate instantly offline!
            </p>
          </div>
          <div className="shrink-0 font-mono text-[10px] text-indigo-600 bg-indigo-100/50 px-2.5 py-1 rounded-lg border border-indigo-200/40">
            Year Framework: 2026 Scope
          </div>
        </div>

        {/* Real-time Counter Stats Cards */}
        <DashboardStats 
          vehicles={vehicles} 
          bookings={bookings} 
          selectedDate={selectedDate} 
        />

        {/* Working Sandbox Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Date Picker and Management forms */}
          <div className="space-y-6">
            
            {/* Pick active working date */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 mb-3.5 flex items-center gap-2">
                <span>📅</span> Select Inspection Date
              </h2>
              
              <div className="space-y-4">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    if (e.target.value) setSelectedDate(e.target.value);
                  }}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm font-semibold text-slate-700 bg-white cursor-pointer"
                />

                {/* Day Preset quick buttons */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    onClick={() => adjustDate(-1)}
                    className="py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-medium rounded-lg text-center transition cursor-pointer border border-slate-200/30"
                  >
                    Yesterday
                  </button>
                  <button
                    onClick={() => setSelectedDate('2026-05-29')}
                    className="py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold rounded-lg text-center transition cursor-pointer border border-blue-100/30"
                  >
                    Reset Today
                  </button>
                  <button
                    onClick={() => adjustDate(1)}
                    className="py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-medium rounded-lg text-center transition cursor-pointer border border-slate-200/30"
                  >
                    Tomorrow
                  </button>
                </div>
              </div>
            </div>

            {/* Conflict Free Booking Form */}
            <BookingForm 
              vehicles={vehicles} 
              bookings={bookings} 
              selectedDate={selectedDate} 
              onAddBooking={handleAddBooking} 
            />

            {/* Vehicle Fleet Registration Form */}
            <VehicleManager onAddVehicle={handleAddVehicle} />

            {/* Academic Standalone Package Exporter */}
            <ExportHtmlButton vehicles={vehicles} bookings={bookings} />

          </div>

          {/* RIGHT COLUMN: Interactive lanes and historic ledger listings */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Main lanes visual mapping */}
            <TimelineView 
              vehicles={vehicles} 
              bookings={bookings} 
              selectedDate={selectedDate} 
            />

            {/* Structured chronical blocks ledger list */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-md font-bold text-slate-900">
                    Comprehensive Schedule Ledger
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Chronic details of vehicle reservations & workshop allocations</p>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 bg-slate-100 rounded-lg text-slate-600 border border-slate-200/40">
                  {bookings.length} Total Entries
                </span>
              </div>

              {/* Entries */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {bookings.length === 0 ? (
                  <div className="py-12 text-center text-slate-400 text-xs font-medium bg-slate-50/50 rounded-xl border border-dashed border-slate-200/40">
                    No bookings or service entries registered. Setup a schedule block in the left panel.
                  </div>
                ) : (
                  // Sort newest start date first
                  [...bookings]
                    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
                    .map(b => {
                      const matchedVehicle = vehicles.find(v => v.id === b.vehicleId);
                      const isM = b.type === 'maintenance';
                      
                      return (
                        <div 
                          key={b.id} 
                          className="p-4 rounded-xl border border-slate-100 hover:border-slate-200/80 bg-white transition-all shadow-sm relative group flex flex-col sm:flex-row justify-between sm:items-center gap-4"
                        >
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                                isM 
                                  ? 'bg-amber-50 text-amber-700 border-amber-200/60' 
                                  : 'bg-blue-50 text-blue-700 border-blue-200/60'
                              }`}>
                                {isM ? '🔧 Service Workshop' : '🚗 Reservation'}
                              </span>
                              
                              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                                <span 
                                  className="w-2.5 h-2.5 rounded-full" 
                                  style={{ backgroundColor: matchedVehicle?.color || '#94a3b8' }}
                                ></span>
                                {matchedVehicle ? matchedVehicle.name : 'Unassigned Vehicle'}
                              </div>
                            </div>

                            <div className="text-xs text-slate-600 space-y-1 pl-0.5">
                              <p>
                                <strong className="text-slate-400 font-mono text-[10px] uppercase">Personnel:</strong> {b.driverName}
                              </p>
                              <p>
                                <strong className="text-slate-400 font-mono text-[10px] uppercase">Instruction:</strong> "{b.purpose}"
                              </p>
                              {b.notes && (
                                <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100/50 max-w-xl">
                                  <strong>Notes:</strong> {b.notes}
                                </p>
                              )}
                            </div>

                            {/* Chrono bounds indicator tag */}
                            <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded-lg text-[10px] text-slate-500 border border-slate-100 font-mono">
                              <span>⏰</span>
                              <span>
                                {new Date(b.startDate).toLocaleDateString()} {new Date(b.startDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                              </span>
                              <span className="text-slate-300">&rarr;</span>
                              <span>
                                {new Date(b.endDate).toLocaleDateString()} {new Date(b.endDate).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>

                          {/* Delete Action button */}
                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all self-start sm:self-center shrink-0 cursor-pointer"
                            title="Remove Schedule Event"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>
                      );
                    })
                )}
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Basic Footer */}
      <footer className="bg-slate-900 text-slate-400 pt-12 pb-8 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs">
            &copy; 2026 Fleet Scheduler Applet. Complete single-tab workspace using custom browser memory.
          </p>
          <div className="flex justify-center gap-6 text-slate-500 text-xs">
            <span>Clean Code Architecture</span>
            <span>&bull;</span>
            <span>Instant HTML Portfolio Exporter</span>
            <span>&bull;</span>
            <span>Dual-Booking Prevention Engine</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
