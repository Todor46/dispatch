import { useState, useEffect, useRef, forwardRef, useImperativeHandle } from "react";
import { searchAddresses } from "../../services/mockApi";

const AddressAutocomplete = forwardRef(function AddressAutocomplete(
  { label, value, focused, filled, highlighted, onFocus, onChange, onSelect, onKeyDown: externalKeyDown },
  ref
) {
  const [suggestions, setSuggestions] = useState([]);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }));

  useEffect(() => {
    if (!focused) {
      setShowDropdown(false);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const results = await searchAddresses(value);
      setSuggestions(results);
      setHighlightedIndex(0);
      setShowDropdown(results.length > 0);
    }, 150);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [value, focused]);

  function selectSuggestion(address) {
    onChange(address);
    setShowDropdown(false);
    if (onSelect) onSelect(address);
  }

  function handleKeyDown(e) {
    if (showDropdown) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((i) => Math.min(i + 1, suggestions.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (suggestions[highlightedIndex]) {
          selectSuggestion(suggestions[highlightedIndex]);
        }
        return;
      }
    }
    if (externalKeyDown) externalKeyDown(e);
  }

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

  return (
    <div className="relative">
      <div className="px-3 py-2 rounded border-2 border-border-focused bg-bg-field-focused transition-all duration-150">
        <label className="text-text-label text-xs block mb-1">{label}</label>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent text-text-primary placeholder-text-secondary/40 focus:outline-none"
          placeholder={`Enter ${label.toLowerCase()}...`}
        />
      </div>
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 rounded border border-border-default bg-bg-dropdown shadow-lg max-h-48 overflow-y-auto">
          {suggestions.map((address, i) => (
            <div
              key={address}
              onClick={() => selectSuggestion(address)}
              className={`px-3 py-1.5 cursor-pointer text-sm transition-colors ${
                i === highlightedIndex
                  ? "bg-bg-dropdown-hover text-text-primary"
                  : "text-text-secondary hover:bg-bg-dropdown-hover/50"
              }`}
            >
              {address}
            </div>
          ))}
        </div>
      )}
    </div>
  );
});

export default AddressAutocomplete;
