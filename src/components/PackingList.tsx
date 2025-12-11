import { PackingItem } from '../types';
import { ItemButton } from './ItemButton';

interface PackingListProps {
  items: PackingItem[];
  onToggleItem: (id: string) => void;
}

export const PackingList: React.FC<PackingListProps> = ({ items, onToggleItem }) => {
  const checkedCount = items.filter(item => item.checked).length;
  const totalCount = items.length;

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <p className="text-2xl font-medium">
          {checkedCount} / {totalCount}
        </p>
        <p className="text-sm text-gray-600 mt-1">items packed</p>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <ItemButton
            key={item.id}
            name={item.name}
            checked={item.checked}
            onToggle={() => onToggleItem(item.id)}
          />
        ))}
      </div>
    </div>
  );
};
