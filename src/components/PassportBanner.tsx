interface PassportBannerProps {
  value: string;
  onChange: (value: string) => void;
}

export const PassportBanner: React.FC<PassportBannerProps> = ({ value, onChange }) => {
  return (
    <div className="sticky top-0 bg-white border-b-2 border-black z-10 py-4 px-6">
      <div className="max-w-md mx-auto">
        <label className="block text-sm font-medium mb-2">
          Passport — where did you put it?
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g., Front pocket of backpack"
          className="w-full px-4 py-3 border-2 border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
    </div>
  );
};
