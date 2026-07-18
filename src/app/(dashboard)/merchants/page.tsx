"use client";

import { useState } from "react";
import { mockMerchants } from "@/data/mock-data";
import { Store, Plus, Eye, Edit, AlertTriangle, CheckCircle, Save, ShieldBan, Flag, ChevronRight, Activity, TrendingUp, Key, X } from "lucide-react";
import { formatCurrency, getStatusColor, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type MerchantType = typeof mockMerchants[0];

export default function MerchantsPage() {
    const [merchants, setMerchants] = useState<MerchantType[]>(mockMerchants);
    const [selectedMerchant, setSelectedMerchant] = useState<MerchantType | null>(null);
    const [modalMode, setModalMode] = useState<"profile" | "action_confirm" | "create" | null>(null);

    const [filterStatus, setFilterStatus] = useState<string>("all");
    const [filterVerified, setFilterVerified] = useState<string>("all");

    // Extensibility states
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<Partial<MerchantType>>({});

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredMerchants = merchants.filter(m => {
        if (filterStatus !== "all" && m.status !== filterStatus) return false;
        if (filterVerified !== "all") {
            const isVerified = filterVerified === "true";
            if (m.verified !== isVerified) return false;
        }
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedMerchant || !actionConfig) return;

        let targetStatus = selectedMerchant.status;
        let isVerified = selectedMerchant.verified;

        switch (actionConfig.type) {
            case "suspend": targetStatus = "suspended"; break;
            case "activate": targetStatus = "active"; break;
            case "verify": isVerified = true; break;
            case "unverify": isVerified = false; break;
        }

        const updated = merchants.map(m =>
            m.id === selectedMerchant.id ? { ...m, status: targetStatus, verified: isVerified } : m
        );

        setMerchants(updated);
        setSelectedMerchant(updated.find(m => m.id === selectedMerchant.id) || null);

        // Return to profile
        setModalMode("profile");
        setActionConfig(null);
    };

    const handleEditSave = () => {
        if (!selectedMerchant) return;
        const updatedMerchant = { ...selectedMerchant, ...editForm };

        const updatedData = merchants.map(m =>
            m.id === selectedMerchant.id ? updatedMerchant : m
        );

        setMerchants(updatedData);
        setSelectedMerchant(updatedMerchant);
        setIsEditing(false);
    };

    const handleCreateSave = () => {
        const newMerchant: MerchantType = {
            id: `MER-00${merchants.length + 1}`,
            name: editForm.name || "New Merchant Platform",
            category: editForm.category || "General Commerce",
            status: "pending",
            verified: false,
            totalTransactions: 0,
            totalRevenue: 0,
            riskScore: 0,
            createdAt: new Date().toISOString().split('T')[0],
            email: editForm.email || "",
            country: editForm.country || "United States"
        };
        setMerchants([newMerchant, ...merchants]);
        setModalMode(null);
        setEditForm({});
    };

    const toggleEditMode = () => {
        if (!isEditing && selectedMerchant) {
            setEditForm(selectedMerchant);
        }
        setIsEditing(!isEditing);
    };

    const columns: ColumnDef<MerchantType>[] = [
        {
            key: "name",
            header: "Merchant Name",
            sortable: true,
            className: "w-[25%]",
            render: (m) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Store className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground/85">{m.name}</span>
                        <span className="text-[10px] text-[#4a3f55] uppercase tracking-wider">{m.country}</span>
                    </div>
                </div>
            )
        },
        {
            key: "category",
            header: "Category",
            sortable: true,
            render: (m) => <span className="text-xs font-semibold text-[#9b8fa0] px-2.5 py-1 bg-foreground/[0.03] rounded-md">{m.category}</span>
        },
        {
            key: "status",
            header: "Platform Status",
            sortable: true,
            render: (m) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getStatusColor(m.status)}`}>{m.status}</span>
        },
        {
            key: "verified",
            header: "Verified",
            sortable: true,
            render: (m) => (
                <div className="flex justify-center w-8">
                    {m.verified ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-amber-400" />}
                </div>
            )
        },
        {
            key: "totalTransactions",
            header: "Tx Volume",
            sortable: true,
            render: (m) => <span className="text-sm font-medium text-foreground/80">{m.totalTransactions.toLocaleString()}</span>
        },
        {
            key: "totalRevenue",
            header: "Revenue Generated",
            sortable: true,
            render: (m) => <span className="text-sm font-bold text-emerald-400 drop-shadow-sm">{formatCurrency(m.totalRevenue)}</span>
        },
        {
            key: "riskScore",
            header: "Risk Index",
            sortable: true,
            render: (m) => (
                <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 rounded-full bg-foreground/5 overflow-hidden">
                        <div className={`h-full rounded-full ${m.riskScore > 50 ? "bg-rose-500" : m.riskScore > 20 ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${m.riskScore}%` }} />
                    </div>
                    <span className={`text-[10px] font-bold ${m.riskScore > 50 ? "text-rose-500" : m.riskScore > 20 ? "text-amber-500" : "text-emerald-500"}`}>{m.riskScore}</span>
                </div>
            )
        },
        {
            key: "actions",
            header: "Manage",
            render: (m) => (
                <div className="flex items-center justify-end gap-1">
                    <button
                        onClick={() => { setSelectedMerchant(m); setIsEditing(false); setModalMode("profile"); }}
                        className="p-1.5 rounded-lg border border-transparent hover:border-border hover:bg-foreground/5 transition-colors"
                        title="View Merchant Profile"
                    >
                        <Eye className="w-3.5 h-3.5 text-[#6b5f75]" />
                    </button>
                    <button
                        onClick={() => { setSelectedMerchant(m); setEditForm(m); setIsEditing(true); setModalMode("profile"); }}
                        className="p-1.5 rounded-lg border border-transparent hover:border-border hover:bg-foreground/5 transition-colors"
                        title="Edit Details"
                    >
                        <Edit className="w-3.5 h-3.5 text-[#6b5f75]" />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Merchant Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Deploy, verify, and orchestrate high-volume merchant networks</p>
                </div>
                <button
                    onClick={() => { setEditForm({}); setModalMode("create"); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Onboard Merchant
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Network", value: "1,245" },
                    { label: "Verified & Active", value: "1,180" },
                    { label: "Pending Analysis", value: "42" },
                    { label: "Suspended", value: "23" },
                ].map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-5 border border-border">
                        <p className="text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
                        <p className="text-[11px] font-bold text-[#6b5f75] uppercase tracking-wider mt-1">{s.label}</p>
                    </div>
                ))}
            </div>

            <DataTable
                data={filteredMerchants}
                columns={columns}
                searchable={true}
                searchKey="name"
                searchPlaceholder="Search merchants by operational name..."
                itemsPerPage={10}
                renderFilters={
                    <>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">Global Status</option>
                            <option value="active">Active Networks</option>
                            <option value="pending">Pending Analysis</option>
                            <option value="suspended">Suspended</option>
                        </select>
                        <select
                            value={filterVerified}
                            onChange={(e) => setFilterVerified(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All Verification States</option>
                            <option value="true">Fully Verified</option>
                            <option value="false">Unverified Options</option>
                        </select>
                    </>
                }
            />

            {/* Interactive Desktop Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "profile" ? "Merchant Operations Desk" : modalMode === "create" ? "Establish New Merchant Platform" : "Confirm Platform Action"}
                size={modalMode === "profile" || modalMode === "create" ? "lg" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("profile") : (setModalMode(null), setIsEditing(false))} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "profile" ? "Dismiss" : "Cancel"}
                        </button>
                        {modalMode === "profile" && isEditing && (
                            <button onClick={handleEditSave} className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg transition-all shadow-md flex items-center gap-2">
                                <Save className="w-4 h-4" /> Save Configuration
                            </button>
                        )}
                        {modalMode === "create" && (
                            <button onClick={handleCreateSave} className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg transition-all shadow-md flex items-center gap-2">
                                <Save className="w-4 h-4" /> Provision Merchant
                            </button>
                        )}
                        {modalMode === "action_confirm" && actionConfig && (
                            <button
                                onClick={confirmAction}
                                disabled={actionConfig.requireReason && actionReason.trim().length < 10}
                                className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${!actionConfig.requireReason || actionReason.trim().length >= 10 ? actionConfig.color : 'bg-slate-500 opacity-50 cursor-not-allowed'}`}>
                                Execute Override <ChevronRight className="w-4 h-4" />
                            </button>
                        )}
                    </>
                }
            >
                {modalMode === "profile" && selectedMerchant && (
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Sidebar */}
                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="flex flex-col items-center text-center p-6 border border-border bg-foreground/[0.02] rounded-2xl">
                                <div className="w-20 h-20 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-4">
                                    <Store className="w-10 h-10 text-amber-500" />
                                </div>
                                <h2 className="text-xl font-bold text-foreground tracking-tight">{selectedMerchant.name}</h2>
                                <p className="text-xs text-muted-foreground font-mono mt-1">{selectedMerchant.id}</p>

                                <div className="mt-4 flex gap-2">
                                    <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${getStatusColor(selectedMerchant.status)}`}>
                                        {selectedMerchant.status}
                                    </span>
                                    {selectedMerchant.verified && (
                                        <span className="px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border bg-emerald-500/10 text-emerald-500 border-emerald-500/20 flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> KYC/KYB
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl space-y-3">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Platform Administration</p>

                                <button
                                    onClick={toggleEditMode}
                                    className={`w-full flex items-center gap-2 p-2.5 rounded-lg border text-xs font-bold transition-colors ${isEditing ? "bg-primary/10 text-primary border-primary/20" : "bg-foreground/[0.04] text-foreground hover:bg-foreground/10 border-border"
                                        }`}
                                >
                                    <Edit className="w-4 h-4" /> {isEditing ? "Cancel Editing" : "Modify Record"}
                                </button>

                                {selectedMerchant.verified ? (
                                    <button onClick={() => handleAction("unverify", "Revoke Verification", "Remove the 'Fully Verified' status from this merchant, severely limiting transaction capacities.", "bg-amber-600", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-bold transition-colors border border-amber-500/20">
                                        <AlertTriangle className="w-4 h-4" /> Revoke Verification
                                    </button>
                                ) : (
                                    <button onClick={() => handleAction("verify", "Verify Merchant", "Bypass AI document scanning and forcefully verify this Merchant profile.", "bg-emerald-600", false)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20">
                                        <CheckCircle className="w-4 h-4" /> Force Verification
                                    </button>
                                )}

                                {selectedMerchant.status !== "suspended" && (
                                    <button onClick={() => handleAction("suspend", "Suspend Merchant", "Sever this merchant from the payment gateway and block all fund ingestion API routes.", "bg-rose-600", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/20">
                                        <ShieldBan className="w-4 h-4" /> Suspend Merchant
                                    </button>
                                )}
                                {selectedMerchant.status === "suspended" && (
                                    <button onClick={() => handleAction("activate", "Reactivate Merchant", "Restore payment gateway processing for this merchant.", "bg-primary", false)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20">
                                        <Activity className="w-4 h-4" /> Unsuspend Merchant
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="w-full md:w-2/3 flex flex-col gap-6">

                            {/* Performance Strip */}
                            <div className="flex gap-4 p-4 border border-border rounded-xl bg-gradient-to-r from-primary/5 to-transparent">
                                <div className="flex-1">
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Lifetime Pipeline</p>
                                    <p className="text-xl font-bold text-foreground flex items-center gap-2">
                                        {formatCurrency(selectedMerchant.totalRevenue)}
                                    </p>
                                </div>
                                <div className="w-px bg-border"></div>
                                <div className="flex-1">
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Total Txns</p>
                                    <p className="text-xl font-bold text-foreground">
                                        {selectedMerchant.totalTransactions.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            {/* Details Frame */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4" /> Organizational Metadata
                                </h3>

                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Legal Name</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-semibold text-foreground">{selectedMerchant.name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Industry Category</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.category || ""} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-semibold text-foreground">{selectedMerchant.category}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Support Email</p>
                                        {isEditing ? (
                                            <input type="email" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-medium text-foreground truncate">{selectedMerchant.email}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Operating Country</p>
                                        {isEditing ? (
                                            <select className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.country || ""} onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}>
                                                <option value="United States">United States</option>
                                                <option value="Nigeria">Nigeria</option>
                                                <option value="Kenya">Kenya</option>
                                                <option value="UK">United Kingdom</option>
                                                <option value="India">India</option>
                                                <option value="South Africa">South Africa</option>
                                            </select>
                                        ) : (
                                            <p className="font-medium text-foreground">{selectedMerchant.country}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Create New Merchant UI */}
                {modalMode === "create" && (
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="flex flex-col items-center text-center p-6 border border-border bg-foreground/[0.02] rounded-2xl">
                                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                                    <Store className="w-10 h-10 text-primary" />
                                </div>
                                <h2 className="text-xl font-bold text-foreground tracking-tight">{editForm.name || "Draft Merchant"}</h2>
                                <p className="text-xs font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-1 rounded mt-2">Pending Provision</p>
                            </div>
                        </div>
                        <div className="w-full md:w-2/3 flex flex-col gap-6">
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Organizational Metadata</h3>
                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Legal Name</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                            placeholder="Enter Legal Name" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Industry Category</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.category || ""} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                            placeholder="e.g. Technology" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Support Email</p>
                                        <input type="email" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                            placeholder="support@merchant.com" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Operating Country</p>
                                        <select className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.country || "United States"} onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}>
                                            <option value="United States">United States</option>
                                            <option value="Nigeria">Nigeria</option>
                                            <option value="Kenya">Kenya</option>
                                            <option value="UK">United Kingdom</option>
                                            <option value="India">India</option>
                                            <option value="South Africa">South Africa</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Confirm Action Content */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="space-y-4 p-2 text-center">
                        <div className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ${actionConfig.color.replace('bg-', 'bg-').replace('600', '500/20')} border ${actionConfig.color.replace('bg-', 'border-').replace('600', '500/30')}`}>
                            <AlertTriangle className={`w-8 h-8 ${actionConfig.color.replace('bg-', 'text-').replace('600', '500')}`} />
                        </div>
                        <h3 className="text-xl font-bold text-foreground">{actionConfig.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed px-4">
                            You are requesting to execute the <strong className="text-foreground">{actionConfig.title}</strong> protocol against <strong className="text-foreground font-mono">{selectedMerchant?.id}</strong>. {actionConfig.desc}
                        </p>

                        {actionConfig.requireReason && (
                            <div className="mt-6 pt-4 border-t border-border/50 text-left">
                                <label className="block text-xs font-bold text-foreground mb-2">Audit Justification Required</label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder="Enter authorization reasoning for immutable audit trails (min 10 chars)..."
                                    className="w-full h-24 p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 resize-none"
                                />
                                {actionReason.length > 0 && actionReason.length < 10 && (
                                    <p className="text-xs text-rose-500 mt-1 font-medium flex items-center gap-1"><X className="w-3 h-3" /> Minimum 10 characters required</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
