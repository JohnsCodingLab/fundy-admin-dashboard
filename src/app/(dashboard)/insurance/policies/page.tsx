"use client";

import { useState } from "react";
import { mockInsurancePolicies } from "@/data/mock-data";
import { ShieldCheck, Eye, Activity, Smartphone, Car, Home, Heart, Plane, Briefcase, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type InsuranceType = typeof mockInsurancePolicies[0];

export default function InsurancePage() {
    const [policies, setPolicies] = useState<InsuranceType[]>(mockInsurancePolicies);
    const [selectedPolicy, setSelectedPolicy] = useState<InsuranceType | null>(null);

    const totalPremiums = policies.filter(p => p.status === 'active').reduce((s, p) => s + p.premium, 0);
    const totalCoverage = policies.filter(p => p.status === 'active').reduce((s, p) => s + p.coverage, 0);
    const pendingApps = policies.filter(p => p.status === 'pending_approval').length;
    const paidClaims = policies.filter((p) => p.claimStatus === 'paid').reduce((s, p) => s + (p.claimAmount || 0), 0);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "pending_approval": return "text-sky-500 bg-sky-500/10 border-sky-500/20";
            case "suspended": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "expired": 
            case "lapsed": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-foreground bg-foreground/10 border-border";
        }
    };

    const getClaimColor = (status: string) => {
        switch (status) {
            case "under_review": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "approved":
            case "paid": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "rejected": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-[#6b5f75] bg-foreground/5 border-border";
        }
    };

    const getAssetIcon = (type: string) => {
        switch (type) {
            case "Gadget": return <Smartphone className="w-4 h-4 text-purple-500" />;
            case "Vehicle": return <Car className="w-4 h-4 text-amber-500" />;
            case "Property": return <Home className="w-4 h-4 text-rose-500" />;
            case "Health": return <Heart className="w-4 h-4 text-emerald-500" />;
            case "Travel": return <Plane className="w-4 h-4 text-sky-500" />;
            case "Life": return <Briefcase className="w-4 h-4 text-primary" />;
            default: return <ShieldCheck className="w-4 h-4 text-foreground" />;
        }
    };

    const handleAction = (action: "approve" | "reject" | "suspend") => {
        if (!selectedPolicy) return;
        
        const updated = policies.map(p => {
            if (p.id === selectedPolicy.id) {
                if (action === "approve") return { ...p, claimStatus: "paid" as const };
                if (action === "reject") return { ...p, claimStatus: "rejected" as const, status: "active" as const };
                if (action === "suspend") return { ...p, status: "suspended" as const };
            }
            return p;
        });

        setPolicies(updated);
        setSelectedPolicy(null);
    };

    const handleApproveApp = () => {
        if (!selectedPolicy) return;
        setPolicies(policies.map(p => p.id === selectedPolicy.id ? { ...p, status: "active" as const } : p));
        setSelectedPolicy(null);
    };

    const handleRejectApp = () => {
        if (!selectedPolicy) return;
        setPolicies(policies.map(p => p.id === selectedPolicy.id ? { ...p, status: "lapsed" as const } : p)); // Or deleted
        setSelectedPolicy(null);
    };

    const columns: ColumnDef<InsuranceType>[] = [
        {
            key: "holder",
            header: "Policy & Holder",
            className: "w-[20%]",
            render: (p) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground">{p.holder}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{p.accountId} • {p.id}</span>
                </div>
            )
        },
        {
            key: "asset",
            header: "Insured Asset & Plan",
            render: (p) => (
                <div className="flex items-start gap-2 max-w-[220px]">
                    <div className="w-8 h-8 rounded-lg bg-foreground/5 border border-border flex items-center justify-center shrink-0">
                        {getAssetIcon(p.type)}
                    </div>
                    <div className="flex flex-col gap-0.5 w-full">
                        <span className="text-xs font-bold text-foreground truncate">{p.assetIdentifier}</span>
                        <div className="flex items-center gap-1.5 opacity-80 mt-0.5">
                            <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{p.planName}</span>
                            <span className="w-1 h-1 rounded bg-muted-foreground/50"></span>
                            <span className="text-[9px] text-muted-foreground uppercase tracking-widest">{p.provider}</span>
                        </div>
                    </div>
                </div>
            )
        },
        {
            key: "premium",
            header: "Premium",
            render: (p) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{formatCurrency(p.premium)}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">/ {p.billingCycle}</span>
                </div>
            )
        },
        {
            key: "coverage",
            header: "Total Coverage",
            render: (p) => <span className="text-sm font-bold text-emerald-500 drop-shadow-sm">{formatCurrency(p.coverage)}</span>
        },
        {
            key: "status",
            header: "Policy State",
            render: (p) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(p.status)}`}>{p.status}</span>
        },
        {
            key: "claimStatus",
            header: "Claim Event",
            render: (p) => (
                <span className={`flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${getClaimColor(p.claimStatus)}`}>
                    {p.claimStatus === 'under_review' ? <Activity className="w-3 h-3 animate-pulse" /> : 
                     p.claimStatus === 'paid' ? <CheckCircle className="w-3 h-3" /> :
                     p.claimStatus === 'rejected' ? <XCircle className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                    {p.claimStatus.replace('_', ' ')}
                </span>
            )
        },
        {
            key: "actions",
            header: "Adjustments",
            render: (p) => (
                <div className="flex items-center justify-end">
                    <button 
                        onClick={() => setSelectedPolicy(p)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border transition-all text-[11px] font-bold shadow-sm ${p.claimStatus === 'under_review' ? 'bg-amber-500 text-white hover:bg-amber-600 border-transparent shadow-amber-500/20' : p.status === 'pending_approval' ? 'bg-sky-500 text-white hover:bg-sky-600 border-transparent shadow-sky-500/20' : 'bg-background hover:bg-foreground/5 text-foreground'}`}
                    >
                        {p.claimStatus === 'under_review' ? <AlertTriangle className="w-3.5 h-3.5" /> : p.status === 'pending_approval' ? <ShieldCheck className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-primary" />} 
                        {p.claimStatus === 'under_review' ? 'Interceptor' : p.status === 'pending_approval' ? 'Underwrite' : 'Audit'}
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-emerald-500" /> Insurance Operations</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Underwriting matrix, policy lifecycle tracker, and claims adjustment terminal.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-foreground">{formatCurrency(totalPremiums)}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Active Premium Run-Rate</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-emerald-500">{formatCurrency(totalCoverage)}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Gross Insured Liabilities</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-sky-500/20 bg-sky-500/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-sky-500/10 rounded-full blur-2xl -mr-4 -mt-4"></div>
                    <p className="text-2xl font-bold tracking-tight text-sky-500 z-10 relative">{pendingApps}</p>
                    <p className="text-[10px] font-bold text-sky-500/80 uppercase tracking-wider mt-1 border-t border-sky-500/20 pt-2 z-10 relative">SLA Pending Applications</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border relative overflow-hidden">
                    <p className="text-2xl font-bold tracking-tight text-rose-500 z-10 relative">{formatCurrency(paidClaims)}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2 z-10 relative">YTD Payout Leakage</p>
                </div>
            </div>

            <div className="border border-border bg-foreground/[0.02] rounded-xl overflow-hidden mt-6">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground">Underwriting Registry</h3>
                </div>
                <div className="p-4">
                    <DataTable
                        data={policies}
                        columns={columns}
                        searchable={true}
                        searchKey="holder"
                        searchPlaceholder="Query policy holder, asset block, or account ID..."
                        itemsPerPage={10}
                    />
                </div>
            </div>

            <Modal
                isOpen={selectedPolicy !== null}
                onClose={() => setSelectedPolicy(null)}
                title={selectedPolicy?.status === 'pending_approval' ? 'Underwriting Approval Queue' : selectedPolicy?.claimStatus === 'under_review' ? 'Claims Adjustment Terminal' : 'Policy Audit Inspector'}
                size="lg"
                footer={
                    <>
                        <button onClick={() => setSelectedPolicy(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                    </>
                }
            >
                {selectedPolicy && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-8 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none ${selectedPolicy.status === 'pending_approval' ? 'bg-sky-500/10' : selectedPolicy.claimStatus === 'under_review' ? 'bg-amber-500/10' : 'bg-primary/5'}`}></div>
                            
                            <div className="bg-background border border-border p-4 rounded-xl shadow-sm z-10 mb-4 flex items-center gap-3">
                                <div className="p-3 bg-foreground/5 rounded-lg shrink-0">
                                    {getAssetIcon(selectedPolicy.type)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold">{selectedPolicy.assetIdentifier}</span>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <span className="text-[9px] text-primary font-bold uppercase tracking-widest">{selectedPolicy.planName} Plan</span>
                                        <span className="text-[9px] text-muted-foreground uppercase tracking-widest">{selectedPolicy.type} Class Cover</span>
                                    </div>
                                </div>
                            </div>

                            <h2 className="text-xl font-bold text-foreground z-10">{selectedPolicy.holder}</h2>
                            <p className="text-xs text-muted-foreground mt-1 z-10 font-mono tracking-widest">{selectedPolicy.accountId} • {selectedPolicy.id}</p>
                            
                            <div className="flex items-center gap-2 mt-4 z-10">
                                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(selectedPolicy.status)}`}>
                                    Policy: {selectedPolicy.status}
                                </span>
                                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getClaimColor(selectedPolicy.claimStatus)}`}>
                                    Claim: {selectedPolicy.claimStatus.replace('_', ' ')}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Underwriter</span>
                                <span className="text-sm font-bold text-foreground block truncate">{selectedPolicy.provider}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Premium Tranche</span>
                                <span className="text-lg font-bold text-foreground block">{formatCurrency(selectedPolicy.premium)}</span>
                                <span className="text-[10px] text-primary block mt-1 uppercase font-bold tracking-wider">{selectedPolicy.billingCycle} Collection</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background border-emerald-500/20 bg-emerald-500/5">
                                <span className="text-[10px] text-emerald-500 uppercase tracking-wider font-bold block mb-1">Max Ceiling</span>
                                <span className="text-lg font-bold text-emerald-500 block">{formatCurrency(selectedPolicy.coverage)}</span>
                                <span className="text-[10px] text-emerald-500/70 block mt-1 uppercase font-bold tracking-wider">Gross Liability</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Active Cycle</span>
                                <span className="text-[11px] font-mono font-bold text-foreground block mt-1">{formatDate(selectedPolicy.startDate)}</span>
                                <span className="text-[11px] font-mono font-bold text-muted-foreground block mt-0.5">{formatDate(selectedPolicy.endDate)}</span>
                            </div>
                        </div>

                        {selectedPolicy.claimStatus === "under_review" && selectedPolicy.claimAmount && (
                            <div className="border border-amber-500/30 bg-amber-500/10 rounded-xl p-5 space-y-4 fade-in">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-amber-500 uppercase tracking-widest">Adjuster Action Required</span>
                                        <span className="text-xs text-amber-600/80 dark:text-amber-500/80 mt-1 leading-relaxed">
                                            The insured entity has filed a claim on this protocol for {formatCurrency(selectedPolicy.claimAmount)}. As an admin, you must arbitrate this liability based on underwriter compliance data and digital footprint forensics.
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 pt-4 border-t border-amber-500/20">
                                    <button 
                                        onClick={() => handleAction("approve")}
                                        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle className="w-4 h-4" /> Approve (Payout)
                                    </button>
                                    <button 
                                        onClick={() => handleAction("reject")}
                                        className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 rounded-lg transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                                    >
                                        <XCircle className="w-4 h-4" /> Reject Claim
                                    </button>
                                    <button 
                                        onClick={() => handleAction("suspend")}
                                        className="w-full py-2.5 bg-background border border-border hover:bg-foreground/5 text-foreground rounded-lg transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                                    >
                                        <ShieldCheck className="w-4 h-4" /> Deep Suspend
                                    </button>
                                </div>
                            </div>
                        )}
                        {selectedPolicy.status === "pending_approval" && (
                            <div className="border border-sky-500/30 bg-sky-500/10 rounded-xl p-5 space-y-4 fade-in mt-4">
                                <div className="flex items-start gap-3">
                                    <ShieldCheck className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-sky-500 uppercase tracking-widest">Manual Underwriting Required</span>
                                        <span className="text-xs text-sky-600/80 dark:text-sky-500/80 mt-1 leading-relaxed">
                                            The user has applied for the {selectedPolicy.planName} tier cover of {formatCurrency(selectedPolicy.coverage)}. Please conduct external AML and Risk-Assessment checks.
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 pt-4 border-t border-sky-500/20">
                                    <button 
                                        onClick={handleApproveApp}
                                        className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle className="w-4 h-4" /> Approve & Bind Policy
                                    </button>
                                    <button 
                                        onClick={handleRejectApp}
                                        className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 rounded-lg transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
                                    >
                                        <XCircle className="w-4 h-4" /> Reject Application
                                    </button>
                                </div>
                            </div>
                        )}
                        
                    </div>
                )}
            </Modal>
        </div>
    );
}
