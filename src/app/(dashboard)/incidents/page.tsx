"use client";

import { useState, useMemo } from "react";
import { Incident } from "@/types";
import { mockIncidents } from "@/data/mock-data";
import {
    Siren, AlertTriangle, Clock, CheckCircle, Users, TrendingUp,
    Plus, Eye, Activity, Server, GitBranch, MessageSquare, ChevronRight
} from "lucide-react";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { formatDateTime } from "@/lib/utils";

const TEAMS = ["DevOps Team", "Backend Team", "Card Services", "Comms Team", "Treasury Team", "Frontend Team", "Security Team"];

function getSeverityStyle(severity: string) {
    switch (severity) {
        case "critical": return "bg-rose-500/15 text-rose-400 border-rose-500/25";
        case "high": return "bg-orange-500/15 text-orange-400 border-orange-500/25";
        case "medium": return "bg-amber-500/15 text-amber-400 border-amber-500/25";
        case "low": return "bg-emerald-500/15 text-emerald-400 border-emerald-500/25";
        default: return "bg-slate-500/10 text-slate-400";
    }
}

function getStatusStyle(status: string) {
    switch (status) {
        case "active": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
        case "investigating": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
        case "monitoring": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
        case "resolved": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        case "postmortem": return "bg-violet-500/10 text-violet-400 border-violet-500/20";
        default: return "bg-slate-500/10 text-slate-400";
    }
}

export default function IncidentsPage() {
    const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);
    const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
    const [isDeclareOpen, setIsDeclareOpen] = useState(false);
    const [timelineNote, setTimelineNote] = useState("");
    const [newAssignee, setNewAssignee] = useState("");

    // Declare Incident form states
    const [formTitle, setFormTitle] = useState("");
    const [formDescription, setFormDescription] = useState("");
    const [formSeverity, setFormSeverity] = useState<Incident["severity"]>("high");
    const [formAssignee, setFormAssignee] = useState(TEAMS[0]);
    const [formServices, setFormServices] = useState("");

    const stats = useMemo(() => {
        const active = incidents.filter(i => i.status === "active" || i.status === "investigating").length;
        const activeItems = incidents.filter(i => i.status === "active" || i.status === "investigating");
        const totalAffected = activeItems.reduce((sum, i) => sum + i.affectedUsers, 0);
        const resolved = incidents.filter(i => i.status === "resolved" || i.status === "postmortem");
        const avgMinutes = resolved.length
            ? resolved.reduce((sum, i) => {
                if (!i.resolvedAt) return sum;
                return sum + (new Date(i.resolvedAt).getTime() - new Date(i.createdAt).getTime()) / 60000;
            }, 0) / resolved.length
            : 0;
        const mttr = avgMinutes > 60 ? `${Math.floor(avgMinutes / 60)}h ${Math.floor(avgMinutes % 60)}m` : `${Math.floor(avgMinutes)}m`;
        return { active, totalAffected, mttr, uptime: "99.87%" };
    }, [incidents]);

    const activeIncidents = incidents.filter(i => i.status === "active");

    const postTimelineNote = () => {
        if (!selectedIncident || timelineNote.length < 5) return;
        const entry = { time: new Date().toISOString(), note: timelineNote, author: "Admin" };
        const updated = { ...selectedIncident, timeline: [...selectedIncident.timeline, entry] };
        setIncidents(prev => prev.map(i => i.id === selectedIncident.id ? updated : i));
        setSelectedIncident(updated);
        setTimelineNote("");
    };

    const updateStatus = (newStatus: Incident["status"]) => {
        if (!selectedIncident) return;
        const updated: Incident = {
            ...selectedIncident,
            status: newStatus,
            assignee: newAssignee || selectedIncident.assignee,
            resolvedAt: (newStatus === "resolved" || newStatus === "postmortem") ? new Date().toISOString() : selectedIncident.resolvedAt,
            timeline: [...selectedIncident.timeline, { time: new Date().toISOString(), note: `Status changed to ${newStatus}.`, author: "Admin" }]
        };
        setIncidents(prev => prev.map(i => i.id === selectedIncident.id ? updated : i));
        setSelectedIncident(updated);
    };

    const declareIncident = () => {
        if (!formTitle || !formDescription) return;
        const newInc: Incident = {
            id: `INC-00${Math.floor(Math.random() * 90) + 10}`,
            title: formTitle, description: formDescription,
            severity: formSeverity, status: "active",
            assignee: formAssignee,
            affectedUsers: 0,
            affectedServices: formServices.split(",").map(s => s.trim()).filter(Boolean),
            createdAt: new Date().toISOString(),
            timeline: [{ time: new Date().toISOString(), note: "Incident declared by admin.", author: "Admin" }]
        };
        setIncidents(prev => [newInc, ...prev]);
        setIsDeclareOpen(false);
        setFormTitle(""); setFormDescription(""); setFormServices("");
    };

    const columns: ColumnDef<Incident>[] = [
        {
            key: "incident",
            header: "Incident",
            render: (inc) => (
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${inc.status === "active" ? "bg-rose-500 animate-pulse" : inc.status === "investigating" ? "bg-amber-400" : "bg-emerald-500"}`} />
                    <div>
                        <p className="text-sm font-bold text-foreground leading-tight">{inc.title}</p>
                        <p className="text-[10px] text-muted-foreground">{inc.id} · {formatDateTime(inc.createdAt)}</p>
                    </div>
                </div>
            )
        },
        {
            key: "severity",
            header: "Severity",
            render: (inc) => (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getSeverityStyle(inc.severity)}`}>
                    {inc.severity}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (inc) => (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${getStatusStyle(inc.status)}`}>
                    {inc.status}
                </span>
            )
        },
        {
            key: "assignee",
            header: "Assigned To",
            render: (inc) => <span className="text-xs text-foreground/80 font-medium">{inc.assignee}</span>
        },
        {
            key: "affectedUsers",
            header: "Impact",
            render: (inc) => (
                <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                    <Users className="w-3.5 h-3.5 text-muted-foreground" />
                    {inc.affectedUsers.toLocaleString()}
                </div>
            )
        },
        {
            key: "services",
            header: "Affected Services",
            render: (inc) => (
                <div className="flex flex-wrap gap-1 max-w-[200px]">
                    {inc.affectedServices.slice(0, 2).map(s => (
                        <span key={s} className="text-[9px] bg-foreground/5 border border-border px-1.5 py-0.5 rounded text-muted-foreground">{s}</span>
                    ))}
                    {inc.affectedServices.length > 2 && <span className="text-[9px] text-primary">+{inc.affectedServices.length - 2}</span>}
                </div>
            )
        },
        {
            key: "actions",
            header: "Actions",
            render: (inc) => (
                <div className="flex justify-end">
                    <button onClick={() => { setSelectedIncident(inc); setNewAssignee(inc.assignee); setTimelineNote(""); }}
                        className="px-3 py-1.5 rounded-lg border border-border bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold transition-colors flex items-center gap-1.5 text-primary">
                        <Eye className="w-3.5 h-3.5" /> Manage
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <Siren className="w-6 h-6 text-rose-500" /> Incident Console
                    </h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Real-time platform incident detection, triage, and post-mortem tracking</p>
                </div>
                <button onClick={() => setIsDeclareOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition-colors">
                    <Siren className="w-4 h-4" /> Declare Incident
                </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Active Incidents", value: stats.active.toString(), icon: AlertTriangle, border: "border-l-rose-500", color: "text-rose-400" },
                    { label: "MTTR (resolved)", value: stats.mttr, icon: Clock, border: "border-l-amber-500", color: "text-amber-400" },
                    { label: "Users Impacted", value: stats.totalAffected.toLocaleString(), icon: Users, border: "border-l-orange-500", color: "text-orange-400" },
                    { label: "Platform Uptime", value: stats.uptime, icon: TrendingUp, border: "border-l-emerald-500", color: "text-emerald-400" },
                ].map((s) => (
                    <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
                        <s.icon className={`absolute top-4 right-4 w-10 h-10 opacity-5 ${s.color}`} />
                        <p className={`text-2xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
                        <p className="text-xs font-bold text-[#6b5f75] mt-1 uppercase tracking-wider">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Active Incidents Alert Banner */}
            {activeIncidents.length > 0 && (
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/15 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertTriangle className="w-5 h-5 text-rose-500" />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-bold text-rose-400">{activeIncidents.length} Active Critical Incident{activeIncidents.length > 1 ? "s" : ""} — Immediate Action Required</p>
                        <div className="flex flex-col gap-1 mt-2">
                            {activeIncidents.map(inc => (
                                <div key={inc.id} className="flex items-center gap-2 text-xs text-rose-300/70">
                                    <ChevronRight className="w-3 h-3 shrink-0" />
                                    <span className="font-bold">{inc.id}</span>
                                    <span>—</span>
                                    <span>{inc.title}</span>
                                    <span className="ml-auto text-rose-400/60">{inc.affectedUsers.toLocaleString()} users</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Data Table */}
            <div className="glass rounded-xl p-4">
                <DataTable data={incidents} columns={columns} searchable={true} searchKey="title" searchPlaceholder="Search incidents by title..." />
            </div>

            {/* ─── Incident Detail Inspector Modal ─── */}
            <Modal isOpen={!!selectedIncident} onClose={() => setSelectedIncident(null)} title={`Incident Inspector: ${selectedIncident?.id ?? ""}`}>
                {selectedIncident && (
                    <div className="space-y-4">
                        {/* Summary */}
                        <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border space-y-3">
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-sm font-bold text-foreground">{selectedIncident.title}</p>
                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{selectedIncident.description}</p>
                                </div>
                                <span className={`text-[10px] font-bold uppercase border px-2 py-0.5 rounded shrink-0 ${getSeverityStyle(selectedIncident.severity)}`}>
                                    {selectedIncident.severity}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-1 pt-2 border-t border-border">
                                <Server className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                                {selectedIncident.affectedServices.map(s => (
                                    <span key={s} className="text-[10px] bg-background border border-border px-2 py-0.5 rounded text-muted-foreground">{s}</span>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border text-center">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Status</p>
                                    <span className={`text-[10px] font-bold uppercase border px-2 py-0.5 rounded inline-block mt-1 ${getStatusStyle(selectedIncident.status)}`}>{selectedIncident.status}</span>
                                </div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Users Affected</p>
                                    <p className="text-sm font-bold text-foreground mt-1">{selectedIncident.affectedUsers.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Declared</p>
                                    <p className="text-[10px] text-foreground mt-1">{formatDateTime(selectedIncident.createdAt)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Status Actions */}
                        {selectedIncident.status !== "resolved" && selectedIncident.status !== "postmortem" && (
                            <div className="space-y-3">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-foreground uppercase tracking-wide">Reassign Team</label>
                                    <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)}>
                                        {TEAMS.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => updateStatus("investigating")} className="flex-1 py-2 rounded-lg text-xs font-bold border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-colors">
                                        Set Investigating
                                    </button>
                                    <button onClick={() => updateStatus("monitoring")} className="flex-1 py-2 rounded-lg text-xs font-bold border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 transition-colors">
                                        Set Monitoring
                                    </button>
                                    <button onClick={() => updateStatus("resolved")} className="flex-1 py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-lg shadow-emerald-500/20">
                                        Mark Resolved
                                    </button>
                                </div>
                                <button onClick={() => updateStatus("postmortem")} className="w-full py-2 rounded-lg text-xs font-bold border border-violet-500/20 text-violet-400 hover:bg-violet-500/10 transition-colors flex items-center justify-center gap-1">
                                    <GitBranch className="w-3.5 h-3.5" /> Open Postmortem
                                </button>
                            </div>
                        )}

                        {/* Timeline */}
                        <div className="space-y-2">
                            <p className="text-xs font-bold text-foreground uppercase tracking-wide flex items-center gap-1.5">
                                <Activity className="w-3.5 h-3.5 text-primary" /> Incident Timeline
                            </p>
                            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                                {[...selectedIncident.timeline].reverse().map((entry, i) => (
                                    <div key={i} className="flex gap-3 bg-foreground/[0.02] rounded-lg p-3 border border-border">
                                        <div className="w-1 bg-primary/30 rounded-full shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs text-foreground leading-relaxed">{entry.note}</p>
                                            <p className="text-[10px] text-muted-foreground mt-1">
                                                <span className="font-bold text-primary/80">{entry.author}</span> · {formatDateTime(entry.time)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Post Update */}
                            <div className="flex gap-2 pt-2 border-t border-border">
                                <input
                                    className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600"
                                    placeholder="Post a status update..."
                                    value={timelineNote}
                                    onChange={(e) => setTimelineNote(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && postTimelineNote()}
                                />
                                <button onClick={postTimelineNote} disabled={timelineNote.length < 5} className="px-3 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-bold disabled:opacity-40 transition-colors flex items-center gap-1">
                                    <MessageSquare className="w-3.5 h-3.5" /> Post
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            {/* ─── Declare Incident Modal ─── */}
            <Modal isOpen={isDeclareOpen} onClose={() => setIsDeclareOpen(false)} title="Declare New Incident">
                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground uppercase tracking-wide">Incident Title</label>
                        <input className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="e.g. Payment processing outage" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground uppercase tracking-wide">Description</label>
                        <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px] resize-none" placeholder="Detail the nature and scope of the incident..." value={formDescription} onChange={(e) => setFormDescription(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground uppercase tracking-wide">Severity</label>
                            <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formSeverity} onChange={(e) => setFormSeverity(e.target.value as Incident["severity"])}>
                                <option value="critical">🔴 Critical</option>
                                <option value="high">🟠 High</option>
                                <option value="medium">🟡 Medium</option>
                                <option value="low">🟢 Low</option>
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground uppercase tracking-wide">Assign Team</label>
                            <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formAssignee} onChange={(e) => setFormAssignee(e.target.value)}>
                                {TEAMS.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground uppercase tracking-wide">Affected Services <span className="text-muted-foreground font-normal normal-case">(comma-separated)</span></label>
                        <input className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="e.g. Payment Engine, Redis Cache, FX API" value={formServices} onChange={(e) => setFormServices(e.target.value)} />
                    </div>
                    <div className="flex justify-between pt-4 border-t border-border">
                        <button onClick={() => setIsDeclareOpen(false)} className="px-4 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-foreground/5">Cancel</button>
                        <button onClick={declareIncident} disabled={!formTitle || !formDescription} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-rose-500 hover:bg-rose-600 text-white disabled:opacity-40 transition-colors shadow-lg shadow-rose-500/20 flex items-center gap-2">
                            <Siren className="w-4 h-4" /> Declare & Notify Teams
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
