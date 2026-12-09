export type SnowMode = "snowfall" | "none";

const OPTIONS: { value: SnowMode; label: string }[] = [
  { value: "snowfall", label: "Снег" },
  { value: "none", label: "Нет снега" },
];

type SnowToggleProps = {
  value: SnowMode;
  onChange: (value: SnowMode) => void;
};

export function SnowToggle({ value, onChange }: SnowToggleProps) {
  return (
    <fieldset className="snow-toggle">
      <legend className="snow-toggle__label">Переключатель снегопада</legend>

      {OPTIONS.map((option) => (
        <label key={option.value} className="snow-toggle__item">
          <input
            className="snow-toggle__control"
            type="radio"
            name="snow"
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
          />
          <span className="snow-toggle__text">{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
