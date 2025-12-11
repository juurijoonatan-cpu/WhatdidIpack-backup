interface ItemButtonProps {
  name: string;
  checked: boolean;
  onToggle: () => void;
}

export const ItemButton: React.FC<ItemButtonProps> = ({ name, checked, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`w-full py-6 px-6 rounded-xl text-lg font-medium transition-all duration-200 active:scale-95 ${
        checked
          ? 'bg-black text-white'
          : 'bg-white text-black border-2 border-black'
      }`}
    >
      {name}
    </button>
  );
};
