"use client";

import { useSidebarStore } from "@/stores/sidebar.store";
import { useAuthStore } from "@/stores/auth.store";
import { Bell, Search, Menu, Settings, LogOut, ChevronDown, Command, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export function TopBar() {
    const { toggle, setMobileOpen } = useSidebarStore();
    const { user } = useAuthStore();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const notifications = [
        { id: 1, title: "Transaction flagged", message: "TXN-004 requires review", time: "2m", unread: true },
        { id: 2, title: "New merchant", message: "GreenLeaf Organics onboarded", time: "15m", unread: true },
        { id: 3, title: "System alert", message: "OpenAI integration down", time: "2h", unread: false },
    ];

    return (
        <header className="sticky top-0 z-30 h-16 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-xl">
            <div className="flex items-center justify-between h-full px-4 lg:px-6">
                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => {
                            if (window.innerWidth < 1024) {
                                setMobileOpen(true);
                            } else {
                                toggle();
                            }
                        }}
                        className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-foreground/5 transition-colors"
                    >
                        <Menu className="w-5 h-5 text-[var(--muted-foreground)]" />
                    </button>

                    {/* Search */}
                    <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-black/[0.03] dark:bg-foreground/[0.03] border border-[var(--border)] w-[340px] focus-within:border-[var(--primary)]/30 focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--primary)_10%,transparent)] transition-all">
                        <Search className="w-4 h-4 text-[var(--muted-foreground)]" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="bg-transparent border-none outline-none text-sm text-[var(--foreground)] placeholder-[var(--muted-foreground)] w-full"
                        />
                        <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)] bg-black/[0.04] dark:bg-foreground/[0.04] rounded border border-[var(--border)]">
                            <Command className="w-2.5 h-2.5" />K
                        </kbd>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">
                    {/* Theme Toggle */}
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-foreground/5 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-5 h-5 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors" />
                            ) : (
                                <Moon className="w-5 h-5 text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors" />
                            )}
                        </button>
                    )}

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowNotifications(!showNotifications);
                                setShowUserMenu(false);
                            }}
                            className="relative p-2 rounded-lg hover:bg-black/5 dark:hover:bg-foreground/5 transition-colors"
                        >
                            <Bell className="w-5 h-5 text-[var(--muted-foreground)]" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--primary)] ring-2 ring-[var(--background)]" />
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-80 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-2xl overflow-hidden">
                                <div className="p-3 border-b border-[var(--border)] flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-[var(--foreground)]">Notifications</h3>
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--primary)_15%,transparent)] text-[var(--primary)] font-medium">
                                        {notifications.filter((n) => n.unread).length} new
                                    </span>
                                </div>
                                <div className="max-h-72 overflow-y-auto">
                                    {notifications.map((n) => (
                                        <div
                                            key={n.id}
                                            className="px-3 py-2.5 hover:bg-black/[0.03] dark:hover:bg-foreground/[0.03] transition-colors cursor-pointer border-b border-[var(--border)]"
                                        >
                                            <div className="flex items-start gap-2">
                                                {n.unread && (
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0" />
                                                )}
                                                <div className={n.unread ? "" : "ml-3.5"}>
                                                    <p className="text-xs font-medium text-[var(--foreground)]">{n.title}</p>
                                                    <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">{n.message}</p>
                                                    <p className="text-[10px] text-[var(--muted-foreground)] opacity-70 mt-1">{n.time} ago</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-2 border-t border-[var(--border)]">
                                    <button className="w-full py-1.5 text-xs text-[var(--primary)] hover:text-[var(--primary-light)] transition-colors font-medium">
                                        View All Notifications
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Settings */}
                    <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-foreground/5 transition-colors">
                        <Settings className="w-5 h-5 text-[var(--muted-foreground)]" />
                    </button>

                    {/* User Menu */}
                    <div className="relative">
                        <button
                            onClick={() => {
                                setShowUserMenu(!showUserMenu);
                                setShowNotifications(false);
                            }}
                            className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-foreground/5 transition-colors"
                        >
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center ring-2 ring-[color-mix(in_srgb,var(--primary)_20%,transparent)]">
                                <span className="text-xs font-bold text-white">SJ</span>
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-xs font-medium text-[var(--foreground)]">{user?.name}</p>
                                <p className="text-[10px] text-[var(--muted-foreground)]">{user?.role}</p>
                            </div>
                            <ChevronDown className="w-3.5 h-3.5 text-[var(--muted-foreground)] hidden md:block" />
                        </button>

                        {showUserMenu && (
                            <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-[var(--card)] border border-[var(--border)] shadow-2xl overflow-hidden">
                                <div className="p-3 border-b border-[var(--border)]">
                                    <p className="text-sm font-medium text-[var(--foreground)]">{user?.name}</p>
                                    <p className="text-xs text-[var(--muted-foreground)]">{user?.email}</p>
                                </div>
                                <div className="py-1">
                                    <button className="w-full px-3 py-2 text-left text-sm text-[var(--muted-foreground)] hover:bg-black/5 dark:hover:bg-foreground/5 hover:text-[var(--foreground)] flex items-center gap-2 transition-colors">
                                        <Settings className="w-4 h-4" /> Settings
                                    </button>
                                    <button className="w-full px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[color-mix(in_srgb,var(--danger)_5%,transparent)] flex items-center gap-2 transition-colors">
                                        <LogOut className="w-4 h-4" /> Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
