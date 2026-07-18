"use client";

import { useState } from "react";
import { mockTransactions } from "@/data/mock-data";
import { ArrowLeftRight, Search, Eye, AlertTriangle, CheckCircle, Clock, XCircle, ShieldAlert, ArrowRight, Wallet, Globe, Coins, ShieldBan, Undo2, Lock } from "lucide-react";
import { getStatusColor, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { SearchableSelect } from "@/components/ui/searchable-select";

type TransactionType = typeof mockTransactions[0];

const TYPE_OPTIONS = ["transfer", "withdrawal", "deposit", "payment", "loan", "investment", "card", "crypto", "international"];
const CURRENCY_OPTIONS = ["USD", "EUR", "GBP", "CHF", "NGN", "CAD", "JPY", "CNY", "BTC", "ETH", "USDT", "POL", "BUSD"];
const ROUTE_OPTIONS = ["internal", "external"];
const NETWORK_OPTIONS = ["NIBSS", "SWIFT", "SEPA", "CHAPS", "ERC20", "TRC20", "Bitcoin", "Polygon", "Visa", "Mastercard", "Interac"];

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<TransactionType[]>(mockTransactions);
    const [selectedTxn, setSelectedTxn] = useState<TransactionType | null>(null);
    const [modalMode, setModalMode] = useState<"profile" | "action_confirm" | "create" | null>(null);

    const [filterType, setFilterType] = useState<string>("all");
    const [filterCurrency, setFilterCurrency] = useState<string>("all");
    const [filterRoute, setFilterRoute] = useState<string>("all");
    const [filterStatus, setFilterStatus] = useState<string>("all");

    // Action Configurations
    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredTxns = transactions.filter(t => {
        if (filterType !== "all" && t.type !== filterType) return false;
        if (filterCurrency !== "all" && t.currency !== filterCurrency) return false;
        if (filterRoute !== "all" && t.routeType !== filterRoute) return false;
        if (filterStatus !== "all" && t.status !== filterStatus) return false;
        return true;
    });

    const stats = [
        { label: "Global Transaction Volume", value: `$${(transactions.reduce((acc, t) => acc + (t.currency === 'USD' ? t.amount : t.amount * 0.5), 0) / 1000).toFixed(1)}K`, icon: Globe, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Pending Execution", value: transactions.filter(t => t.status === "pending" || t.status === "processing").length.toString(), icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
        { label: "Flagged / Frozen", value: transactions.filter(t => t.status === "flagged").length.toString(), icon: ShieldAlert, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" },
        { label: "Settled Ledger Entries", value: transactions.filter(t => t.status === "completed").length.toString(), icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
    ];

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedTxn || !actionConfig) return;

        let targetStatus = selectedTxn.status;

        switch (actionConfig.type) {
            case "reverse": targetStatus = "reversed"; break;
            case "flag": targetStatus = "flagged"; break;
            case "force_complete": targetStatus = "completed"; break;
            case "escalate": targetStatus = "flagged"; break;
        }

        const updated = transactions.map(t =>
            t.id === selectedTxn.id ? { ...t, status: targetStatus } : t
        );

        setTransactions(updated);
        setSelectedTxn(updated.find(t => t.id === selectedTxn.id) || null);
        setModalMode("profile");
        setActionConfig(null);
    };

    const getCategoryStyles = (category: string) => {
        switch (category) {
            case "credit": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "debit": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            case "fee": case "gas_fee": case "tax": case "vat": case "card_charge":
                return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            default: return "text-primary bg-primary/10 border-primary/20";
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "crypto": return <Coins className="w-3.5 h-3.5" />;
            case "international": return <Globe className="w-3.5 h-3.5" />;
            case "transfer": case "payment": return <ArrowLeftRight className="w-3.5 h-3.5" />;
            default: return <Wallet className="w-3.5 h-3.5" />;
        }
    };

    const columns: ColumnDef<TransactionType>[] = [
        {
            key: "id",
            header: "Transaction ID",
            className: "w-[15%]",
            render: (t) => (
                <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-primary font-mono bg-primary/10 px-1.5 py-0.5 rounded w-fit">{t.id}</span>
                    <span className="text-[10px] text-muted-foreground mt-1">{formatDate(t.createdAt)}</span>
                </div>
            )
        },
        {
            key: "routing",
            header: "Vector & Route",
            render: (t) => (
                <div className="flex flex-col items-start gap-1">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground/80 bg-foreground/5 px-2 py-0.5 rounded border border-border">
                        {getTypeIcon(t.type)} {t.type}
                    </span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${t.routeType === 'internal' ? 'text-primary bg-primary/10' : 'text-blue-500 bg-blue-500/10'}`}>
                        {t.routeType}
                    </span>
                </div>
            )
        },
        {
            key: "amount",
            header: "Amount & Fee",
            sortable: true,
            render: (t) => (
                <div className="flex flex-col">
                    <span className={`text-xs font-bold ${t.category === 'credit' ? 'text-emerald-500' : t.category === 'debit' ? 'text-rose-500' : 'text-amber-500'}`}>
                        {t.category === 'credit' ? '+' : '-'}{t.currency} {t.amount.toLocaleString()}
                    </span>
                    {(t.fee > 0 || t.tax > 0) && (
                        <span className="text-[9px] text-muted-foreground mt-0.5">
                            Fee: {t.fee} | Tax: {t.tax}
                        </span>
                    )}
                </div>
            )
        },
        {
            key: "parties",
            header: "Sender / Receiver",
            className: "w-[25%]",
            render: (t) => (
                <div className="flex items-center gap-2 text-[11px] font-medium text-foreground/80">
                    <span className="truncate max-w-[80px]" title={t.sender}>{t.sender}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground shrink-0" />
                    <span className="truncate max-w-[80px]" title={t.receiver}>{t.receiver}</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (t) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getStatusColor(t.status)}`}>{t.status}</span>
        },
        {
            key: "actions",
            header: "Inspect",
            render: (t) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedTxn(t); setModalMode("profile"); }}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 hover:border-foreground/20 transition-all text-[11px] font-bold text-foreground"
                    >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Universal Ledger</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Monitor, verify, and intercept local, international, and cross-chain transactions.</p>
                </div>
            </div>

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

            <DataTable
                data={filteredTxns}
                columns={columns}
                searchable={true}
                searchKey="id"
                searchPlaceholder="Paste Transaction ID or Hash..."
                itemsPerPage={12}
                renderFilters={
                    <>
                        {/* Custom Searchable Components for vast arrays */}
                        <div className="w-[140px]">
                            <SearchableSelect
                                options={["all", ...TYPE_OPTIONS]}
                                value={filterType}
                                onChange={setFilterType}
                                placeholder="Txn Type"
                            />
                        </div>
                        <div className="w-[120px]">
                            <SearchableSelect
                                options={["all", ...CURRENCY_OPTIONS]}
                                value={filterCurrency}
                                onChange={setFilterCurrency}
                                placeholder="Currency"
                            />
                        </div>
                        <div className="w-[120px]">
                            <SearchableSelect
                                options={["all", ...ROUTE_OPTIONS]}
                                value={filterRoute}
                                onChange={setFilterRoute}
                                placeholder="Route"
                            />
                        </div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10"
                        >
                            <option value="all">Any Status</option>
                            <option value="completed">Completed</option>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="flagged">Flagged / Frozen</option>
                            <option value="reversed">Reversed</option>
                            <option value="failed">Failed</option>
                        </select>
                    </>
                }
            />

            {/* Transaction 360-View Profile */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "profile" ? "Ledger Inspection Console" : "Execute Ledger Override"}
                size={modalMode === "profile" ? "lg" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("profile") : setModalMode(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "profile" ? "Close Inspector" : "Cancel Override"}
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
                {modalMode === "profile" && selectedTxn && (
                    <div className="flex flex-col gap-6">
                        {/* Top Identification Block */}
                        <div className="flex flex-col md:flex-row items-center justify-between p-4 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10"></div>

                            <div className="flex items-center gap-4 z-10 w-full md:w-auto">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center border ${getCategoryStyles(selectedTxn.category)} bg-background`}>
                                    {getTypeIcon(selectedTxn.type)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                                        <span className={selectedTxn.category === 'credit' ? 'text-emerald-500' : selectedTxn.category === 'debit' ? 'text-rose-500' : 'text-amber-500'}>
                                            {selectedTxn.category === 'credit' ? '+' : '-'}{selectedTxn.currency} {selectedTxn.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                        </span>
                                    </span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusColor(selectedTxn.status)}`}>{selectedTxn.status}</span>
                                        <span className="text-xs text-muted-foreground font-mono">{selectedTxn.id}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col text-right z-10 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-border/50">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Execution Vector</span>
                                <div className="flex items-center gap-2 justify-end">
                                    <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getCategoryStyles(selectedTxn.category)}`}>{selectedTxn.category}</span>
                                    <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border bg-foreground/5 border-border text-foreground/70">{selectedTxn.network}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column: Flow & Fees */}
                            <div className="space-y-6">
                                {/* Routing Flow */}
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                        <ArrowLeftRight className="w-4 h-4" /> Capital Flow
                                    </h3>
                                    <div className="bg-foreground/[0.02] border border-border p-4 rounded-xl flex flex-col gap-4">
                                        <div className="flex justify-between items-center">
                                            <div className="flex flex-col">
                                                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Origin (Sender)</span>
                                                <span className="text-sm font-semibold text-foreground">{selectedTxn.sender}</span>
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border mb-1 ${selectedTxn.routeType === 'internal' ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-blue-500/10 border-blue-500/20 text-blue-500'}`}>
                                                    {selectedTxn.routeType}
                                                </span>
                                                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                                            </div>
                                            <div className="flex flex-col text-right">
                                                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Destination (Receiver)</span>
                                                <span className="text-sm font-semibold text-foreground">{selectedTxn.receiver}</span>
                                            </div>
                                        </div>
                                        <div className="pt-3 border-t border-border/50">
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block mb-1">Transfer Memo</span>
                                            <span className="text-sm text-foreground/80 italic">"{selectedTxn.description}"</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Network & Compliance Intelligence */}
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                        <Lock className="w-4 h-4" /> Settlement Intelligence
                                    </h3>
                                    <div className="grid grid-cols-2 gap-y-4 gap-x-4">
                                        <div>
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">Network Hash / Ref</span>
                                            <code className="text-xs font-mono font-bold text-primary bg-primary/5 border border-primary/20 px-2 py-1 rounded block truncate" title={selectedTxn.txHash || selectedTxn.reference}>
                                                {selectedTxn.txHash || selectedTxn.reference}
                                            </code>
                                        </div>
                                        <div>
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">Timestamp</span>
                                            <span className="text-sm font-medium text-foreground block">{formatDate(selectedTxn.createdAt)}</span>
                                        </div>
                                        <div>
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">Platform Fee</span>
                                            <span className="text-sm font-medium text-rose-500 block">{selectedTxn.currency} {selectedTxn.fee.toFixed(2)}</span>
                                        </div>
                                        <div>
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">Taxes / Gas</span>
                                            <span className="text-sm font-medium text-rose-500 block">{selectedTxn.currency} {selectedTxn.tax.toFixed(2)}</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1 block">Execution Risk Score</span>
                                            <div className="flex items-center gap-3 mt-1">
                                                <div className="w-full bg-foreground/10 h-2 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full ${selectedTxn.riskScore > 75 ? 'bg-rose-500' : selectedTxn.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                                        style={{ width: `${selectedTxn.riskScore}%` }}
                                                    ></div>
                                                </div>
                                                <span className={`text-xs font-bold ${selectedTxn.riskScore > 75 ? 'text-rose-500' : selectedTxn.riskScore > 30 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                                    {selectedTxn.riskScore}/100
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Ledger Controls */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <ShieldAlert className="w-4 h-4" /> Security & Overrides
                                </h3>

                                <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl space-y-3">
                                    <p className="text-xs text-muted-foreground mb-4">Select an administrative override protocol. Destructive ledger actions require explicit justification and will be permanently recorded in the Immutable Audit Log.</p>

                                    {/* Action Arsenal */}
                                    {(selectedTxn.status === "pending" || selectedTxn.status === "processing") && (
                                        <button onClick={() => handleAction("force_complete", "Force Complete Settlement", "Force the gateway to record this ledger entry as immediately settled, bypassing external confirmations.", "bg-emerald-600", true)} className="w-full flex items-center gap-3 p-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20 text-left">
                                            <CheckCircle className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Force Complete Settlement</span>
                                                <span className="text-[9px] font-normal opacity-70">Bypass queue and mark as settled</span>
                                            </div>
                                        </button>
                                    )}

                                    {selectedTxn.status !== "reversed" && selectedTxn.status !== "failed" && (
                                        <button onClick={() => handleAction("reverse", "Reverse Transaction", "Initiate a chargeback or ledger reversal to nullify the capital flow. This creates an opposite balancing entry.", "bg-rose-600", true)} className="w-full flex items-center gap-3 p-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/20 text-left">
                                            <Undo2 className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Reverse Capital Flow</span>
                                                <span className="text-[9px] font-normal opacity-70">Trigger a reversal or dispute backcharge</span>
                                            </div>
                                        </button>
                                    )}

                                    {selectedTxn.status !== "flagged" && (
                                        <button onClick={() => handleAction("flag", "Flag for AML Review", "Freeze the transaction execution state and escalate the sender and receiver profiles to the AML compliance desk.", "bg-amber-600", true)} className="w-full flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-bold transition-colors border border-amber-500/20 text-left">
                                            <ShieldBan className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Flag for AML Review</span>
                                                <span className="text-[9px] font-normal opacity-70">Escalate to Regulatory Compliance</span>
                                            </div>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Confirm Action Content */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <AlertTriangle className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            You are requesting to execute a <strong className="text-foreground">{actionConfig.title}</strong> override against entry <strong className="text-foreground font-mono">{selectedTxn?.id}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-foreground mb-2 flex items-center gap-2">
                                    <Lock className="w-3.5 h-3.5 text-primary" /> Immutable Audit Justification Required
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Enter administrative authorization reasoning. This will be permanently hashed to the audit log..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 resize-none"
                                />
                                {actionReason.length > 0 && actionReason.length < 10 && (
                                    <p className="text-xs text-rose-500 mt-2 font-medium flex items-center gap-1"> Minimum 10 characters required for override.</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
