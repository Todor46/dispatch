import { create } from "zustand";

function getDefaultPickupTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

const initialFormValues = {
  pickupAddress: "",
  viaAddress: "",
  destinationAddress: "",
  passengerName: "",
  passengerPhone: "",
  pickupTime: getDefaultPickupTime(),
  vehicleType: "Standard",
  paymentMethod: "Cash",
  notes: "",
  price: "",
  reference: "",
  invoiceNote: "",
  flightNumber: "",
  attributes: [],
};

export const useOrderStore = create((set) => ({
  ...initialFormValues,

  mode: "insert",
  activeFieldIndex: 0,
  searchQuery: "",

  setField: (key, value) => set({ [key]: value }),

  setMode: (mode) => set({ mode }),

  setActiveField: (index) => set({ activeFieldIndex: index }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  resetForm: () =>
    set({
      ...initialFormValues,
      pickupTime: getDefaultPickupTime(),
      searchQuery: "",
    }),

  loadDraft: (draft) => set({ ...draft }),

  getFormValues: () => {
    const state = useOrderStore.getState();
    return {
      pickupAddress: state.pickupAddress,
      viaAddress: state.viaAddress,
      destinationAddress: state.destinationAddress,
      passengerName: state.passengerName,
      passengerPhone: state.passengerPhone,
      pickupTime: state.pickupTime,
      vehicleType: state.vehicleType,
      paymentMethod: state.paymentMethod,
      notes: state.notes,
      price: state.price,
      reference: state.reference,
      invoiceNote: state.invoiceNote,
      flightNumber: state.flightNumber,
      attributes: state.attributes,
    };
  },
}));
