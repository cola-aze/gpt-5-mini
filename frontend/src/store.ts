import create from "zustand";

type State = {
    dark: boolean;
    toggle: () => void;
};

export const useUI = create<State>((set) => ({
    dark: false,
    toggle: () => set((s) => ({ dark: !s.dark })),
}));
