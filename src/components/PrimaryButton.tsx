interface PrimaryButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  onClick,
  children,
  disabled = false,
  variant = 'primary',
}) => {
  const baseClasses = 'w-full py-4 px-6 rounded-xl font-medium transition-all duration-200 active:scale-95';
  const variantClasses =
    variant === 'primary'
      ? 'bg-black text-white disabled:bg-gray-300'
      : 'bg-white text-black border-2 border-black disabled:border-gray-300 disabled:text-gray-300';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses}`}
    >
      {children}
    </button>
  );
};
