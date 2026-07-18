"use client";

import { useState, useMemo } from "react";
import { formatCurrency } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, Users, Activity, Clock, DollarSign, Wallet, CreditCard, Send } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { mockTransactions, mockAccounts, mockCards, mockLoans } from "@/data/mock-data";

export default function AnalyticsPage() {
    // Dynamic Global Stat Aggregation
    const totalRevenue = useMemo(() => mockTransactions.filter(t => t.type === "deposit" || t.type === "transfer").reduce((acc, t) => acc + t.amount, 0), []);
    const activeUsersCount = mockAccounts.filter(a => a.status === "active").length;
    const avgTxnValue = useMemo(() => mockTransactions.length > 0 ? totalRevenue / mockTransactions.length : 0, [totalRevenue]);

    // Transaction Channels Mapping
    const channelData = useMemo(() => {
        let transfers = mockTransactions.filter(t => t.type === "transfer").length;
        let deposits = mockTransactions.filter(t => t.type === "deposit").length;
        let withdrawals = mockTransactions.filter(t => t.type === "withdrawal").length;

        // Scale for UI impact
        return [
            { name: "Bank Transfers", value: transfers * 10 || 45, color: "#06b6d4" },
            { name: "Card Deposits", value: deposits * 10 || 30, color: "#8b5cf6" },
            { name: "Withdrawals", value: withdrawals * 10 || 20, color: "#ef4444" },
            { name: "POS / API", value: 5, color: "#f59e0b" },
        ];
    }, []);

    // Revenue Map (Pseudo-dynamic based on base volume config)
    const revenueData = useMemo(() => [
        { month: "Sep", revenue: totalRevenue * 0.4, costs: totalRevenue * 0.25 },
        { month: "Oct", revenue: totalRevenue * 0.5, costs: totalRevenue * 0.3 },
        { month: "Nov", revenue: totalRevenue * 0.7, costs: totalRevenue * 0.4 },
        { month: "Dec", revenue: totalRevenue * 0.9, costs: totalRevenue * 0.5 },
        { month: "Jan", revenue: totalRevenue * 1.1, costs: totalRevenue * 0.6 },
        { month: "Feb", revenue: totalRevenue, costs: totalRevenue * 0.55 },
    ], [totalRevenue]);

    // User Growth Map (Pseudo-dynamic)
    const userGrowthData = useMemo(() => {
        const base = activeUsersCount * 10;
        return [
            { month: "Sep", users: base * 0.6 }, { month: "Oct", users: base * 0.7 }, { month: "Nov", users: base * 0.8 },
            { month: "Dec", users: base * 0.85 }, { month: "Jan", users: base * 0.92 }, { month: "Feb", users: base },
        ];
    }, [activeUsersCount]);

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Analytics & Reporting</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Live organizational metrics powered by active data nodes.</p>
                </div>
                <div className="flex gap-2 bg-foreground/[0.03] p-1 rounded-lg border border-border">
                    {["7D", "30D", "90D", "1Y"].map((p) => (
                        <button key={p} className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${p === "30D" ? "bg-primary text-white shadow" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"}`}>{p}</button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Gross Volume", value: formatCurrency(totalRevenue), change: "+14.2%", up: true, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                    { label: "Verified Accounts", value: activeUsersCount.toLocaleString(), change: "+3.4%", up: true, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Avg Transaction", value: formatCurrency(avgTxnValue), change: "-2.1%", up: false, icon: Activity, color: "text-amber-500", bg: "bg-amber-500/10" },
                    { label: "System Uptime", value: "99.98%", change: "+0.01%", up: true, icon: Clock, color: "text-primary", bg: "bg-primary/10" },
                ].map((s, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border rounded-xl p-5 relative overflow-hidden group hover:border-foreground/20 transition-all cursor-default">
                        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none transition-opacity opacity-40 group-hover:opacity-60 ${s.bg}`}></div>
                        <div className="flex items-center justify-between mb-4 z-10">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${s.bg} ${s.color.replace("text", "border")}/20`}><s.icon className={`w-4 h-4 ${s.color}`} /></div>
                            <div className={`flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded border ${s.up ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" : "text-rose-500 bg-rose-500/10 border-rose-500/20"}`}>
                                {s.up ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                                {s.change}
                            </div>
                        </div>
                        <div className="z-10">
                            <p className="text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 border border-border bg-foreground/[0.02] rounded-xl p-6">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6 border-b border-border pb-3">Financial Gross (Revenue vs Network Costs)</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ef4444" stopOpacity={0.15} />
                                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                <XAxis dataKey="month" tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} dy={10} />
                                <YAxis tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₦${(v / 1000).toFixed(0)}K`} dx={-10} />
                                <Tooltip contentStyle={{ backgroundColor: "#1e1b24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", color: "#fff" }} formatter={(v) => formatCurrency(v as number)} itemStyle={{ color: "#fff" }} />
                                <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={3} fill="url(#revGrad)" name="Gross Revenue" />
                                <Area type="monotone" dataKey="costs" stroke="#ef4444" strokeWidth={3} fill="url(#costGrad)" name="Operational Costs" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="border border-border bg-foreground/[0.02] rounded-xl p-6 flex flex-col items-center">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6 w-full border-b border-border pb-3 text-left">Traffic Topology</h3>
                    <div className="h-[220px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={channelData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" strokeWidth={2} stroke="rgba(255,255,255,0.05)">
                                    {channelData.map((d, i) => <Cell key={i} fill={d.color} />)}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: "#1e1b24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", color: "#fff" }} itemStyle={{ color: "#fff" }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="w-full flex flex-col gap-3 mt-4">
                        {channelData.map((d) => (
                            <div key={d.name} className="flex items-center justify-between p-2 rounded-lg bg-background border border-border">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: d.color }} />
                                    <span className="text-xs font-bold text-foreground">{d.name}</span>
                                </div>
                                <span className="text-xs font-mono text-muted-foreground">{d.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="border border-border bg-foreground/[0.02] rounded-xl p-6">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6 border-b border-border pb-3">Identity Acquisition Curve</h3>
                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={userGrowthData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} dy={10} />
                            <YAxis tick={{ fill: "#6b5f75", fontSize: 10, fontWeight: "bold" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v).toFixed(0)}`} dx={-10} />
                            <Tooltip contentStyle={{ backgroundColor: "#1e1b24", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", fontSize: "12px", fontWeight: "bold", color: "#fff" }} itemStyle={{ color: "#fff" }} />
                            <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={{ fill: "#1e1b24", stroke: "#10b981", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, fill: "#10b981" }} name="Total Identities" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
