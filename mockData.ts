import { Vehicle, Booking } from '../types';

export const DEFAULT_VEHICLES: Vehicle[] = [
  { id: 'v1', name: 'Ford F-150', type: 'Truck', plateNumber: 'TX-78X9', color: '#f59e0b' }, // Amber
  { id: 'v2', name: 'Tesla Model Y', type: 'Electric', plateNumber: 'CA-33V2', color: '#10b981' }, // Emerald
  { id: 'v3', name: 'Toyota RAV4', type: 'SUV', plateNumber: 'NY-42Z1', color: '#3b82f6' }, // Blue
  { id: 'v4', name: 'Honda Civic', type: 'Sedan', plateNumber: 'FL-99A8', color: '#8b5cf6' }, // Purple
  { id: 'v5', name: 'Mercedes Sprinter Van', type: 'Van', plateNumber: 'NV-11M7', color: '#ec4899' } // Pink
];

// Seed initial bookings relative to May 29, 2026
export const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    vehicleId: 'v2',
    driverName: 'Alice Johnson',
    purpose: 'Deliver customer samples',
    startDate: '2026-05-29T08:00',
    endDate: '2026-05-29T12:00',
    type: 'booking',
    notes: 'Needs 100% battery charge before departure'
  },
  {
    id: 'b2',
    vehicleId: 'v1',
    driverName: 'Bob Smith',
    purpose: 'Undergo routine inspection',
    startDate: '2026-05-29T09:00',
    endDate: '2026-05-29T16:00',
    type: 'maintenance',
    notes: 'Annual oil change and brake pads replacement'
  },
  {
    id: 'b3',
    vehicleId: 'v3',
    driverName: 'Charlie Brown',
    purpose: 'Offsite sales team meeting',
    startDate: '2026-05-29T13:00',
    endDate: '2026-05-29T18:00',
    type: 'booking',
    notes: 'Taking sales catalog bags'
  },
  {
    id: 'b4',
    vehicleId: 'v4',
    driverName: 'Diana Prince',
    purpose: 'Airport pickup for executive guest',
    startDate: '2026-05-30T10:00',
    endDate: '2026-05-30T14:00',
    type: 'booking',
    notes: 'Please clean interior beforehand'
  },
  {
    id: 'b5',
    vehicleId: 'v2',
    driverName: 'Alice Johnson',
    purpose: 'Regional store visit',
    startDate: '2026-05-31T09:00',
    endDate: '2026-05-31T17:00',
    type: 'booking',
    notes: ''
  },
  {
    id: 'b6',
    vehicleId: 'v5',
    driverName: 'Dave Miller',
    purpose: 'Engine diagnostic tuning',
    startDate: '2026-05-28T08:00',
    endDate: '2026-05-28T17:00',
    type: 'maintenance',
    notes: 'Completed'
  }
];
