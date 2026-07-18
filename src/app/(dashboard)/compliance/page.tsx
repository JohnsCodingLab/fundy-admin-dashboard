"use client";

import { useState, useMemo } from "react";
import { FileCheck, CheckCircle, AlertTriangle, Clock, Download, Eye, ShieldAlert, FileText, UploadCloud, XCircle, Search, UserCheck } from "lucide-react";
import { mockComplianceIncidents } from "@/data/mock-data";
import { ComplianceIncident } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

export default function CompliancePage() {
    const [incidents, setIncidents] = useState<ComplianceIncident[]>(mockComplianceIncidents);
    
    // Inspector States
    const [selectedIncident, setSelectedIncident] = useState<ComplianceIncident | null>(null);
    const [investigationNote, setInvestigationNote] = useState("");
    const [documentUploaded, setDocumentUploaded] = useState(false);
    
    // Statistics Calculator
    const stats = useMemo(() => {
        const openCnt = incidents.filter(i => i.status === "open").length;
        const pendingCnt = incidents.filter(i => i.status === "pending" || i.status === "investigating").length;
        const clearedCnt = incidents.filter(i => i.status === "cleared" || i.status === "completed").length;
        const score = Math.max(0, 100 - (openCnt * 2));
        return { openCnt, pendingCnt, clearedCnt, score };
    }, [incidents]);

    const handleActionSubmit = (newStatus: "cleared" | "completed" | "pending") => {
        if (!selectedIncident || investigationNote.length < 5) return;
        
        setIncidents(prev => prev.map(incident => {
            if (incident.id === selectedIncident.id) {
                return { 
                    ...incident, 
                    status: newStatus,
                    documentsAttached: documentUploaded ? (incident.documentsAttached || 0) + 1 : incident.documentsAttached 
                };
            }
            return incident;
        }));
        
        setSelectedIncident(null);
        setInvestigationNote("");
        setDocumentUploaded(false);
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "aml_alert": return <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />;
            case "sar_filing": return <FileText className="w-3.5 h-3.5 text-amber-500" />;
            case "kyc_review": return <UserCheck className="w-3.5 h-3.5 text-blue-500" />;
            case "sanctions_check": return <ShieldAlert className="w-3.5 h-3.5 text-purple-500" />;
            default: return <FileCheck className="w-3.5 h-3.5 text-primary" />;
        }
    };

    const formatType = (type: string) => {
        return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const columns: ColumnDef<ComplianceIncident>[] = [
        {
            key: "case",
            header: "Case Dossier",
            render: (item) => (
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-foreground/5 border border-border">
                        {getTypeIcon(item.type)}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground">{item.id}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">{formatType(item.type)}</span>
                    </div>
                </div>
            )
        },
        {
            key: "entity",
            header: "Subject Entity",
            render: (item) => (
                <span className="text-sm font-medium text-foreground/90">{item.entity}</span>
            )
        },
        {
            key: "description",
            header: "Flag Rationale",
            render: (item) => (
                <span className="text-xs text-[#9b8fa0] max-w-[280px] truncate block" title={item.description}>{item.description}</span>
            )
        },
        {
            key: "risk",
            header: "Risk Surface",
            render: (item) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full uppercase font-bold tracking-wider ${
                    item.riskLevel === "critical" ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" :
                    item.riskLevel === "high" ? "bg-orange-500/10 text-orange-400 border border-orange-500/30" :
                    item.riskLevel === "medium" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                    "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                }`}>
                    {item.riskLevel} Risk
                </span>
            )
        },
        {
            key: "status",
            header: "Resolution State",
            render: (item) => (
                <span className={`px-2.5 py-1 text-[10px] rounded uppercase font-bold tracking-wider border ${
                    item.status === "open" ? "bg-rose-500/10 text-rose-500 border-rose-500/20" :
                    item.status === "pending" || item.status === "investigating" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                    item.status === "completed" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
                    "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                }`}>
                    {item.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Operations",
            render: (item) => (
                <div className="flex items-center justify-end">
                    <button onClick={() => setSelectedIncident(item)} className="px-3 py-1.5 rounded-lg border border-border bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold transition-colors flex items-center gap-1.5 text-primary">
                        <Search className="w-3.5 h-3.5" /> Inspect
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <FileCheck className="w-6 h-6 text-primary" /> Compliance Framework
                    </h1>
                    <p className="text-sm text-[#6b5f75] mt-1">AML monitoring, regulatory reporting, FinCEN connections, and audit trails</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/[0.03] border border-border text-sm font-medium hover:bg-foreground/10 transition-colors">
                        <Download className="w-4 h-4" /> Export SEC Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Active AML Incidents", value: stats.openCnt.toString(), icon: AlertTriangle, color: "text-rose-500", border: "border-rose-500/30" },
                    { label: "Pending SAR Approvals", value: stats.pendingCnt.toString(), icon: Clock, color: "text-amber-500", border: "border-amber-500/30" },
                    { label: "Cases Cleared (30d)", value: stats.clearedCnt.toString(), icon: CheckCircle, color: "text-emerald-500", border: "border-emerald-500/30" },
                    { label: "System Compliance Score", value: `${stats.score}%`, icon: ShieldAlert, color: "text-primary", border: "border-primary/30" },
                ].map((s) => (
                    <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
                        <s.icon className={`absolute right-4 top-4 w-12 h-12 opacity-5 ${s.color}`} />
                        <p className={`text-3xl font-bold tracking-tight mb-1 ${s.color}`}>{s.value}</p>
                        <p className="text-[11px] font-bold text-[#6b5f75] uppercase tracking-wider">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="glass rounded-xl p-4">
                <DataTable 
                    data={incidents} 
                    columns={columns} 
                    searchable={true} 
                    searchKey="entity" 
                    searchPlaceholder="Search entities or subjects..."
                />
            </div>

            {/* Compliance Inspector Modal */}
            <Modal isOpen={!!selectedIncident} onClose={() => { setSelectedIncident(null); setInvestigationNote(""); setDocumentUploaded(false); }} title={`Compliance Inspector: ${selectedIncident?.id ?? ""}`}>
                {selectedIncident && (
                    <div className="space-y-4">
                        <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Subject Entity</p>
                                <p className="text-sm font-bold text-foreground text-primary">{selectedIncident.entity}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Incident Type</p>
                                <p className="text-sm font-bold text-foreground">{formatType(selectedIncident.type)}</p>
                            </div>
                            
                            <div className="col-span-2 pt-2 border-t border-border mt-1">
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">Detection Logic</p>
                                <p className="text-xs text-foreground/80 font-mono leading-relaxed bg-background p-2 rounded border border-border">{selectedIncident.description}</p>
                            </div>
                        </div>

                        {/* Action Workflow */}
                        {(selectedIncident.status === "open" || selectedIncident.status === "investigating" || selectedIncident.status === "pending") ? (
                            <div className="space-y-4">
                                {/* KYC/AML Simulated Document Requirement */}
                                {(selectedIncident.type === "aml_alert" || selectedIncident.type === "kyc_review" || selectedIncident.type === "sar_filing") && (
                                    <div className={`p-4 rounded-xl border transition-colors ${documentUploaded ? "bg-emerald-500/10 border-emerald-500/30" : "bg-primary/5 border-primary/20 border-dashed"}`}>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className={`text-sm font-bold ${documentUploaded ? "text-emerald-400" : "text-primary"}`}>Due Diligence Documentation</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">{documentUploaded ? "Verified passport and proof of funds uploaded." : "Upload required Identity/Source of Wealth files to clear."}</p>
                                            </div>
                                            {!documentUploaded ? (
                                                <button onClick={() => setDocumentUploaded(true)} className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5">
                                                    <UploadCloud className="w-3.5 h-3.5" /> Upload File
                                                </button>
                                            ) : (
                                                <CheckCircle className="w-5 h-5 text-emerald-500" />
                                            )}
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-foreground tracking-wide uppercase">Compliance Officer Notes</label>
                                    <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px]" placeholder="Provide regulatory justification for resolution..." value={investigationNote} onChange={(e) => setInvestigationNote(e.target.value)} />
                                    
                                    <div className="flex gap-2 pt-2 border-t border-border mt-4">
                                        <button onClick={() => handleActionSubmit("cleared")} disabled={investigationNote.length < 5 || (['aml_alert', 'kyc_review'].includes(selectedIncident.type) && !documentUploaded)} className="flex-1 py-2.5 rounded-lg text-xs font-bold transition-all disabled:opacity-50 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10">
                                            Clear Subject (No Action)
                                        </button>
                                        <button onClick={() => handleActionSubmit("completed")} disabled={investigationNote.length < 5} className="flex-1 py-2.5 rounded-lg text-xs font-bold bg-primary hover:bg-primary/90 transition-all text-white disabled:opacity-50 shadow-lg shadow-primary/20">
                                            {selectedIncident.type === "sar_filing" ? "File SAR Record" : "Submit Regulatory Review"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="p-5 bg-foreground/[0.02] border border-border rounded-xl text-center flex flex-col items-center">
                                <CheckCircle className="w-10 h-10 text-emerald-500 mb-3" />
                                <p className="text-sm font-bold text-foreground">Compliance Sequence Concluded</p>
                                <p className="text-xs text-muted-foreground mt-1">This dossier has been closed and locked for audit.</p>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
