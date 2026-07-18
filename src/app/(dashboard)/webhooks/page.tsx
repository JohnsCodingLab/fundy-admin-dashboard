"use client";

import { Webhook, Plus, Edit, CheckCircle, XCircle, RefreshCw } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const webhooks = [
    { id: "WH-001", url: "https://api.partner.com/events", events: ["transaction.completed", "transaction.failed"], status: "active", successRate: 99.8, lastDelivery: "2025-02-13T10:30:00" },
    { id: "WH-002", url: "https://crm.internal.com/hooks", events: ["customer.created", "kyc.approved"], status: "active", successRate: 100, lastDelivery: "2025-02-13T10:28:00" },
    { id: "WH-003", url: "https://risk.monitor.io/ingest", events: ["fraud.alert"], status: "active", successRate: 98.5, lastDelivery: "2025-02-13T10:25:00" },
    { id: "WH-004", url: "https://old-system.legacy.com/notify", events: ["*"], status: "disabled", successRate: 85.2, lastDelivery: "2025-01-15T16:00:00" },
];

const deliveries = [
    { id: "DEL-001", event: "transaction.completed", status: "delivered", code: 200, duration: "45ms", time: "2025-02-13T10:30:00" },
    { id: "DEL-002", event: "customer.updated", status: "delivered", code: 200, duration: "32ms", time: "2025-02-13T10:28:00" },
    { id: "DEL-003", event: "transaction.flagged", status: "delivered", code: 200, duration: "67ms", time: "2025-02-13T10:25:00" },
    { id: "DEL-004", event: "transaction.failed", status: "failed", code: 500, duration: "2001ms", time: "2025-02-13T10:20:00" },
];

export default function WebhooksPage() {
    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Webhook Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Configure and monitor webhook endpoints</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium transition-colors">
                    <Plus className="w-4 h-4" /> Add Endpoint
                </button>
            </div>

            <div className="space-y-3">
                {webhooks.map((wh) => (
                    <div key={wh.id} className="glass rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                                <Webhook className={`w-4 h-4 ${wh.status === "active" ? "text-emerald-400" : "text-[#6b5f75]"}`} />
                                <code className="text-xs text-primary">{wh.url}</code>
                                <span className={`px-2 py-0.5 text-[10px] rounded-full ${wh.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-[#6b5f75]"}`}>{wh.status}</span>
                            </div>
                            <button className="p-1.5 rounded hover:bg-foreground/5"><Edit className="w-3.5 h-3.5 text-[#6b5f75]" /></button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1">{wh.events.map((e) => <span key={e} className="text-[9px] px-2 py-0.5 rounded bg-foreground/5 text-[#9b8fa0] font-mono">{e}</span>)}</div>
                            <span className="text-xs text-[#6b5f75]">Success: <span className={wh.successRate >= 99 ? "text-emerald-400" : "text-amber-400"}>{wh.successRate}%</span></span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border"><h3 className="text-sm font-semibold text-foreground">Recent Deliveries</h3></div>
                <table className="w-full">
                    <thead><tr className="border-b border-border">
                        <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Event</th>
                        <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Status</th>
                        <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">HTTP</th>
                        <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Duration</th>
                        <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Time</th>
                    </tr></thead>
                    <tbody>
                        {deliveries.map((d) => (
                            <tr key={d.id} className="border-b border-border] table-row-hover">
                                <td className="px-4 py-3"><code className="text-xs text-primary">{d.event}</code></td>
                                <td className="px-4 py-3"><span className={`flex items-center gap-1 text-[10px] ${d.status === "delivered" ? "text-emerald-400" : "text-rose-400"}`}>{d.status === "delivered" ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}{d.status}</span></td>
                                <td className="px-4 py-3"><span className={`text-xs font-mono ${d.code === 200 ? "text-emerald-400" : "text-rose-400"}`}>{d.code}</span></td>
                                <td className="px-4 py-3 text-xs text-[#9b8fa0]">{d.duration}</td>
                                <td className="px-4 py-3 text-xs text-[#6b5f75]">{formatDateTime(d.time)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
