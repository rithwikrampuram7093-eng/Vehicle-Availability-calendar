import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Vehicle } from '../types';

interface VehicleManagerProps {
  onAddVehicle: (vehicle: Vehicle) => void;
}

export function VehicleManager({ onAddVehicle }: VehicleManagerProps) {
  const [name, setName] = useState<string>('');
  const [plateNumber, setPlateNumber] = useState<string>('');
  const [type, setType] = useState<Vehicle['type']>('Sedan');
  const [color, setColor] = useState<string>('#3b82f6'); // default blue

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !plateNumber.trim()) return;

    const newVehicle: Vehicle = {
      id: `v_${Date.now().toString()}`,
      name: name.trim(),
      plateNumber: plateNumber.trim().toUpperCase(),
      type,
      color
    };

    onAddVehicle(newVehicle);

    // Reset fields
    setName('');
    setPlateNumber('');
  }

  return (
    <div id="vehicle_manager_card" className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
        <span className="p-1 bg-slate-100 text-slate-700 rounded-lg text-xs leading-none">🚗</span> Register Vehicle to Fleet
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Model Name</label>
            <input
              type="text"
              id="m_v_name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Subaru Forester"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Plate identifier</label>
            <input
              type="text"
              id="m_v_plate"
              required
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              placeholder="e.g. CO-80B9"
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Category Type</label>
            <select
              id="m_v_type"
              value={type}
              onChange={(e) => setType(e.target.value as Vehicle['type'])}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-xs text-slate-800 bg-white"
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Truck">Truck</option>
              <option value="Electric">Electric</option>
              <option value="Van">Van</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Visual Tint Color</label>
            <div className="flex items-center gap-2 mt-1">
              <input
                type="color"
                id="m_v_color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-8 h-8 rounded border-none cursor-pointer p-0 bg-transparent"
              />
              <span className="text-xs text-slate-400 font-mono select-none">{color.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <button
          type="submit"
          id="m_v_submit_btn"
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-2 px-4 rounded-xl text-xs transition active:scale-[0.98] cursor-pointer max-h-12"
        >
          Register Asset
        </button>

      </form>
    </div>
  );
}
