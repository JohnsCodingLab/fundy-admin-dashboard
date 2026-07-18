"use client";

import { useState } from "react";
import { mockPayments, mockProviders } from "@/data/mock-data";
import { ArrowRight, CheckCircle, Clock, XCircle, CreditCard, Building, Smartphone, Globe, Eye, Search, Server, Power, RefreshCw, Undo, ShieldAlert, AlertTriangle, Terminal } from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { SearchableSelect } from "@/components/ui/searchable-select";

type PaymentType = typeof mockPayments[0];
type ProviderType = typeof mockProviders[0];

const METHOD_OPTIONS = ["card", "bank_transfer", "mobile_money", "crypto"];
const PROVIDER_OPTIONS = ["all", "Paystack", "Stripe", "Flutterwave", "MTN MoMo", "Binance Pay", "Internal"];

export default function PaymentsPage() {
    const [payments, setPayments] = useState<PaymentType[]>(mockPayments);
    const [providers, setProviders] = useState<ProviderType[]>(mockProviders);

    // Modal & Selection States
    const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(null);
    const [selectedProvider, setSelectedProvider] = useState<ProviderType | null>(null);
    const [modalMode, setModalMode] = useState<"payment_profile" | "action_confirm" | "provider_profile" | null>(null);

    // Filter States
    const [filterMethod, setFilterMethod] = useState<string>("all");
    const [filterProvider, setFilterProvider] = useState<string>("all");
    const [filterStatus, setFilterStatus] = useState<string>("all");

    // Action Configurations
    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean, target: "payment" | "provider"
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredPayments = payments.filter(p => {
        if (filterMethod !== "all" && p.method !== filterMethod) return false;
        if (filterProvider !== "all" && p.provider !== filterProvider) return false;
        if (filterStatus !== "all" && p.status !== filterStatus) return false;
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true, target: "payment" | "provider" = "payment") => {
        setActionConfig({ type, title, desc, color, requireReason, target });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (actionConfig?.target === "payment" && selectedPayment) {
            let targetStatus = selectedPayment.status;

            switch (actionConfig.type) {
                case "refund": targetStatus = "refunded"; break;
                case "retry": targetStatus = "processing"; break;
                case "force_fail": targetStatus = "failed"; break;
            }

            const updated = payments.map(p =>
                p.id === selectedPayment.id ? { ...p, status: targetStatus } : p
            );

            setPayments(updated);
            setSelectedPayment(updated.find(p => p.id === selectedPayment.id) || null);
            setModalMode("payment_profile");
        }
        else if (actionConfig?.target === "provider" && selectedProvider) {
            let targetStatus = selectedProvider.status;

            switch (actionConfig.type) {
                case "pause_gateway": targetStatus = "paused"; break;
                case "resume_gateway": targetStatus = "healthy"; break;
            }

            const updated = providers.map(p =>
                p.id === selectedProvider.id ? { ...p, status: targetStatus } : p
            );

            setProviders(updated);
            setSelectedProvider(updated.find(p => p.id === selectedProvider.id) || null);
            setModalMode("provider_profile");
        }

        setActionConfig(null);
    };

    // Calculate Active Stats
    const totalVolume = payments.reduce((acc, p) => acc + (p.currency === 'USD' || p.currency === 'GBP' || p.currency === 'EUR' ? p.amount * 1500 : p.amount), 0);
    const totalProcessed = payments.filter(p => p.status === "completed").length;
    const stats = [
        { label: "Global Collection Volume", value: `₦${(totalVolume / 1000000).toFixed(1)}M`, icon: Server, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Success Rate", value: `${((totalProcessed / payments.length) * 100).toFixed(1)}%`, icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
        { label: "Pending Processing", value: payments.filter(p => p.status === "pending" || p.status === "processing").length.toString(), icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
        { label: "Gateway Failures", value: payments.filter(p => p.status === "failed").length.toString(), icon: XCircle, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" }
    ];

    const getMethodIcon = (method: string) => {
        switch (method) {
            case "crypto": return <Globe className="w-3.5 h-3.5" />;
            case "mobile_money": return <Smartphone className="w-3.5 h-3.5" />;
            case "card": return <CreditCard className="w-3.5 h-3.5" />;
            default: return <Building className="w-3.5 h-3.5" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "healthy": case "completed": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "pending": case "processing": case "degraded": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "failed": case "down": case "paused": case "refunded": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-primary bg-primary/10 border-primary/20";
        }
    };

    const columns: ColumnDef<PaymentType>[] = [
        {
            key: "id",
            header: "Payment ID",
            className: "w-[15%]",
            render: (p) => (
                <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-primary font-mono bg-primary/10 px-1.5 py-0.5 rounded w-fit">{p.id}</span>
                    <span className="text-[10px] text-muted-foreground mt-1">{formatDateTime(p.createdAt)}</span>
                </div>
            )
        },
        {
            key: "routing",
            header: "Routing Details",
            render: (p) => (
                <div className="flex flex-col gap-1.5 items-start">
                    <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground/80 bg-foreground/5 px-2 py-0.5 rounded border border-border">
                        {getMethodIcon(p.method)} {p.method.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{p.provider}</span>
                </div>
            )
        },
        {
            key: "amount",
            header: "Amount",
            sortable: true,
            render: (p) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">
                        {p.currency} {p.amount.toLocaleString()}
                    </span>
                    {p.fee > 0 && (
                        <span className="text-[9px] text-amber-500/80 font-bold uppercase mt-0.5">
                            Fee: {p.fee}
                        </span>
                    )}
                </div>
            )
        },
        {
            key: "parties",
            header: "Sender / Receiver",
            className: "w-[25%]",
            render: (p) => (
                <div className="flex items-center gap-2 text-[11px] font-medium text-foreground/80">
                    <span className="truncate max-w-[80px]" title={p.sender}>{p.sender}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground shrink-0" />
                    <span className="truncate max-w-[80px]" title={p.receiver}>{p.receiver}</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (p) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getStatusColor(p.status)}`}>{p.status}</span>
        },
        {
            key: "actions",
            header: "Inspect",
            render: (p) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedPayment(p); setModalMode("payment_profile"); }}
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
                    <h1 className="text-2xl font-bold text-foreground">Global Collections & Payments</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage processing gateways, route analytics, and manual collection overrides.</p>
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

            {/* Provider Gateways Matrix */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest border-b border-border pb-2">Active Processing Gateways</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {providers.map((provider) => (
                        <div key={provider.id} className="p-4 rounded-xl bg-foreground/[0.02] border border-border flex flex-col gap-4 relative overflow-hidden group hover:border-border/80 transition-all">
                            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 opacity-10 pointer-events-none ${getStatusColor(provider.status).split(' ')[0].replace('text-', 'bg-')}`}></div>

                            <div className="flex items-start justify-between z-10">
                                <div>
                                    <h4 className="text-sm font-bold text-foreground mb-1">{provider.name}</h4>
                                    <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground bg-background border border-border px-1.5 py-0.5 rounded">{provider.type.replace('_', ' ')}</span>
                                </div>
                                <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusColor(provider.status)}`}>
                                    {provider.status}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 border-t border-border/50 pt-3 z-10">
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider block mb-0.5">Vol. Processed</span>
                                    <span className="text-xs font-semibold text-foreground/80">{(provider.volume / 1000000).toFixed(1)}M</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider block mb-0.5">Uptime Rank</span>
                                    <span className={`text-xs font-bold ${provider.uptime < 99 ? 'text-rose-500' : 'text-emerald-500'}`}>{provider.uptime}%</span>
                                </div>
                            </div>

                            <button
                                onClick={() => { setSelectedProvider(provider); setModalMode("provider_profile"); }}
                                className="mt-2 w-full py-2 bg-background border border-border rounded-lg text-xs font-bold text-foreground hover:bg-foreground/5 transition-colors z-10"
                            >
                                Manage Gateway
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payments Ledger */}
            <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-4">Payment Collections Ledger</h3>
                <DataTable
                    data={filteredPayments}
                    columns={columns}
                    searchable={true}
                    searchKey="id"
                    searchPlaceholder="Search Payment ID or Name..."
                    itemsPerPage={12}
                    renderFilters={
                        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pb-1 sm:pb-0">
                            <div className="w-[140px]">
                                <SearchableSelect
                                    options={["all", ...METHOD_OPTIONS]}
                                    value={filterMethod}
                                    onChange={setFilterMethod}
                                    placeholder="Format Method"
                                />
                            </div>
                            <div className="w-[140px]">
                                <SearchableSelect
                                    options={PROVIDER_OPTIONS}
                                    value={filterProvider}
                                    onChange={setFilterProvider}
                                    placeholder="Select Gateway"
                                />
                            </div>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="bg-foreground/[0.02] border border-border rounded-md px-3 py-2 text-sm text-foreground outline-none cursor-pointer focus:border-primary/50 transition-colors h-10"
                            >
                                <option value="all">Any Status</option>
                                <option value="completed">Completed / Settled</option>
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="failed">Failed Drops</option>
                                <option value="refunded">Refunded</option>
                            </select>
                        </div>
                    }
                />
            </div>

            {/* Multi-Purpose Operations Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "payment_profile" ? "Payment Inspection Console" : modalMode === "provider_profile" ? "Gateway Control Panel" : "Execute Administrative Override"}
                size={modalMode === "action_confirm" ? "md" : "lg"}
                footer={
                    <>
                        <button onClick={() => {
                            if (modalMode === "action_confirm") {
                                setModalMode(actionConfig?.target === "provider" ? "provider_profile" : "payment_profile");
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
                                Commit Execution
                            </button>
                        )}
                    </>
                }
            >
                {/* 1. Payment Profile View */}
                {modalMode === "payment_profile" && selectedPayment && (
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col md:flex-row items-center justify-between p-4 border border-border bg-foreground/[0.02] rounded-xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -ml-10 -mt-10"></div>

                            <div className="flex items-center gap-4 z-10 w-full md:w-auto">
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center border bg-background border-border text-primary`}>
                                    {getMethodIcon(selectedPayment.method)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                                        {selectedPayment.currency} {selectedPayment.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusColor(selectedPayment.status)}`}>{selectedPayment.status}</span>
                                        <span className="text-xs text-muted-foreground font-mono">{selectedPayment.id}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col text-right z-10 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-border/50">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Execution Gateway</span>
                                <div className="flex items-center gap-2 justify-end">
                                    <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border border-border bg-foreground/5">{selectedPayment.provider}</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                        <ArrowRight className="w-4 h-4" /> Capital Routing
                                    </h3>
                                    <div className="bg-foreground/[0.02] border border-border p-4 rounded-xl flex flex-col gap-4">
                                        <div className="flex justify-between items-center">
                                            <div className="flex flex-col max-w-[40%]">
                                                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Origin (Debited)</span>
                                                <span className="text-sm font-semibold text-foreground truncate">{selectedPayment.sender}</span>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
                                            <div className="flex flex-col text-right max-w-[40%]">
                                                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Destination</span>
                                                <span className="text-sm font-semibold text-foreground truncate">{selectedPayment.receiver}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                        <Terminal className="w-4 h-4" /> Gateway Raw Logs
                                    </h3>
                                    <div className="bg-black/50 border border-[#333] p-4 rounded-xl font-mono text-[10px] text-emerald-400 overflow-x-auto whitespace-pre-wrap max-h-40 overflow-y-auto">
                                        {selectedPayment.gatewayResponse ?
                                            JSON.stringify(JSON.parse(selectedPayment.gatewayResponse), null, 2)
                                            : "> Connection timeout. No payload received."}
                                    </div>
                                </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <ShieldAlert className="w-4 h-4" /> Operational Controls
                                </h3>

                                <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl space-y-3">
                                    {selectedPayment.status !== "completed" && selectedPayment.status !== "refunded" && (
                                        <button onClick={() => handleAction("retry", "Force Sequence Retry", "Pings the payment provider API to re-attempt the collection or payout sequence.", "bg-primary", true, "payment")} className="w-full flex items-center gap-3 p-3 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors border border-primary/20 text-left">
                                            <RefreshCw className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Force Sequence Retry</span>
                                                <span className="text-[9px] font-normal opacity-70">Ping gateway again</span>
                                            </div>
                                        </button>
                                    )}

                                    {selectedPayment.status === "completed" && (
                                        <button onClick={() => handleAction("refund", "Execute Full Refund", "Initiates a chargeback pushing the funds back to the user via the gateway.", "bg-amber-600", true, "payment")} className="w-full flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-bold transition-colors border border-amber-500/20 text-left">
                                            <Undo className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Execute Full Refund</span>
                                                <span className="text-[9px] font-normal opacity-70">Reverse charge</span>
                                            </div>
                                        </button>
                                    )}

                                    {selectedPayment.status !== "failed" && selectedPayment.status !== "completed" && selectedPayment.status !== "refunded" && (
                                        <button onClick={() => handleAction("force_fail", "Halt & Mark as Failed", "Cancels processing and forcefully marks the entry as failed on the ledger.", "bg-rose-600", true, "payment")} className="w-full flex items-center gap-3 p-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/20 text-left">
                                            <XCircle className="w-4 h-4 shrink-0" />
                                            <div className="flex flex-col">
                                                <span>Halt & Mark Failed</span>
                                                <span className="text-[9px] font-normal opacity-70">Deny processing logic</span>
                                            </div>
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. Provider Gateway Profile */}
                {modalMode === "provider_profile" && selectedProvider && (
                    <div className="flex flex-col gap-6">
                        <div className="p-6 bg-foreground/[0.02] border border-border rounded-xl text-center space-y-4 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-border/50">
                                <div
                                    className={`h-full ${selectedProvider.status === 'down' || selectedProvider.status === 'paused' ? 'bg-rose-500' : selectedProvider.status === 'degraded' ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                    style={{ width: `${selectedProvider.uptime}%` }}
                                ></div>
                            </div>
                            <Server className={`w-12 h-12 mx-auto ${selectedProvider.status === 'healthy' ? 'text-emerald-500' : selectedProvider.status === 'degraded' ? 'text-amber-500' : 'text-rose-500'}`} />
                            <div>
                                <h1 className="text-3xl font-bold text-foreground">{selectedProvider.name} Gateway</h1>
                                <p className="text-sm text-muted-foreground mt-1 uppercase tracking-widest font-bold">Latency Ping: {formatDateTime(selectedProvider.lastPing)}</p>
                            </div>
                            <div className="flex justify-center gap-4 pt-2">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Status Switch</span>
                                    <span className={`px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded border ${getStatusColor(selectedProvider.status)}`}>{selectedProvider.status}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Core Reliability</span>
                                    <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground bg-foreground/5 border border-border rounded">{selectedProvider.uptime}% Metric</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl space-y-3">
                            <h3 className="text-sm font-bold text-rose-500 flex items-center gap-2"><Power className="w-4 h-4" /> Failover Configuration</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed">If this provider gateway is experiencing extensive latency or API downtime, you can sever the internal connection immediately to force the capital router to switch to fallback providers.</p>

                            {selectedProvider.status !== "paused" && selectedProvider.status !== "down" ? (
                                <button onClick={() => handleAction("pause_gateway", "Sever Operational Link", `Blocks all outgoing/incoming pings to the ${selectedProvider.name} API.`, "bg-rose-600", true, "provider")} className="px-4 py-2 bg-rose-500 hover:bg-rose-600 border border-rose-400 text-white rounded font-bold text-sm shadow-md transition-colors w-full">
                                    Sever Database Link
                                </button>
                            ) : (
                                <button onClick={() => handleAction("resume_gateway", "Restore API Connection", `Re-establishes API routing capabilities to ${selectedProvider.name}.`, "bg-emerald-600", true, "provider")} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 border border-emerald-400 text-white rounded font-bold text-sm shadow-md transition-colors w-full">
                                    Restore API Connection
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* 3. Confirm Action Content (Shared) */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <AlertTriangle className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            You are requesting to execute a <strong className="text-foreground">{actionConfig.title}</strong> override against <strong className="text-foreground font-mono">{actionConfig.target === 'payment' ? selectedPayment?.id : selectedProvider?.name}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-foreground mb-2 flex items-center gap-2">
                                    Immutable Audit Justification Required
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Enter administrative authorization reasoning. This will be permanently hashed to the audit log..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 resize-none"
                                />
                                {actionReason.length > 0 && actionReason.length < 10 && (
                                    <p className="text-xs text-rose-500 mt-2 font-medium">Minimum 10 characters required for override.</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
