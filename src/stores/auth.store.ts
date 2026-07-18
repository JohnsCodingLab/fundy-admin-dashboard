import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface AuthState {
    user: {
        id: string;
        name: string;
        email: string;
        role: string;
        avatar?: string;
        permissions: string[];
    } | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    immer((set) => ({
        user: {
            id: "admin-001",
            name: "Sarah Johnson",
            email: "sarah.johnson@fundy.com",
            role: "Super Admin",
            permissions: ["*"],
        },
        isAuthenticated: true,
        login: (_email: string, _password: string) => {
            set((state) => {
                state.isAuthenticated = true;
                state.user = {
                    id: "admin-001",
                    name: "Sarah Johnson",
                    email: "sarah.johnson@fundy.com",
                    role: "Super Admin",
                    permissions: ["*"],
                };
            });
        },
        logout: () => {
            set((state) => {
                state.isAuthenticated = false;
                state.user = null;
            });
        },
    }))
);
