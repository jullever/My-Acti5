import React, { createContext, useState } from 'react';

export const AppContext = createContext();

const PARKING_SPOTS = [
  { id: '1', label: 'Slot A1', level: 'Ground Floor', type: 'Regular' },
  { id: '2', label: 'Slot A2', level: 'Ground Floor', type: 'Regular' },
  { id: '3', label: 'Slot B1', level: 'Ground Floor', type: 'PWD' },
  { id: '4', label: 'Slot C1', level: '2nd Floor',    type: 'Regular' },
  { id: '5', label: 'Slot C2', level: '2nd Floor',    type: 'Regular' },
  { id: '6', label: 'Slot D1', level: '2nd Floor',    type: 'VIP' },
];

export function AppProvider({ children }) {
  const [spots, setSpots] = useState(PARKING_SPOTS);
  const [booking, setBooking] = useState(null);
  const [saving, setSaving] = useState(false);

  const bookSpot = (spot) => {
    setSaving(true);
    setTimeout(() => {
      setSpots((prev) =>
        prev.map((s) => (s.id === spot.id ? { ...s, taken: true } : s))
      );
      setBooking({ ...spot, bookedAt: new Date().toLocaleTimeString() });
      setSaving(false);
    }, 1000);
  };

  const cancelBooking = () => {
    setSaving(true);
    setTimeout(() => {
      setSpots((prev) =>
        prev.map((s) =>
          s.id === booking.id ? { ...s, taken: false } : s
        )
      );
      setBooking(null);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ spots, booking, saving, bookSpot, cancelBooking }}>
      {children}
    </AppContext.Provider>
  );
}
