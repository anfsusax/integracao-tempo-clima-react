interface WeatherSelectorProps {
  days: number;
  onChange: (days: number) => void;
  disabled?: boolean;
}

const WeatherSelector = ({
  days,
  onChange,
  disabled = false,
}: WeatherSelectorProps) => {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="days-selector"
        className="text-sm font-medium text-gray-700"
      >
        Previsão para:
      </label>
      <select
        id="days-selector"
        value={days}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
        className="input-field w-auto min-w-[120px]"
      >
        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
          <option key={num} value={num}>
            {num} {num === 1 ? 'dia' : 'dias'}
          </option>
        ))}
      </select>
    </div>
  );
};

export default WeatherSelector;

