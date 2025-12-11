import { PackingItem } from '../types';

interface SuggestionsSectionProps {
  items: PackingItem[];
  onAddItem: (name: string) => void;
}

export const SuggestionsSection: React.FC<SuggestionsSectionProps> = ({ items, onAddItem }) => {
  const uncheckedItems = items.filter(item => !item.checked);

  if (uncheckedItems.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl font-medium mb-2">All packed!</p>
        <p className="text-gray-600">You're ready to go.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-medium mb-4">Still need to pack</h2>
      <div className="space-y-3">
        {uncheckedItems.map((item) => (
          <div
            key={item.id}
            className="py-4 px-6 bg-white border-2 border-black rounded-xl flex items-center justify-between"
          >
            <span className="font-medium">{item.name}</span>
            <button
              onClick={() => onAddItem(item.name)}
              className="text-sm px-4 py-2 bg-black text-white rounded-lg transition-all duration-200 active:scale-95"
            >
              Mark packed
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
