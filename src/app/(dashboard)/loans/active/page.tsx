"use client";

import { useState } from "react";
import { mockLoans, mockAccounts } from "@/data/mock-data";
import { Eye, ShieldAlert, Settings2 } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type LoanType = typeof mockLoans[0];

export default function LoansActivePage() {
    const [loans, setLoans] = useState<LoanType[]>(mockLoans);
    const [selectedLoan, setSelectedLoan] = useState<LoanType | null>(null);
    const [modalMode, setModalMode] = useState<"inspector" | "action_confirm" | null>(null);

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const activeLoans = loans.filter(l => l.status === "active");

    const getAccountName = (accountId: string) => {
        return mockAccounts.find(a => a.id === accountId)?.holderName || accountId;
    };

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (selectedLoan && actionConfig) {
            let targetStatus = selectedLoan.status;
            let targetDate = selectedLoan.disbursementDate;

            switch (actionConfig.type) {
                case "restructure":
                    targetStatus = "active";
                    break;
            }

            const updated = loans.map(l =>
                l.id === selectedLoan.id ? { ...l, status: targetStatus, disbursementDate: targetDate } : l
            );

            setLoans(updated);
            setSelectedLoan(updated.find(l => l.id === selectedLoan.id) || null);
            setModalMode("inspector");
            setActionConfig(null);
        }
    };

    const columns: ColumnDef<LoanType>[] = [
        {
            key: "id",
            header: "Underwriting Ref",
            className: "w-[15%]",
            render: (l) => (
                <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-foreground truncate">{l.purpose}</span>
                    <span className="text-[10px] text-muted-foreground font-mono bg-foreground/5 w-fit px-1 py-0.5 rounded border border-border">{l.id}</span>
                </div>
            )
        },
        {
            key: "identity",
            header: "Linked Identity",
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-foreground/80">{getAccountName(l.accountId)}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{l.accountId}</span>
                </div>
            )
        },
        {
            key: "principal",
            header: "Capital Value",
            sortable: true,
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground">₦{l.amount.toLocaleString()}</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-blue-500/80">Out: ₦{l.outstandingBalance.toLocaleString()}</span>
                </div>
            )
        },
        {
            key: "terms",
            header: "Credit Terms",
            render: (l) => (
                <div className="flex flex-col gap-1 items-start">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold flex gap-2">
                        <span>{l.term} Mo</span>
                        <span className="text-primary">{l.interestRate}% APR</span>
                    </span>
                    <span className={`text-[10px] font-bold ${l.creditScore >= 750 ? "text-emerald-500" : l.creditScore >= 650 ? "text-amber-500" : "text-rose-500"} bg-foreground/5 px-1 py-0.5 rounded border border-border`}>
                        Risk Score: {l.creditScore}
                    </span>
                </div>
            )
        },
        {
            key: "status",
            header: "State",
            sortable: true,
            render: (l) => (
                <span className="text-blue-500 bg-blue-500/10 border-blue-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border">{l.status}</span>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (l) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedLoan(l); setModalMode("inspector"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 hover:border-foreground/20 transition-all text-[11px] font-bold text-foreground shadow-sm hover:shadow"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Active Portfolio</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Live tracking of disbursed capital, repayment schedules, and risk restructuring.</p>
                </div>
            </div>

            <DataTable
                data={activeLoans}
                columns={columns}
                searchable={true}
                searchKey="borrower"
                searchPlaceholder="Search active entities..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "inspector" ? "Active Credit 360-Inspector" : "Execute Restructuring Override"}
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
                            {modalMode === "action_confirm" ? "Back" : "Close"}
                        </button>
                        {modalMode === "action_confirm" && actionConfig && (
                            <button
                                onClick={confirmAction}
                                disabled={actionConfig.requireReason && actionReason.trim().length < 10}
                                className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${!actionConfig.requireReason || actionReason.trim().length >= 10 ? actionConfig.color : 'bg-slate-500 opacity-50 cursor-not-allowed'}`}>
                                Execute Revision
                            </button>
                        )}
                    </>
                }
            >
                {modalMode === "inspector" && selectedLoan && (
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row items-start justify-between p-5 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>
                            <div className="flex flex-col gap-1.5 z-10 w-full md:w-1/2">
                                <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border w-fit mb-1 text-blue-500 border-blue-500/20 bg-blue-500/10`}>{selectedLoan.status}</span>
                                <span className="text-2xl font-bold tracking-tight text-foreground leading-none">{getAccountName(selectedLoan.accountId)}</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[10px] text-muted-foreground font-mono bg-background px-1.5 py-0.5 rounded border border-border">Ref: {selectedLoan.id}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-start md:items-end z-10 w-full md:w-1/2 mt-4 md:mt-0 gap-3 border-t md:border-t-0 border-border/50 pt-4 md:pt-0">
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Total Approved Debt:</span>
                                    <span className="text-sm font-bold text-foreground bg-foreground/5 px-2 py-1 rounded border border-border">₦{selectedLoan.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-[10px] text-blue-500/70 uppercase tracking-widest font-bold">Active Exposure:</span>
                                    <span className="text-sm font-bold text-blue-500 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded">₦{selectedLoan.outstandingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">Risk Profile</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Internal Risk Score</span><span className="text-xs font-bold">{selectedLoan.creditScore}</span></div>
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Stated Purpose</span><span className="text-xs font-bold">{selectedLoan.purpose}</span></div>
                                </div>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">Debt Timeline</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Compounded Frame</span><span className="text-xs font-bold bg-foreground/5 px-1.5 py-0.5 rounded border border-border">{selectedLoan.term} Mo @ {selectedLoan.interestRate}%</span></div>
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Next Collection</span><span className="text-xs font-bold text-amber-500">{selectedLoan.nextPaymentDate ? formatDateTime(selectedLoan.nextPaymentDate).split(' ')[0] : 'N/A'}</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-border">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2">Administrative Overrides</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button onClick={() => handleAction("restructure", "Trigger Debt Restructure", "Overrides internal term states to prevent default probability.", "bg-amber-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 text-amber-500 transition-colors text-left group">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold">Restructure Model</span>
                                        <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Re-configure API constraints.</span>
                                    </div>
                                    <Settings2 className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <ShieldAlert className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            Deploying structural rewrite on Entity <strong className="text-foreground font-mono">{selectedLoan?.id}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-rose-500 mb-2">Governance Enforcement Matrix</label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Enter encrypted block validation sequence..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground outline-none focus:border-rose-500/50 resize-none"
                                />
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
