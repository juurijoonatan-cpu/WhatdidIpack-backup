import { useState } from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { Package } from 'lucide-react';

interface LandingPageProps {
  onGenerate: (destination: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGenerate }) => {
  const [destination, setDestination] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!destination.trim()) return;

    setIsGenerating(true);
    await onGenerate(destination);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Package size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-semibold">What Did I Pack?</h1>
          <p className="text-gray-600 text-lg">
            Never forget what you've packed. Simple tracking for smart travelers.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="destination" className="block text-sm font-medium mb-2">
              Where are you going?
            </label>
            <input
              id="destination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Tokyo, Beach vacation, Business trip"
              className="w-full px-4 py-4 border-2 border-black rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-black"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
          </div>

          <PrimaryButton
            onClick={handleGenerate}
            disabled={!destination.trim() || isGenerating}
          >
            {isGenerating ? 'Generating list...' : 'Generate packing list'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
