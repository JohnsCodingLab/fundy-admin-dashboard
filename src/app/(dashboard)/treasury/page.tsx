"use client";

import { useState } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Vault, TrendingUp, ArrowUpRight, ArrowDownRight, AlertTriangle, Building, RefreshCw, Activity, CheckCircle, ArrowRightLeft, DollarSign, WalletCards, Briefcase, Eye, Save } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { mockTreasuryAccounts } from "@/data/mock-data";

const liquidityData = [
    { day: "Mon", inflow: 12500000, outflow: 10200000 },
    { day: "Tue", inflow: 14200000, outflow: 11800000 },
    { day: "Wed", inflow: 13100000, outflow: 12500000 },
    { day: "Thu", inflow: 15000000, outflow: 13200000 },
    { day: "Fri", inflow: 16800000, outflow: 14500000 },
    { day: "Sat", inflow: 10500000, outflow: 8900000 },
    { day: "Sun", inflow: 8800000, outflow: 7200000 },
];

export default function TreasuryPage() {
    const [accounts, setAccounts] = useState(mockTreasuryAccounts);
    
    // Sweep Modal State
    const [isSweepModalOpen, setIsSweepModalOpen] = useState(false);
    const [sweepSourceId, setSweepSourceId] = useState<string>("");
    const [sweepTargetId, setSweepTargetId] = useState<string>("");
    const [sweepAmount, setSweepAmount] = useState<string>("");

    const totalNgnLiquidity = accounts.filter(a => a.currency === "NGN").reduce((s, a) => s + a.balance, 0);
    const totalUsdLiquidity = accounts.filter(a => a.currency === "USD").reduce((s, a) => s + a.balance, 0);

    const handleExecuteSweep = () => {
        if (!sweepSourceId || !sweepTargetId || !sweepAmount || isNaN(parseFloat(sweepAmount))) return;
        
        const amount = parseFloat(sweepAmount);
        if (amount <= 0) return;

        const updated = accounts.map(acc => {
            if (acc.id === sweepSourceId) {
                return { ...acc, balance: acc.balance - amount, lastSweptAt: new Date().toISOString() };
            }
            if (acc.id === sweepTargetId) {
                return { ...acc, balance: acc.balance + amount };
            }
            return acc;
        });

        alert(`Successfully initiated manual treasury sweep of ${amount} from ${sweepSourceId} to ${sweepTargetId}.`);
        setAccounts(updated);
        setIsSweepModalOpen(false);
        setSweepAmount("");
        setSweepSourceId("");
        setSweepTargetId("");
    };

    const getUsageColor = (usage: string) => {
        switch (usage) {
            case "Operations": return "text-purple-500 border-purple-500/20 bg-purple-500/10";
            case "Customer Custody": return "text-emerald-500 border-emerald-500/20 bg-emerald-500/10";
            case "Settlement": return "text-sky-500 border-sky-500/20 bg-sky-500/10";
            case "Yield Bearing": return "text-amber-500 border-amber-500/20 bg-amber-500/10";
            case "Reserve": return "text-rose-500 border-rose-500/20 bg-rose-500/10";
            default: return "text-muted-foreground border-border bg-foreground/5";
        }
    };

    const columns: ColumnDef<typeof mockTreasuryAccounts[0]>[] = [
        {
            key: "account",
            header: "Treasury Node Identifier",
            className: "w-[30%]",
            render: (a) => (
                <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-foreground/5 border border-border flex items-center justify-center shrink-0">
                        <Building className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-foreground">{a.entityBank}</span>
                        <span className="text-[11px] text-muted-foreground">{a.accountName} <span className="text-foreground/50 mx-1">•</span> {a.accountNumber}</span>
                    </div>
                </div>
            )
        },
        {
            key: "usage",
            header: "Classification",
            render: (a) => (
                <div className="flex flex-col items-start gap-1">
                    <span className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase tracking-wider ${getUsageColor(a.usageCategory)}`}>
                        {a.usageCategory}
                    </span>
                    {a.yieldRate && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                            <TrendingUp className="w-3 h-3" /> {a.yieldRate}% APY
                        </span>
                    )}
                </div>
            )
        },
        {
            key: "balance",
            header: "Net Liquidity",
            sortable: true,
            render: (a) => (
                <div className="flex flex-col items-start gap-0.5">
                    <span className="text-sm font-black text-foreground">{formatCurrency(a.balance, a.currency)}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{a.currency} / {a.status}</span>
                </div>
            )
        },
        {
            key: "lastActivity",
            header: "Reconciliation",
            render: (a) => (
                <div className="flex flex-col items-start gap-0.5">
                    <span className="text-xs text-foreground/80 font-medium">{formatDate(a.lastSweptAt)}</span>
                    <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Synchronized</span>
                </div>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (a) => (
                <div className="flex items-center justify-end gap-2">
                    <button 
                        onClick={() => {
                            setSweepSourceId(a.id);
                            setIsSweepModalOpen(true);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm"
                    >
                        <ArrowRightLeft className="w-3.5 h-3.5 text-primary" /> Sweep Target
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Vault className="w-6 h-6 text-primary" /> Global Treasury & Liquidity</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage macro corporate cash positions, Nostro pools, and orchestration sweeps.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setIsSweepModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light transition-all text-xs font-bold uppercase tracking-wider text-white shadow-md"
                    >
                        <ArrowRightLeft className="w-4 h-4" /> Execute Internal Sweep
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-foreground/[0.03] border border-border text-sm text-foreground/80 hover:bg-foreground/5 transition-colors">
                        <RefreshCw className="w-4 h-4" /> Refresh Navs
                    </button>
                </div>
            </div>

            {/* Top Level KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card glass bg-emerald-500/5 rounded-xl p-5 border border-emerald-500/20 relative overflow-hidden">
                    <p className="text-2xl font-bold tracking-tight text-emerald-500 z-10 relative">{formatCurrency(totalNgnLiquidity, 'NGN')}</p>
                    <p className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-wider mt-1 border-t border-emerald-500/20 pt-2 z-10 relative">Total NGN Solvency</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-foreground">{formatCurrency(totalUsdLiquidity, 'USD')}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Total USD Offshore Cache</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-foreground">{accounts.filter(a => a.yieldRate).length}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Active Yield Placements</p>
                </div>

                <div className="stat-card glass bg-rose-500/5 rounded-xl p-5 border border-rose-500/20 relative overflow-hidden">
                    <p className="text-2xl font-bold tracking-tight text-rose-500 z-10 relative">{formatCurrency(18500000, 'NGN')}</p>
                    <p className="text-[10px] font-bold text-rose-500/80 uppercase tracking-wider mt-1 border-t border-rose-500/20 pt-2 z-10 relative">Unsettled Clearing Exposure</p>
                </div>
            </div>

            {/* Dashboard Visuals */}
            <div className="glass rounded-xl p-5 border border-border">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> Daily Global Cash Velocity (Net In/Out)</h3>
                    <select className="bg-background border border-border rounded text-xs px-2 py-1 text-muted-foreground outline-none">
                        <option>Current Week</option>
                        <option>Last 30 Days</option>
                    </select>
                </div>
                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={liquidityData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                            <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} dy={10} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000000).toFixed(0)}M`} dx={-10} />
                            <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)" }} />
                            <Bar dataKey="inflow" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} name="Total Remitted Inflow" />
                            <Bar dataKey="outflow" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} name="Operational Displaced Outflow" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Liquidity Accounts Matrix */}
            <div className="border border-border bg-foreground/[0.02] rounded-xl overflow-hidden mt-6 shadow-sm">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-foreground">Treasury & Settlement Accounts</h3>
                        <p className="text-[11px] text-muted-foreground mt-0.5">Live reporting across all custodian nodes.</p>
                    </div>
                </div>
                <div className="p-4">
                    <DataTable
                        data={accounts}
                        columns={columns}
                        searchable={true}
                        searchKey="entityBank"
                        searchPlaceholder="Query by financial entity, pool identifier, or usage..."
                        itemsPerPage={10}
                    />
                </div>
            </div>

            {/* SWEEP ORCHESTRATION MODAL */}
            <Modal
                isOpen={isSweepModalOpen}
                onClose={() => setIsSweepModalOpen(false)}
                title="Internal Liquidity Sweep"
                size="md"
                footer={
                    <>
                        <button onClick={() => setIsSweepModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                        <button onClick={handleExecuteSweep} disabled={!sweepSourceId || !sweepTargetId || !sweepAmount} className="px-5 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all shadow-md flex items-center gap-2">
                            <ArrowRightLeft className="w-4 h-4" /> Trigger Transfer Engine
                        </button>
                    </>
                }
            >
                <div className="space-y-5">
                    <div className="p-4 border border-rose-500/20 bg-rose-500/5 rounded-xl flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-rose-500">Live Solvency Warning</span>
                            <span className="text-[11px] text-foreground/80 mt-1 leading-relaxed">
                                You are about to instantiate a core treasury macro sweep. This explicitly modifies native operating capacities and instantly affects sub-account settlements.
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 relative">
                        {/* Source Select */}
                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Source Account (Debit)</label>
                            <select 
                                value={sweepSourceId}
                                onChange={(e) => setSweepSourceId(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-3 py-3 text-sm text-foreground outline-none focus:border-rose-500 transition-colors shadow-sm"
                            >
                                <option value="">Select originator node...</option>
                                {accounts.map(a => (
                                    <option key={`src-${a.id}`} value={a.id}>{a.entityBank} - {a.accountName} ({a.currency}) - {formatCurrency(a.balance, a.currency)} Balance</option>
                                ))}
                            </select>
                        </div>

                        {/* Arrow Separator */}
                        <div className="flex justify-center -my-1 relative z-10">
                            <div className="bg-background border border-border rounded-full p-2 shadow-sm text-muted-foreground">
                                <ArrowDownRight className="w-4 h-4" />
                            </div>
                        </div>

                        {/* Target Select */}
                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Destination Account (Credit)</label>
                            <select 
                                value={sweepTargetId}
                                onChange={(e) => setSweepTargetId(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-3 py-3 text-sm text-foreground outline-none focus:border-emerald-500 transition-colors shadow-sm"
                            >
                                <option value="">Select receiver node...</option>
                                {accounts.filter(a => a.id !== sweepSourceId).map(a => (
                                    <option key={`tgt-${a.id}`} value={a.id}>{a.entityBank} - {a.accountName} ({a.currency})</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="border border-border rounded-xl p-4 bg-background shadow-inner">
                        <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-2">Sweep Value Magnitude</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-muted-foreground sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                value={sweepAmount}
                                onChange={(e) => setSweepAmount(e.target.value)}
                                className="w-full bg-transparent border border-border rounded-lg pl-8 pr-3 py-3 text-lg font-mono font-bold text-foreground outline-none focus:border-primary transition-colors"
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
