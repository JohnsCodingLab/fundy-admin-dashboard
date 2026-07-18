"use client";

import { useState } from "react";
import { mockAccounts, mockWallets } from "@/data/mock-data";
import { Wallet, Search, Eye, Lock, Unlock, ShieldAlert, CheckCircle, WalletCards, ArrowRightLeft, CreditCard } from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type AccountType = typeof mockAccounts[0];
type WalletType = typeof mockWallets[0];

export default function AccountsPage() {
    const [accounts, setAccounts] = useState<AccountType[]>(mockAccounts);
    const [wallets, setWallets] = useState<WalletType[]>(mockWallets);

    // Modal & Selection States
    const [selectedAccount, setSelectedAccount] = useState<AccountType | null>(null);
    const [modalMode, setModalMode] = useState<"account_inspector" | "action_confirm" | null>(null);

    // Filter States
    const [filterType, setFilterType] = useState<string>("all");
    const [filterStatus, setFilterStatus] = useState<string>("all");

    // Action Configurations
    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredAccounts = accounts.filter(a => {
        if (filterType !== "all" && a.type !== filterType) return false;
        if (filterStatus !== "all" && a.status !== filterStatus) return false;
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (selectedAccount && actionConfig) {
            let targetStatus = selectedAccount.status;
            let targetRestricted = selectedAccount.restricted;

            switch (actionConfig.type) {
                case "freeze":
                    targetStatus = "frozen";
                    targetRestricted = true;
                    // Freeze all associated wallets
                    setWallets(prev => prev.map(w => w.accountId === selectedAccount.id ? { ...w, status: "locked" } : w));
                    break;
                case "unfreeze":
                    targetStatus = "active";
                    targetRestricted = false;
                    // Unlock all associated wallets
                    setWallets(prev => prev.map(w => w.accountId === selectedAccount.id ? { ...w, status: "active" } : w));
                    break;
                case "close":
                    targetStatus = "closed";
                    targetRestricted = true;
                    setWallets(prev => prev.map(w => w.accountId === selectedAccount.id ? { ...w, status: "suspended" } : w));
                    break;
            }

            const updated = accounts.map(a =>
                a.id === selectedAccount.id ? { ...a, status: targetStatus, restricted: targetRestricted } : a
            );

            setAccounts(updated);
            setSelectedAccount(updated.find(a => a.id === selectedAccount.id) || null);
            setModalMode("account_inspector");
            setActionConfig(null);
        }
    };

    // Calculate Active Metrics utilizing standard conversion for metric display estimation
    const getAccountLedgerTotal = (accountId: string) => {
        const accWallets = wallets.filter(w => w.accountId === accountId);
        return accWallets.reduce((acc, w) => acc + (w.currency === 'USD' || w.currency === 'EUR' || w.currency === 'GBP' ? w.ledgerBalance * 1500 : w.type === 'crypto' ? w.ledgerBalance * 100000000 : w.ledgerBalance), 0);
    };

    const getAccountAvailableTotal = (accountId: string) => {
        const accWallets = wallets.filter(w => w.accountId === accountId);
        return accWallets.reduce((acc, w) => acc + (w.currency === 'USD' || w.currency === 'EUR' || w.currency === 'GBP' ? w.availableBalance * 1500 : w.type === 'crypto' ? w.availableBalance * 100000000 : w.availableBalance), 0);
    };

    const globalLedgerSum = accounts.reduce((sum, a) => sum + getAccountLedgerTotal(a.id), 0);
    const globalAvailableSum = accounts.reduce((sum, a) => sum + getAccountAvailableTotal(a.id), 0);
    const globalHoldSum = globalLedgerSum - globalAvailableSum;

    const stats = [
        { label: "Total Ledger Portfolio", value: `₦${(globalLedgerSum / 1000000).toFixed(1)}M`, icon: WalletCards, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Liquid Available", value: `₦${(globalAvailableSum / 1000000).toFixed(1)}M`, icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
        { label: "Restricted / Escrow", value: `₦${(globalHoldSum / 1000000).toFixed(1)}M`, icon: Lock, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
        { label: "Active Sub-Wallets", value: wallets.filter(w => w.status === 'active').length.toString(), icon: CreditCard, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "frozen": case "locked": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "closed": case "suspended": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-primary bg-primary/10 border-primary/20";
        }
    };

    const columns: ColumnDef<AccountType>[] = [
        {
            key: "identity",
            header: "Account Identity",
            className: "w-[25%]",
            render: (a) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{a.holderName}</span>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-muted-foreground font-mono bg-foreground/5 px-1 py-0.5 rounded border border-border">{a.id}</span>
                        <span className="text-[10px] text-muted-foreground">Owner: {a.holderId}</span>
                    </div>
                </div>
            )
        },
        {
            key: "type",
            header: "Entity Type",
            render: (a) => (
                <div className="flex flex-col items-start gap-1">
                    <span className="text-xs font-bold text-foreground/80 uppercase tracking-wider bg-foreground/5 px-2 py-0.5 rounded border border-border">{a.type}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${a.kycTier === 'enhanced' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                        KYC: {a.kycTier}
                    </span>
                </div>
            )
        },
        {
            key: "wallets",
            header: "Sub-Wallets",
            render: (a) => {
                const count = wallets.filter(w => w.accountId === a.id).length;
                return (
                    <div className="flex items-center gap-1.5">
                        <Wallet className="w-4 h-4 text-primary" />
                        <span className="text-sm font-bold text-foreground/80">{count} Active</span>
                    </div>
                );
            }
        },
        {
            key: "balance",
            header: "Aggregated Ledger (EST)",
            sortable: true,
            render: (a) => {
                const total = getAccountLedgerTotal(a.id);
                return (
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground">
                            ≈ ₦{(total).toLocaleString()}
                        </span>
                        {a.restricted && (
                            <span className="text-[9px] text-amber-500 font-bold uppercase mt-0.5">
                                Operations Restricted
                            </span>
                        )}
                    </div>
                );
            }
        },
        {
            key: "status",
            header: "State",
            sortable: true,
            render: (a) => (
                <div className="flex flex-col items-start gap-1">
                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(a.status)}`}>{a.status}</span>
                    {a.restricted && <span className="px-1.5 py-0.5 text-[9px] rounded bg-rose-500/10 text-rose-500 border border-rose-500/20 font-bold tracking-wider">RESTRICTED</span>}
                </div>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (a) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedAccount(a); setModalMode("account_inspector"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 hover:border-foreground/20 transition-all text-[11px] font-bold text-foreground"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Multi-View
                    </button>
                </div>
            )
        }
    ];

    const renderWalletCard = (wallet: WalletType) => (
        <div key={wallet.id} className="p-4 bg-foreground/[0.02] border border-border rounded-xl relative overflow-hidden group hover:border-primary/30 transition-colors">
            {wallet.type === 'crypto' && <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>}

            <div className="flex items-center justify-between mb-4 z-10 relative">
                <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${wallet.type === 'crypto' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : 'bg-primary/10 border-primary/20 text-primary'}`}>
                        {wallet.type === 'crypto' ? <ArrowRightLeft className="w-3.5 h-3.5" /> : <Wallet className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                        <span className="text-xs font-bold text-foreground block leading-tight">{wallet.currency} Wallet</span>
                        <span className="text-[9px] text-muted-foreground font-mono bg-background px-1 rounded block mt-0.5 w-fit border border-border">{wallet.id}</span>
                    </div>
                </div>
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded border ${getStatusColor(wallet.status)}`}>{wallet.status}</span>
            </div>

            <div className="space-y-2 z-10 relative border-t border-border/50 pt-3">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Ledger</span>
                    <span className="text-sm font-bold text-foreground">{wallet.ledgerBalance.toLocaleString()} {wallet.currency}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase tracking-wider text-emerald-500/70 font-bold">Liquid</span>
                    <span className="text-sm font-bold text-emerald-400">{wallet.availableBalance.toLocaleString()} {wallet.currency}</span>
                </div>
            </div>

            <div className="mt-3 bg-background border border-border rounded px-2 py-1.5 z-10 relative overflow-x-auto">
                <span className="text-[9px] text-muted-foreground block mb-0.5 uppercase tracking-widest font-bold">Routing / Address</span>
                <span className="text-xs font-mono text-foreground/80 whitespace-nowrap">{wallet.routingLocator}</span>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Accounts & Wallets</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage global multi-currency holdings and double-entry Ledgers.</p>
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

            {/* Accounts Ledger */}
            <div className="pt-4 border-t border-border">
                <DataTable
                    data={filteredAccounts}
                    columns={columns}
                    searchable={true}
                    searchKey="holderName"
                    searchPlaceholder="Search Account Name or Holder ID..."
                    itemsPerPage={10}
                    renderFilters={
                        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pb-1 sm:pb-0">
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10 min-w-[140px]"
                            >
                                <option value="all">Any Entity Type</option>
                                <option value="Personal">Personal</option>
                                <option value="Business">Business</option>
                                <option value="Corporate">Corporate</option>
                            </select>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10 min-w-[140px]"
                            >
                                <option value="all">Any Status</option>
                                <option value="active">Active</option>
                                <option value="frozen">Frozen</option>
                                <option value="closed">Closed / Suspended</option>
                            </select>
                        </div>
                    }
                />
            </div>

            {/* Account & Wallet Inspector Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "account_inspector" ? "360-View Account Inspector" : "Execute Security Override"}
                size="lg"
                footer={
                    <>
                        <button onClick={() => {
                            if (modalMode === "action_confirm") {
                                setModalMode("account_inspector");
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
                                Commit Override Protocol
                            </button>
                        )}
                    </>
                }
            >
                {/* 1. Account Profile View */}
                {modalMode === "account_inspector" && selectedAccount && (
                    <div className="flex flex-col gap-6">
                        {/* Header Identity Block */}
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>

                            <div className="flex flex-col gap-1 z-10 mb-4 md:mb-0">
                                <span className="text-2xl font-bold tracking-tight text-foreground">{selectedAccount.holderName}</span>
                                <div className="flex items-center gap-2 mt-1 flex-wrap">
                                    <span className="text-[10px] text-muted-foreground font-mono bg-background px-1.5 py-0.5 rounded border border-border">Entity: {selectedAccount.holderId}</span>
                                    <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusColor(selectedAccount.status)}`}>{selectedAccount.status}</span>
                                    {selectedAccount.restricted && <span className="px-1.5 py-0.5 text-[9px] rounded bg-rose-500/10 text-rose-500 border border-rose-500/20 font-bold tracking-wider">RESTRICTED</span>}
                                </div>
                            </div>

                            <div className="flex flex-col text-left md:text-right z-10 w-full md:w-auto">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Account Specifications</span>
                                <div className="flex items-center gap-2 md:justify-end">
                                    <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border border-border bg-foreground/5 shadow-sm">{selectedAccount.type} Tier</span>
                                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${selectedAccount.kycTier === 'enhanced' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                                        KYC: {selectedAccount.kycTier}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Multi-Currency Wallet Array */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-border pb-2">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                    <WalletCards className="w-4 h-4" /> Attached Sub-Wallets
                                </h3>
                                <div className="text-[10px] text-muted-foreground font-bold tracking-wider uppercase">
                                    Total Est: ₦{getAccountLedgerTotal(selectedAccount.id).toLocaleString()}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {wallets.filter(w => w.accountId === selectedAccount.id).length > 0 ? (
                                    wallets.filter(w => w.accountId === selectedAccount.id).map(renderWalletCard)
                                ) : (
                                    <div className="col-span-full p-8 text-center text-muted-foreground text-sm border border-dashed border-border rounded-xl">
                                        No active sub-wallets detected for this identity.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Security Operations */}
                        <div className="space-y-4 pt-4 border-t border-border">
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider pb-2 flex items-center gap-2">
                                <ShieldAlert className="w-4 h-4" /> Compliance & Security Enforcement
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {selectedAccount.status !== "frozen" && selectedAccount.status !== "closed" ? (
                                    <button onClick={() => handleAction("freeze", "Immediate Account Freeze", "Locks all attached sub-wallets and prevents any outgoing deposits or withdrawals.", "bg-amber-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 text-amber-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Freeze Assets (PND)</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Post No Debit on all operational wallets.</span>
                                        </div>
                                        <Lock className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                ) : selectedAccount.status === "frozen" ? (
                                    <button onClick={() => handleAction("unfreeze", "Lift Security Restrictions", "Restores full operational integrity to all attached fiat and crypto sub-wallets.", "bg-emerald-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Restore Account Operations</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Remove PND and unfreeze assets.</span>
                                        </div>
                                        <Unlock className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </button>
                                ) : null}

                                {selectedAccount.status !== "closed" && (
                                    <button onClick={() => handleAction("close", "Liquidate & Terminate", "Permanently closes the account and strips routing locators from the system.", "bg-rose-600", true)} className="flex items-center justify-between p-4 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/20 text-rose-500 transition-colors text-left group">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold">Terminate Identity</span>
                                            <span className="text-[10px] font-normal opacity-70 mt-0.5 max-w-[200px]">Close account and suspend gateways.</span>
                                        </div>
                                        <ShieldAlert className="w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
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
                            Executing priority security command on <strong className="text-foreground font-mono">{selectedAccount?.id}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-foreground mb-2">
                                    Required Compliance Justification
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Provide detailed reasoning for this override. This will be encrypted into the immutable audit trail..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 resize-none"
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
