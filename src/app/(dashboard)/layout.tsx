"use client";

import { Sidebar } from "@/components/shared/sidebar";
import { TopBar } from "@/components/shared/topbar";
import { useSidebarStore } from "@/stores/sidebar.store";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { isCollapsed } = useSidebarStore();

    return (
        <div className="min-h-screen bg-[var(--background)]">
            <Sidebar />
            <div
                className={cn(
                    "transition-all duration-300",
                    isCollapsed ? "lg:ml-[68px]" : "lg:ml-[260px]"
                )}
            >
                <TopBar />
                <main className="p-4 lg:p-6">{children}</main>
            </div>
        </div>
    );
}
