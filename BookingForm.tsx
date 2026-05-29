import React, { useState } from 'react';
import { AlertTriangle, CalendarRange, Clock } from 'lucide-react';
import { Vehicle, Booking } from '../types';

interface BookingFormProps {
  vehicles: Vehicle[];
  bookings: Booking[];
  selectedDate: string;
  onAddBooking: (booking: Booking) => void;
}

export function BookingForm({ vehicles, bookings, selectedDate, onAddBooking }: BookingFormProps) {
  const [vehicleId, setVehicleId] = useState<string>(vehicles[0]?.id || '');
  const [type, setType] = useState<'booking' | 'maintenance'>('booking');
  const [driverName, setDriverName] = useState<string>('');
  const [purpose, setPurpose] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(`${selectedDate}T09:00`);
  const [endDate, setEndDate] = useState<string>(`${selectedDate}T12:00`);
  const [notes, setNotes] = useState<string>('');
  
  // Conflict warning feedback box
  const [errorText, setErrorText] = useState<string | null>(null);

  // Sync state if vehicles list changes
  React.useEffect(() => {
    if (vehicles.length > 0 && !vehicleId) {
      setVehicleId(vehicles[0].id);
    }
  }, [vehicles]);

  // Sync state if selectedDate changes
  React.useEffect(() => {
    setStartDate(`${selectedDate}T09:00`);
    setEndDate(`${selectedDate}T12:00`);
  }, [selectedDate]);

  function checkOverlaps(chosenVehicleId: string, startStr: string, endStr: string): { conflict: boolean; reason?: string } {
    const startMs = new Date(startStr).getTime();
    const endMs = new Date(endStr).getTime();

    if (isNaN(startMs) || isNaN(endMs)) {
      return { conflict: true, reason: 'Inputs contain invalid dates.' };
    }
    if (startMs >= endMs) {
      return { conflict: true, reason: 'Start time must be strictly before End time.' };
    }

    // Inspect each booking
    for (const b of bookings) {
      if (b.vehicleId !== chosenVehicleId) continue;

      const bStart = new Date(b.startDate).getTime();
      const bEnd = new Date(b.endDate).getTime();

      // Intersection criteria: (StartA < EndB) && (EndA > StartB)
      if (startMs < bEnd && endMs > bStart) {
        const readableStart = new Date(b.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const readableEnd = new Date(b.endDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const eventLabel = b.type === 'maintenance' ? '🔧 Workshop blocks' : '🚗 Reservation active';

        return {
          conflict: true,
          reason: `Schedule Overlap Conflict: ${b.driverName} has a registered ${eventLabel} in effect from ${readableStart} to ${readableEnd} on this vehicle.`
        };
      }
    }

    return { conflict: false };
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText(null);

    if (!vehicleId) {
      setErrorText('Please register a vehicle to your fleet list first.');
      return;
    }
    if (!driverName.trim()) {
      setErrorText('Please enter driver or technician name.');
      return;
    }
    if (!purpose.trim()) {
      setErrorText('Please enter task purpose/reasons.');
      return;
    }

    // Verify double capacity conflict rule
    const check = checkOverlaps(vehicleId, startDate, endDate);
    if (check.conflict) {
      setErrorText(check.reason || 'Times overlaps found.');
      return;
    }

    const newBooking: Booking = {
      id: `rc_${Date.now().toString()}`,
      vehicleId,
      driverName: driverName.trim(),
      purpose: purpose.trim(),
      startDate,
      endDate,
      type,
      notes: notes.trim() || undefined
    };

    onAddBooking(newBooking);

    // Reset fields
    setDriverName('');
    setPurpose('');
    setNotes('');
    setErrorText(null);
  }

  return (
    <div id="booking_form_card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <span className="p-1 bg-blue-50 text-blue-600 rounded-lg text-xs leading-none">📝</span> Create Calendar Entry
      </h2>

      {errorText && (
        <div id="conflict_alert" className="mb-4 p-3.5 bg-rose-50 text-rose-700 rounded-xl border border-rose-100 flex items-start gap-2.5 text-xs">
          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Booking Blocked</p>
            <p className="mt-0.5 text-rose-600/90">{errorText}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Vehicles selection */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Target Vehicle</label>
          <select
            id="form_vehicle_select"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800 bg-white"
          >
            {vehicles.map(v => (
              <option key={v.id} value={v.id}>
                {v.name} [{v.plateNumber}] - {v.type}
              </option>
            ))}
            {vehicles.length === 0 && (
              <option value="">No Active Vehicles Available</option>
            )}
          </select>
        </div>

        {/* Radio Type */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Entry Purpose Category</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              id="form_type_res"
              onClick={() => setType('booking')}
              className={`py-2 px-3 border rounded-xl text-xs font-semibold cursor-pointer transition flex items-center justify-center gap-1.5 ${
                type === 'booking'
                  ? 'border-blue-500 bg-blue-50/50 text-blue-700'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${type === 'booking' ? 'bg-blue-500' : 'bg-slate-400'}`}></span>
              Reservation
            </button>
            <button
              type="button"
              id="form_type_maint"
              onClick={() => setType('maintenance')}
              className={`py-2 px-3 border rounded-xl text-xs font-semibold cursor-pointer transition flex items-center justify-center gap-1.5 ${
                type === 'maintenance'
                  ? 'border-amber-500 bg-amber-50/50 text-amber-700'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${type === 'maintenance' ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
              Maintenance
            </button>
          </div>
        </div>

        {/* Responsible Person */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            {type === 'maintenance' ? 'Responsible workshop technician' : 'Driver / staff member name'}
          </label>
          <input
            type="text"
            id="form_input_staff"
            required
            value={driverName}
            onChange={(e) => setDriverName(e.target.value)}
            placeholder={type === 'maintenance' ? 'e.g. Acme Auto Mechanics' : 'e.g. Alice Cooper'}
            className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800"
          />
        </div>

        {/* Task description */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            {type === 'maintenance' ? 'Service/tune-up details' : 'Travel / transport task purpose'}
          </label>
          <input
            type="text"
            id="form_input_purpose"
            required
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder={type === 'maintenance' ? 'e.g. Full filter & fluids renewal' : 'e.g. Sales team client site visit'}
            className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800"
          />
        </div>

        {/* Grid times */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> Start time
            </label>
            <input
              type="datetime-local"
              id="form_input_start"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-2 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-[11px] text-slate-700 bg-white"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" /> End time
            </label>
            <input
              type="datetime-local"
              id="form_input_end"
              required
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-2 py-1.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-[11px] text-slate-700 bg-white"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Optional internal notes</label>
          <textarea
            id="form_input_notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add comments, fuel/battery instructions..."
            rows={2}
            className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800"
          />
        </div>

        <button
          type="submit"
          id="form_submit_btn"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm transition active:scale-[0.98] cursor-pointer text-xs"
        >
          Add Scheduled Block
        </button>

      </form>
    </div>
  );
}
