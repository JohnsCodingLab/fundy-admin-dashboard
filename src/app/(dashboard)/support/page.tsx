"use client";

import { useState, useMemo } from "react";
import { mockSupportTickets } from "@/data/mock-data";
import { SupportTicket } from "@/types";
import {
    HeadphonesIcon, Plus, Eye, Clock, AlertTriangle, CheckCircle,
    ArrowUp, MessageSquare, User, Tag, Zap, XCircle
} from "lucide-react";
import { formatDateTime, getStatusColor } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type TicketType = Omit<SupportTicket, "status"> & {
    status: "open" | "in-progress" | "resolved" | "escalated" | "closed";
};

const AGENTS = ["Alex Kumar", "Maria Santos", "David Park", "Sarah Johnson", "Unassigned"];

export default function SupportPage() {
    const [tickets, setTickets] = useState<TicketType[]>(mockSupportTickets as TicketType[]);
    const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null);
    const [staffNote, setStaffNote] = useState("");
    const [assignTo, setAssignTo] = useState("");

    const stats = useMemo(() => {
        const open = tickets.filter(t => t.status === "open").length;
        const inProgress = tickets.filter(t => t.status === "in-progress").length;
        const escalated = tickets.filter(t => t.status === "escalated").length;
        const resolved = tickets.filter(t => t.status === "resolved" || t.status === "closed").length;
        const breached = tickets.filter(t => new Date(t.slaDeadline) < new Date() && t.status !== "resolved" && t.status !== "closed").length;
        return { open, inProgress, escalated, resolved, breached };
    }, [tickets]);

    const openInspector = (ticket: TicketType) => {
        setSelectedTicket(ticket);
        setStaffNote("");
        setAssignTo(ticket.assignee);
    };

    const escalateTicket = (id: string) => {
        setTickets(prev => prev.map(t =>
            t.id === id ? { ...t, priority: "critical" as const, status: "escalated" as "escalated", updatedAt: new Date().toISOString() } : t
        ));
    };

    const handleResolution = (newStatus: TicketType["status"]) => {
        if (!selectedTicket || staffNote.length < 5) return;
        setTickets(prev => prev.map(t =>
            t.id === selectedTicket.id
                ? { ...t, status: newStatus, assignee: assignTo || t.assignee, updatedAt: new Date().toISOString() }
                : t
        ));
        setSelectedTicket(null);
    };

    const getPriorityStyle = (priority: string) => {
        switch (priority) {
            case "critical": return "bg-rose-500/20 text-rose-400 border-rose-500/30";
            case "high": return "bg-orange-500/15 text-orange-400 border-orange-500/30";
            case "medium": return "bg-amber-500/15 text-amber-400 border-amber-500/30";
            default: return "bg-slate-500/15 text-slate-400 border-slate-500/20";
        }
    };

    const columns: ColumnDef<TicketType>[] = [
        {
            key: "id",
            header: "Ticket",
            sortable: true,
            render: (ticket) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary">{ticket.id}</span>
                    <span className="text-[10px] text-[#6b5f75] mt-0.5 max-w-[220px] truncate">{ticket.subject}</span>
                </div>
            )
        },
        {
            key: "customer",
            header: "Customer",
            sortable: true,
            render: (ticket) => (
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-primary flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                        {ticket.customer.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-sm text-foreground/80">{ticket.customer}</span>
                </div>
            )
        },
        {
            key: "category",
            header: "Category",
            sortable: true,
            render: (ticket) => <span className="text-xs text-[#9b8fa0] bg-foreground/5 px-2 py-0.5 rounded border border-border">{ticket.category}</span>
        },
        {
            key: "priority",
            header: "Priority",
            sortable: true,
            render: (ticket) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold uppercase border ${getPriorityStyle(ticket.priority)}`}>
                    {ticket.priority}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (ticket) => <span className={`px-2 py-0.5 text-[10px] rounded-full border ${getStatusColor(ticket.status)}`}>{ticket.status}</span>
        },
        {
            key: "assignee",
            header: "Assignee",
            render: (ticket) => (
                <span className={`text-xs ${ticket.assignee === "Unassigned" ? "text-rose-400 font-bold" : "text-[#9b8fa0]"}`}>
                    {ticket.assignee}
                </span>
            )
        },
        {
            key: "slaDeadline",
            header: "SLA",
            render: (ticket) => {
                const slaExpired = new Date(ticket.slaDeadline) < new Date() && ticket.status !== "resolved" && ticket.status !== "closed";
                return (
                    <div className="flex items-center gap-1.5">
                        <Clock className={`w-3 h-3 ${slaExpired ? "text-rose-400" : "text-emerald-400"}`} />
                        <span className={`text-[10px] font-bold ${slaExpired ? "text-rose-400" : "text-emerald-400"}`}>
                            {slaExpired ? "⚠ Breached" : "On Track"}
                        </span>
                    </div>
                );
            }
        },
        {
            key: "actions",
            header: "Actions",
            render: (ticket) => (
                <div className="flex items-center justify-end gap-1">
                    <button
                        onClick={() => openInspector(ticket)}
                        className="p-1.5 rounded hover:bg-foreground/10 transition-colors group"
                        title="Open Inspector"
                    >
                        <Eye className="w-4 h-4 text-primary group-hover:text-primary/80" />
                    </button>
                    {ticket.status !== "escalated" && ticket.status !== "resolved" && ticket.status !== "closed" && (
                        <button
                            onClick={() => escalateTicket(ticket.id)}
                            className="p-1.5 rounded hover:bg-amber-500/10 transition-colors group"
                            title="Escalate to Critical"
                        >
                            <ArrowUp className="w-4 h-4 text-amber-500" />
                        </button>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <HeadphonesIcon className="w-6 h-6 text-primary" /> Support & Resolution Center
                    </h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Unified helpdesk hub — ticket queues, SLA enforcement, and agent assignments</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-medium transition-all shadow-lg shadow-primary/20">
                    <Plus className="w-4 h-4" /> Raise New Ticket
                </button>
            </div>

            {/* SLA breach banner */}
            {stats.breached > 0 && (
                <div className="flex items-center gap-3 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                    <p className="text-sm font-bold text-rose-400">⚠ SLA Breach Alert — <span className="font-normal text-rose-300">{stats.breached} ticket(s) have exceeded response deadlines. Immediate attention required.</span></p>
                </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                    { label: "Open", value: stats.open, color: "text-orange-400", border: "border-l-orange-500" },
                    { label: "In Progress", value: stats.inProgress, color: "text-amber-400", border: "border-l-amber-500" },
                    { label: "Escalated", value: stats.escalated, color: "text-rose-400", border: "border-l-rose-500" },
                    { label: "Resolved (7d)", value: stats.resolved, color: "text-emerald-400", border: "border-l-emerald-500" },
                    { label: "SLA Breached", value: stats.breached, color: "text-primary", border: "border-l-primary" },
                ].map((s) => (
                    <div key={s.label} className={`glass rounded-xl p-4 border-l-2 ${s.border}`}>
                        <p className={`text-2xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
                        <p className="text-[11px] text-[#6b5f75] mt-0.5 font-bold uppercase tracking-wider">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl p-4">
                <DataTable
                    data={tickets}
                    columns={columns}
                    searchable={true}
                    searchKey="customer"
                    searchPlaceholder="Search tickets by customer name..."
                    itemsPerPage={10}
                />
            </div>

            {/* Case Resolution Inspector Modal */}
            <Modal
                isOpen={!!selectedTicket}
                onClose={() => setSelectedTicket(null)}
                title={`Support Ticket: ${selectedTicket?.id ?? ""}`}
            >
                {selectedTicket && (
                    <div className="space-y-4">
                        {/* Ticket Summary */}
                        <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Subject</p>
                                    <p className="text-sm font-bold text-foreground leading-snug mt-0.5">{selectedTicket.subject}</p>
                                </div>
                                <span className={`text-[10px] font-bold uppercase border px-2 py-0.5 rounded-full ${getPriorityStyle(selectedTicket.priority)}`}>
                                    {selectedTicket.priority}
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1"><User className="w-3 h-3" /> Customer</p>
                                    <p className="text-xs font-bold text-foreground mt-0.5">{selectedTicket.customer}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1"><Tag className="w-3 h-3" /> Category</p>
                                    <p className="text-xs font-bold text-foreground mt-0.5">{selectedTicket.category}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1"><Clock className="w-3 h-3" /> SLA Deadline</p>
                                    <p className={`text-xs font-bold mt-0.5 ${new Date(selectedTicket.slaDeadline) < new Date() ? "text-rose-400" : "text-emerald-400"}`}>
                                        {formatDateTime(selectedTicket.slaDeadline)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Resolved State */}
                        {(selectedTicket.status === "resolved" || selectedTicket.status === "closed") ? (
                            <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center flex flex-col items-center">
                                <CheckCircle className="w-10 h-10 text-emerald-400 mb-2" />
                                <p className="text-sm font-bold text-emerald-400">This ticket has been successfully resolved.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Agent Assignment */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-foreground uppercase tracking-wide flex items-center gap-1.5">
                                        <User className="w-3.5 h-3.5 text-primary" /> Reassign Agent
                                    </label>
                                    <select
                                        className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                                        value={assignTo}
                                        onChange={(e) => setAssignTo(e.target.value)}
                                    >
                                        {AGENTS.map(a => (
                                            <option key={a} value={a}>{a}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Internal Notes */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-foreground uppercase tracking-wide flex items-center gap-1.5">
                                        <MessageSquare className="w-3.5 h-3.5 text-primary" /> Internal Staff Notes (Required)
                                    </label>
                                    <textarea
                                        className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[90px] resize-none"
                                        placeholder="Log your investigation notes, steps taken, and outcome..."
                                        value={staffNote}
                                        onChange={(e) => setStaffNote(e.target.value)}
                                    />
                                    {staffNote.length > 0 && staffNote.length < 5 && (
                                        <p className="text-[11px] text-rose-400">Notes must be at least 5 characters.</p>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                                    <button
                                        onClick={() => handleResolution("in-progress")}
                                        disabled={staffNote.length < 5}
                                        className="py-2.5 rounded-lg text-xs font-bold transition-all disabled:opacity-40 border border-primary/30 text-primary hover:bg-primary/10"
                                    >
                                        Claim & Start
                                    </button>
                                    <button
                                        onClick={() => { escalateTicket(selectedTicket.id); setSelectedTicket(null); }}
                                        className="py-2.5 rounded-lg text-xs font-bold transition-all border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 flex items-center justify-center gap-1"
                                    >
                                        <Zap className="w-3.5 h-3.5" /> Escalate
                                    </button>
                                    <button
                                        onClick={() => handleResolution("resolved")}
                                        disabled={staffNote.length < 5}
                                        className="py-2.5 rounded-lg text-xs font-bold transition-all bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1"
                                    >
                                        <CheckCircle className="w-3.5 h-3.5" /> Resolve
                                    </button>
                                </div>
                                <button
                                    onClick={() => handleResolution("closed")}
                                    disabled={staffNote.length < 5}
                                    className="w-full py-2 rounded-lg text-xs font-bold transition-all border border-slate-500/20 text-slate-400 hover:bg-slate-500/10 disabled:opacity-40 flex items-center justify-center gap-1"
                                >
                                    <XCircle className="w-3.5 h-3.5" /> Close Without Resolution
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
