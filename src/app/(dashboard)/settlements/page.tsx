"use client";

import { useState } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Banknote, CheckCircle, Clock, AlertTriangle, Search, Eye, Building, ArrowDownRight, ArrowUpRight, Activity, ShieldAlert, ArrowRightCircle, CheckCircle2 } from "lucide-react";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { mockSettlements, mockTreasuryAccounts } from "@/data/mock-data";

type SettlementType = typeof mockSettlements[0];

export default function SettlementsPage() {
    const [settlements, setSettlements] = useState<SettlementType[]>(mockSettlements);
    
    // Interceptor Modal State
    const [inspectedBatch, setInspectedBatch] = useState<SettlementType | null>(null);

    const forceSweep = (id: string) => {
        setSettlements(settlements.map(s => s.id === id ? { ...s, status: "completed", settledAt: new Date().toISOString() } : s));
        setInspectedBatch(null);
        alert(`Core clearing engine invoked. Batch ${id} forcefully synchronized with Treasury.`);
    };

    const divertToEscrow = (id: string) => {
        setSettlements(settlements.map(s => s.id === id ? { ...s, status: "on_hold" } : s));
        setInspectedBatch(null);
    };

    const getStatusFormatting = (status: string) => {
        switch (status) {
            case "completed": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
            case "pending": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
            case "processing": return "bg-primary/10 text-primary border-primary/20";
            case "failed": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
            case "on_hold": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
            default: return "bg-foreground/5 text-foreground";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "completed": return <CheckCircle className="w-3 h-3" />;
            case "pending": return <Clock className="w-3 h-3" />;
            case "processing": return <Activity className="w-3 h-3" />;
            case "failed": return <AlertTriangle className="w-3 h-3" />;
            case "on_hold": return <ShieldAlert className="w-3 h-3" />;
            default: return null;
        }
    };

    const columns: ColumnDef<SettlementType>[] = [
        {
            key: "ref",
            header: "Settlement Master Ref",
            className: "w-[25%]",
            render: (s) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground hover:text-primary transition-colors cursor-pointer" onClick={() => setInspectedBatch(s)}>{s.id}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{s.batchRef}</span>
                </div>
            )
        },
        {
            key: "source",
            header: "Gateway Provider",
            render: (s) => (
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded bg-foreground/5 flex items-center justify-center border border-border">
                        <Building className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-foreground">{s.provider}</span>
                        <span className="text-[9px] uppercase tracking-wider text-muted-foreground">Speed: {s.type}</span>
                    </div>
                </div>
            )
        },
        {
            key: "target",
            header: "Treasury Node (Creditor)",
            render: (s) => {
                const trAccount = mockTreasuryAccounts.find(a => a.id === s.destinedTreasuryAccountId);
                return (
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-bold text-foreground line-clamp-1">{trAccount?.accountName || 'Unknown Node'}</span>
                        <span className="text-[10px] text-primary tracking-widest uppercase">{s.destinedTreasuryAccountId}</span>
                    </div>
                );
            }
        },
        {
            key: "volume",
            header: "Value Aggregation",
            sortable: true,
            render: (s) => (
                <div className="flex flex-col items-start gap-0.5">
                    <span className="text-sm font-black text-foreground">{formatCurrency(s.amount, s.currency)}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{s.transactionsCount.toLocaleString()} TXNs</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Clearing State",
            render: (s) => (
                <div className="flex flex-col gap-1 items-start">
                    <span className={`flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${getStatusFormatting(s.status)}`}>
                        {getStatusIcon(s.status)}
                        {s.status}
                    </span>
                    <span className="text-[9px] text-muted-foreground font-medium">{formatDate(s.settledAt)}</span>
                </div>
            )
        },
        {
            key: "actions",
            header: "Reconcile",
            render: (s) => (
                <div className="flex items-center justify-end">
                    <button 
                        onClick={() => setInspectedBatch(s)}
                        className="p-2 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-colors shadow-sm"
                        title="Inspect Resolution"
                    >
                        <ArrowRightCircle className="w-4 h-4 text-foreground/80" />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Banknote className="w-6 h-6 text-primary" /> Global Settlements</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Reconcile provider aggregation batches directly against internal Treasury nodes.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Successfully Cleared Today", value: "$1.45M", color: "text-emerald-500", border: "border-emerald-500/20", bg: "bg-emerald-500/5" },
                    { label: "Pending Provider Sweeps", value: "$489K", color: "text-amber-500", border: "border-amber-500/20", bg: "bg-amber-500/5" },
                    { label: "Reconciliation Failures", value: "$52K", color: "text-rose-500", border: "border-rose-500/20", bg: "bg-rose-500/5" },
                    { label: "Escrow Diverted Holds", value: "$14K", color: "text-orange-500", border: "border-orange-500/20", bg: "bg-orange-500/5" },
                ].map((s) => (
                    <div key={s.label} className={`glass rounded-xl p-5 border ${s.border} ${s.bg} relative overflow-hidden`}>
                        <p className={`text-2xl font-bold tracking-tight ${s.color} relative z-10`}>{s.value}</p>
                        <p className={`text-[10px] font-bold uppercase tracking-wider mt-1 border-t ${s.border} pt-2 relative z-10 ${s.color} opacity-80`}>{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="border border-border bg-foreground/[0.02] rounded-xl overflow-hidden mt-6 shadow-sm">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-foreground">Reconciliation Command Matrix</h3>
                    </div>
                </div>
                <div className="p-4">
                    <DataTable
                        data={settlements}
                        columns={columns}
                        searchable={true}
                        searchKey="id"
                        searchPlaceholder="Query ID, Batch Ref, or Provider..."
                        itemsPerPage={10}
                    />
                </div>
            </div>

            {/* RESOLUTION INTERCEPTOR MODAL */}
            <Modal
                isOpen={inspectedBatch !== null}
                onClose={() => setInspectedBatch(null)}
                title="Batch Reconciliation Engine"
                size="lg"
                footer={
                    <>
                        <button onClick={() => setInspectedBatch(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                        {inspectedBatch?.status !== "completed" && (
                            <button 
                                onClick={() => inspectedBatch && forceSweep(inspectedBatch.id)}
                                className="px-5 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-light rounded-lg transition-all shadow-md flex items-center gap-2"
                            >
                                <CheckCircle2 className="w-4 h-4" /> Force Reconcile
                            </button>
                        )}
                    </>
                }
            >
                {inspectedBatch && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-6 border border-border rounded-xl bg-background relative overflow-hidden shadow-inner">
                            <h2 className="text-2xl font-black text-foreground z-10">{formatCurrency(inspectedBatch.amount, inspectedBatch.currency)}</h2>
                            <p className="text-xs text-muted-foreground z-10 uppercase tracking-widest mt-1">{inspectedBatch.transactionsCount.toLocaleString()} Underlying Transactions</p>
                            
                            <div className="grid grid-cols-2 gap-4 w-full mt-6">
                                <div className="p-3 bg-foreground/5 border border-border rounded-lg flex items-center gap-3">
                                    <div className="p-2 bg-background border border-border rounded-md shrink-0">
                                        <Building className="w-4 h-4 text-foreground" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Origin Gateway</span>
                                        <span className="text-sm font-bold text-foreground line-clamp-1">{inspectedBatch.provider} ({inspectedBatch.type})</span>
                                    </div>
                                </div>
                                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg flex items-center gap-3">
                                    <div className="p-2 bg-background border border-primary/20 rounded-md shrink-0">
                                        <ArrowDownRight className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] uppercase tracking-widest text-primary font-bold">Target Treasury Ledger</span>
                                        <span className="text-sm font-bold text-primary line-clamp-1">{mockTreasuryAccounts.find(a => a.id === inspectedBatch.destinedTreasuryAccountId)?.accountName || inspectedBatch.destinedTreasuryAccountId}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* STATUS GUARD */}
                        <div className={`p-4 rounded-xl border flex items-start gap-4 ${getStatusFormatting(inspectedBatch.status)}`}>
                            <div className="mt-0.5">{getStatusIcon(inspectedBatch.status)}</div>
                            <div className="flex flex-col flex-1">
                                <span className="text-sm font-bold uppercase tracking-wider">State: {inspectedBatch.status}</span>
                                <span className="text-xs mt-1 leading-relaxed opacity-90">
                                    {inspectedBatch.status === "completed" 
                                        ? "This batch has successfully cleared the gateway and funds are live on the Treasury ledger."
                                        : inspectedBatch.status === "processing" || inspectedBatch.status === "pending"
                                        ? "Awaiting final confirmation from the provider API. Depending on the T+ speed, this occurs automatically at midnight."
                                        : inspectedBatch.status === "failed" 
                                        ? "CRITICAL: The batch failed to clear. The gateway may have reversed the sweep due to internal risk parameters."
                                        : "Funds are forcefully frozen. Disconnect from external Treasury sweeping until the dispute is structurally resolved."}
                                </span>
                            </div>
                        </div>

                        {/* INTERVENTION ACTIONS (Only shown if NOT completed) */}
                        {inspectedBatch.status !== "completed" && (
                            <div className="border border-border bg-background rounded-xl p-4">
                                <h3 className="text-xs font-bold text-foreground uppercase tracking-widest mb-4">Manual Interventions</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button 
                                        onClick={() => forceSweep(inspectedBatch.id)}
                                        className="p-3 rounded-lg border border-border bg-foreground/[0.02] hover:bg-foreground/5 hover:border-primary/50 transition-colors flex flex-col items-center gap-2 group text-center"
                                    >
                                        <Activity className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                        <div className="flex flex-col gap-0.5">
                                            <span className="text-xs font-bold text-foreground">Ping & Re-Sweep</span>
                                            <span className="text-[10px] text-muted-foreground">Force gateway retry</span>
                                        </div>
                                    </button>
                                    
                                    <button 
                                        onClick={() => divertToEscrow(inspectedBatch.id)}
                                        className="p-3 rounded-lg border border-border bg-foreground/[0.02] hover:bg-rose-500/5 hover:border-rose-500/50 transition-colors flex flex-col items-center gap-2 group text-center"
                                        disabled={inspectedBatch.status === "on_hold"}
                                    >
                                        <ShieldAlert className={`w-5 h-5 transition-colors ${inspectedBatch.status === "on_hold" ? 'text-rose-500 opacity-50' : 'text-muted-foreground group-hover:text-rose-500'}`} />
                                        <div className="flex flex-col gap-0.5">
                                            <span className="text-xs font-bold text-foreground">Divert to Escrow</span>
                                            <span className="text-[10px] text-muted-foreground">Halt treasury linking</span>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
