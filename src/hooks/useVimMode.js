import { useEffect, useCallback } from "react";
import { useOrderStore } from "../stores/orderStore";
import { fieldDefinitions } from "../services/mockData";

export function useVimMode({ topMatch, fieldRefs, onSubmit }) {
  const mode = useOrderStore((s) => s.mode);
  const setMode = useOrderStore((s) => s.setMode);
  const searchQuery = useOrderStore((s) => s.searchQuery);
  const setSearchQuery = useOrderStore((s) => s.setSearchQuery);
  const setActiveField = useOrderStore((s) => s.setActiveField);
  const activeFieldIndex = useOrderStore((s) => s.activeFieldIndex);

  const focusField = useCallback(
    (index) => {
      setActiveField(index);
      setMode("insert");
      setSearchQuery("");
      requestAnimationFrame(() => {
        const ref = fieldRefs.current[index];
        if (ref) ref.focus();
      });
    },
    [setActiveField, setMode, setSearchQuery, fieldRefs]
  );

  useEffect(() => {
    function handleKeyDown(e) {
      const currentMode = useOrderStore.getState().mode;

      if (e.key === "Escape") {
        e.preventDefault();
        if (currentMode === "command") {
          setSearchQuery("");
        } else {
          setMode("command");
          setSearchQuery("");
          if (document.activeElement) {
            document.activeElement.blur();
          }
        }
        return;
      }

      if (currentMode === "command") {
        if ((e.ctrlKey || e.metaKey) && e.key === "s") {
          e.preventDefault();
          onSubmit();
          return;
        }

        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "X") {
          e.preventDefault();
          useOrderStore.getState().resetForm();
          return;
        }

        if (e.key === "Enter" || e.key === "Tab") {
          e.preventDefault();
          const matchIndex = topMatch ? topMatch.index : 0;
          focusField(matchIndex);
          return;
        }

        if (e.key === "Backspace") {
          e.preventDefault();
          const currentQuery = useOrderStore.getState().searchQuery;
          setSearchQuery(currentQuery.slice(0, -1));
          return;
        }

        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          const currentQuery = useOrderStore.getState().searchQuery;
          setSearchQuery(currentQuery + e.key);
          return;
        }
      }

      if (currentMode === "insert") {
        if (e.key === "Tab") {
          e.preventDefault();
          const currentIndex = useOrderStore.getState().activeFieldIndex;
          const totalFields = fieldDefinitions.length;
          const nextIndex = e.shiftKey
            ? (currentIndex - 1 + totalFields) % totalFields
            : (currentIndex + 1) % totalFields;
          focusField(nextIndex);
          return;
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [topMatch, focusField, setMode, setSearchQuery, onSubmit]);

  return { focusField };
}
