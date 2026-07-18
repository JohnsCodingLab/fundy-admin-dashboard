"use client";

import { useMemo } from "react";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Users, DollarSign, Activity, AlertTriangle, CreditCard, ShieldAlert, Landmark, PhoneOutgoing, ShieldCheck, ArrowUpRight, ArrowDownRight, ActivitySquare } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { mockTransactions, mockAccounts, mockCards, mockLoans, mockSupportTickets, mockBusinesses, mockMerchants } from "@/data/mock-data";
import Link from "next/link";

export default function Dashboard() {
    // Top Level Aggregations
    const totalDeposits = useMemo(() => mockTransactions.filter(t => t.type === "deposit" || t.type === "transfer").reduce((acc, t) => acc + t.amount, 0), []);
    const totalIdentities = mockAccounts.length + mockBusinesses.length + mockMerchants.length;

    // Risk Vectors
    const atRiskCapital = useMemo(() => mockLoans.filter(l => l.status === "defaulted").reduce((acc, l) => acc + l.outstandingBalance, 0), []);
    const lockedCards = mockCards.filter(c => c.status === "blocked" || c.status === "frozen").length;
    const criticalTickets = mockSupportTickets.filter(t => t.priority === "critical" && (t.status === "open" || t.status === "escalated")).length;

    // Operational Queues
    const pendingKYC = mockAccounts.filter(a => a.kycTier === "none").length + mockBusinesses.filter(b => b.kybStatus === "pending" || b.kybStatus === "review").length;
    const pendingIssuance = mockCards.filter(c => c.status === "pending").length;
    const pendingUnderwriting = mockLoans.filter(l => l.status === "pending").length;

    // Pseudo-Revenue Curve
    const baseRevenue = totalDeposits * 0.8;
    const revenueCurve = [
        { month: "Sep", revenue: baseRevenue * 0.4 }, { month: "Oct", revenue: baseRevenue * 0.5 },
        { month: "Nov", revenue: baseRevenue * 0.7 }, { month: "Dec", revenue: baseRevenue * 0.9 },
        { month: "Jan", revenue: baseRevenue * 1.1 }, { month: "Feb", revenue: baseRevenue },
    ];

    const topKPIs = [
        { label: "Gross Platform Volume", value: formatCurrency(totalDeposits), change: "+14.2%", up: true, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { label: "Global Identities", value: totalIdentities.toLocaleString(), change: "+3.4%", up: true, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: "At-Risk Capital", value: formatCurrency(atRiskCapital), change: "-5.1%", up: false, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
        { label: "System Uptime", value: "99.98%", change: "+0.01%", up: true, icon: ActivitySquare, color: "text-primary", bg: "bg-primary/10" },
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Mission Control</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Real-time macro operations and global risk matrices.</p>
                </div>
                <div className="flex gap-2">
                    <Link href="/analytics" className="px-4 py-2 bg-foreground/5 hover:bg-foreground/10 text-xs font-bold text-foreground border border-border rounded-lg transition-colors">Deep Analytics</Link>
                    <Link href="/reports" className="px-4 py-2 bg-primary hover:bg-primary-light text-xs font-bold text-white shadow-md rounded-lg transition-colors">Generate Reports</Link>
                </div>
            </div>

            {/* KPI Tier 1 */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {topKPIs.map((k, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border rounded-xl p-5 relative overflow-hidden group hover:border-foreground/20 transition-all cursor-default">
                        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none transition-opacity opacity-40 group-hover:opacity-60 ${k.bg}`}></div>
                        <div className="flex items-center justify-between mb-4 z-10">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${k.bg} ${k.color.replace("text", "border")}/20`}><k.icon className={`w-4 h-4 ${k.color}`} /></div>
                            <div className={`flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded border ${k.up ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" : "text-rose-500 bg-rose-500/10 border-rose-500/20"}`}>
                                {k.up ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                                {k.change}
                            </div>
                        </div>
                        <div className="z-10 relative">
                            <p className="text-2xl font-bold tracking-tight text-foreground truncate">{k.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">{k.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tier 2: Operational Queues & Macro Chart */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 border border-border bg-foreground/[0.02] rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6 border-b border-border pb-3">
                        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Network Throughput (Gross Volume)</h3>
                        <Activity className="w-4 h-4 text-muted-foreground/50" />
                    </div>
                    <div className="h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueCurve}>
                                <defs>
                                    <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₦${(v / 1000000).toFixed(1)}M`} dx={-10} />
                                <Tooltip contentStyle={{ backgroundColor: "#1e1b24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", color: "#fff" }} formatter={(v) => formatCurrency(v as number)} itemStyle={{ color: "#fff" }} />
                                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fill="url(#volGrad)" name="Recorded Engine Volume" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="p-5 border border-amber-500/20 bg-amber-500/5 rounded-xl flex items-center justify-between group hover:bg-amber-500/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20"><ShieldCheck className="w-5 h-5 text-amber-500" /></div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-amber-500">{pendingKYC}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500/80 mt-0.5">Pending Identity KYC/KYB</span>
                            </div>
                        </div>
                        <Link href="/kyc" className="px-3 py-1.5 text-[10px] font-bold uppercase rounded bg-background border border-amber-500/20 text-amber-500 hover:bg-amber-500 hover:text-white transition-colors">Review</Link>
                    </div>

                    <div className="p-5 border border-blue-500/20 bg-blue-500/5 rounded-xl flex items-center justify-between group hover:bg-blue-500/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20"><CreditCard className="w-5 h-5 text-blue-500" /></div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-blue-500">{pendingIssuance}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500/80 mt-0.5">Pending Card Dispatch</span>
                            </div>
                        </div>
                        <Link href="/cards/physical" className="px-3 py-1.5 text-[10px] font-bold uppercase rounded bg-background border border-blue-500/20 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors">Dispatch</Link>
                    </div>

                    <div className="p-5 border border-primary/20 bg-primary/5 rounded-xl flex items-center justify-between group hover:bg-primary/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20"><Landmark className="w-5 h-5 text-primary" /></div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-primary">{pendingUnderwriting}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-primary/80 mt-0.5">Pending Underwriting Limits</span>
                            </div>
                        </div>
                        <Link href="/loans/applications" className="px-3 py-1.5 text-[10px] font-bold uppercase rounded bg-background border border-primary/20 text-primary hover:bg-primary hover:text-white transition-colors">Underwrite</Link>
                    </div>

                    <div className="p-5 border border-rose-500/20 bg-rose-500/5 rounded-xl flex items-center justify-between group hover:bg-rose-500/10 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20"><PhoneOutgoing className="w-5 h-5 text-rose-500" /></div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-rose-500">{criticalTickets}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500/80 mt-0.5">Critical Priority Tickets</span>
                            </div>
                        </div>
                        <Link href="/support" className="px-3 py-1.5 text-[10px] font-bold uppercase rounded bg-background border border-rose-500/20 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors">Intercept</Link>
                    </div>
                </div>
            </div>

            {/* Tier 3: Ledger Traces + Fraud Blocks */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border border-border bg-foreground/[0.02] rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">Live Ledger Traces</h3>
                        <Link href="/transactions" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest">View Master Ledger</Link>
                    </div>
                    <div className="space-y-3">
                        {mockTransactions.slice(0, 5).map(t => (
                            <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-bold text-foreground">{t.reference}</span>
                                    <span className="text-[10px] font-mono text-muted-foreground">{t.sender || 'SYS'}</span>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={`text-sm font-bold ${t.type === 'deposit' ? 'text-emerald-500' : t.type === 'withdrawal' ? 'text-rose-500' : 'text-blue-500'}`}>{t.type === 'withdrawal' ? '-' : '+'}₦{t.amount.toLocaleString()}</span>
                                    <span className="text-[9px] uppercase font-bold tracking-wider text-muted-foreground">{t.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border border-border bg-foreground/[0.02] rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2 text-rose-500"><ShieldAlert className="w-4 h-4" /> Security & Hostile Intercepts</h3>
                        <Link href="/cards/fraud-limits" className="text-[10px] font-bold text-rose-500 hover:underline uppercase tracking-widest">Open Analyzer</Link>
                    </div>
                    <div className="space-y-3">
                        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 flex items-start gap-3">
                            <ShieldAlert className="w-5 h-5 text-rose-500 mt-0.5" />
                            <div className="flex flex-col gap-1 w-full">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">Hostile Card Intercepts</span>
                                    <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">{lockedCards} Blocks</span>
                                </div>
                                <span className="text-[11px] text-rose-500/80 mt-1 leading-relaxed">The system has isolated and frozen cards due to administrative holds or high-velocity spending thresholds exceeding 80% boundaries.</span>
                            </div>
                        </div>

                        <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 flex items-start gap-3 mt-3">
                            <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                            <div className="flex flex-col gap-1 w-full">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">Defaulted Capital Risk</span>
                                    <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 relative">{formatCurrency(atRiskCapital)} NPA</span>
                                </div>
                                <span className="text-[11px] text-amber-500/80 mt-1 leading-relaxed">Tracking aggregated defaulted lines in the active portfolio. Engage the Restructure & Write-off operational queues to absorb macro losses.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
