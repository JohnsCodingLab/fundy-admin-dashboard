"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebarStore } from "@/stores/sidebar.store";
import { navigationConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard, BarChart3, Shield, UserCog, Key, Layers, Users, UserPlus,
    Store, Building2, ArrowLeftRight, Wallet, Landmark, CreditCard, Globe,
    TrendingUp, ShieldCheck, AlertTriangle, FileCheck, ScrollText, Lock,
    HeadphonesIcon, Bell, MessageSquare, Briefcase, Receipt, Truck, Gift,
    Heart, Flag, Puzzle, Activity, ChevronDown, ChevronRight, X, Vault, Siren,
    MessageCircle, Award, Zap, UserCircle, Package
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, React.ElementType> = {
    LayoutDashboard, BarChart3, Shield, UserCog, Key, Layers, Users, UserPlus,
    Store, Building2, ArrowLeftRight, Wallet, Landmark, CreditCard, Globe,
    TrendingUp, ShieldCheck, AlertTriangle, FileCheck, ScrollText, Lock,
    HeadphonesIcon, Bell, MessageSquare, Briefcase, Receipt, Truck, Gift,
    Heart, Flag, Puzzle, Activity, Vault, Siren, MessageCircle, Award, Zap,
    UserCircle, Package,
};

export function Sidebar() {
    const pathname = usePathname();
    const { isCollapsed, isMobileOpen, setMobileOpen } = useSidebarStore();
    const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

    const toggleGroup = (title: string) => {
        setExpandedGroups((prev) =>
            prev.includes(title) ? prev.filter((g) => g !== title) : [...prev, title]
        );
    };

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <>
            {/* Mobile overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen flex flex-col border-r border-border] transition-all duration-300",
                    "bg-[var(--sidebar)]",
                    isCollapsed ? "w-[68px]" : "w-[264px]",
                    isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-border]">
                    {!isCollapsed && (
                        <Link href="/" className="flex items-center gap-2.5 group">
                            <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-orange-500/10 group-hover:shadow-orange-500/20 transition-shadow">
                                <span className="text-sm font-extrabold text-white">F</span>
                            </div>
                            <div>
                                <span className="text-base font-bold text-foreground tracking-tight">Fundy</span>
                                <span className="text-[10px] text-[#9b8fa0] block -mt-0.5 font-medium">Admin Console</span>
                            </div>
                        </Link>
                    )}
                    {isCollapsed && (
                        <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center mx-auto shadow-lg shadow-orange-500/10">
                            <span className="text-sm font-extrabold text-white">F</span>
                        </div>
                    )}
                    <button
                        className="lg:hidden p-1 rounded hover:bg-foreground/5"
                        onClick={() => setMobileOpen(false)}
                    >
                        <X className="w-5 h-5 text-[#9b8fa0]" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
                    {navigationConfig.map((group) => (
                        <div key={group.title}>
                            {!isCollapsed && (
                                <p className="px-3 mb-1.5 text-[10px] font-semibold tracking-widest text-[#5a4d65] uppercase">
                                    {group.title}
                                </p>
                            )}
                            <ul className="space-y-0.5">
                                {group.items.map((item) => {
                                    const Icon = iconMap[item.icon] || LayoutDashboard;
                                    const hasChildren = "children" in item && item.children && item.children.length > 0;
                                    const isExpanded = expandedGroups.includes(item.title);
                                    const active = isActive(item.href);

                                    return (
                                        <li key={item.href}>
                                            {hasChildren ? (
                                                <>
                                                    <button
                                                        onClick={() => toggleGroup(item.title)}
                                                        className={cn(
                                                            "sidebar-link w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm",
                                                            active
                                                                ? "bg-primary/10 text-primary"
                                                                : "text-[#9b8fa0] hover:text-foreground/80"
                                                        )}
                                                    >
                                                        <Icon className="w-4 h-4 shrink-0" />
                                                        {!isCollapsed && (
                                                            <>
                                                                <span className="flex-1 text-left truncate">{item.title}</span>
                                                                {isExpanded ? (
                                                                    <ChevronDown className="w-3.5 h-3.5 text-[#5a4d65]" />
                                                                ) : (
                                                                    <ChevronRight className="w-3.5 h-3.5 text-[#5a4d65]" />
                                                                )}
                                                            </>
                                                        )}
                                                    </button>
                                                    {isExpanded && !isCollapsed && (
                                                        <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-[#221a2e] pl-2">
                                                            {item.children!.map((child) => {
                                                                const ChildIcon = iconMap[child.icon] || Layers;
                                                                const childActive = isActive(child.href);
                                                                return (
                                                                    <li key={child.href}>
                                                                        <Link
                                                                            href={child.href}
                                                                            className={cn(
                                                                                "sidebar-link flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-sm",
                                                                                childActive
                                                                                    ? "bg-primary/10 text-primary"
                                                                                    : "text-[#6b5f75] hover:text-foreground/70"
                                                                            )}
                                                                            onClick={() => setMobileOpen(false)}
                                                                        >
                                                                            <ChildIcon className="w-3.5 h-3.5 shrink-0" />
                                                                            <span className="truncate">{child.title}</span>
                                                                        </Link>
                                                                    </li>
                                                                );
                                                            })}
                                                        </ul>
                                                    )}
                                                </>
                                            ) : (
                                                <Link
                                                    href={item.href}
                                                    className={cn(
                                                        "sidebar-link flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm",
                                                        active
                                                            ? "bg-primary/10 text-primary"
                                                            : "text-[#9b8fa0] hover:text-foreground/80"
                                                    )}
                                                    onClick={() => setMobileOpen(false)}
                                                >
                                                    <Icon className="w-4 h-4 shrink-0" />
                                                    {!isCollapsed && (
                                                        <>
                                                            <span className="flex-1 truncate">{item.title}</span>
                                                            {"badge" in item && item.badge && (
                                                                <span className="px-1.5 py-0.5 text-[10px] font-medium rounded-full bg-primary/15 text-primary-light">
                                                                    {item.badge}
                                                                </span>
                                                            )}
                                                        </>
                                                    )}
                                                </Link>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                {!isCollapsed && (
                    <div className="p-3 border-t border-border]">
                        <div className="flex items-center gap-2 px-2 py-2 rounded-xl bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-colors cursor-pointer">
                            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center ring-2 ring-primary/20">
                                <span className="text-[10px] font-bold text-foreground">SJ</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-foreground/80 truncate">Sarah Johnson</p>
                                <p className="text-[10px] text-[#5a4d65] truncate">Super Admin</p>
                            </div>
                        </div>
                    </div>
                )}
            </aside>
        </>
    );
}
