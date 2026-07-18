"use client";

import { useState } from "react";
import { fraudAlerts, mockRiskRules } from "@/data/mock-data";
import { AlertTriangle, Shield, Eye, Activity, Zap, CheckCircle, Crosshair, MapPin, Gauge, Lock, Settings, Plus, Edit, ToggleLeft, ToggleRight, Scale } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { RiskRule } from "@/types";

type FraudAlertType = Omit<typeof fraudAlerts[0], "status"> & { status: "open" | "investigating" | "resolved" };

const fraudTrend = [
    { date: "Jan", alerts: 45, resolved: 42 }, { date: "Feb", alerts: 38, resolved: 36 },
    { date: "Mar", alerts: 52, resolved: 48 }, { date: "Apr", alerts: 41, resolved: 40 },
    { date: "May", alerts: 35, resolved: 34 }, { date: "Jun", alerts: 28, resolved: 27 },
    { date: "Jul", alerts: 33, resolved: 31 }, { date: "Aug", alerts: 29, resolved: 28 },
    { date: "Sep", alerts: 36, resolved: 35 }, { date: "Oct", alerts: 25, resolved: 24 },
    { date: "Nov", alerts: 22, resolved: 21 }, { date: "Dec", alerts: 23, resolved: 20 },
];

export default function FraudPage() {
    const [activeTab, setActiveTab] = useState<"cases" | "rules">("cases");
    const [alerts, setAlerts] = useState<FraudAlertType[]>(fraudAlerts);
    const [rules, setRules] = useState<RiskRule[]>(mockRiskRules);
    
    // Case Investigation States
    const [selectedAlert, setSelectedAlert] = useState<FraudAlertType | null>(null);
    const [investigationNote, setInvestigationNote] = useState("");
    
    // Form Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
    const [formName, setFormName] = useState("");
    const [formTarget, setFormTarget] = useState<RiskRule["targetEntity"]>("transaction_velocity");
    const [formThreshold, setFormThreshold] = useState("");
    const [formImpact, setFormImpact] = useState<number>(0);
    const [formAction, setFormAction] = useState<RiskRule["enforcementAction"]>("flag_only");

    // Modal Operations
    const handleCaseResolution = (resolutionStatus: "resolved" | "open") => {
        if (!selectedAlert || investigationNote.length < 5) return;
        setAlerts(prev => prev.map(a => a.id === selectedAlert.id ? { ...a, status: resolutionStatus } : a));
        setSelectedAlert(null);
        setInvestigationNote("");
    };

    const openCreateModal = () => {
        setEditingRuleId(null);
        setFormName("");
        setFormTarget("transaction_velocity");
        setFormThreshold("");
        setFormImpact(0);
        setFormAction("flag_only");
        setIsModalOpen(true);
    };

    const openEditModal = (rule: RiskRule) => {
        setEditingRuleId(rule.id);
        setFormName(rule.name);
        setFormTarget(rule.targetEntity);
        setFormThreshold(rule.thresholdTrigger);
        setFormImpact(rule.riskScoreImpact);
        setFormAction(rule.enforcementAction);
        setIsModalOpen(true);
    };

    const toggleRuleStatus = (id: string, currentStatus: string) => {
        setRules(prev => prev.map(r => r.id === id ? { ...r, status: currentStatus === "active" ? "disabled" : "active" } : r));
    };

    const handleSaveRule = () => {
        if (!formName || !formThreshold) return;
        const target: RiskRule = {
            id: editingRuleId || `RSK-00${Math.floor(Math.random() * 90) + 10}`,
            name: formName,
            targetEntity: formTarget,
            thresholdTrigger: formThreshold,
            riskScoreImpact: formImpact,
            enforcementAction: formAction,
            status: editingRuleId ? rules.find(r => r.id === editingRuleId)!.status : "active"
        };

        if (editingRuleId) {
            setRules(prev => prev.map(r => r.id === editingRuleId ? target : r));
        } else {
            setRules(prev => [target, ...prev]);
        }
        setIsModalOpen(false);
    };

    // Columns for Cases Tab
    const caseColumns: ColumnDef<FraudAlertType>[] = [
        {
            key: "id",
            header: "Case ID",
            render: (alert) => <span className="text-[10px] font-mono text-[#6b5f75]">{alert.id}</span>
        },
        {
            key: "type",
            header: "Detection Target",
            render: (alert) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{alert.type}</span>
                    <span className="text-xs text-[#9b8fa0] mt-0.5 max-w-[200px] truncate">{alert.description}</span>
                </div>
            )
        },
        {
            key: "severity",
            header: "Severity",
            render: (alert) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold uppercase tracking-wider ${alert.severity === "high" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" : "bg-amber-500/20 text-amber-400 border border-amber-500/30"}`}>
                    {alert.severity}
                </span>
            )
        },
        {
            key: "customer",
            header: "Customer",
            render: (alert) => <span className="text-xs font-semibold text-foreground/80">{alert.customer}</span>
        },
        {
            key: "amount",
            header: "Risk Value",
            render: (alert) => (
                <span className="text-sm font-bold text-rose-400">{alert.amount > 0 ? formatCurrency(alert.amount) : "N/A"}</span>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (alert) => (
                <span className={`text-[10px] px-2.5 py-1 rounded-md uppercase font-bold tracking-wider border ${alert.status === "open" ? "bg-rose-500/10 text-rose-500 border-rose-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"}`}>
                    {alert.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Investigate",
            render: (alert) => (
                <div className="flex items-center justify-end">
                    <button onClick={() => setSelectedAlert(alert)} className="px-3 py-1.5 rounded-lg border border-border bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold transition-colors flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" /> Open</button>
                </div>
            )
        }
    ];

    const getTargetIcon = (target: string) => {
        switch (target) {
            case "device_fingerprint": return <Lock className="w-4 h-4" />;
            case "geo_location": return <MapPin className="w-4 h-4" />;
            case "transaction_velocity": return <Gauge className="w-4 h-4" />;
            case "customer_behavior": return <Crosshair className="w-4 h-4" />;
            default: return <Shield className="w-4 h-4" />;
        }
    };

    // Columns for Rules Tab
    const ruleColumns: ColumnDef<RiskRule>[] = [
        {
            key: "rule",
            header: "Heuristic Signature",
            render: (r) => (
                <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${r.status === "active" ? "bg-primary/10 text-primary border border-primary/20" : "bg-slate-500/10 text-slate-400 border border-slate-500/20"}`}>
                        {getTargetIcon(r.targetEntity)}
                    </div>
                    <div>
                        <span className="text-sm font-bold text-foreground">{r.name}</span>
                        <p className="text-[10px] text-muted-foreground uppercase">{r.id}</p>
                    </div>
                </div>
            )
        },
        {
            key: "target",
            header: "Target Dimension",
            render: (r) => (
                <span className="text-xs text-muted-foreground capitalize font-medium px-2 py-1 rounded bg-background border border-border">{r.targetEntity.replace("_", " ")}</span>
            )
        },
        {
            key: "trigger",
            header: "Threshold Trigger",
            render: (r) => (
                <span className="text-xs font-mono text-foreground">{r.thresholdTrigger}</span>
            )
        },
        {
            key: "impact",
            header: "Identity Impact",
            render: (r) => (
                <span className="text-sm font-bold text-rose-400 group flex items-center">
                    +{r.riskScoreImpact} pts <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 text-[9px] text-[#6b5f75] uppercase tracking-wider">Risk Score</span>
                </span>
            )
        },
        {
            key: "action",
            header: "Enforcement Routing",
            render: (r) => (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    r.enforcementAction === "freeze_account" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" :
                    r.enforcementAction === "reject_action" ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" :
                    "bg-primary/10 text-primary border border-primary/20"
                }`}>
                    {r.enforcementAction.replace("_", " ")}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (r) => (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    r.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-[#6b5f75]"
                }`}>
                    {r.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Manage",
            render: (r) => (
                <div className="flex items-center justify-end gap-1">
                    <button onClick={() => openEditModal(r)} className="p-1.5 rounded hover:bg-foreground/10" title="Edit Formula"><Edit className="w-4 h-4 text-muted-foreground" /></button>
                    <button onClick={() => toggleRuleStatus(r.id, r.status)} className="p-1.5 rounded hover:bg-foreground/10" title="Toggle Engagement">
                        {r.status === "active" ? <ToggleRight className="w-4 h-4 text-emerald-400" /> : <ToggleLeft className="w-4 h-4 text-slate-500" />}
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Shield className="w-6 h-6 text-primary" /> Fraud & Risk Control Center</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Multi-dimensional operational oversight across behaviors, devices, and global localities</p>
                </div>
                <div className="flex gap-2">
                    {activeTab === "rules" && (
                        <button onClick={openCreateModal} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium text-sm transition-colors shadow-lg shadow-primary/20">
                            <Plus className="w-4 h-4" /> Inject New Parameter
                        </button>
                    )}
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/20 font-bold text-sm text-rose-500 hover:bg-rose-500/20 transition-colors">
                        <Zap className="w-4 h-4" /> Emergency Freeze
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Active Network Threats", value: "23", color: "text-rose-500", icon: <AlertTriangle className="w-4 h-4 text-rose-500" /> },
                    { label: "High-Risk Users Linked", value: "8", color: "text-amber-500", icon: <Crosshair className="w-4 h-4 text-amber-500" /> },
                    { label: "Intercepted Vulnerabilities", value: "156", color: "text-emerald-500", icon: <CheckCircle className="w-4 h-4 text-emerald-500" /> },
                    { label: "Active Behavioral Rules", value: rules.filter(r => r.status === "active").length.toString(), color: "text-primary", icon: <Activity className="w-4 h-4 text-primary" /> },
                ].map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-5 border border-border flex flex-col relative overflow-hidden">
                        <div className="absolute top-4 right-4 opacity-50">{s.icon}</div>
                        <p className={`text-3xl font-bold tracking-tight mb-1 ${s.color}`}>{s.value}</p>
                        <p className="text-xs font-semibold text-[#6b5f75] uppercase tracking-wider">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Tab Navigation System */}
            <div className="flex gap-4 border-b border-border">
                <button onClick={() => setActiveTab("cases")} className={`flex items-center gap-2 pb-3 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === "cases" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                    <Activity className="w-4 h-4"/> Live Detection Queue
                </button>
                <button onClick={() => setActiveTab("rules")} className={`flex items-center gap-2 pb-3 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === "rules" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                    <Settings className="w-4 h-4"/> Matrix Engine Settings
                </button>
            </div>

            {/* Content Injection */}
            {activeTab === "cases" ? (
                <div className="space-y-6 animate-in slide-in-from-bottom-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="glass rounded-xl p-5 border border-border">
                            <h3 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider flex items-center gap-2"><Activity className="w-4 h-4 text-primary" /> Network Threat Topology Over Time</h3>
                            <div className="h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={fraudTrend}>
                                        <defs>
                                            <linearGradient id="alertGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                                                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                                        <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                                        <RechartsTooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "12px" }} />
                                        <Area type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={2} fill="url(#alertGrad)" name="Critical Detections" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="glass rounded-xl p-5 border border-border flex flex-col items-center justify-center text-center">
                            <Scale className="w-12 h-12 text-primary/30 mb-4" />
                            <h3 className="text-lg font-bold text-foreground leading-tight">Zero-Trust Configuration</h3>
                            <p className="text-sm text-muted-foreground mt-2 max-w-[300px]">Over {rules.length} custom matrix heuristics are constantly filtering metadata scanning for identity breaches and payment anomalies.</p>
                        </div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <DataTable data={alerts} columns={caseColumns} searchable={true} searchKey="type" searchPlaceholder="Investigate structural anomalies..." />
                    </div>
                </div>
            ) : (
                <div className="glass rounded-xl p-4 animate-in slide-in-from-right-4">
                    <DataTable data={rules} columns={ruleColumns} searchable={true} searchKey="name" searchPlaceholder="Analyze matrix settings..." />
                </div>
            )}

            {/* Risk Constructor Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingRuleId ? "Remodel Configuration" : "Build Risk Protocol"}>
                <div className="space-y-4">
                    <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border space-y-4">
                        <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-2"><TargetIcon /> Topology Mapping</p>
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-foreground tracking-wide">Signature Identity</label>
                            <input className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="e.g. Unrecognized Offshore Login" value={formName} onChange={(e) => setFormName(e.target.value)} />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide">Dimension Targeting</label>
                                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary capitalize" value={formTarget} onChange={(e) => setFormTarget(e.target.value as any)}>
                                    <option value="customer_behavior">Internal Behavior History</option>
                                    <option value="device_fingerprint">Hardware/Software Identity</option>
                                    <option value="geo_location">Global Geolocation Tracking</option>
                                    <option value="transaction_velocity">Velocity (Volume/Time Engine)</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide">Detection String / Variable</label>
                                <input className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600 font-mono text-[11px]" placeholder="e.g. > 5 txns / min or Distinct IP" value={formThreshold} onChange={(e) => setFormThreshold(e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border space-y-4">
                        <p className="text-xs font-bold text-rose-500 uppercase tracking-wider flex items-center gap-2"><AlertTriangle className="w-4 h-4"/> Enforcement Pathing</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide flex items-center justify-between">
                                    Identity Risk Score Impact <span className="text-[10px] text-muted-foreground mr-1">Points</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 font-bold text-rose-400 text-sm">{formImpact >= 0 ? "+" : ""}</span>
                                    <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 pl-7 text-sm font-bold text-rose-400 focus:outline-none focus:border-rose-500/50" value={formImpact} onChange={(e) => setFormImpact(parseInt(e.target.value) || 0)} />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide">Systemic Enforcement Chain</label>
                                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary font-bold" value={formAction} onChange={(e) => setFormAction(e.target.value as any)}>
                                    <option value="flag_only">Passive Observer (Flag Internal)</option>
                                    <option value="reject_action">Soft Block (Reject Transaction)</option>
                                    <option value="hold_funds">Escalate (Quarantine Funds in Treasury)</option>
                                    <option value="freeze_account">Maximum Force (Nullify Identity Tokens)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-border mt-4">
                        <button onClick={handleSaveRule} disabled={!formName || !formThreshold} className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-md text-white ${formName && formThreshold ? "bg-primary hover:bg-primary/90 shadow-primary/20" : "bg-primary/50 cursor-not-allowed"}`}>
                            {editingRuleId ? "Push Engine Commit" : "Deploy Heuristic Signature"}
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Case Investigation Modal */}
            <Modal isOpen={!!selectedAlert} onClose={() => { setSelectedAlert(null); setInvestigationNote(""); }} title={`Investigate Incident: ${selectedAlert?.id ?? ""}`}>
                {selectedAlert && (
                    <div className="space-y-4">
                        <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border flex flex-col gap-3">
                            <div className="flex justify-between items-center border-b border-border pb-3">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Detection Entity</p>
                                    <p className="text-sm font-bold text-foreground">{selectedAlert.type}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Severity</p>
                                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${selectedAlert.severity === "high" ? "bg-rose-500/20 text-rose-400" : "bg-amber-500/20 text-amber-400"}`}>{selectedAlert.severity}</span>
                                </div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Customer Target</p>
                                    <p className="text-sm font-bold text-foreground">{selectedAlert.customer}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Value at Risk</p>
                                    <p className="text-sm font-bold text-rose-400">{formatCurrency(selectedAlert.amount)}</p>
                                </div>
                            </div>
                            
                            <div className="p-3 bg-rose-500/5 rounded-lg border border-rose-500/10">
                                <p className="text-xs text-rose-300/80 leading-relaxed font-mono">{selectedAlert.description}</p>
                            </div>
                        </div>

                        {selectedAlert.status === "open" ? (
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-foreground tracking-wide uppercase">Investigation Notes (Mandatory)</label>
                                <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px]" placeholder="Detail your findings and reasoning before continuing..." value={investigationNote} onChange={(e) => setInvestigationNote(e.target.value)} />
                                
                                <div className="flex gap-2 pt-2 border-t border-border mt-4">
                                    <button onClick={() => handleCaseResolution("resolved")} disabled={investigationNote.length < 5} className="flex-1 py-2.5 rounded-lg text-xs font-bold bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors disabled:opacity-50">
                                        Mark False Positive
                                    </button>
                                    <button onClick={() => handleCaseResolution("resolved")} disabled={investigationNote.length < 5} className="flex-1 py-2.5 rounded-lg text-xs font-bold bg-rose-500 text-white hover:bg-rose-600 transition-colors disabled:opacity-50 shadow-lg shadow-rose-500/20">
                                        Confirm Fraud & Freeze Identity
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center flex flex-col items-center">
                                <CheckCircle className="w-8 h-8 text-emerald-400 mb-2" />
                                <p className="text-sm font-bold text-emerald-500">Incident Resolved & Closed</p>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}

// Support Icon logic helper component
function TargetIcon() {
    return <Crosshair className="w-4 h-4" />;
}
