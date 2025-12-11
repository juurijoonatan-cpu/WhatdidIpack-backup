export interface PackingItem {
  id: string;
  name: string;
  category?: string;
  checked: boolean;
}

export interface PackingTrip {
  destination: string;
  items: PackingItem[];
  passportLocation: string;
  createdAt: string;
}

export type Page = 'landing' | 'packing-list' | 'suggestions';
