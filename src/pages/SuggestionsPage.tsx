import { PackingTrip } from '../types';
import { SuggestionsSection } from '../components/SuggestionsSection';
import { PrimaryButton } from '../components/PrimaryButton';
import { ArrowLeft } from 'lucide-react';

interface SuggestionsPageProps {
  trip: PackingTrip;
  onMarkPacked: (itemName: string) => void;
  onBack: () => void;
}

export const SuggestionsPage: React.FC<SuggestionsPageProps> = ({
  trip,
  onMarkPacked,
  onBack,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white border-b-2 border-black z-10 py-4 px-6">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 -ml-2 transition-all duration-200 active:scale-95"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-semibold">Missing Items</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        <SuggestionsSection items={trip.items} onAddItem={onMarkPacked} />

        <div className="pt-4">
          <PrimaryButton onClick={onBack}>
            Back to packing list
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
