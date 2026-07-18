import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface SidebarState {
    isCollapsed: boolean;
    isMobileOpen: boolean;
    activeGroup: string | null;
    toggle: () => void;
    setCollapsed: (collapsed: boolean) => void;
    toggleMobile: () => void;
    setMobileOpen: (open: boolean) => void;
    setActiveGroup: (group: string | null) => void;
}

export const useSidebarStore = create<SidebarState>()(
    immer((set) => ({
        isCollapsed: false,
        isMobileOpen: false,
        activeGroup: null,
        toggle: () =>
            set((state) => {
                state.isCollapsed = !state.isCollapsed;
            }),
        setCollapsed: (collapsed) =>
            set((state) => {
                state.isCollapsed = collapsed;
            }),
        toggleMobile: () =>
            set((state) => {
                state.isMobileOpen = !state.isMobileOpen;
            }),
        setMobileOpen: (open) =>
            set((state) => {
                state.isMobileOpen = open;
            }),
        setActiveGroup: (group) =>
            set((state) => {
                state.activeGroup = group;
            }),
    }))
);
