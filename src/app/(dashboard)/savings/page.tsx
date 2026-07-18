"use client";

import { useState } from "react";
import { mockSavings, mockAccounts } from "@/data/mock-data";
import { PiggyBank, Search, Eye, TrendingUp, AlertTriangle, ShieldAlert, CheckCircle, Clock, Calendar, RefreshCw, HandCoins, AlertOctagon } from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type SavingsType = typeof mockSavings[0];

export default function SavingsPage() {
    const [savings, setSavings] = useState<SavingsType[]>(mockSavings);

    // Modal & Selection States
    const [selectedPlan, setSelectedPlan] = useState<SavingsType | null>(null);
    const [modalMode, setModalMode] = useState<"inspector" | "action_confirm" | null>(null);

    // Filter States
    const [filterProduct, setFilterProduct] = useState<string>("all");
    const [filterStatus, setFilterStatus] = useState<string>("active");

    // Action Configurations
    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredSavings = savings.filter(s => {
        if (filterProduct !== "all" && s.product !== filterProduct) return false;
        if (filterStatus !== "all" && s.status !== filterStatus) return false;
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (selectedPlan && actionConfig) {
            let targetStatus = selectedPlan.status;
            let targetRenew = selectedPlan.autoRenew;
            let targetAccrued = selectedPlan.accruedInterest;

            switch (actionConfig.type) {
                case "liquidate":
                    targetStatus = "liquidated";
                    targetRenew = false;
                    targetAccrued = 0; // Forfeit interest on premature break
                    break;
                case "toggle_renew":
                    targetRenew = !targetRenew;
                    break;
                case "payout":
                    targetStatus = "closed";
                    targetRenew = false;
                    break;
            }

            const updated = savings.map(s =>
                s.id === selectedPlan.id ? { ...s, status: targetStatus, autoRenew: targetRenew, accruedInterest: targetAccrued } : s
            );

            setSavings(updated);
            setSelectedPlan(updated.find(s => s.id === selectedPlan.id) || null);
            setModalMode("inspector");
            setActionConfig(null);
        }
    };

    // Calculate Active Metrics utilizing standard conversion for EST display
    const convertToNGN = (amount: number, currency: string) => {
        if (currency === 'USD' || currency === 'EUR' || currency === 'GBP') return amount * 1500;
        return amount;
    };

    const globalLocked = savings.filter(s => s.status === 'active').reduce((sum, s) => sum + convertToNGN(s.principal, s.currency), 0);
    const globalYield = savings.filter(s => s.status === 'active' || s.status === 'matured').reduce((sum, s) => sum + convertToNGN(s.accruedInterest, s.currency), 0);
    const maturedPending = savings.filter(s => s.status === 'matured').reduce((sum, s) => sum + convertToNGN(s.principal + s.accruedInterest, s.currency), 0);
    const liquidatedCount = savings.filter(s => s.status === 'liquidated').length;

    const stats = [
        { label: "Est. Locked Principal", value: `₦${(globalLocked / 1000000).toFixed(1)}M`, icon: PiggyBank, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Global Accrued Yield", value: `₦${(globalYield / 1000000).toFixed(1)}M`, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
        { label: "Matured (Awaiting Payout)", value: `₦${(maturedPending / 1000000).toFixed(2)}M`, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
        { label: "Premature Liquidations", value: liquidatedCount.toString(), icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "matured": return "text-primary bg-primary/10 border-primary/20";
            case "closed": return "text-slate-500 bg-slate-500/10 border-slate-500/20";
            case "liquidated": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-primary bg-primary/10 border-primary/20";
        }
    };

    const getAccountName = (accountId: string) => {
        return mockAccounts.find(a => a.id === accountId)?.holderName || accountId;
    };

    const columns: ColumnDef<SavingsType>[] = [
        {
            key: "id",
            header: "Plan Details",
            className: "w-[20%]",
            render: (s) => (
                <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-foreground truncate">{s.product}</span>
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] text-muted-foreground font-mono bg-foreground/5 px-1 py-0.5 rounded border border-border">{s.id}</span>
                        <span className="text-[10px] font-bold text-primary">{s.interestRate}% APY</span>
                    </div>
                </div>
            )
        },
        {
            key: "holder",
            header: "Account Binding",
            render: (s) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-foreground/80">{getAccountName(s.accountId)}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{s.accountId}</span>
                </div>
            )
        },
        {
            key: "principal",
            header: "Principal Locked",
            sortable: true,
            render: (s) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground">{s.currency} {s.principal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-emerald-500/80">Yield: +{s.accruedInterest.toLocaleString()}</span>
                </div>
            )
        },
        {
            key: "timeline",
            header: "Timeline",
            render: (s) => (
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                        {s.tenureDays === 0 ? "Flexible Tenure" : `${s.tenureDays} Days`}
                    </span>
                    {s.maturityDate && s.status !== 'liquidated' && s.status !== 'closed' && (
                        <span className="text-[9px] text-amber-500/80 uppercase">Mat: {formatDateTime(s.maturityDate).split(' ')[0]}</span>
                    )}
                </div>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (s) => (
                <div className="flex flex-col items-start gap-1.5">
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(s.status)}`}>{s.status}</span>
                    {s.autoRenew && <span className="px-1.5 py-0.5 text-[8px] rounded bg-primary/10 text-primary border border-primary/20 font-bold uppercase tracking-widest flex items-center gap-1"><RefreshCw className="w-2.5 h-2.5" /> Auto-Renew</span>}
                </div>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (s) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedPlan(s); setModalMode("inspector"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 hover:border-foreground/20 transition-all text-[11px] font-bold text-foreground"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-8 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Savings & Term Deposits</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Govern fixed capital lockups, goal savings, and yield accrual.</p>
                </div>
            </div>

            {/* Top Reducers */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border p-4 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-primary/50 transition-colors">
                        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100 ${stat.bg}`}></div>
                        <div className="flex items-center justify-between mb-4 z-10">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${stat.bg} ${stat.border}`}>
                                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                            </div>
                        </div>
                        <div className="z-10">
                            <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Savings Ledger */}
            <div className="pt-4 border-t border-border">
                <DataTable
                    data={filteredSavings}
                    columns={columns}
                    searchable={true}
                    searchKey="id"
                    searchPlaceholder="Search Plan ID..."
                    itemsPerPage={10}
                    renderFilters={
                        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pb-1 sm:pb-0">
                            <select
                                value={filterProduct}
                                onChange={(e) => setFilterProduct(e.target.value)}
                                className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10 min-w-[150px]"
                            >
                                <option value="all">Any Product Type</option>
                                <option value="Fixed Deposit">Fixed Deposit</option>
                                <option value="High-Yield Savings">High-Yield Savings</option>
                                <option value="Goal Savings">Goal Savings</option>
                            </select>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10 min-w-[140px]"
                            >
                                <option value="all">Any Status</option>
                                <option value="active">Active (Locked)</option>
                                <option value="matured">Matured</option>
                                <option value="liquidated">Liquidated Early</option>
                                <option value="closed">Closed / Paid</option>
                            </select>
                        </div>
                    }
                />
            </div>

            {/* Savings Inspector Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "inspector" ? "Term Deposit 360-Inspector" : "Execute Yield Override"}
                size="lg"
                footer={
                    <>
                        <button onClick={() => {
                            if (modalMode === "action_confirm") {
                                setModalMode("inspector");
                            } else {
                                setModalMode(null);
                            }
                        }} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "action_confirm" ? "Cancel Override" : "Close Inspector"}
                        </button>
                        {modalMode === "action_confirm" && actionConfig && (
                            <button
                                onClick={confirmAction}
                                disabled={actionConfig.requireReason && actionReason.trim().length < 10}
                                className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${!actionConfig.requireReason || actionReason.trim().length >= 10 ? actionConfig.color : 'bg-slate-500 opacity-50 cursor-not-allowed'}`}>
                                Commit Override
                            </button>
                        )}
                    </>
                }
            >
                {/* 1. Profile View */}
                {modalMode === "inspector" && selectedPlan && (
                    <div className="flex flex-col gap-6">
                        {/* Summary Header Block */}
                        <div className="flex flex-col md:flex-row items-start justify-between p-5 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>

                            <div className="flex flex-col gap-2 z-10 w-full md:w-1/2">
                                <span className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase mb-1">Total Liquid Value</span>
                                <div className="flex items-end gap-3">
                                    <span className="text-3xl font-bold tracking-tight text-foreground leading-none">
                                        {selectedPlan.currency} {(selectedPlan.principal + selectedPlan.accruedInterest).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusColor(selectedPlan.status)}`}>{selectedPlan.status}</span>
                                    <span className="text-[10px] text-muted-foreground font-mono bg-background px-1.5 py-0.5 rounded border border-border">{selectedPlan.id}</span>
                                </div>
                            </div>

                            <div className="flex flex-col items-start md:items-end z-10 w-full md:w-1/2 mt-4 md:mt-0 gap-3 border-t md:border-t-0 border-border/50 pt-4 md:pt-0">
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Base Principal:</span>
                                    <span className="text-sm font-bold text-foreground bg-foreground/5 px-2 py-1 rounded border border-border">{selectedPlan.principal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-[10px] text-emerald-500/70 uppercase tracking-widest font-bold">Accrued Yield:</span>
                                    <span className="text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded">+{selectedPlan.accruedInterest.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>

                        {/* Breakdown Matrix */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2 border-b border-border pb-2">
                                    <PiggyBank className="w-4 h-4" /> Instrument Terms
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Product Group</span>
                                        <span className="text-xs font-bold bg-foreground/5 px-1.5 py-0.5 rounded uppercase tracking-wider">{selectedPlan.product}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Fixed APY Rate</span>
                                        <span className="text-xs font-bold text-primary">{selectedPlan.interestRate}%</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Linked Entity</span>
                                        <span className="text-xs font-bold text-foreground/80">{getAccountName(selectedPlan.accountId)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2 border-b border-border pb-2">
                                    <Calendar className="w-4 h-4" /> Maturity Timeline
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Tenure</span>
                                        <span className="text-xs font-bold">{selectedPlan.tenureDays === 0 ? "Flexible" : `${selectedPlan.tenureDays} Days`}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Start Date</span>
                                        <span className="text-xs font-bold text-foreground/80">{formatDateTime(selectedPlan.startDate).split(' ')[0]}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">Maturity Date</span>
                                        <span className="text-xs font-bold text-amber-500">{selectedPlan.maturityDate ? formatDateTime(selectedPlan.maturityDate).split(' ')[0] : 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Administrative Overrides */}
                        <div className="space-y-4 pt-4 border-t border-border">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 flex items-center gap-2">
                                <ShieldAlert className="w-4 h-4" /> Operations & Intelligence
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                {selectedPlan.status === "active" && selectedPlan.tenureDays > 0 && selectedPlan.maturityDate && new Date() < new Date(selectedPlan.maturityDate) && (
                                    <button onClick={() => handleAction("liquidate", "Force Premature Liquidation", "Breaks the fixed tenure lock, returning the principal to the user while immediately forfeiting all accrued interest yield.", "bg-rose-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 text-rose-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Liquidate Prematurely</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Break lockup, forfeit interest.</span>
                                        </div>
                                        <AlertOctagon className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                )}

                                {selectedPlan.status === "active" && (
                                    <button onClick={() => handleAction("toggle_renew", "Toggle Auto-Renew Logic", `Changes the auto-renew status. Currently set to ${selectedPlan.autoRenew ? 'True' : 'False'}.`, "bg-primary-600", false)} className="flex items-center justify-between p-4 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">{selectedPlan.autoRenew ? "Disable" : "Enable"} Auto-Renew</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Adjust maturity rollover settings.</span>
                                        </div>
                                        <RefreshCw className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                )}

                                {selectedPlan.status === "matured" && (
                                    <button onClick={() => handleAction("payout", "Execute Maturity Payout", "Transfers the original locked principal plus the successfully accrued interest into the user's available holding wallet.", "bg-emerald-600", false)} className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Payout Matured Yield</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Transfer total to available wallet.</span>
                                        </div>
                                        <HandCoins className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. Confirm Action Content */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <ShieldAlert className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            Executing critical ledger override on Deposit Plan <strong className="text-foreground font-mono">{selectedPlan?.id}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-rose-500 mb-2">
                                    Immutable Justification Required
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Provide detailed reasoning for breaking the capital lock. This will be encrypted into the immutable audit trail..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-rose-500/50 resize-none"
                                />
                                {actionReason.length > 0 && actionReason.length < 10 && (
                                    <p className="text-xs text-rose-500 mt-2 font-medium">Please provide at least 10 characters.</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
