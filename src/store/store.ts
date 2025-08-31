import { create } from "zustand";
export interface SelectedCategoryStore {
    selectedCategoryId: number | null;
    setSelectedCategoryId: (id: number | null) => void;
}

export const useSelectedCategoryStore = create<SelectedCategoryStore>((set) => ({
    selectedCategoryId: null,
    setSelectedCategoryId: (id) => set((state) => ({ ...state, selectedCategoryId: id })),
}));