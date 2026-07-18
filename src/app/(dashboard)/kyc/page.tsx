"use client";

import { useState } from "react";
import { UserCheck, Search, Eye, CheckCircle, Clock, XCircle, AlertTriangle, FileText, Shield, ShieldAlert, Check, FileQuestion, X } from "lucide-react";
import { formatDate, getStatusColor } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type KycApplication = {
    id: string;
    customer: string;
    tier: "basic" | "standard" | "enhanced";
    status: "approved" | "pending" | "under_review" | "rejected";
    submittedAt: string;
    reviewedAt: string | null;
    reviewer: string | null;
    documents: { name: string, status: "pending" | "verified" | "rejected" }[];
    riskScore: number;
};

const initialApplications: KycApplication[] = [
    { id: "KYC-001", customer: "James Wilson", tier: "enhanced", status: "approved", submittedAt: "2025-02-10", reviewedAt: "2025-02-11", reviewer: "David Park", documents: [{ name: "National ID", status: "verified" }, { name: "Utility Bill", status: "verified" }, { name: "Bank Statement", status: "verified" }], riskScore: 12 },
    { id: "KYC-002", customer: "Amara Okafor", tier: "enhanced", status: "pending", submittedAt: "2025-02-13", reviewedAt: null, reviewer: null, documents: [{ name: "Passport", status: "pending" }, { name: "Utility Bill", status: "pending" }], riskScore: 8 },
    { id: "KYC-003", customer: "Marcus Brown", tier: "basic", status: "rejected", submittedAt: "2025-02-09", reviewedAt: "2025-02-10", reviewer: "Sarah Johnson", documents: [{ name: "National ID", status: "rejected" }], riskScore: 75 },
    { id: "KYC-004", customer: "Fatima Al-Hassan", tier: "enhanced", status: "under_review", submittedAt: "2025-02-12", reviewedAt: null, reviewer: "Alex Kumar", documents: [{ name: "Passport", status: "verified" }, { name: "Proof of Address", status: "pending" }, { name: "Tax Certificate", status: "pending" }], riskScore: 22 },
    { id: "KYC-005", customer: "Chen Wei", tier: "standard", status: "approved", submittedAt: "2025-02-08", reviewedAt: "2025-02-09", reviewer: "Maria Santos", documents: [{ name: "National ID", status: "verified" }, { name: "Selfie Match", status: "verified" }], riskScore: 5 },
    { id: "KYC-006", customer: "Nordic Ventures AB", tier: "enhanced", status: "pending", submittedAt: "2025-02-13", reviewedAt: null, reviewer: null, documents: [{ name: "Company Registration", status: "pending" }, { name: "Director Passports", status: "pending" }, { name: "Financial Statements", status: "pending" }], riskScore: 30 },
];

export default function KycPage() {
    const [applications, setApplications] = useState<KycApplication[]>(initialApplications);
    const [selectedApp, setSelectedApp] = useState<KycApplication | null>(null);
    const [modalMode, setModalMode] = useState<"review" | "action_confirm" | null>(null);

    const [actionConfig, setActionConfig] = useState<{ type: string, title: string, desc: string, color: string, requireReason: boolean } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const [filterStatus, setFilterStatus] = useState<string>("all");
    const [filterTier, setFilterTier] = useState<string>("all");

    const metrics = {
        pending: applications.filter(a => a.status === "pending" || a.status === "under_review").length,
        approved: applications.filter(a => a.status === "approved").length,
        rejected: applications.filter(a => a.status === "rejected").length,
    };

    const filteredApps = applications.filter(app => {
        if (filterStatus !== "all" && app.status !== filterStatus) return false;
        if (filterTier !== "all" && app.tier !== filterTier) return false;
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedApp || !actionConfig) return;

        let newStatus = selectedApp.status;
        if (actionConfig.type === "approve") newStatus = "approved";
        if (actionConfig.type === "reject") newStatus = "rejected";
        if (actionConfig.type === "resubmit") newStatus = "pending";

        // Mark all remaining pending docs as verified if approved blindly
        let newDocs = [...selectedApp.documents];
        if (actionConfig.type === "approve") {
            newDocs = newDocs.map(d => ({ ...d, status: "verified" }));
        }

        const updated = applications.map(a =>
            a.id === selectedApp.id ? { ...a, status: newStatus, documents: newDocs, reviewer: "Admin Override", reviewedAt: new Date().toISOString() } : a
        );

        setApplications(updated);
        setSelectedApp(updated.find(a => a.id === selectedApp.id) || null);

        setModalMode("review");
        setActionConfig(null);
    };

    const toggleDocStatus = (docName: string, status: "pending" | "verified" | "rejected") => {
        if (!selectedApp) return;
        const newDocs = selectedApp.documents.map(d => d.name === docName ? { ...d, status } : d);
        const updatedApp = { ...selectedApp, documents: newDocs };

        const updatedApps = applications.map(a => a.id === selectedApp.id ? updatedApp : a);
        setApplications(updatedApps);
        setSelectedApp(updatedApp);
    };

    const columns: ColumnDef<KycApplication>[] = [
        {
            key: "id",
            header: "Application ID",
            sortable: true,
            className: "w-[15%]",
            render: (app) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{app.customer}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{app.id}</span>
                </div>
            )
        },
        {
            key: "tier",
            header: "Tier Target",
            sortable: true,
            render: (app) => (
                <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider flex w-max items-center gap-1.5 ${app.tier === "enhanced" ? "bg-violet-500/10 text-violet-400 border border-violet-500/20" :
                    app.tier === "standard" ? "bg-primary/10 text-primary border border-primary/20" :
                        "bg-slate-500/10 text-[#9b8fa0] border border-slate-500/20"
                    }`}>
                    {app.tier}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (app) => (
                <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border w-fit ${app.status === "approved" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                    app.status === "pending" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                        app.status === "under_review" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    }`}>
                    {app.status === "approved" && <CheckCircle className="w-3 h-3" />}
                    {app.status === "pending" && <Clock className="w-3 h-3" />}
                    {app.status === "under_review" && <Eye className="w-3 h-3" />}
                    {app.status === "rejected" && <XCircle className="w-3 h-3" />}
                    {app.status.replace("_", " ")}
                </span>
            )
        },
        {
            key: "documents",
            header: "Documents",
            render: (app) => (
                <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-bold text-foreground/80">{app.documents.length} Files</span>
                </div>
            )
        },
        {
            key: "riskScore",
            header: "AI Risk Assessment",
            sortable: true,
            render: (app) => (
                <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 rounded-full bg-foreground/[0.06] overflow-hidden">
                        <div className={`h-full rounded-full ${app.riskScore > 50 ? "bg-rose-500" : app.riskScore > 20 ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${app.riskScore}%` }} />
                    </div>
                    <span className={`text-[10px] font-bold ${app.riskScore > 50 ? 'text-rose-500' : 'text-muted-foreground'}`}>{app.riskScore}</span>
                </div>
            )
        },
        {
            key: "submittedAt",
            header: "Submission",
            sortable: true,
            render: (app) => <span className="text-xs font-semibold text-muted-foreground">{formatDate(app.submittedAt)}</span>
        },
        {
            key: "actions",
            header: "Actions",
            render: (app) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedApp(app); setModalMode("review"); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold text-foreground transition-colors border border-border"
                    >
                        <Shield className="w-3.5 h-3.5" /> Adjudicate
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground tracking-tight">KYC / KYB Direct</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Global compliance queue and identity validation operations</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Pending Adjudication", value: metrics.pending.toString(), icon: Clock, color: metrics.pending > 0 ? "text-amber-500" : "text-emerald-500" },
                    { label: "Approved (30d)", value: "1,234", icon: CheckCircle, color: "text-emerald-500" },
                    { label: "Rejected (30d)", value: "89", icon: XCircle, color: "text-rose-500" },
                    { label: "Avg Review SLA", value: "2.4h", icon: UserCheck, color: "text-primary" },
                ].map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-5 border border-border">
                        <div className="flex justify-between items-start mb-2">
                            <s.icon className={`w-5 h-5 ${s.color}`} />
                        </div>
                        <p className="text-2xl font-bold text-foreground tracking-tight">{s.value}</p>
                        <p className="text-xs font-semibold text-[#6b5f75] mt-1">{s.label}</p>
                    </div>
                ))}
            </div>

            <DataTable
                data={filteredApps}
                columns={columns}
                searchable={true}
                searchKey="customer"
                searchPlaceholder="Search legal names..."
                itemsPerPage={10}
                renderFilters={
                    <>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="under_review">Under Review</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                        <select
                            value={filterTier}
                            onChange={(e) => setFilterTier(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All Tiers</option>
                            <option value="basic">Basic (Tier 1)</option>
                            <option value="standard">Standard (Tier 2)</option>
                            <option value="enhanced">Enhanced (Tier 3)</option>
                        </select>
                    </>
                }
            />

            {/* Compliance Review Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "review" ? "Compliance Review Console" : "Confirm Adjudication Ruling"}
                size={modalMode === "review" ? "lg" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("review") : setModalMode(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "review" ? "Close Console" : "Cancel Judgment"}
                        </button>
                        {modalMode === "action_confirm" && actionConfig && (
                            <button
                                onClick={confirmAction}
                                disabled={actionConfig.requireReason && actionReason.trim().length < 10}
                                className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md ${!actionConfig.requireReason || actionReason.trim().length >= 10 ? actionConfig.color : 'bg-slate-500 opacity-50 cursor-not-allowed'}`}>
                                Commit Judgment
                            </button>
                        )}
                    </>
                }
            >
                {modalMode === "review" && selectedApp && (
                    <div className="space-y-6">
                        {/* Application Header */}
                        <div className="flex items-start gap-4 p-5 rounded-2xl bg-foreground/[0.02] border border-border">
                            <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg text-xl font-bold shrink-0">
                                {selectedApp.customer.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-2xl font-bold text-foreground tracking-tight">{selectedApp.customer}</h2>
                                        <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-widest">{selectedApp.id}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className={`px-3 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${selectedApp.status === "approved" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                            selectedApp.status === "pending" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                                                selectedApp.status === "under_review" ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                                                    "bg-rose-500/10 text-rose-500 border-rose-500/20"
                                            }`}>
                                            Status: {selectedApp.status.replace("_", " ")}
                                        </span>
                                        <span className="text-[10px] font-bold text-primary uppercase border border-primary/20 bg-primary/10 px-2 py-0.5 rounded">Target: {selectedApp.tier}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-border/50">
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Submitted On</p>
                                        <p className="text-sm font-bold text-foreground">{formatDate(selectedApp.submittedAt)}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Previous Reviewer</p>
                                        <p className="text-sm font-bold text-foreground">{selectedApp.reviewer || "System Pipeline"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Middle Matrix */}
                        <div className="grid grid-cols-3 gap-4">
                            {/* Document Pipeline */}
                            <div className="col-span-2 p-4 rounded-xl bg-foreground/[0.02] border border-border">
                                <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4"><FileText className="w-4 h-4 text-primary" /> Provided Documents</h3>
                                <div className="space-y-3">
                                    {selectedApp.documents.map((doc, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-foreground/[0.03] border border-border/50 hover:border-border transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${doc.status === 'verified' ? 'bg-emerald-500/10 text-emerald-500' : doc.status === 'rejected' ? 'bg-rose-500/10 text-rose-500' : 'bg-primary/10 text-primary'}`}>
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-foreground">{doc.name}</p>
                                                    <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${doc.status === 'verified' ? 'text-emerald-500' : doc.status === 'rejected' ? 'text-rose-500' : 'text-amber-500'}`}>{doc.status}</p>
                                                </div>
                                            </div>
                                            {selectedApp.status === "pending" || selectedApp.status === "under_review" ? (
                                                <div className="flex items-center gap-1">
                                                    <button onClick={() => toggleDocStatus(doc.name, "verified")} className="p-1.5 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-colors" title="Mark Verified"><Check className="w-3.5 h-3.5" /></button>
                                                    <button onClick={() => toggleDocStatus(doc.name, "rejected")} className="p-1.5 rounded bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-colors" title="Mark Invalid"><X className="w-3.5 h-3.5" /></button>
                                                    <button className="px-3 py-1.5 text-[10px] font-bold uppercase border border-border rounded text-foreground hover:bg-foreground/5 ml-2">Inspect</button>
                                                </div>
                                            ) : (
                                                <button className="px-3 py-1.5 text-[10px] font-bold uppercase border border-border rounded text-foreground hover:bg-foreground/5">Inspect</button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Risk Assessment */}
                            <div className="p-4 rounded-xl bg-foreground/[0.02] border border-border flex flex-col items-center justify-center text-center">
                                <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4 w-full justify-center"><ShieldAlert className={`w-4 h-4 ${selectedApp.riskScore > 50 ? 'text-rose-500' : 'text-emerald-500'}`} /> Risk Assessment</h3>

                                <div className="relative w-24 h-24 flex items-center justify-center mb-4">
                                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-border" />
                                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (283 * selectedApp.riskScore) / 100} className={`transition-all duration-1000 ${selectedApp.riskScore > 50 ? 'text-rose-500' : selectedApp.riskScore > 20 ? 'text-amber-500' : 'text-emerald-500'}`} />
                                    </svg>
                                    <span className="absolute text-2xl font-bold text-foreground">{selectedApp.riskScore}</span>
                                </div>
                                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">AI Confidence Score</p>
                                <p className={`text-sm font-bold ${selectedApp.riskScore > 50 ? 'text-rose-500' : selectedApp.riskScore > 20 ? 'text-amber-500' : 'text-emerald-500'}`}>
                                    {selectedApp.riskScore > 50 ? "High Risk Application" : selectedApp.riskScore > 20 ? "Elevated Risk - Review" : "Low Risk - Safe"}
                                </p>
                            </div>
                        </div>

                        {/* Adjudication Controls */}
                        {(selectedApp.status === "pending" || selectedApp.status === "under_review") && (
                            <div className="pt-2">
                                <p className="text-[10px] font-bold text-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5"><AlertTriangle className="w-3 h-3 text-amber-500" /> Administrative Adjudication</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <button onClick={() => handleAction("approve", "Approve Application", "By approving, you legally clear this user for their requested KYC tier. All documents will be marked as verified.", "bg-emerald-600", false)} className="flex items-center justify-center gap-2 p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/30 uppercase tracking-wider">
                                        <CheckCircle className="w-4 h-4" /> Approve
                                    </button>
                                    <button onClick={() => handleAction("resubmit", "Request Re-submission", "The application will remain pending. The user will be notified to re-upload flagged or missing documents.", "bg-amber-600", true)} className="flex items-center justify-center gap-2 p-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-bold transition-colors border border-amber-500/30 uppercase tracking-wider">
                                        <FileQuestion className="w-4 h-4" /> Issue Re-request
                                    </button>
                                    <button onClick={() => handleAction("reject", "Reject Application", "This application will be heavily flagged and strictly rejected. The user will be barred from this tier.", "bg-rose-600", true)} className="flex items-center justify-center gap-2 p-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/30 uppercase tracking-wider">
                                        <XCircle className="w-4 h-4" /> Hard Reject
                                    </button>
                                </div>
                            </div>
                        )}

                        {(selectedApp.status === "approved" || selectedApp.status === "rejected") && (
                            <div className={`p-4 rounded-xl border flex items-center justify-center gap-2 ${selectedApp.status === 'approved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-rose-500/10 border-rose-500/20 text-rose-500'}`}>
                                {selectedApp.status === 'approved' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                                <span className="font-bold text-sm">Application {selectedApp.status === 'approved' ? "Approved & Verified" : "Evaluated & Rejected"}. Adjudication Closed.</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Confirm Action Context */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="flex flex-col gap-4 p-5 rounded-xl bg-foreground/[0.02] border border-border">
                        <div className="flex items-start gap-4">
                            <AlertTriangle className={`w-8 h-8 shrink-0 ${actionConfig.type === 'reject' ? 'text-rose-500' : actionConfig.type === 'resubmit' ? 'text-amber-500' : 'text-emerald-500'}`} />
                            <div>
                                <p className="text-lg font-bold text-foreground tracking-tight">{actionConfig.title}</p>
                                <p className="text-sm text-foreground/70 leading-relaxed mt-1">{actionConfig.desc}</p>

                                <div className="mt-4 py-3 px-4 bg-foreground/[0.03] rounded-xl border border-border">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Target Application</p>
                                    <p className="text-sm font-bold text-primary">{selectedApp?.customer} <span className="text-xs font-mono text-muted-foreground ml-2">({selectedApp?.id})</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Audit Enforcement */}
                        {actionConfig.requireReason && (
                            <div className="mt-2 group">
                                <label className="flex items-center justify-between text-[10px] font-bold text-foreground uppercase tracking-wider pl-1 mb-2">
                                    <span className="flex items-center gap-1.5"><ShieldAlert className="w-3 h-3 text-rose-500" /> Compliance Judgment Note (Required)</span>
                                    <span className={`transition-colors ${actionReason.length >= 10 ? 'text-emerald-500' : 'text-rose-500'}`}>{actionReason.length}/10 Min</span>
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder={`Please document your compliance reasoning for issuing a ${actionConfig.title} command...`}
                                    className="w-full bg-white dark:bg-[#0b0313] border border-rose-500/20 rounded-xl p-3 text-sm min-h-[100px] resize-none focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all custom-scrollbar placeholder:text-muted-foreground/50"
                                />
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
