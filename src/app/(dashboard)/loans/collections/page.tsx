"use client";

import { useState } from "react";
import { mockLoans, mockAccounts } from "@/data/mock-data";
import { Eye, ShieldAlert, FileWarning, AlertTriangle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type LoanType = typeof mockLoans[0];

export default function LoansCollectionsPage() {
    const [loans, setLoans] = useState<LoanType[]>(mockLoans);
    const [selectedLoan, setSelectedLoan] = useState<LoanType | null>(null);
    const [modalMode, setModalMode] = useState<"inspector" | "action_confirm" | null>(null);

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const collections = loans.filter(l => l.status === "defaulted");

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
                case "write_off": // Overdue to NPA written off (completed with loss)
                    targetStatus = "completed";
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
            header: "NPA Reference",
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
            header: "Defaulting Entity",
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-rose-500">{getAccountName(l.accountId)}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-muted-foreground font-mono">{l.accountId}</span>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded border bg-rose-500/10 text-rose-500 border-rose-500/20">
                            Risk: {l.creditScore}
                        </span>
                    </div>
                </div>
            )
        },
        {
            key: "principal",
            header: "Exposure Level",
            sortable: true,
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-rose-500">₦{l.outstandingBalance.toLocaleString()}</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-muted-foreground">Original: ₦{l.amount.toLocaleString()}</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Collection State",
            sortable: true,
            render: (l) => (
                <span className="text-rose-500 bg-rose-500/10 border-rose-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border">Hard Collection</span>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (l) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedLoan(l); setModalMode("inspector"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-rose-500/5 hover:border-rose-500/20 transition-all text-[11px] font-bold text-foreground shadow-sm hover:shadow"
                    >
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-500" /> Execute Action
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-rose-500">Non-Performing Assets (NPA)</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Review critical defaults and authorize financial write-offs.</p>
                </div>
            </div>

            <DataTable
                data={collections}
                columns={columns}
                searchable={true}
                searchKey="borrower"
                searchPlaceholder="Search defaulting entities..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "inspector" ? "Collections 360-Inspector" : "Execute Loss Override"}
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
                                Commit Enforcement
                            </button>
                        )}
                    </>
                }
            >
                {modalMode === "inspector" && selectedLoan && (
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row items-start justify-between p-5 border border-rose-500/30 bg-rose-500/5 rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>
                            <div className="flex flex-col gap-1.5 z-10 w-full md:w-1/2">
                                <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border w-fit mb-1 text-rose-500 border-rose-500/20 bg-rose-500/10`}>Hard Default Status</span>
                                <span className="text-2xl font-bold tracking-tight text-foreground leading-none">{getAccountName(selectedLoan.accountId)}</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[10px] text-muted-foreground font-mono bg-background px-1.5 py-0.5 rounded border border-border">Ref: {selectedLoan.id}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-start md:items-end z-10 w-full md:w-1/2 mt-4 md:mt-0 gap-3 border-t md:border-t-0 border-border/50 pt-4 md:pt-0">
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="text-[10px] text-rose-500/70 uppercase tracking-widest font-bold">Unrecoverable Liability:</span>
                                    <span className="text-sm font-bold text-rose-500 bg-rose-500/10 px-2 py-1 rounded border border-rose-500/20">₦{selectedLoan.outstandingBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-2 border-border">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-rose-500" /> Administrative Loss Engine
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button onClick={() => handleAction("write_off", "Authorize Financial Write-Off", "Officially accepts the loss, zeroing the active exposure block and filing it under historical write-offs.", "bg-rose-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 text-rose-500 transition-colors text-left group">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold">Authorize Final Write-Off</span>
                                        <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Absorb macro-level loss internally.</span>
                                    </div>
                                    <FileWarning className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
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
                                    placeholder="Enter encrypted block validation sequence for total loss absorption..."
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
