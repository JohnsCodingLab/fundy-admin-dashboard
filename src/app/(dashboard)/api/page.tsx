"use client";

import { Plug, Key, Clock, CheckCircle, AlertTriangle, Copy, Eye, EyeOff, RefreshCw, Search, Plus, BarChart3 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const apiKeys = [
    { id: "KEY-001", name: "Production API Key", key: "pk_live_*****XjT8", environment: "production", status: "active", lastUsed: "2025-02-13T10:30:00", calls24h: 45231, rateLimit: 10000 },
    { id: "KEY-002", name: "Staging API Key", key: "pk_test_*****Mn9k", environment: "staging", status: "active", lastUsed: "2025-02-13T09:15:00", calls24h: 1234, rateLimit: 5000 },
    { id: "KEY-003", name: "Webhook Signing Key", key: "whsec_*****Lp5w", environment: "production", status: "active", lastUsed: "2025-02-13T10:29:00", calls24h: 8910, rateLimit: 50000 },
    { id: "KEY-004", name: "Partner API Key (Deprecated)", key: "pk_live_*****Qr2j", environment: "production", status: "revoked", lastUsed: "2025-01-15T16:00:00", calls24h: 0, rateLimit: 0 },
];

const apiUsage = [
    { hour: "00:00", calls: 1200 }, { hour: "04:00", calls: 800 }, { hour: "08:00", calls: 3400 },
    { hour: "12:00", calls: 5600 }, { hour: "16:00", calls: 4800 }, { hour: "20:00", calls: 2100 },
];

const endpoints = [
    { path: "/api/v1/transactions", method: "GET", calls24h: 12500, avgLatency: "45ms", errorRate: "0.1%" },
    { path: "/api/v1/payments", method: "POST", calls24h: 8900, avgLatency: "120ms", errorRate: "0.3%" },
    { path: "/api/v1/customers", method: "GET", calls24h: 6700, avgLatency: "32ms", errorRate: "0.05%" },
    { path: "/api/v1/webhooks", method: "POST", calls24h: 4500, avgLatency: "85ms", errorRate: "0.8%" },
    { path: "/api/v1/fx/rates", method: "GET", calls24h: 3200, avgLatency: "15ms", errorRate: "0%" },
];

export default function ApiPage() {
    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">API Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">API keys, rate limiting, usage analytics, and endpoint monitoring</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium transition-colors">
                    <Plus className="w-4 h-4" /> Generate Key
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Calls (24h)", value: "45,231" },
                    { label: "Active API Keys", value: "3" },
                    { label: "Avg Latency", value: "42ms" },
                    { label: "Error Rate", value: "0.2%" },
                ].map((s) => (
                    <div key={s.label} className="glass rounded-xl p-4">
                        <p className="text-lg font-bold text-foreground">{s.value}</p>
                        <p className="text-[11px] text-[#6b5f75]">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">API Calls (24h)</h3>
                <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={apiUsage}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                            <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                            <Bar dataKey="calls" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={32} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">API Keys</h3>
                </div>
                <div className="divide-y divide-white/[0.02]">
                    {apiKeys.map((k) => (
                        <div key={k.id} className="px-4 py-3 flex items-center justify-between hover:bg-foreground/[0.02] transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${k.status === "active" ? "bg-emerald-500/10" : "bg-slate-500/10"}`}>
                                    <Key className={`w-4 h-4 ${k.status === "active" ? "text-emerald-400" : "text-[#6b5f75]"}`} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-foreground/85">{k.name}</p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <code className="text-[10px] text-[#6b5f75] bg-foreground/5 px-1.5 py-0.5 rounded">{k.key}</code>
                                        <button className="hover:text-foreground/80 text-[#4a3f55]"><Copy className="w-3 h-3" /></button>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="text-xs text-[#6b5f75]">Calls (24h)</p>
                                    <p className="text-xs font-medium text-foreground/80">{k.calls24h.toLocaleString()}</p>
                                </div>
                                <span className={`px-2 py-0.5 text-[10px] rounded-full ${k.environment === "production" ? "bg-rose-500/10 text-rose-400" : "bg-amber-500/10 text-amber-400"
                                    }`}>{k.environment}</span>
                                <span className={`px-2 py-0.5 text-[10px] rounded-full ${k.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-[#6b5f75]"
                                    }`}>{k.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">Top Endpoints</h3>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Endpoint</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Method</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Calls (24h)</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Avg Latency</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Error Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        {endpoints.map((e) => (
                            <tr key={e.path} className="border-b border-border] table-row-hover">
                                <td className="px-4 py-3"><code className="text-xs text-primary">{e.path}</code></td>
                                <td className="px-4 py-3"><span className={`text-[10px] font-medium px-2 py-0.5 rounded ${e.method === "GET" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>{e.method}</span></td>
                                <td className="px-4 py-3 text-sm text-foreground/80">{e.calls24h.toLocaleString()}</td>
                                <td className="px-4 py-3 text-xs text-[#9b8fa0]">{e.avgLatency}</td>
                                <td className="px-4 py-3"><span className={`text-xs ${parseFloat(e.errorRate) > 0.5 ? "text-amber-400" : "text-emerald-400"}`}>{e.errorRate}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
