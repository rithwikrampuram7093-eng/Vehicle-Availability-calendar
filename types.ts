export interface Vehicle {
  id: string;
  name: string;
  type: 'Sedan' | 'SUV' | 'Truck' | 'Electric' | 'Van';
  plateNumber: string;
  color: string;
}

export interface Booking {
  id: string;
  vehicleId: string;
  driverName: string;
  purpose: string;
  startDate: string; // ISO format or YYYY-MM-DDTHH:mm
  endDate: string;   // ISO format or YYYY-MM-DDTHH:mm
  type: 'booking' | 'maintenance';
  notes?: string;
}
