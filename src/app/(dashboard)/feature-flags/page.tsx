"use client";

import { Flag, Search, ToggleLeft, ToggleRight, Eye, Edit, Trash2, Plus, Clock, Users, Zap, AlertTriangle } from "lucide-react";
import { useState } from "react";

const featureFlags = [
    { id: "ff-001", name: "new_payment_flow", description: "Redesigned payment processing UI", status: true, environment: "production", rollout: 100, created: "2024-01-15", lastModified: "2024-01-18" },
    { id: "ff-002", name: "ai_fraud_detection", description: "ML-powered fraud detection engine v2", status: true, environment: "production", rollout: 75, created: "2024-01-10", lastModified: "2024-01-19" },
    { id: "ff-003", name: "biometric_login", description: "Face ID and fingerprint authentication", status: false, environment: "staging", rollout: 30, created: "2024-01-08", lastModified: "2024-01-20" },
    { id: "ff-004", name: "dark_mode_v2", description: "Updated dark mode with OLED support", status: true, environment: "production", rollout: 100, created: "2023-12-20", lastModified: "2024-01-05" },
    { id: "ff-005", name: "instant_settlements", description: "Real-time merchant settlement processing", status: false, environment: "development", rollout: 0, created: "2024-01-18", lastModified: "2024-01-18" },
    { id: "ff-006", name: "smart_notifications", description: "AI-driven notification grouping and priority", status: true, environment: "staging", rollout: 50, created: "2024-01-12", lastModified: "2024-01-19" },
];

function getEnvColor(env: string) {
    switch (env) {
        case "production": return "bg-emerald-500/10 text-emerald-400";
        case "staging": return "bg-amber-500/10 text-amber-400";
        case "development": return "bg-[#3d1f4e]/40 text-[#8b6aae]";
        default: return "bg-foreground/[0.04] text-[#6b5f75]";
    }
}

export default function FeatureFlagsPage() {
    return (
        <div className="space-y-6 page-enter">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Feature Flags</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Control feature rollouts and A/B testing across environments</p>
                </div>
                <button className="btn-brand flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium">
                    <Plus className="w-4 h-4" /> New Flag
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Flags", value: featureFlags.length.toString(), icon: Flag, bg: "color-mix(in srgb, var(--primary) 10%, transparent)", color: "var(--primary)" },
                    { label: "Active", value: featureFlags.filter(f => f.status).length.toString(), icon: Zap, bg: "rgba(22, 163, 74, 0.1)", color: "#16a34a" },
                    { label: "In Staging", value: "2", icon: Clock, bg: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" },
                    { label: "Full Rollout", value: "2", icon: Users, bg: "rgba(61, 31, 78, 0.2)", color: "#8b6aae" },
                ].map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-4">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                            <s.icon className="w-4 h-4" style={{ color: s.color }} />
                        </div>
                        <p className="text-lg font-bold text-foreground">{s.value}</p>
                        <p className="text-[11px] text-[#6b5f75]">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Flags Table */}
            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border] flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">All Feature Flags</h3>
                    <div className="flex items-center gap-2">
                        <select className="px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border] text-xs text-[#9b8fa0] outline-none">
                            <option>All Environments</option>
                            <option>Production</option>
                            <option>Staging</option>
                            <option>Development</option>
                        </select>
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border]">
                            <Search className="w-3.5 h-3.5 text-[#5a4d65]" />
                            <input type="text" placeholder="Search flags..." className="bg-transparent border-none outline-none text-xs text-foreground/70 placeholder-[#5a4d65] w-40" />
                        </div>
                    </div>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border]">
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Flag</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Status</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Environment</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Rollout</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Last Modified</th>
                            <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {featureFlags.map((flag) => (
                            <tr key={flag.id} className="border-b border-border] table-row-hover">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <Flag className="w-4 h-4 text-primary" />
                                        <div>
                                            <code className="text-xs font-mono text-foreground/85">{flag.name}</code>
                                            <p className="text-[10px] text-[#4a3f55] mt-0.5">{flag.description}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <button className="flex items-center">
                                        {flag.status ? (
                                            <ToggleRight className="w-6 h-6 text-emerald-400" />
                                        ) : (
                                            <ToggleLeft className="w-6 h-6 text-[#4a3f55]" />
                                        )}
                                    </button>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-0.5 text-[10px] rounded-full ${getEnvColor(flag.environment)}`}>
                                        {flag.environment}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-16 h-1.5 rounded-full bg-foreground/[0.06] overflow-hidden">
                                            <div className="h-full rounded-full bg-primary" style={{ width: `${flag.rollout}%` }} />
                                        </div>
                                        <span className="text-xs text-[#6b5f75]">{flag.rollout}%</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-xs text-[#6b5f75]">{flag.lastModified}</td>
                                <td className="px-4 py-3 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button className="p-1.5 rounded hover:bg-foreground/5"><Eye className="w-3.5 h-3.5 text-[#6b5f75]" /></button>
                                        <button className="p-1.5 rounded hover:bg-foreground/5"><Edit className="w-3.5 h-3.5 text-[#6b5f75]" /></button>
                                        <button className="p-1.5 rounded hover:bg-foreground/5"><Trash2 className="w-3.5 h-3.5 text-red-500" /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
