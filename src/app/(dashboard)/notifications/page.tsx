"use client";

import { Bell, Mail, Smartphone, Send, Plus, Search, Eye, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const notifications = [
    { id: "NOT-001", type: "email", subject: "KYC Verification Complete", recipient: "james.wilson@email.com", status: "delivered", sentAt: "2025-02-13T10:30:00", template: "KYC Approval" },
    { id: "NOT-002", type: "sms", subject: "Login OTP", recipient: "+1-555-0123", status: "delivered", sentAt: "2025-02-13T10:25:00", template: "OTP" },
    { id: "NOT-003", type: "push", subject: "Transaction Alert", recipient: "CUS-001 (James Wilson)", status: "delivered", sentAt: "2025-02-13T10:20:00", template: "Transaction Alert" },
    { id: "NOT-004", type: "email", subject: "Account Suspended Notice", recipient: "marcus.brown@email.com", status: "bounced", sentAt: "2025-02-13T10:15:00", template: "Account Suspension" },
    { id: "NOT-005", type: "push", subject: "Promotional Offer", recipient: "Segment: Premium Users", status: "queued", sentAt: "2025-02-13T10:10:00", template: "Promo Campaign" },
    { id: "NOT-006", type: "sms", subject: "Payment Received", recipient: "+44-7700-0456", status: "failed", sentAt: "2025-02-13T10:05:00", template: "Payment Alert" },
];

const channelIcon = { email: Mail, sms: Smartphone, push: Bell };

export default function NotificationsPage() {
    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Notification Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Email, SMS, push notification logs and campaign management</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium transition-colors">
                    <Send className="w-4 h-4" /> Send Campaign
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Sent Today", value: "12,456", color: "orange" },
                    { label: "Delivery Rate", value: "97.2%", color: "emerald" },
                    { label: "Bounced", value: "89", color: "rose" },
                    { label: "Queued", value: "342", color: "amber" },
                ].map((s) => (
                    <div key={s.label} className="glass rounded-xl p-4">
                        <p className="text-lg font-bold text-foreground">{s.value}</p>
                        <p className="text-[11px] text-[#6b5f75]">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
                {[
                    { channel: "Email", sent: "8,234", rate: "96.5%", icon: Mail, color: "violet" },
                    { channel: "SMS", sent: "3,120", rate: "98.1%", icon: Smartphone, color: "emerald" },
                    { channel: "Push", sent: "1,102", rate: "99.2%", icon: Bell, color: "orange" },
                ].map((c) => (
                    <div key={c.channel} className="glass rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-3">
                            <div className={"w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"}>
                                <c.icon className={"w-4 h-4 text-primary"} />
                            </div>
                            <span className="text-sm font-medium text-foreground/85">{c.channel}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-[#6b5f75]">Sent</p>
                                <p className="text-sm font-bold text-foreground">{c.sent}</p>
                            </div>
                            <div>
                                <p className="text-xs text-[#6b5f75]">Delivery</p>
                                <p className="text-sm font-bold text-emerald-400">{c.rate}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Recent Notifications</h3>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border w-56">
                        <Search className="w-3.5 h-3.5 text-[#6b5f75]" />
                        <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-xs text-foreground/80 placeholder-slate-600 w-full" />
                    </div>
                </div>
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Channel</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Subject</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Recipient</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Template</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Status</th>
                            <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#6b5f75] uppercase">Sent At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notifications.map((n) => {
                            const Icon = channelIcon[n.type as keyof typeof channelIcon] || Bell;
                            return (
                                <tr key={n.id} className="border-b border-border] table-row-hover">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <Icon className="w-4 h-4 text-[#6b5f75]" />
                                            <span className="text-xs text-foreground/80 capitalize">{n.type}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-foreground/85">{n.subject}</td>
                                    <td className="px-4 py-3 text-xs text-[#9b8fa0]">{n.recipient}</td>
                                    <td className="px-4 py-3"><span className="text-xs text-[#9b8fa0] bg-foreground/5 px-2 py-0.5 rounded">{n.template}</span></td>
                                    <td className="px-4 py-3">
                                        <span className={`flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full w-fit ${n.status === "delivered" ? "bg-emerald-500/10 text-emerald-400" :
                                                n.status === "queued" ? "bg-amber-500/10 text-amber-400" :
                                                    n.status === "bounced" ? "bg-rose-500/10 text-rose-400" :
                                                        "bg-rose-500/10 text-rose-400"
                                            }`}>
                                            {n.status === "delivered" ? <CheckCircle className="w-3 h-3" /> :
                                                n.status === "queued" ? <Clock className="w-3 h-3" /> :
                                                    <AlertCircle className="w-3 h-3" />}
                                            {n.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-[#6b5f75] whitespace-nowrap">{formatDateTime(n.sentAt)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
