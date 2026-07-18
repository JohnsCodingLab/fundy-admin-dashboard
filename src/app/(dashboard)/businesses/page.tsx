"use client";

import { useState } from "react";
import { mockBusinesses } from "@/data/mock-data";
import { Building2, Plus, Eye, Edit, CheckCircle, Clock, XCircle, Save, ShieldBan, Activity, ChevronRight, AlertTriangle, Briefcase, FileText, MapPin, Mail, Phone, Image as ImageIcon } from "lucide-react";
import { getStatusColor, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { SearchableSelect } from "@/components/ui/searchable-select";

type BusinessType = typeof mockBusinesses[0];

const INDUSTRY_OPTIONS = ["Information Technology", "Trading", "E-commerce", "P2P Platform", "Energy", "Real Estate", "Healthcare", "Financial Services"];
const COUNTRY_OPTIONS = ["United States", "Nigeria", "United Kingdom", "Sweden", "Morocco", "Australia", "India", "South Africa"];

export default function BusinessesPage() {
    const [businesses, setBusinesses] = useState<BusinessType[]>(mockBusinesses);
    const [selectedBusiness, setSelectedBusiness] = useState<BusinessType | null>(null);
    const [modalMode, setModalMode] = useState<"profile" | "action_confirm" | "create" | null>(null);

    const [filterStatus, setFilterStatus] = useState<string>("all");
    const [filterKyb, setFilterKyb] = useState<string>("all");
    const [filterIndustry, setFilterIndustry] = useState<string>("all");

    // Extensibility states
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<Partial<BusinessType>>({});

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const filteredBusinesses = businesses.filter(b => {
        if (filterStatus !== "all" && b.status !== filterStatus) return false;
        if (filterKyb !== "all" && b.kybStatus !== filterKyb) return false;
        if (filterIndustry !== "all" && b.industry !== filterIndustry) return false;
        return true;
    });

    const stats = [
        { label: "Total Corporate Entities", value: businesses.length.toString(), icon: Building2, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
        { label: "Active Operational", value: businesses.filter(b => b.status === "active").length.toString(), icon: Activity, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
        { label: "Pending KYB Review", value: businesses.filter(b => b.kybStatus === "pending" || b.kybStatus === "review").length.toString(), icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
        { label: "Suspended Entities", value: businesses.filter(b => b.status === "inactive" || b.status === "suspended").length.toString(), icon: ShieldBan, color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" }
    ];

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedBusiness || !actionConfig) return;

        let targetStatus = selectedBusiness.status;
        let targetKyb = selectedBusiness.kybStatus;

        switch (actionConfig.type) {
            case "suspend": targetStatus = "inactive"; break;
            case "activate": targetStatus = "active"; break;
            case "approve_kyb": targetKyb = "approved"; break;
            case "reject_kyb": targetKyb = "rejected"; break;
            case "review_kyb": targetKyb = "review"; break;
        }

        const updated = businesses.map(b =>
            b.id === selectedBusiness.id ? { ...b, status: targetStatus, kybStatus: targetKyb as typeof b.kybStatus } : b
        );

        setBusinesses(updated);
        setSelectedBusiness(updated.find(b => b.id === selectedBusiness.id) || null);

        // Return to profile
        setModalMode("profile");
        setActionConfig(null);
    };

    const handleEditSave = () => {
        if (!selectedBusiness) return;
        const updatedBusiness = { ...selectedBusiness, ...editForm };

        const updatedData = businesses.map(b =>
            b.id === selectedBusiness.id ? updatedBusiness : b
        );

        setBusinesses(updatedData);
        setSelectedBusiness(updatedBusiness);
        setIsEditing(false);
    };

    const handleCreateSave = () => {
        const newBusiness: BusinessType = {
            id: `BUS-00${businesses.length + 1}`,
            name: editForm.name || "New Corporate Entity",
            type: editForm.type || "LLC",
            registrationNumber: editForm.registrationNumber || "PENDING-REG",
            kybStatus: "pending",
            directors: editForm.directors || ["Unassigned Director"],
            status: "active",
            createdAt: new Date().toISOString().split('T')[0],
            country: editForm.country || "United States",
            email: editForm.email || "",
            phone: editForm.phone || "",
            address: editForm.address || "",
            logo: editForm.logo || "",
            industry: editForm.industry || "Information Technology"
        };
        setBusinesses([newBusiness, ...businesses]);
        setModalMode(null);
        setEditForm({});
    };

    const toggleEditMode = () => {
        if (!isEditing && selectedBusiness) {
            setEditForm(selectedBusiness);
        }
        setIsEditing(!isEditing);
    };

    const columns: ColumnDef<BusinessType>[] = [
        {
            key: "name",
            header: "Business Name",
            sortable: true,
            className: "w-[25%]",
            render: (b) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center overflow-hidden border border-blue-500/20">
                        {b.logo ? (
                            <img src={b.logo} alt={b.name} className="w-full h-full object-cover" onError={(e) => { (e.target as any).style.display = 'none'; (e.target as any).nextSibling.style.display = 'flex'; }} />
                        ) : null}
                        <Building2 className={`w-4 h-4 text-blue-500 ${b.logo ? 'hidden' : 'block'}`} />
                    </div>
                    <div className="flex flex-col max-w-[140px]">
                        <span className="text-sm font-bold text-foreground/85 truncate">{b.name}</span>
                        <span className="text-[10px] text-[#4a3f55] uppercase tracking-wider truncate">{b.country}</span>
                    </div>
                </div>
            )
        },
        {
            key: "type",
            header: "Business Type",
            sortable: true,
            render: (b) => <span className="text-xs font-semibold text-[#9b8fa0] bg-foreground/[0.03] px-2.5 py-1 rounded-md">{b.type}</span>
        },
        {
            key: "industry",
            header: "Industry",
            sortable: true,
            render: (b) => <span className="text-xs font-medium text-foreground/75 truncate max-w-[120px] block">{b.industry || 'N/A'}</span>
        },
        {
            key: "registrationNumber",
            header: "Registration Number",
            sortable: true,
            render: (b) => <code className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-wider border border-primary/20">{b.registrationNumber}</code>
        },
        {
            key: "kybStatus",
            header: "KYB Check",
            sortable: true,
            render: (b) => (
                <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded border w-fit ${b.kybStatus === "approved" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                    b.kybStatus === "pending" ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                        b.kybStatus === "review" ? "bg-primary/10 text-primary border-primary/20" :
                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    }`}>
                    {b.kybStatus === "approved" ? <CheckCircle className="w-3 h-3" /> :
                        b.kybStatus === "pending" ? <Clock className="w-3 h-3" /> :
                            <XCircle className="w-3 h-3" />}
                    {b.kybStatus}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (b) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md border ${getStatusColor(b.status)}`}>{b.status}</span>
        },
        {
            key: "actions",
            header: "Manage",
            render: (b) => (
                <div className="flex items-center justify-end gap-1">
                    <button
                        onClick={() => { setSelectedBusiness(b); setIsEditing(false); setModalMode("profile"); }}
                        className="p-1.5 rounded-lg border border-transparent hover:border-border hover:bg-foreground/5 transition-colors"
                        title="View Business Profile"
                    >
                        <Eye className="w-3.5 h-3.5 text-[#6b5f75]" />
                    </button>
                    <button
                        onClick={() => { setSelectedBusiness(b); setEditForm(b); setIsEditing(true); setModalMode("profile"); }}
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
                    <h1 className="text-2xl font-bold text-foreground">Business Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage corporate entities, KYB verification pipelines, and ultimate beneficial owners (UBOs)</p>
                </div>
                <button
                    onClick={() => { setEditForm({}); setModalMode("create"); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Add Corporate Entity
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border p-4 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-primary/50 transition-colors">
                        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100 ${stat.bg}`}></div>
                        <div className="flex items-center justify-between mb-4 z-10">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${stat.bg} ${stat.border}`}>
                                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                            </div>
                        </div>
                        <div className="z-10">
                            <h3 className="text-2xl font-bold text-foreground mb-1">{stat.value}</h3>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <DataTable
                data={filteredBusinesses}
                columns={columns}
                searchable={true}
                searchKey="name"
                searchPlaceholder="Search corporate entities by business name..."
                itemsPerPage={10}
                renderFilters={
                    <>
                        {/* Status Filter */}
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">Global Operational Status</option>
                            <option value="active">Active Corporations</option>
                            <option value="inactive">Suspended / Inactive</option>
                        </select>
                        <select
                            value={filterKyb}
                            onChange={(e) => setFilterKyb(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All KYB Pipelines</option>
                            <option value="approved">KYB Approved</option>
                            <option value="pending">KYB Pending Docs</option>
                            <option value="review">KYB In Manual Review</option>
                            <option value="rejected">KYB Rejected</option>
                        </select>
                        <select
                            value={filterIndustry}
                            onChange={(e) => setFilterIndustry(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer max-w-[140px] truncate"
                        >
                            <option value="all">All Industries</option>
                            {INDUSTRY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                    </>
                }
            />

            {/* Interactive Desktop Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "profile" ? "Corporate Operations Desk" : modalMode === "create" ? "Establish New Corporate Entity" : "Confirm Corporate Action"}
                size={modalMode === "profile" || modalMode === "create" ? "lg" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("profile") : (setModalMode(null), setIsEditing(false))} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "profile" ? "Dismiss" : "Cancel"}
                        </button>
                        {modalMode === "profile" && isEditing && (
                            <button onClick={handleEditSave} className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg transition-all shadow-md flex items-center gap-2">
                                <Save className="w-4 h-4" /> Save Corporate Data
                            </button>
                        )}
                        {modalMode === "create" && (
                            <button onClick={handleCreateSave} className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg transition-all shadow-md flex items-center gap-2">
                                <Save className="w-4 h-4" /> Provision Business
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
                {modalMode === "profile" && selectedBusiness && (
                    <div className="flex flex-col md:flex-row gap-6">
                        {/* Sidebar */}
                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="flex flex-col items-center text-center p-6 border border-border bg-foreground/[0.02] rounded-2xl relative group">
                                <div className="w-24 h-24 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 overflow-hidden border border-blue-500/20 relative">
                                    {isEditing ? (
                                        <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center cursor-pointer hover:bg-background/90 transition-colors z-10"
                                            onClick={() => { const url = prompt("Enter Logo URL", editForm.logo || ""); if (url !== null) setEditForm({ ...editForm, logo: url }); }}>
                                            <ImageIcon className="w-6 h-6 text-primary mb-1" />
                                            <span className="text-[9px] font-bold uppercase tracking-wider text-primary">Edit Logo</span>
                                        </div>
                                    ) : null}
                                    {selectedBusiness.logo && !isEditing ? (
                                        <img src={selectedBusiness.logo} alt={selectedBusiness.name} className="w-full h-full object-cover" onError={(e) => { (e.target as any).style.display = 'none'; (e.target as any).nextSibling.style.display = 'flex'; }} />
                                    ) : editForm.logo && isEditing ? (
                                        <img src={editForm.logo} alt={editForm.name} className="w-full h-full object-cover" onError={(e) => { (e.target as any).style.display = 'none'; (e.target as any).nextSibling.style.display = 'flex'; }} />
                                    ) : null}
                                    <Building2 className={`w-12 h-12 text-blue-500 ${selectedBusiness.logo || editForm.logo ? 'hidden' : 'block'}`} />
                                </div>
                                <h2 className="text-xl font-bold text-foreground tracking-tight break-words max-w-full leading-tight">{selectedBusiness.name}</h2>
                                <p className="text-xs text-muted-foreground font-mono mt-1.5">{selectedBusiness.id}</p>

                                <div className="mt-4 flex flex-wrap justify-center gap-2">
                                    <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${getStatusColor(selectedBusiness.status)}`}>
                                        {selectedBusiness.status}
                                    </span>
                                    <span className="px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border bg-foreground/5 text-foreground/70 border-border">
                                        {selectedBusiness.type}
                                    </span>
                                </div>
                            </div>

                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl space-y-3">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Business Administration</p>

                                <button
                                    onClick={toggleEditMode}
                                    className={`w-full flex items-center gap-2 p-2.5 rounded-lg border text-xs font-bold transition-colors ${isEditing ? "bg-primary/10 text-primary border-primary/20" : "bg-foreground/[0.04] text-foreground hover:bg-foreground/10 border-border"
                                        }`}
                                >
                                    <Edit className="w-4 h-4" /> {isEditing ? "Cancel Editing" : "Modify Entity Data"}
                                </button>

                                {selectedBusiness.kybStatus === "pending" || selectedBusiness.kybStatus === "review" ? (
                                    <button onClick={() => handleAction("approve_kyb", "Approve KYB Dossier", "Mark the corporate documents as highly verified and elevate the entity tier.", "bg-emerald-600", false)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20">
                                        <CheckCircle className="w-4 h-4" /> Approve KYB
                                    </button>
                                ) : (
                                    <button onClick={() => handleAction("review_kyb", "Demote to Manual Review", "Flag the corporate documents for manual compliance arbitration.", "bg-primary", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors border border-primary/20">
                                        <Clock className="w-4 h-4" /> Trigger Manual KYB
                                    </button>
                                )}

                                {selectedBusiness.status !== "inactive" && (
                                    <button onClick={() => handleAction("suspend", "Suspend Business", "Immediately freeze all corporate routing accounts and block fund disbursements.", "bg-rose-600", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/20">
                                        <ShieldBan className="w-4 h-4" /> Suspend Business
                                    </button>
                                )}
                                {selectedBusiness.status === "inactive" && (
                                    <button onClick={() => handleAction("activate", "Reactivate Business", "Restore routing infrastructure and processing limits.", "bg-emerald-600", false)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20">
                                        <Activity className="w-4 h-4" /> Unsuspend Business
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="w-full md:w-2/3 flex flex-col gap-6">

                            {/* Details Frame */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" /> Business Profile
                                </h3>

                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div className="col-span-2">
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Business Name</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-semibold text-foreground text-base">{selectedBusiness.name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Business Type</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.type || ""} onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                                            />
                                        ) : (
                                            <p className="font-semibold text-foreground">{selectedBusiness.type}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Industry</p>
                                        {isEditing ? (
                                            <SearchableSelect
                                                options={INDUSTRY_OPTIONS}
                                                value={editForm.industry || ""}
                                                onChange={(val) => setEditForm({ ...editForm, industry: val })}
                                                placeholder="Search Industry..."
                                            />
                                        ) : (
                                            <p className="font-semibold text-foreground">{selectedBusiness.industry || "N/A"}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Registration Number</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.registrationNumber || ""} onChange={(e) => setEditForm({ ...editForm, registrationNumber: e.target.value })}
                                            />
                                        ) : (
                                            <code className="text-xs font-mono font-bold text-primary">{selectedBusiness.registrationNumber}</code>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Operating Country</p>
                                        {isEditing ? (
                                            <SearchableSelect
                                                options={COUNTRY_OPTIONS}
                                                value={editForm.country || ""}
                                                onChange={(val) => setEditForm({ ...editForm, country: val })}
                                                placeholder="Search Country..."
                                            />
                                        ) : (
                                            <p className="font-medium text-foreground">{selectedBusiness.country}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <MapPin className="w-4 h-4" /> Contact Information
                                </h3>

                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div className="col-span-2">
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5 flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Headquarters Address</p>
                                        {isEditing ? (
                                            <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.address || ""} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                                placeholder="Enter full address"
                                            />
                                        ) : (
                                            <p className="font-medium text-foreground text-sm">{selectedBusiness.address || "No address provided"}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5 flex items-center gap-1.5"><Mail className="w-3 h-3" /> Primary Email</p>
                                        {isEditing ? (
                                            <input type="email" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                                placeholder="contact@business.com"
                                            />
                                        ) : (
                                            <p className="font-medium text-foreground text-sm truncate" title={selectedBusiness.email}>{selectedBusiness.email || "No email provided"}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5 flex items-center gap-1.5"><Phone className="w-3 h-3" /> Support Phone</p>
                                        {isEditing ? (
                                            <input type="tel" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                                value={editForm.phone || ""} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                                placeholder="+1 234 567 8900"
                                            />
                                        ) : (
                                            <p className="font-medium text-foreground text-sm">{selectedBusiness.phone || "No phone provided"}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 flex items-center gap-2">
                                    <FileText className="w-4 h-4" /> UBOs & Directorate
                                </h3>

                                {isEditing ? (
                                    <>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Comma separated list of directors</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.directors?.join(", ") || ""} onChange={(e) => setEditForm({ ...editForm, directors: e.target.value.split(',').map(d => d.trim()) })}
                                            placeholder="Enter names..."
                                        />
                                    </>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {selectedBusiness.directors.map((director, i) => (
                                            <span key={i} className="px-3 py-1.5 bg-foreground/5 rounded-md text-xs font-semibold text-foreground/80 flex items-center gap-2 border border-border">
                                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                                {director}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Create New Business UI */}
                {modalMode === "create" && (
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="w-full md:w-1/3 flex flex-col gap-4">
                            <div className="flex flex-col items-center text-center p-6 border border-border bg-foreground/[0.02] rounded-2xl">
                                <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 border border-primary/20 relative group overflow-hidden">
                                    {editForm.logo ? (
                                        <img src={editForm.logo} alt="Logo Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <Building2 className="w-12 h-12 text-primary" />
                                    )}
                                    <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity z-10"
                                        onClick={() => { const url = prompt("Enter Logo URL", editForm.logo || ""); if (url !== null) setEditForm({ ...editForm, logo: url }); }}>
                                        <ImageIcon className="w-6 h-6 text-primary mb-1" />
                                        <span className="text-[9px] font-bold uppercase tracking-wider text-primary">Add Logo</span>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold text-foreground tracking-tight break-words max-w-full">{editForm.name || "Draft Business"}</h2>
                                <p className="text-xs font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-1 rounded mt-2">Awaiting Intake Submission</p>
                            </div>
                        </div>
                        <div className="w-full md:w-2/3 flex flex-col gap-6">
                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Business Registration Protocol</h3>
                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Business Name</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.name || ""} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                            placeholder="Enter Legal Name" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Business Type</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.type || ""} onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                                            placeholder="e.g. LLC, PLC, Ltd" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Registration Number</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.registrationNumber || ""} onChange={(e) => setEditForm({ ...editForm, registrationNumber: e.target.value })}
                                            placeholder="EIN-, RC-, etc." />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Industry</p>
                                        <SearchableSelect
                                            options={INDUSTRY_OPTIONS}
                                            value={editForm.industry || ""}
                                            onChange={(val) => setEditForm({ ...editForm, industry: val })}
                                            placeholder="Search Industry..."
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5 text-primary">Operating Country</p>
                                        <SearchableSelect
                                            options={COUNTRY_OPTIONS}
                                            value={editForm.country || ""}
                                            onChange={(val) => setEditForm({ ...editForm, country: val })}
                                            placeholder="Search Country..."
                                            className="border-primary/20 bg-primary/5"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Contact Intelligence</h3>
                                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm mt-3">
                                    <div className="col-span-2">
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Headquarters Address</p>
                                        <input type="text" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.address || ""} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                                            placeholder="Enter Full Address" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Corporate Email</p>
                                        <input type="email" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.email || ""} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                            placeholder="info@business.com" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] text-muted-foreground uppercase font-bold tracking-wider mb-1.5">Support Phone</p>
                                        <input type="tel" className="w-full px-3 py-2 bg-foreground/[0.02] border border-border rounded-md outline-none text-sm focus:border-primary/50"
                                            value={editForm.phone || ""} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                            placeholder="+1 234 567 8900" />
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
                            You are requesting to execute the <strong className="text-foreground">{actionConfig.title}</strong> protocol against <strong className="text-foreground font-mono">{selectedBusiness?.id}</strong>. {actionConfig.desc}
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
                                    <p className="text-xs text-rose-500 mt-1 font-medium flex items-center gap-1"> Minimum 10 characters required</p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
