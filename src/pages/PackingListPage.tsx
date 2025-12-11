import { PackingTrip } from '../types';
import { PassportBanner } from '../components/PassportBanner';
import { PackingList } from '../components/PackingList';
import { PrimaryButton } from '../components/PrimaryButton';
import { ChevronRight } from 'lucide-react';

interface PackingListPageProps {
  trip: PackingTrip;
  onToggleItem: (id: string) => void;
  onUpdatePassport: (location: string) => void;
  onViewSuggestions: () => void;
  onStartOver: () => void;
}

export const PackingListPage: React.FC<PackingListPageProps> = ({
  trip,
  onToggleItem,
  onUpdatePassport,
  onViewSuggestions,
  onStartOver,
}) => {
  const uncheckedCount = trip.items.filter(item => !item.checked).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <PassportBanner
        value={trip.passportLocation}
        onChange={onUpdatePassport}
      />

      <div className="max-w-md mx-auto p-6 space-y-6">
        <div className="text-center pt-4">
          <h1 className="text-2xl font-semibold mb-1">{trip.destination}</h1>
          <p className="text-gray-600 text-sm">Tap items as you pack them</p>
        </div>

        <PackingList items={trip.items} onToggleItem={onToggleItem} />

        <div className="space-y-3 pt-4">
          {uncheckedCount > 0 && (
            <button
              onClick={onViewSuggestions}
              className="w-full py-4 px-6 bg-white border-2 border-black rounded-xl font-medium transition-all duration-200 active:scale-95 flex items-center justify-between"
            >
              <span>View missing items ({uncheckedCount})</span>
              <ChevronRight size={20} />
            </button>
          )}

          <PrimaryButton onClick={onStartOver} variant="secondary">
            Start new trip
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
