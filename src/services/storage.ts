import { PackingTrip } from '../types';

const STORAGE_KEY = 'packing-trip';

export const storage = {
  saveTrip: (trip: PackingTrip): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
  },

  getTrip: (): PackingTrip | null => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },

  clearTrip: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  },

  updateItems: (items: PackingTrip['items']): void => {
    const trip = storage.getTrip();
    if (trip) {
      trip.items = items;
      storage.saveTrip(trip);
    }
  },

  updatePassportLocation: (location: string): void => {
    const trip = storage.getTrip();
    if (trip) {
      trip.passportLocation = location;
      storage.saveTrip(trip);
    }
  },
};
