import { useRef, useEffect, useCallback } from "react";
import { useOrderStore } from "../../stores/orderStore";
import { useCommandSearch } from "../../hooks/useCommandSearch";
import { useVimMode } from "../../hooks/useVimMode";
import { useDraftPersistence, clearDraft } from "../../hooks/useDraftPersistence";
import { createOrder } from "../../services/mockApi";
import { fieldDefinitions } from "../../services/mockData";
import CompactField from "./CompactField";
import AddressAutocomplete from "./AddressAutocomplete";
import AttributeField from "./AttributeField";
import SelectField from "../ui/SelectField";
import ModeIndicator from "./ModeIndicator";

export default function OrderForm() {
  const store = useOrderStore();
  const fieldRefs = useRef([]);
  const searchQuery = useOrderStore((s) => s.searchQuery);
  const mode = useOrderStore((s) => s.mode);
  const activeFieldIndex = useOrderStore((s) => s.activeFieldIndex);
  const { results: searchResults, topMatch } = useCommandSearch(searchQuery);

  useDraftPersistence();

  const handleSubmit = useCallback(async () => {
    const values = useOrderStore.getState().getFormValues();
    if (!values.pickupAddress || !values.destinationAddress) {
      return;
    }
    await createOrder(values);
    useOrderStore.getState().resetForm();
    clearDraft();
    useOrderStore.getState().setMode("insert");
    useOrderStore.getState().setActiveField(0);
    requestAnimationFrame(() => {
      if (fieldRefs.current[0]) fieldRefs.current[0].focus();
    });
  }, []);

  const { focusField } = useVimMode({
    topMatch,
    fieldRefs,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    requestAnimationFrame(() => {
      if (fieldRefs.current[0]) fieldRefs.current[0].focus();
    });
  }, []);

  function handleFieldFocus(index) {
    useOrderStore.getState().setMode("insert");
    useOrderStore.getState().setActiveField(index);
    useOrderStore.getState().setSearchQuery("");
    requestAnimationFrame(() => {
      const ref = fieldRefs.current[index];
      if (ref) ref.focus();
    });
  }

  function isHighlighted(index) {
    if (mode !== "command" || !searchQuery) return false;
    return topMatch?.index === index;
  }

  function isSecondaryMatch(index) {
    if (mode !== "command" || !searchQuery) return false;
    return searchResults.some((r) => r.index === index && r.index !== topMatch?.index);
  }

  function renderField(fieldDef, index) {
    const { key, label, type, options } = fieldDef;
    const value = store[key];
    const focused = mode === "insert" && activeFieldIndex === index;
    const filled = Boolean(value);
    const highlighted = isHighlighted(index);
    const secondary = isSecondaryMatch(index);

    const commonProps = {
      label,
      value,
      focused,
      filled,
      highlighted,
      onFocus: () => handleFieldFocus(index),
      onChange: (val) => store.setField(key, val),
      ref: (el) => {
        fieldRefs.current[index] = el;
      },
    };

    let component;
    if (type === "address") {
      component = (
        <AddressAutocomplete
          {...commonProps}
          onSelect={() => {
            const nextIndex = index + 1;
            if (nextIndex < fieldDefinitions.length) {
              focusField(nextIndex);
            }
          }}
        />
      );
    } else if (type === "attributes") {
      component = <AttributeField {...commonProps} options={options} />;
    } else if (type === "select") {
      component = <SelectField {...commonProps} options={options} />;
    } else {
      component = <CompactField {...commonProps} type={type} />;
    }

    return (
      <div
        key={key}
        className={`transition-all duration-150 ${
          secondary ? "opacity-70 ring-1 ring-accent-command/20 rounded" : ""
        }`}
      >
        {component}
      </div>
    );
  }

  return (
    <div>
      <ModeIndicator />
      <div className="space-y-1.5">
        {fieldDefinitions.map((fieldDef, index) => renderField(fieldDef, index))}
      </div>
      <div className="mt-4 flex gap-3">
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-accent-submit text-white text-sm rounded hover:bg-accent-submit/80 transition-colors"
        >
          Submit Order
        </button>
        <button
          onClick={() => {
            store.resetForm();
            clearDraft();
          }}
          className="px-4 py-2 bg-bg-field text-text-secondary text-sm rounded border border-border-default hover:border-accent-danger/50 hover:text-accent-danger transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
