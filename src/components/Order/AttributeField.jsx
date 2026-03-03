import { useState, useRef, forwardRef, useImperativeHandle } from "react";

const AttributeField = forwardRef(function AttributeField(
  { label, value = [], options = [], focused, filled, highlighted, onFocus, onChange },
  ref
) {
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }));

  const filtered = options.filter(
    (opt) => opt.toLowerCase().includes(search.toLowerCase())
  );

  function toggle(attr) {
    if (value.includes(attr)) {
      onChange(value.filter((a) => a !== attr));
    } else {
      onChange([...value, attr]);
    }
    setSearch("");
  }

  function remove(attr) {
    onChange(value.filter((a) => a !== attr));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && filtered.length > 0) {
      e.preventDefault();
      toggle(filtered[0]);
    }
  }

  const isFilled = !focused && filled && value.length > 0;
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
        {value.length > 0 ? (
          <span className="text-text-value">
            {value.map((attr) => (
              <span
                key={attr}
                className="inline-block bg-bg-field px-1.5 py-0.5 rounded text-xs mr-1"
              >
                {attr}
              </span>
            ))}
          </span>
        ) : (
          <span className="text-text-secondary/50 italic">empty</span>
        )}
        {isFilled && <span className="text-border-filled ml-2 text-xs">✓</span>}
      </div>
    );
  }

  return (
    <div className="px-3 py-2 rounded border-2 border-border-focused bg-bg-field-focused transition-all duration-150">
      <label className="text-text-label text-xs block mb-1">{label}</label>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {value.map((attr) => (
            <span
              key={attr}
              className="inline-flex items-center gap-1 bg-accent-command/15 text-text-primary text-xs px-2 py-0.5 rounded"
            >
              {attr}
              <button
                type="button"
                onClick={() => remove(attr)}
                className="text-text-secondary hover:text-accent-danger ml-0.5"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <input
        ref={inputRef}
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full bg-transparent text-text-primary placeholder-text-secondary/40 focus:outline-none mb-1"
        placeholder="Search attributes..."
      />

      <div className="max-h-36 overflow-y-auto">
        {filtered.map((attr) => {
          const selected = value.includes(attr);
          return (
            <div
              key={attr}
              onClick={() => toggle(attr)}
              className={`px-2 py-1 cursor-pointer text-sm rounded transition-colors ${
                selected
                  ? "bg-accent-command/10 text-text-primary"
                  : "text-text-secondary hover:bg-bg-dropdown-hover/50"
              }`}
            >
              {selected && <span className="mr-1.5">✓</span>}
              {attr}
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default AttributeField;
