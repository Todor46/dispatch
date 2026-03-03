import { useEffect, useRef } from "react";
import { useOrderStore } from "../stores/orderStore";

const DRAFT_KEY = "dispatch-draft";
const DEBOUNCE_MS = 300;

const formKeys = [
  "pickupAddress",
  "destinationAddress",
  "passengerName",
  "passengerPhone",
  "pickupTime",
  "vehicleType",
  "paymentMethod",
  "notes",
  "price",
];

export function useDraftPersistence() {
  const timerRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        useOrderStore.getState().loadDraft(draft);
      } catch {
        localStorage.removeItem(DRAFT_KEY);
      }
    }
  }, []);

  useEffect(() => {
    const unsubscribe = useOrderStore.subscribe((state, prevState) => {
      const changed = formKeys.some((key) => state[key] !== prevState[key]);
      if (!changed) return;

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        const current = useOrderStore.getState();
        const draft = {};
        for (const key of formKeys) {
          draft[key] = current[key];
        }
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      }, DEBOUNCE_MS);
    });

    return () => {
      unsubscribe();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
}
