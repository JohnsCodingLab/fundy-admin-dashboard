"use client";

import { useState } from "react";
import { ShieldAlert, Monitor, Lock, Fingerprint, Key, Globe, AlertTriangle, CheckCircle, Eye, Activity, ShieldBan, ShieldCheck, Cpu, Power } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type SecurityEvent = {
    id: string;
    type: string;
    severity: "critical" | "high" | "medium" | "low";
    user: string;
    ip: string;
    location: string;
    device: string;
    timestamp: string;
    status: "open" | "resolved" | "monitoring";
};

const initialEvents: SecurityEvent[] = [
    { id: "SEC-001", type: "Failed Login Spike", severity: "medium", user: "system-unknown", ip: "192.168.1.100", location: "Lagos, Nigeria", device: "Chrome/Windows", timestamp: "2025-02-13T10:30:00", status: "open" },
    { id: "SEC-002", type: "MFA Deactivated", severity: "high", user: "tom.ob@fundy.com", ip: "10.0.0.45", location: "Dublin, Ireland", device: "Safari/Mac", timestamp: "2025-02-13T10:15:00", status: "open" },
    { id: "SEC-003", type: "New Device Login", severity: "low", user: "sarah.j@fundy.com", ip: "172.16.0.22", location: "New York, USA", device: "Fundy iOS App", timestamp: "2025-02-13T09:45:00", status: "resolved" },
    { id: "SEC-004", type: "Permission Escalation", severity: "critical", user: "alex.k@fundy.com", ip: "10.0.0.12", location: "Nairobi, Kenya", device: "Firefox/Linux", timestamp: "2025-02-13T09:30:00", status: "open" },
    { id: "SEC-005", type: "API Protocol Violation", severity: "medium", user: "api-service-bot", ip: "10.0.0.1", location: "AWS US-East", device: "Automated Script", timestamp: "2025-02-13T09:15:00", status: "monitoring" },
    { id: "SEC-006", type: "Brute Force Pattern", severity: "high", user: "admin@fundy.com", ip: "203.0.113.42", location: "Unknown Proxy", device: "Botnet Node", timestamp: "2025-02-13T09:00:00", status: "resolved" },
    { id: "SEC-007", type: "Anomalous Wire Transfer", severity: "critical", user: "david.p@fundy.com", ip: "45.22.11.90", location: "Seoul, South Korea", device: "Chrome/Mac", timestamp: "2025-02-13T08:45:00", status: "open" },
    { id: "SEC-008", type: "Simultaneous Location Login", severity: "medium", user: "maria.s@fundy.com", ip: "188.40.22.1", location: "São Paulo, Brazil", device: "Edge/Windows", timestamp: "2025-02-13T08:30:00", status: "open" },
];

export default function SecurityPage() {
    const [events, setEvents] = useState<SecurityEvent[]>(initialEvents);
    const [selectedEvent, setSelectedEvent] = useState<SecurityEvent | null>(null);
    const [modalMode, setModalMode] = useState<"incident_report" | "action_confirm" | null>(null);
    const [actionConfig, setActionConfig] = useState<{ type: string, title: string, desc: string, targetStr: string, color: string } | null>(null);

    const handleAction = (type: string, title: string, desc: string, targetStr: string, color: string) => {
        setActionConfig({ type, title, desc, targetStr, color });
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedEvent || !actionConfig) return;

        let newStatus: "open" | "resolved" | "monitoring" = "resolved";
        if (actionConfig.type === "monitor_target") newStatus = "monitoring";

        setEvents(events.map(e => e.id === selectedEvent.id ? { ...e, status: newStatus } : e));

        setModalMode("incident_report"); // Go back to the incident report
        setActionConfig(null);
    };

    const getSeverityDetails = (severity: string) => {
        switch (severity) {
            case "critical": return { color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20", icon: AlertTriangle };
            case "high": return { color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: ShieldAlert };
            case "medium": return { color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: Activity };
            case "low": return { color: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20", icon: CheckCircle };
            default: return { color: "text-slate-400", bg: "bg-slate-500/10", border: "border-slate-500/20", icon: CheckCircle };
        }
    };

    const columns: ColumnDef<SecurityEvent>[] = [
        {
            key: "id",
            header: "Threat Signature",
            sortable: true,
            className: "w-[15%]",
            render: (e) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground tracking-tight">{e.type}</span>
                    <span className="text-[10px] text-muted-foreground font-mono mt-0.5">{e.id}</span>
                </div>
            )
        },
        {
            key: "severity",
            header: "Severity",
            sortable: true,
            render: (e) => {
                const s = getSeverityDetails(e.severity);
                return (
                    <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${s.bg} ${s.color} ${s.border} flex items-center gap-1.5 w-max`}>
                        <s.icon className="w-3 h-3" /> {e.severity}
                    </span>
                );
            }
        },
        {
            key: "user",
            header: "Target Node",
            sortable: true,
            className: "w-[15%]",
            render: (e) => <span className="text-xs font-semibold text-primary">{e.user}</span>
        },
        {
            key: "ip",
            header: "Vector Origin",
            render: (e) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-mono font-medium text-muted-foreground bg-foreground/[0.03] px-1.5 py-0.5 rounded w-max">{e.ip}</span>
                    <span className="text-[10px] font-semibold flex items-center gap-1 text-foreground/70"><Globe className="w-2.5 h-2.5" /> {e.location}</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (e) => (
                <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${e.status === "resolved" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                    e.status === "monitoring" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                        "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    }`}>
                    {e.status}
                </span>
            )
        },
        {
            key: "timestamp",
            header: "Registered",
            sortable: true,
            render: (e) => <span className="text-xs font-medium text-muted-foreground">{formatDateTime(e.timestamp)}</span>
        },
        {
            key: "actions",
            header: "Actions",
            render: (e) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedEvent(e); setModalMode("incident_report"); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold text-foreground transition-colors border border-border"
                        title="Investigate Threat"
                    >
                        <Eye className="w-3.5 h-3.5" /> Investigate
                    </button>
                </div>
            )
        }
    ];

    const OpenIncidents = events.filter(e => e.status === "open").length;

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Security Command Center</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Global threat detection, access monitoring, and incident neutralization</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">System Secure</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Open Incidents", value: OpenIncidents.toString(), icon: AlertTriangle, color: OpenIncidents > 0 ? "text-rose-500" : "text-emerald-500" },
                    { label: "Security Score", value: "92/100", icon: ShieldCheck, color: "text-emerald-500" },
                    { label: "Blocked Vectors", value: "1,204", icon: ShieldBan, color: "text-primary" },
                    { label: "MFA Compliance", value: "98.5%", icon: Fingerprint, color: "text-primary" },
                ].map((s) => (
                    <div key={s.label} className="glass rounded-xl p-5 border border-border">
                        <div className="flex justify-between items-start mb-2">
                            <s.icon className={`w-5 h-5 ${s.color}`} />
                        </div>
                        <p className="text-2xl font-bold text-foreground tracking-tight">{s.value}</p>
                        <p className="text-xs font-semibold text-[#6b5f75] mt-1">{s.label}</p>
                    </div>
                ))}
            </div>

            <DataTable
                data={events}
                columns={columns}
                searchable={true}
                searchKey="type"
                searchPlaceholder="Search event signatures, IPs, or users..."
                itemsPerPage={8}
            />

            {/* Incident Report Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "incident_report" ? "Incident Report Analysis" : "Confirm Security Directive"}
                size={modalMode === "incident_report" ? "lg" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("incident_report") : setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "incident_report" ? "Close Report" : "Cancel Directive"}
                        </button>
                        {modalMode === "action_confirm" && <button onClick={confirmAction} className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all shadow-md ${actionConfig?.color || 'bg-primary'}`}>Execute Directive</button>}
                    </>
                }
            >
                {modalMode === "incident_report" && selectedEvent && (
                    <div className="space-y-6">
                        {/* Threat Header */}
                        <div className={`p-5 rounded-2xl border flex items-start gap-4 ${getSeverityDetails(selectedEvent.severity).bg} ${getSeverityDetails(selectedEvent.severity).border}`}>
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 border ${getSeverityDetails(selectedEvent.severity).border} shrink-0`}>
                                {(() => {
                                    const Icon = getSeverityDetails(selectedEvent.severity).icon;
                                    return <Icon className={`w-6 h-6 ${getSeverityDetails(selectedEvent.severity).color}`} />;
                                })()}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${getSeverityDetails(selectedEvent.severity).color}`}>Threat Signature</p>
                                        <h2 className="text-xl font-bold text-foreground tracking-tight">{selectedEvent.type}</h2>
                                    </div>
                                    <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${selectedEvent.status === "resolved" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                        selectedEvent.status === "monitoring" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                        }`}>
                                        Status: {selectedEvent.status}
                                    </span>
                                </div>
                                <p className="text-sm text-foreground/70 mt-2 font-mono text-xs">{selectedEvent.id} • {formatDateTime(selectedEvent.timestamp)}</p>
                            </div>
                        </div>

                        {/* Telemetry Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3 border-b border-border pb-2 flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5" /> Vector Telemetry</p>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground">Origin IP</p>
                                        <p className="text-sm font-mono font-bold text-foreground">{selectedEvent.ip}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground">Geo-Location</p>
                                        <p className="text-sm font-semibold text-foreground flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-primary" /> {selectedEvent.location}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground">Device Fingerprint</p>
                                        <p className="text-sm font-semibold text-foreground flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5 text-primary" /> {selectedEvent.device}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3 border-b border-border pb-2 flex items-center gap-1.5"><Key className="w-3.5 h-3.5" /> Identity Matrix</p>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground">Targeted Node</p>
                                        <p className="text-sm font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded w-max border border-emerald-500/20">{selectedEvent.user}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground">Access Privilege</p>
                                        <p className="text-sm font-semibold text-foreground">{selectedEvent.user.includes("admin") || selectedEvent.user.includes("sarah") ? "System Administrator / Executive" : "Standard Clearance"}</p>
                                    </div>
                                    <div className="pt-2">
                                        <button className="text-xs font-bold text-primary hover:text-primary-light transition-colors flex items-center gap-1"><Eye className="w-3.5 h-3.5" /> View Staff Global Profile</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Remediation Controls */}
                        {selectedEvent.status === "open" && (
                            <div className="pt-2 space-y-3">
                                <h3 className="text-xs font-bold text-foreground flex items-center gap-2"><Lock className="w-4 h-4 text-rose-500" /> Active Threat Remediation</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <button onClick={() => handleAction("block_ip", "Enforce IP Blacklist", "Target IP will be permanently blacklisted across edge firewalls. All current and future connections will drop.", selectedEvent.ip, "bg-rose-600")} className="flex flex-col items-start gap-1 p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 hover:bg-rose-500/10 transition-colors text-left group">
                                        <div className="flex items-center gap-1.5 text-rose-500 font-bold text-xs uppercase tracking-wider mb-1"><ShieldBan className="w-3.5 h-3.5" /> Block Vector IP</div>
                                        <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">Instantly sever all traffic from {selectedEvent.ip}</span>
                                    </button>
                                    <button onClick={() => handleAction("terminate_session", "Force Session Termination", "The active session token for this user will be invalidated immediately. User will be forcefully logged out.", selectedEvent.user, "bg-amber-500")} className="flex flex-col items-start gap-1 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 hover:bg-amber-500/10 transition-colors text-left group">
                                        <div className="flex items-center gap-1.5 text-amber-500 font-bold text-xs uppercase tracking-wider mb-1"><Power className="w-3.5 h-3.5" /> Terminate Session</div>
                                        <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">Eject node {selectedEvent.user} from network</span>
                                    </button>
                                    <button onClick={() => handleAction("monitor_target", "Initiate High-Priority Monitoring", "The user and IP vector will be flagged. Activity logs will be elevated to high-verbosity.", `${selectedEvent.user} @ ${selectedEvent.ip}`, "bg-blue-600")} className="flex flex-col items-start gap-1 p-3 rounded-xl bg-blue-500/5 border border-blue-500/20 hover:bg-blue-500/10 transition-colors text-left group">
                                        <div className="flex items-center gap-1.5 text-blue-500 font-bold text-xs uppercase tracking-wider mb-1"><Eye className="w-3.5 h-3.5" /> Monitor Target</div>
                                        <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">Elevate telemetry logging for this node</span>
                                    </button>
                                </div>

                                <button onClick={() => handleAction("mark_safe", "Classify as Safe / False Positive", "This incident will be closed and logged as a false positive. No restrictive actions will be taken.", selectedEvent.id, "bg-emerald-600")} className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 hover:bg-emerald-500/10 transition-colors text-emerald-500 font-bold text-xs uppercase tracking-wider">
                                    <CheckCircle className="w-4 h-4" /> Acknowledge & Mark Safe
                                </button>
                            </div>
                        )}

                        {selectedEvent.status !== "open" && (
                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 gap-2">
                                <CheckCircle className="w-5 h-5" />
                                <span className="font-bold text-sm">Threat Neutralized. Incident Closed.</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Confirm Action Context */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-foreground/[0.02] border border-border">
                        <AlertTriangle className={`w-6 h-6 shrink-0 ${actionConfig.type === 'block_ip' ? 'text-rose-500' : 'text-amber-500'}`} />
                        <div>
                            <p className="text-base font-bold text-foreground mb-1">Confirm Security Directive</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{actionConfig.desc}</p>
                            <div className="mt-3 py-2 px-3 bg-foreground/[0.03] rounded-lg border border-border">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Target Element</p>
                                <p className="text-sm font-mono font-bold text-primary">{actionConfig.targetStr}</p>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
