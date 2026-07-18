"use client";

import { Settings, Save, RefreshCw, Globe, Database, Shield, Bell, Palette, Clock, Server, Mail, Key } from "lucide-react";

const configSections = [
    {
        title: "General",
        icon: Settings,
        settings: [
            { label: "Platform Name", value: "Fundy", type: "text" },
            { label: "Support Email", value: "support@fundy.com", type: "text" },
            { label: "Default Currency", value: "USD", type: "select" },
            { label: "Default Language", value: "English", type: "select" },
        ],
    },
    {
        title: "Security",
        icon: Shield,
        settings: [
            { label: "MFA Required for Admin", value: "true", type: "toggle" },
            { label: "Session Timeout (minutes)", value: "30", type: "number" },
            { label: "Max Login Attempts", value: "5", type: "number" },
            { label: "Password Expiry (days)", value: "90", type: "number" },
        ],
    },
    {
        title: "Notifications",
        icon: Bell,
        settings: [
            { label: "Email Notifications", value: "true", type: "toggle" },
            { label: "SMS Notifications", value: "true", type: "toggle" },
            { label: "Push Notifications", value: "true", type: "toggle" },
            { label: "Alert on Login", value: "true", type: "toggle" },
        ],
    },
    {
        title: "Integration",
        icon: Globe,
        settings: [
            { label: "Webhook URL", value: "https://api.fundy.com/webhooks", type: "text" },
            { label: "Webhook Secret", value: "whsec_***", type: "password" },
            { label: "API Rate Limit (per min)", value: "1000", type: "number" },
            { label: "CORS Origins", value: "*.fundy.com", type: "text" },
        ],
    },
];

export default function ConfigPage() {
    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">System Configuration</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Platform settings, feature flags, and environment configuration</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-foreground/[0.03] border border-border text-sm text-foreground/80 hover:bg-foreground/5 transition-colors">
                        <RefreshCw className="w-4 h-4" /> Reset
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium transition-colors">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {configSections.map((section) => (
                    <div key={section.title} className="glass rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-4">
                            <section.icon className="w-5 h-5 text-primary" />
                            <h3 className="text-sm font-semibold text-foreground">{section.title}</h3>
                        </div>
                        <div className="space-y-3">
                            {section.settings.map((s) => (
                                <div key={s.label} className="flex items-center justify-between">
                                    <label className="text-xs text-[#9b8fa0]">{s.label}</label>
                                    {s.type === "toggle" ? (
                                        <button className={`w-10 h-5 rounded-full relative transition-colors ${s.value === "true" ? "bg-primary" : "bg-slate-700"}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${s.value === "true" ? "right-0.5" : "left-0.5"}`} />
                                        </button>
                                    ) : s.type === "select" ? (
                                        <select className="px-3 py-1 rounded-lg bg-foreground/[0.03] border border-border text-xs text-foreground/80 outline-none" defaultValue={s.value}>
                                            <option>{s.value}</option>
                                        </select>
                                    ) : (
                                        <input type={s.type} defaultValue={s.value} className="px-3 py-1 rounded-lg bg-foreground/[0.03] border border-border text-xs text-foreground/80 outline-none text-right w-48" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-4">Feature Flags</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                        { name: "Crypto Trading", enabled: true, environment: "production" },
                        { name: "AI Fraud Detection", enabled: true, environment: "production" },
                        { name: "Virtual Cards V2", enabled: false, environment: "staging" },
                        { name: "P2P Marketplace", enabled: false, environment: "development" },
                        { name: "Multi-Sig Wallets", enabled: true, environment: "production" },
                        { name: "Bill Payments", enabled: true, environment: "production" },
                    ].map((f) => (
                        <div key={f.name} className="flex items-center justify-between p-3 rounded-lg bg-foreground/[0.02] border border-border">
                            <div>
                                <p className="text-xs font-medium text-foreground/85">{f.name}</p>
                                <span className={`text-[9px] px-1.5 py-0.5 rounded ${f.environment === "production" ? "bg-emerald-500/10 text-emerald-400" :
                                        f.environment === "staging" ? "bg-amber-500/10 text-amber-400" :
                                            "bg-violet-500/10 text-violet-400"
                                    }`}>{f.environment}</span>
                            </div>
                            <button className={`w-10 h-5 rounded-full relative transition-colors ${f.enabled ? "bg-primary" : "bg-slate-700"}`}>
                                <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${f.enabled ? "right-0.5" : "left-0.5"}`} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
