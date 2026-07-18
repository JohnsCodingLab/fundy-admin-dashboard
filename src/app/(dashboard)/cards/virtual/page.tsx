"use client";

import { useState } from "react";
import { mockCards, mockAccounts } from "@/data/mock-data";
import { Eye, ShieldAlert, Lock, Unlock, Smartphone } from "lucide-react";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type CardType = typeof mockCards[0];

export default function CardsVirtualPage() {
    const [cards, setCards] = useState<CardType[]>(mockCards);
    const [selectedCard, setSelectedCard] = useState<CardType | null>(null);
    const [modalMode, setModalMode] = useState<"inspector" | "action_confirm" | null>(null);

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const virtualCards = cards.filter(c => c.type === "virtual");

    const getAccountName = (accountId: string) => {
        return mockAccounts.find(a => a.id === accountId)?.holderName || accountId;
    };

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (selectedCard && actionConfig) {
            let targetStatus = selectedCard.status;

            switch (actionConfig.type) {
                case "freeze":
                    targetStatus = "frozen";
                    break;
                case "unfreeze":
                    targetStatus = "active";
                    break;
                case "terminate":
                    targetStatus = "blocked";
                    break;
            }

            const updated = cards.map(c =>
                c.id === selectedCard.id ? { ...c, status: targetStatus } : c
            );

            setCards(updated);
            setSelectedCard(updated.find(c => c.id === selectedCard.id) || null);
            setModalMode("inspector");
            setActionConfig(null);
        }
    };

    const columns: ColumnDef<CardType>[] = [
        {
            key: "id",
            header: "Virtual Instance",
            className: "w-[15%]",
            render: (c) => (
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-6 rounded ${c.network === "visa" ? "bg-blue-600" : c.network === "verve" ? "bg-rose-600" : "bg-orange-600"} flex items-center justify-center`}>
                        <span className="text-[8px] font-bold text-white uppercase tracking-widest">{c.network}</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-foreground tracking-widest">•••• {c.lastFour}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{c.id}</span>
                    </div>
                </div>
            )
        },
        {
            key: "identity",
            header: "Linked Identity",
            render: (c) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-foreground/80">{getAccountName(c.accountId)}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{c.accountId}</span>
                </div>
            )
        },
        {
            key: "velocity",
            header: "Velocity & Limits",
            render: (c) => {
                const limitWarning = (c.currentSpend / c.spendLimit) > 0.8;
                return (
                    <div className="flex flex-col gap-1 w-full max-w-[120px]">
                        <div className="flex items-center justify-between text-[10px] font-bold">
                            <span className={limitWarning ? "text-rose-500" : "text-emerald-500"}>{formatCurrency(c.currentSpend)}</span>
                            <span className="text-[#4a3f55]">{formatCurrency(c.spendLimit)}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-foreground/5 overflow-hidden">
                            <div className={`h-full rounded-full ${(c.currentSpend / c.spendLimit) > 0.9 ? "bg-rose-500" : (c.currentSpend / c.spendLimit) > 0.7 ? "bg-amber-500" : "bg-primary"}`}
                                style={{ width: `${Math.min(100, (c.currentSpend / c.spendLimit) * 100)}%` }} />
                        </div>
                    </div>
                );
            }
        },
        {
            key: "expiry",
            header: "Expiry Scope",
            sortable: true,
            render: (c) => <span className="text-xs font-mono font-bold text-[#6b5f75]">{c.expiryDate}</span>
        },
        {
            key: "status",
            header: "Operational State",
            sortable: true,
            render: (c) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(c.status)}`}>{c.status}</span>
        },
        {
            key: "actions",
            header: "Overrides",
            render: (c) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedCard(c); setModalMode("inspector"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 hover:border-foreground/20 transition-all text-[11px] font-bold text-foreground shadow-sm hover:shadow"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect Matrix
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Smartphone className="w-6 h-6 text-blue-500" /> Virtual Cards Engine</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage software-defined credit lines and digital PAN distributions.</p>
                </div>
            </div>

            <DataTable
                data={virtualCards}
                columns={columns}
                searchable={true}
                searchKey="holder"
                searchPlaceholder="Search active networks or entities..."
                itemsPerPage={10}
            />

            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "inspector" ? "Virtual Asset Inspector" : "Execute Security Override"}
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
                {modalMode === "inspector" && selectedCard && (
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row items-start justify-between p-5 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none ${selectedCard.status === 'blocked' || selectedCard.status === 'frozen' ? 'bg-rose-500/10' : 'bg-primary/5'}`}></div>
                            <div className="flex flex-col gap-1.5 z-10 w-full md:w-1/2">
                                <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border w-fit mb-1 ${getStatusColor(selectedCard.status)}`}>{selectedCard.status}</span>
                                <span className="text-2xl font-bold tracking-widest text-foreground leading-none">•••• •••• •••• {selectedCard.lastFour}</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[10px] text-muted-foreground font-mono bg-background px-1.5 py-0.5 rounded border border-border">Ref: {selectedCard.id}</span>
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedCard.network === 'visa' ? 'text-blue-500' : selectedCard.network === 'verve' ? 'text-rose-500' : 'text-orange-500'}`}>{selectedCard.network} Virtual</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-start md:items-end z-10 w-full md:w-1/2 mt-4 md:mt-0 gap-3 border-t md:border-t-0 border-border/50 pt-4 md:pt-0">
                                <span className="text-sm font-bold text-foreground">{getAccountName(selectedCard.accountId)}</span>
                                <span className="text-[10px] text-muted-foreground font-mono">{selectedCard.accountId}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">Velocity Constraints</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Rolling Expenditure</span><span className="text-xs font-bold text-emerald-500">{formatCurrency(selectedCard.currentSpend)}</span></div>
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Hard Ceiling Limit</span><span className="text-xs font-bold">{formatCurrency(selectedCard.spendLimit)}</span></div>
                                    <div className="w-full h-1.5 rounded-full bg-foreground/5 overflow-hidden mt-1">
                                        <div className={`h-full rounded-full ${(selectedCard.currentSpend / selectedCard.spendLimit) > 0.9 ? "bg-rose-500" : (selectedCard.currentSpend / selectedCard.spendLimit) > 0.7 ? "bg-amber-500" : "bg-primary"}`}
                                            style={{ width: `${Math.min(100, (selectedCard.currentSpend / selectedCard.spendLimit) * 100)}%` }} />
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 border-b border-border">Lifecycle Dates</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Genesis Block</span><span className="text-xs font-mono">{selectedCard.createdAt}</span></div>
                                    <div className="flex justify-between items-center"><span className="text-xs text-muted-foreground">Expiry Boundary</span><span className="text-xs font-mono">{selectedCard.expiryDate}</span></div>
                                </div>
                            </div>
                        </div>

                        {selectedCard.status !== "blocked" && (
                            <div className="space-y-4 pt-4 border-t border-border">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2">Administrative Actions</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {selectedCard.status === "active" ? (
                                        <button onClick={() => handleAction("freeze", "Freeze Interface", "Temporarily disables the virtual pipeline across all auth nodes.", "bg-amber-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 text-amber-500 transition-colors text-left group">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold">Freeze Interface</span>
                                                <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Temporarily drop packets.</span>
                                            </div>
                                            <Lock className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    ) : (
                                        <button onClick={() => handleAction("unfreeze", "Un-Freeze Interface", "Restores the virtual pipeline to active state.", "bg-emerald-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 transition-colors text-left group">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold">Unfreeze Interface</span>
                                                <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Restore gateway access.</span>
                                            </div>
                                            <Unlock className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    )}
                                    <button onClick={() => handleAction("terminate", "Terminate PAN", "Permanently blocks and destroys the virtual representation. Non-reversible.", "bg-rose-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 text-rose-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Permanent Block</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Destroy the PAN trace.</span>
                                        </div>
                                        <ShieldAlert className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <ShieldAlert className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            Critical administrative deployment on Entity <strong className="text-foreground font-mono">{selectedCard?.id}</strong>. {actionConfig.desc}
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
