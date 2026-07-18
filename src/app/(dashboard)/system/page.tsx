"use client";

import { mockSystemHealth } from "@/data/mock-data";
import { Server, Activity, HardDrive, Cpu, MemoryStick, Wifi, AlertTriangle, CheckCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const cpuHistory = [
    { time: "00:00", value: 42 }, { time: "04:00", value: 38 }, { time: "08:00", value: 55 },
    { time: "12:00", value: 72 }, { time: "16:00", value: 68 }, { time: "20:00", value: 45 }, { time: "Now", value: 52 },
];

const services = [
    { name: "API Gateway", status: "healthy", uptime: "99.99%", latency: "12ms", region: "US-East" },
    { name: "Auth Service", status: "healthy", uptime: "99.97%", latency: "8ms", region: "US-East" },
    { name: "Payment Engine", status: "healthy", uptime: "99.95%", latency: "45ms", region: "Global" },
    { name: "Notification Service", status: "degraded", uptime: "98.50%", latency: "120ms", region: "EU-West" },
    { name: "Fraud Engine", status: "healthy", uptime: "99.98%", latency: "23ms", region: "US-East" },
    { name: "Ledger Service", status: "healthy", uptime: "99.99%", latency: "15ms", region: "US-East" },
    { name: "Search Index", status: "healthy", uptime: "99.90%", latency: "35ms", region: "Global" },
    { name: "Cache Layer (Redis)", status: "healthy", uptime: "99.99%", latency: "2ms", region: "Multi-AZ" },
];

export default function SystemHealthPage() {
    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">System Health & Monitoring</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Infrastructure, service health, and performance metrics</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs text-emerald-400">All Systems Operational</span>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {mockSystemHealth.map((h) => (
                    <div key={h.label} className="glass rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                            <h4 className="text-[11px] text-[#6b5f75]">{h.label}</h4>
                            <span className={`w-2 h-2 rounded-full ${h.status === "healthy" ? "bg-emerald-400" : h.status === "warning" ? "bg-amber-400" : "bg-rose-400"}`} />
                        </div>
                        <p className="text-lg font-bold text-foreground">{h.value}</p>
                        <div className="w-full h-1.5 rounded-full bg-foreground/5 mt-2 overflow-hidden">
                            <div className={`h-full rounded-full ${h.status === "healthy" ? "bg-emerald-500" : h.status === "warning" ? "bg-amber-500" : "bg-rose-500"}`} style={{ width: `${typeof h.value === "string" ? parseInt(h.value) : 50}%` }} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">CPU Utilization (24h)</h3>
                <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cpuHistory}>
                            <defs>
                                <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                            <XAxis dataKey="time" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                            <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                            <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={2} fill="url(#cpuGrad)" name="CPU %" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border">
                    <h3 className="text-sm font-semibold text-foreground">Service Status</h3>
                </div>
                <div className="divide-y divide-white/[0.02]">
                    {services.map((s) => (
                        <div key={s.name} className="px-4 py-3 flex items-center justify-between hover:bg-foreground/[0.02] transition-colors">
                            <div className="flex items-center gap-3">
                                <span className={`w-2.5 h-2.5 rounded-full ${s.status === "healthy" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
                                <div>
                                    <p className="text-sm font-medium text-foreground/85">{s.name}</p>
                                    <p className="text-[10px] text-[#4a3f55]">{s.region}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <p className="text-xs text-[#9b8fa0]">Uptime</p>
                                    <p className="text-xs font-medium text-emerald-400">{s.uptime}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-[#9b8fa0]">Latency</p>
                                    <p className={`text-xs font-medium ${parseInt(s.latency) > 100 ? "text-amber-400" : "text-foreground/80"}`}>{s.latency}</p>
                                </div>
                                <span className={`px-2 py-0.5 text-[10px] rounded-full ${s.status === "healthy" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>{s.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
