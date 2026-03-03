import { forwardRef } from "react";

const CompactField = forwardRef(function CompactField(
  { label, value, type, focused, filled, highlighted, onFocus, onChange, onKeyDown },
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
        {value ? (
          <span className="text-text-value">{value}</span>
        ) : (
          <span className="text-text-secondary/50 italic">empty</span>
        )}
        {isFilled && <span className="text-border-filled ml-2 text-xs">✓</span>}
      </div>
    );
  }

  const inputClasses =
    "w-full bg-transparent text-text-primary placeholder-text-secondary/40 focus:outline-none";

  return (
    <div className="px-3 py-2 rounded border-2 border-border-focused bg-bg-field-focused transition-all duration-150">
      <label className="text-text-label text-xs block mb-1">{label}</label>
      {type === "textarea" ? (
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          rows={2}
          className={`${inputClasses} resize-none`}
          placeholder={`Enter ${label.toLowerCase()}...`}
        />
      ) : (
        <input
          ref={ref}
          type={type || "text"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          className={inputClasses}
          placeholder={`Enter ${label.toLowerCase()}...`}
          step={type === "number" ? "0.01" : undefined}
        />
      )}
    </div>
  );
});

export default CompactField;
