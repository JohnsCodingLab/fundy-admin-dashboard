"use client";

import { useState } from "react";
import { mockReports } from "@/data/mock-data";
import { FileText, Download, Calendar, Clock, Plus, Eye, CheckCircle, RefreshCw, Filter, ShieldAlert } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type ReportType = typeof mockReports[0];

export default function ReportsPage() {
    const [reports] = useState<ReportType[]>(mockReports);
    const [selectedReport, setSelectedReport] = useState<ReportType | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "completed": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "generating": return "text-primary bg-primary/10 border-primary/20";
            case "scheduled": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "failed": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-foreground bg-foreground/10 border-border";
        }
    };

    const handleDownload = () => {
        setIsGenerating(true);
        setTimeout(() => setIsGenerating(false), 2000);
    };

    const columns: ColumnDef<ReportType>[] = [
        {
            key: "id",
            header: "Report Identity",
            className: "w-[25%]",
            render: (r) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-foreground/5 border border-border flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-foreground">{r.name}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{r.id}</span>
                    </div>
                </div>
            )
        },
        {
            key: "type",
            header: "Domain Cluster",
            sortable: true,
            render: (r) => (
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{r.type}</span>
                </div>
            )
        },
        {
            key: "frequency",
            header: "Execution Bounds",
            render: (r) => (
                <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-foreground/80">{r.frequency}</span>
                </div>
            )
        },
        {
            key: "format",
            header: "Data Type",
            render: (r) => <span className="text-[10px] uppercase font-bold text-primary bg-primary/10 px-2.5 py-1 rounded border border-primary/20">{r.format}</span>
        },
        {
            key: "lastGenerated",
            header: "Last Emission",
            sortable: true,
            render: (r) => <span className="text-xs font-mono font-bold text-muted-foreground">{formatDate(r.lastGenerated)}</span>
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (r) => (
                <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${getStatusColor(r.status)}`}>
                    {r.status === "completed" ? <CheckCircle className="w-3 h-3" /> :
                        r.status === "generating" ? <RefreshCw className="w-3 h-3 animate-spin" /> :
                            r.status === "failed" ? <FileText className="w-3 h-3" /> :
                                <Clock className="w-3 h-3" />}
                    {r.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Access",
            render: (r) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => setSelectedReport(r)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect
                    </button>
                </div>
            )
        }
    ];

    const stats = [
        { label: "Active Compilers", value: reports.length, icon: FileText },
        { label: "Scheduled Runs", value: reports.filter(r => r.status === 'scheduled').length, icon: Calendar },
        { label: "Daily Emissions", value: reports.filter(r => r.frequency === 'Daily').length, icon: Clock },
        { label: "Exported Volume", value: "842 MB", icon: Download },
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FileText className="w-6 h-6 text-primary" /> Intelligence Reports</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Automated data extraction, compliance generation, and matrix exports.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md text-xs font-bold uppercase tracking-wider">
                    <Plus className="w-4 h-4" /> Trigger Extraction
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border rounded-xl p-5 flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-2">
                            <s.icon className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <DataTable
                data={reports}
                columns={columns}
                searchable={true}
                searchKey="name"
                searchPlaceholder="Search intelligence matrix..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={selectedReport !== null}
                onClose={() => setSelectedReport(null)}
                title="Intelligence Extractor"
                size="md"
                footer={
                    <>
                        <button onClick={() => setSelectedReport(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                        <button
                            onClick={handleDownload}
                            disabled={selectedReport?.status !== "completed" || isGenerating}
                            className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${selectedReport?.status === "completed" ? "bg-primary hover:bg-primary-light" : "bg-slate-500 opacity-50 cursor-not-allowed"}`}
                        >
                            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                            {isGenerating ? "Compiling Buffer..." : `Download ${selectedReport?.format}`}
                        </button>
                    </>
                }
            >
                {selectedReport && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-8 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none bg-primary/10"></div>
                            <FileText className="w-16 h-16 text-primary mb-4 z-10" />
                            <h2 className="text-xl font-bold text-foreground text-center z-10">{selectedReport.name}</h2>
                            <p className="text-xs text-muted-foreground mt-2 z-10 font-mono">{selectedReport.id}</p>
                            <span className={`mt-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border z-10 ${getStatusColor(selectedReport.status)}`}>
                                STATE: {selectedReport.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Data Domain</span>
                                <span className="text-sm font-bold text-foreground">{selectedReport.type}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Emission Rhythm</span>
                                <span className="text-sm font-bold text-foreground">{selectedReport.frequency}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Target Format</span>
                                <span className="text-sm font-bold text-primary">{selectedReport.format} payload</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Network Time</span>
                                <span className="text-sm font-mono text-muted-foreground font-bold block">{formatDate(selectedReport.lastGenerated)}</span>
                            </div>
                        </div>

                        {selectedReport.status === "failed" && (
                            <div className="p-4 border border-rose-500/30 bg-rose-500/10 rounded-xl flex items-start gap-3">
                                <ShieldAlert className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-rose-500">Extraction Blocked</span>
                                    <span className="text-xs text-rose-500/80 mt-1 leading-relaxed">The data warehouse returned an execution timeout while reading the cross-shard dependency graph. Check API allocations.</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
