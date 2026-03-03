import { forwardRef } from "react";

const SelectField = forwardRef(function SelectField(
  { label, value, options, focused, filled, highlighted, onFocus, onChange, onKeyDown },
  ref
) {
  const isFilled = !focused && filled && value;
  const isCollapsed = !focused;

  if (isCollapsed) {
    return (
      <div
        onClick={onFocus}
        className={`px-3 py-1.5 rounded cursor-pointer border transition-all duration-150 ${
          highlighted
            ? "bg-accent-command/10 border-accent-command/50"
            : isFilled
            ? "bg-bg-field-filled border-border-filled"
            : "bg-bg-field border-border-default hover:border-border-focused/50"
        }`}
      >
        <span className="text-text-label text-xs">{label}: </span>
        <span className="text-text-value">{value || "—"}</span>
        {isFilled && <span className="text-border-filled ml-2 text-xs">✓</span>}
      </div>
    );
  }

  return (
    <div className="px-3 py-2 rounded border-2 border-border-focused bg-bg-field-focused transition-all duration-150">
      <label className="text-text-label text-xs block mb-1">{label}</label>
      <select
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        className="w-full bg-transparent text-text-primary focus:outline-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-bg-field text-text-primary">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
});

export default SelectField;
