"use client";

import { useState } from "react";
import { mockFxRates, mockLiquidityPools } from "@/data/mock-data";
import { Globe, TrendingUp, TrendingDown, RefreshCw, Settings, ArrowRight, ArrowRightLeft, ShieldAlert } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type FxRateType = typeof mockFxRates[0];

const corridorData = [
    { time: "00:00", rate: 1575.20 }, { time: "04:00", rate: 1578.50 }, { time: "08:00", rate: 1580.00 },
    { time: "12:00", rate: 1582.30 }, { time: "16:00", rate: 1579.80 }, { time: "20:00", rate: 1580.50 },
];

export default function FxPage() {
    const [rates, setRates] = useState<FxRateType[]>(mockFxRates);
    const [selectedRate, setSelectedRate] = useState<FxRateType | null>(null);
    const [isRefreshing, setIsRefreshing] = useState(false);

    // Spread Editor State
    const [newSpread, setNewSpread] = useState("");

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1500);
    };

    const applySpread = () => {
        if (selectedRate && newSpread) {
            const spreadValue = parseFloat(newSpread);
            const baseRate = selectedRate.rate;
            const updatedRate = baseRate + (baseRate * (spreadValue / 100));

            setRates(rates.map(r => r.id === selectedRate.id ? {
                ...r,
                spread: spreadValue,
                effectiveRate: updatedRate,
                lastUpdated: new Date().toISOString()
            } : r));
            setSelectedRate(null);
            setNewSpread("");
        }
    };

    const columns: ColumnDef<FxRateType>[] = [
        {
            key: "pair",
            header: "Currency Vector",
            className: "w-[25%]",
            render: (fx) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-foreground/5 border border-border flex items-center justify-center">
                        <ArrowRightLeft className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                            <span>{fx.baseCurrency}</span>
                            <ArrowRight className="w-3 h-3 text-muted-foreground" />
                            <span>{fx.quoteCurrency}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground font-mono">{fx.id}</span>
                    </div>
                </div>
            )
        },
        {
            key: "rate",
            header: "Market Open",
            render: (fx) => <span className="text-sm font-bold text-foreground/80">{fx.rate.toFixed(4)}</span>
        },
        {
            key: "spread",
            header: "Appended Spread",
            render: (fx) => (
                <span className="text-[10px] uppercase font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                    {fx.spread.toFixed(2)}%
                </span>
            )
        },
        {
            key: "effectiveRate",
            header: "Active Ledger Rate",
            sortable: true,
            render: (fx) => (
                <span className="text-sm font-bold text-emerald-500">
                    {fx.effectiveRate.toFixed(4)}
                </span>
            )
        },
        {
            key: "lastUpdated",
            header: "Sync Timestamp",
            sortable: true,
            render: (fx) => <span className="text-xs font-mono font-bold text-muted-foreground">{new Date(fx.lastUpdated).toLocaleTimeString()}</span>
        },
        {
            key: "actions",
            header: "Treasury Intervention",
            render: (fx) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => setSelectedRate(fx)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm"
                    >
                        <Settings className="w-3.5 h-3.5 text-amber-500" /> Edit Spread
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Globe className="w-6 h-6 text-emerald-500" /> Treasury & FX Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Global liquidity matrices, exchange rate corridors, and operational spread controls.</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/[0.03] hover:bg-foreground/10 border border-border text-sm font-bold text-foreground/80 transition-colors shadow-sm">
                        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-primary' : ''}`} /> Sync Markets
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md">
                        <Settings className="w-4 h-4" /> Global Spread Config
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 border border-border bg-foreground/[0.02] rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                        <div>
                            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">USD/NGN Corridors</h3>
                            <p className="text-[10px] text-muted-foreground mt-0.5">24-hour pricing movement on the primary African wedge</p>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px] font-bold tracking-wider">
                            <TrendingUp className="w-3 h-3" />
                            <span>₦1,580.50</span>
                        </div>
                    </div>
                    <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={corridorData}>
                                <defs>
                                    <linearGradient id="fxGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="time" tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} domain={["dataMin - 5", "dataMax + 5"]} dx={-10} />
                                <Tooltip contentStyle={{ backgroundColor: "#1e1b24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px", color: "#fff", fontWeight: "bold" }} itemStyle={{ color: "#fff" }} />
                                <Area type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} fill="url(#fxGradient)" name="Market Rate" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="border border-border bg-foreground/[0.02] rounded-xl p-6 flex flex-col">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 border-b border-border pb-3">Treasury Liquidity Pools</h3>
                    <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                        {mockLiquidityPools.map((c) => (
                            <div key={c.id} className="flex flex-col gap-2 p-3 rounded-lg bg-background border border-border hover:border-foreground/20 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl leading-none">{c.flag}</span>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-foreground">{c.currency} Pool</span>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded border ${c.status === "healthy" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                        c.status === "warning" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                        }`}>{c.status}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-mono text-muted-foreground">{c.provider}</span>
                                    <span className="text-sm font-bold text-foreground">
                                        {c.currency === 'USD' ? '$' : c.currency === 'NGN' ? '₦' : c.currency === 'GBP' ? '£' : c.currency === 'EUR' ? '€' : '₵'}
                                        {(c.balance / 1000000).toFixed(1)}M
                                    </span>
                                </div>
                                {(c.status === "warning" || c.status === "low" || c.status === "critical") && (
                                    <button className="w-full mt-2 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded border border-rose-500/20 transition-colors flex items-center justify-center gap-1.5">
                                        <ShieldAlert className="w-3 h-3" /> Replenish {c.currency} Liquidity
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="space-y-4 pt-6 mt-6 border-t border-border/50">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">Cross-Border Execution Corridors</h3>
                <DataTable
                    data={rates}
                    columns={columns}
                    searchable={true}
                    searchKey="baseCurrency"
                    searchPlaceholder="Search market pairings (e.g. USD, EUR)..."
                    itemsPerPage={10}
                />
            </div>

            <Modal
                isOpen={selectedRate !== null}
                onClose={() => { setSelectedRate(null); setNewSpread(""); }}
                title="Spread Management Terminal"
                size="md"
                footer={
                    <>
                        <button onClick={() => { setSelectedRate(null); setNewSpread(""); }} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Cancel
                        </button>
                        <button
                            onClick={applySpread}
                            disabled={!newSpread || isNaN(parseFloat(newSpread))}
                            className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${newSpread && !isNaN(parseFloat(newSpread)) ? "bg-amber-500 hover:bg-amber-600" : "bg-slate-500 opacity-50 cursor-not-allowed"}`}
                        >
                            Commit Spread Shift
                        </button>
                    </>
                }
            >
                {selectedRate && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-8 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none bg-emerald-500/10"></div>
                            <div className="flex items-center gap-4 z-10 mb-4">
                                <span className="text-2xl font-bold bg-background px-4 py-2 border border-border rounded-xl shadow-sm">{selectedRate.baseCurrency}</span>
                                <ArrowRight className="w-6 h-6 text-muted-foreground" />
                                <span className="text-2xl font-bold bg-background px-4 py-2 border border-border rounded-xl shadow-sm">{selectedRate.quoteCurrency}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2 z-10 font-mono tracking-widest">{selectedRate.id}</p>
                            <span className="mt-4 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-widest z-10">
                                Open Market Rate: {selectedRate.rate.toFixed(4)}
                            </span>
                        </div>

                        <div className="p-4 border border-amber-500/30 bg-amber-500/10 rounded-xl">
                            <label className="block text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">Adjusted Arbitrage Spread (%)</label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    step="0.01"
                                    value={newSpread}
                                    onChange={(e) => setNewSpread(e.target.value)}
                                    placeholder={selectedRate.spread.toString()}
                                    className="flex-1 bg-background border border-amber-500/30 rounded-lg p-3 text-sm text-foreground outline-none focus:border-amber-500"
                                />
                                <div className="text-sm font-bold text-foreground whitespace-nowrap px-4 py-3 bg-foreground/5 rounded-lg border border-border">
                                    New Rate: {newSpread && !isNaN(parseFloat(newSpread)) ?
                                        (selectedRate.rate + (selectedRate.rate * (parseFloat(newSpread) / 100))).toFixed(4) :
                                        selectedRate.effectiveRate.toFixed(4)}
                                </div>
                            </div>
                            <p className="text-[10px] text-amber-500/80 mt-3 leading-relaxed">
                                Warning: Adjusting global operational spreads immediately impacts all customer-facing applications and ongoing API volume transactions. Ensure liquidity threshold margins before expanding beyond 5%.
                            </p>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
