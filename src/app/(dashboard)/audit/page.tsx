"use client";

import { useMemo } from "react";
import { mockAuditLogs } from "@/data/mock-data";
import { Download, Monitor, Globe, Shield, Lock, RefreshCcw, Settings, ArrowDownCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";

type AuditLogType = typeof mockAuditLogs[0];

const getSeverityForAction = (action: string): { label: string; color: string } => {
    const lower = action.toLowerCase();
    if (lower.includes("frozen") || lower.includes("suspend") || lower.includes("reversed")) return { label: "Critical", color: "bg-rose-500/10 text-rose-400 border border-rose-500/20" };
    if (lower.includes("permission") || lower.includes("role") || lower.includes("config")) return { label: "High", color: "bg-amber-500/10 text-amber-400 border border-amber-500/20" };
    if (lower.includes("export") || lower.includes("flag") || lower.includes("toggle")) return { label: "Medium", color: "bg-primary/10 text-primary border border-primary/20" };
    return { label: "Info", color: "bg-slate-500/10 text-slate-400 border border-slate-500/20" };
};

const getCategoryIcon = (action: string) => {
    const lower = action.toLowerCase();
    if (lower.includes("permission") || lower.includes("role")) return <Lock className="w-3.5 h-3.5 text-amber-400" />;
    if (lower.includes("config") || lower.includes("flag")) return <Settings className="w-3.5 h-3.5 text-primary" />;
    if (lower.includes("export") || lower.includes("bulk")) return <ArrowDownCircle className="w-3.5 h-3.5 text-blue-400" />;
    if (lower.includes("frozen") || lower.includes("suspend") || lower.includes("reversed")) return <Shield className="w-3.5 h-3.5 text-rose-400" />;
    return <RefreshCcw className="w-3.5 h-3.5 text-slate-400" />;
};

export default function AuditPage() {
    const stats = useMemo(() => {
        const criticals = mockAuditLogs.filter(l => getSeverityForAction(l.action).label === "Critical").length;
        const permissions = mockAuditLogs.filter(l => l.action.toLowerCase().includes("permission") || l.action.toLowerCase().includes("role")).length;
        const exports = mockAuditLogs.filter(l => l.action.toLowerCase().includes("export")).length;
        return { total: mockAuditLogs.length, criticals, permissions, exports };
    }, []);
    const columns: ColumnDef<AuditLogType>[] = [
        {
            key: "timestamp",
            header: "Timestamp",
            sortable: true,
            render: (log) => <span className="text-xs text-foreground/80 whitespace-nowrap">{formatDateTime(log.timestamp)}</span>
        },
        {
            key: "action",
            header: "Action",
            sortable: true,
            render: (log) => (
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-foreground/5">{getCategoryIcon(log.action)}</div>
                    <span className="text-sm font-bold text-foreground/85">{log.action}</span>
                </div>
            )
        },
        {
            key: "severity",
            header: "Severity",
            render: (log) => {
                const s = getSeverityForAction(log.action);
                return <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${s.color}`}>{s.label}</span>;
            }
        },
        {
            key: "performedBy",
            header: "Performed By",
            sortable: true,
            render: (log) => (
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-primary flex items-center justify-center">
                        <span className="text-[8px] font-bold text-white">{log.performedBy.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                    <span className="text-xs font-semibold text-foreground">{log.performedBy}</span>
                </div>
            )
        },
        {
            key: "target",
            header: "Target Entity",
            sortable: true,
            render: (log) => <span className="text-xs font-mono font-bold text-muted-foreground bg-foreground/[0.03] px-2 py-0.5 rounded">{log.target}</span>
        },
        {
            key: "details",
            header: "Operation Details",
            render: (log) => <span className="text-xs font-medium text-foreground/70 max-w-[250px] truncate block" title={log.details}>{log.details}</span>
        },
        {
            key: "ip",
            header: "Identity Vector",
            render: (log) => (
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                        <Monitor className="w-3 h-3 text-[#4a3f55]" />
                        <span className="text-[10px] text-[#4a3f55] tracking-wider">{log.device}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Globe className="w-3 h-3 text-[#4a3f55]" />
                        <span className="text-[10px] text-[#4a3f55] tracking-wider">{log.ip}</span>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Shield className="w-6 h-6 text-primary" /> Audit & System Logs
                </h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Immutable records of all administrative actions and mutations</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/[0.03] border border-border text-sm font-semibold text-foreground/80 hover:bg-foreground/5 transition-colors">
                    <Download className="w-4 h-4" /> Export Immutable Records
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Records", value: mockAuditLogs.length.toString() + " (sampled)", color: "border-l-primary" },
                    { label: "Critical Actions", value: stats.criticals.toString(), color: "border-l-rose-500" },
                    { label: "Permission Changes", value: stats.permissions.toString(), color: "border-l-amber-500" },
                    { label: "Bulk Exports", value: stats.exports.toString(), color: "border-l-blue-500" },
                ].map((s) => (
                    <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.color}`}>
                        <p className="text-2xl font-bold text-foreground tracking-tight">{s.value}</p>
                        <p className="text-xs font-semibold text-[#6b5f75] mt-1 uppercase tracking-wider">{s.label}</p>
                    </div>
                ))}
            </div>

            <DataTable
                data={mockAuditLogs}
                columns={columns}
                searchable={true}
                searchKey="performedBy"
                searchPlaceholder="Filter logs by admin user..."
                itemsPerPage={15}
            />
        </div>
    );
}
