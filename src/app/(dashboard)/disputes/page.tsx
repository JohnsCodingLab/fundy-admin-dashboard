"use client";

import { useState, useMemo } from "react";
import { Search, Eye, Scale, ShieldAlert, Gavel, CheckCircle, AlertTriangle, X, ShieldX, Clock, UserIcon, RefreshCw, FileText } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { mockDisputes } from "@/data/mock-data";
import { Dispute } from "@/types";
import { DataTable } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

export default function DisputesPage() {
    const [disputes, setDisputes] = useState<Dispute[]>(mockDisputes);
    const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null);
    const [isInspectorOpen, setIsInspectorOpen] = useState(false);
    
    const [actionState, setActionState] = useState<"none" | "customer" | "merchant" | "escalate">("none");
    const [actionReason, setActionReason] = useState("");
    const [actionError, setActionError] = useState("");

    // Statistics Reducers
    const stats = useMemo(() => {
        const openCnt = disputes.filter(d => d.status === "open").length;
        const investigatingCnt = disputes.filter(d => d.status === "investigating").length;
        const resolvedCnt = disputes.filter(d => ["resolved", "rejected"].includes(d.status)).length;
        const totalValue = disputes.reduce((sum, d) => sum + d.amount, 0);
        
        return { openCnt, investigatingCnt, resolvedCnt, totalValue };
    }, [disputes]);

    const openInspector = (dispute: Dispute) => {
        setSelectedDispute(dispute);
        setIsInspectorOpen(true);
        setActionState("none");
        setActionReason("");
        setActionError("");
    };

    const handleActionSubmit = () => {
        if (actionReason.length < 10) {
            setActionError("Mandatory justification must be at least 10 characters long.");
            return;
        }
        
        let newStatus: Dispute["status"] = "resolved";
        if (actionState === "escalate") newStatus = "escalated";
        else if (actionState === "merchant") newStatus = "rejected";
        
        setDisputes(prev => prev.map(d => 
            d.id === selectedDispute?.id 
                ? { ...d, status: newStatus, resolutionReason: actionReason, assignee: d.assignee === "Unassigned" ? "System Admin" : d.assignee }
                : d
        ));
        
        setIsInspectorOpen(false);
        setActionState("none");
    };

    const columns = [
        {
            key: "id",
            header: "Dispute",
            render: (dispute: Dispute) => (
                <div>
                    <div className="font-medium text-foreground">{dispute.id}</div>
                    <div className="text-[10px] text-muted-foreground">{dispute.transactionRef}</div>
                </div>
            )
        },
        {
            key: "customer",
            header: "Customer",
            render: (dispute: Dispute) => (
                <div className="font-medium text-foreground/80">{dispute.customer}</div>
            )
        },
        {
            key: "type",
            header: "Type",
            render: (dispute: Dispute) => (
                <span className="text-xs text-muted-foreground">{dispute.type}</span>
            )
        },
        {
            key: "amount",
            header: "Amount",
            render: (dispute: Dispute) => (
                <span className="font-medium text-foreground">{formatCurrency(dispute.amount)}</span>
            )
        },
        {
            key: "priority",
            header: "Priority",
            render: (dispute: Dispute) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full font-medium capitalize ${
                    dispute.priority === "critical" ? "bg-rose-500/20 text-rose-400" :
                    dispute.priority === "high" ? "bg-orange-500/20 text-orange-400" :
                    dispute.priority === "medium" ? "bg-amber-500/20 text-amber-400" :
                    "bg-slate-500/20 text-slate-400"
                }`}>
                    {dispute.priority}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (dispute: Dispute) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full capitalize ${
                    dispute.status === "open" ? "bg-primary/20 text-primary" :
                    dispute.status === "investigating" ? "bg-amber-500/20 text-amber-400" :
                    dispute.status === "escalated" ? "bg-rose-500/20 text-rose-400" :
                    dispute.status === "rejected" ? "bg-slate-500/20 text-slate-400" :
                    "bg-emerald-500/20 text-emerald-400"
                }`}>
                    {dispute.status}
                </span>
            )
        },
        {
            key: "assignee",
            header: "Assignee",
            render: (dispute: Dispute) => (
                <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    {dispute.assignee === "Unassigned" ? (
                        <span className="text-orange-400/80">Unassigned</span>
                    ) : (
                        <>
                            <UserIcon className="w-3 h-3" />
                            {dispute.assignee}
                        </>
                    )}
                </div>
            )
        },
        {
            key: "createdAt",
            header: "Created",
            render: (dispute: Dispute) => (
                <span className="text-xs text-muted-foreground">{formatDate(dispute.createdAt)}</span>
            )
        },
        {
            key: "actions",
            header: "Actions",
            render: (dispute: Dispute) => (
                <div className="flex justify-end gap-2">
                    <button 
                        onClick={() => openInspector(dispute)}
                        className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                        <Eye className="w-4 h-4" />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <Scale className="w-6 h-6 text-primary" />
                        Dispute Arbitration
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">Resolve chargebacks and mediate transaction disputes</p>
                </div>
            </div>

            {/* Dynamics Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass rounded-xl p-4 flex flex-col gap-1 border-l-2 border-l-rose-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Open Disputes</p>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-foreground">{stats.openCnt}</p>
                        <span className="text-xs text-rose-400 mb-1 flex items-center"><AlertTriangle className="w-3 h-3 mr-1"/> Action Req</span>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 flex flex-col gap-1 border-l-2 border-l-amber-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Investigating</p>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-foreground">{stats.investigatingCnt}</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 flex flex-col gap-1 border-l-2 border-l-emerald-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Resolved</p>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-foreground">{stats.resolvedCnt}</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 flex flex-col gap-1 border-l-2 border-l-primary">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Value In Dispute</p>
                    <div className="flex items-end gap-2">
                        <p className="text-2xl font-bold text-foreground">{formatCurrency(stats.totalValue)}</p>
                    </div>
                </div>
            </div>

            {/* Data Table */}
            <div className="glass rounded-xl p-4">
                <DataTable 
                    data={disputes} 
                    columns={columns} 
                    searchable={true} 
                    searchKey="id" 
                />
            </div>

            {/* Dispute Inspector Modal */}
            <Modal isOpen={isInspectorOpen} onClose={() => setIsInspectorOpen(false)} title="Arbitration Engine">
                {selectedDispute && (
                    <div className="space-y-6">
                        {/* Status Header */}
                        <div className="flex justify-between items-start bg-background/50 p-4 rounded-xl border border-border">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="text-lg font-bold text-foreground">{selectedDispute.id}</h3>
                                    <span className={`px-2 py-0.5 text-[10px] rounded-full uppercase tracking-wider font-bold ${
                                        selectedDispute.priority === 'critical' ? 'bg-rose-500/20 text-rose-500' : 
                                        selectedDispute.priority === 'high' ? 'bg-orange-500/20 text-orange-500' : 'bg-amber-500/20 text-amber-500'
                                    }`}>
                                        {selectedDispute.priority} Priority
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">Transaction Ref: <span className="text-primary cursor-pointer hover:underline">{selectedDispute.transactionRef}</span></p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-bold text-foreground">{formatCurrency(selectedDispute.amount)}</p>
                                <p className="text-xs text-muted-foreground">Disputed Amount</p>
                            </div>
                        </div>

                        {/* Customer Claim Details */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><UserIcon className="w-3 h-3" /> Claimant</p>
                                    <p className="text-sm font-medium text-foreground">{selectedDispute.customer}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><FileText className="w-3 h-3" /> Dispute Category</p>
                                    <p className="text-sm font-medium text-foreground">{selectedDispute.type}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Filed On</p>
                                    <p className="text-sm font-medium text-foreground">{formatDate(selectedDispute.createdAt)}</p>
                                </div>
                            </div>
                            <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border">
                                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1"><Scale className="w-3 h-3" /> Current State</p>
                                <p className="text-lg font-medium text-foreground capitalize mb-2">{selectedDispute.status}</p>
                                
                                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1"><ShieldAlert className="w-3 h-3" /> Assigned Investigator</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-foreground">{selectedDispute.assignee}</span>
                                    {selectedDispute.status !== "resolved" && selectedDispute.status !== "rejected" && (
                                        <button className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded hover:bg-primary/20">Reassign</button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Engine */}
                        {["open", "investigating", "escalated"].includes(selectedDispute.status) ? (
                            <div className="border-t border-border pt-6">
                                <h4 className="text-sm font-bold text-foreground mb-4">Intervention Terminal</h4>
                                
                                {actionState === "none" ? (
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <button 
                                            onClick={() => setActionState("customer")}
                                            className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-left transition-colors"
                                        >
                                            <p className="text-sm font-medium flex items-center gap-2"><CheckCircle className="w-4 h-4"/> Settle for Customer</p>
                                            <p className="text-[10px] text-emerald-400/70 mt-1">Approve claim, refund transaction amount.</p>
                                        </button>
                                        <button 
                                            onClick={() => setActionState("merchant")}
                                            className="p-3 rounded-xl border border-slate-500/20 bg-slate-500/10 hover:bg-slate-500/20 text-slate-400 text-left transition-colors"
                                        >
                                            <p className="text-sm font-medium flex items-center gap-2"><ShieldX className="w-4 h-4"/> Reject Claim</p>
                                            <p className="text-[10px] text-slate-400/70 mt-1">Close dispute in favor of merchant. Deny refund.</p>
                                        </button>
                                        <button 
                                            onClick={() => setActionState("escalate")}
                                            className="p-3 rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-left transition-colors"
                                        >
                                            <p className="text-sm font-medium flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Escalate to Gateway</p>
                                            <p className="text-[10px] text-rose-400/70 mt-1">Push arbitration upwards to Visa/Mastercard network.</p>
                                        </button>
                                    </div>
                                ) : (
                                    <div className={`p-4 rounded-xl border ${
                                        actionState === "customer" ? "border-emerald-500/30 bg-emerald-500/5" :
                                        actionState === "merchant" ? "border-slate-500/30 bg-slate-500/5" :
                                        "border-rose-500/30 bg-rose-500/5"
                                    }`}>
                                        <div className="flex items-center justify-between mb-4">
                                            <h5 className={`font-bold flex items-center gap-2 ${
                                                actionState === "customer" ? "text-emerald-400" :
                                                actionState === "merchant" ? "text-slate-400" :
                                                "text-rose-400"
                                            }`}>
                                                {actionState === "customer" && <><CheckCircle className="w-4 h-4"/> Execute: Refund Customer</>}
                                                {actionState === "merchant" && <><ShieldX className="w-4 h-4"/> Execute: Deny Refund</>}
                                                {actionState === "escalate" && <><AlertTriangle className="w-4 h-4"/> Execute: Escalate Dispute</>}
                                            </h5>
                                            <button onClick={() => { setActionState("none"); setActionError(""); }} className="p-1 rounded-full hover:bg-foreground/10">
                                                <X className="w-4 h-4 text-muted-foreground" />
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            <div>
                                                <label className="text-xs font-medium text-foreground tracking-wide mb-1 flex items-center justify-between">
                                                    Action Justification <span className="text-[10px] text-rose-400">*Required</span>
                                                </label>
                                                <textarea 
                                                    className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none placeholder-slate-600 h-24"
                                                    placeholder="Enter compliance resolution notes (min 10 characters)..."
                                                    value={actionReason}
                                                    onChange={(e) => {
                                                        setActionReason(e.target.value);
                                                        if (e.target.value.length >= 10) setActionError("");
                                                    }}
                                                />
                                                {actionError && <p className="text-xs text-rose-500 mt-1">{actionError}</p>}
                                            </div>

                                            <div className="flex justify-end">
                                                <button 
                                                    onClick={handleActionSubmit}
                                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors text-white ${
                                                        actionState === "customer" ? "bg-emerald-600 hover:bg-emerald-700" :
                                                        actionState === "merchant" ? "bg-slate-600 hover:bg-slate-700" :
                                                        "bg-rose-600 hover:bg-rose-700"
                                                    }`}
                                                >
                                                    Confirm Action
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="border-t border-border pt-6">
                                <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border">
                                    <p className="text-sm font-bold text-foreground mb-2 flex items-center gap-2">
                                        <Gavel className="w-4 h-4 text-primary" /> Resolution Details
                                    </p>
                                    <p className="text-sm text-muted-foreground italic mb-3">"{selectedDispute.resolutionReason || 'Resolved via previous arbitration framework'}"</p>
                                    <p className="text-xs text-muted-foreground">Arbitrated by <span className="font-medium text-foreground">{selectedDispute.assignee}</span></p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
