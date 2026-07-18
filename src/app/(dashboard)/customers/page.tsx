"use client";

import { useState } from "react";
import { mockCustomers, mockTransactions, mockSupportTickets } from "@/data/mock-data";
import { Customer } from "@/types";
import { getStatusColor, formatCurrency, formatDate } from "@/lib/utils";
import { Users, Download, Eye, UserCheck, UserX, Shield, MapPin, Mail, Phone, Calendar, Key, AlertTriangle, FileText, CheckCircle, Activity, ShieldBan, Landmark, LifeBuoy, CreditCard, Edit, Save, X, Flag } from "lucide-react";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type ExtendedCustomerType = Customer & {
    firstName: string;
    lastName: string;
    middleName: string;
    dob: string;
    bvn: string;
    address: string;
    walletId: string;
    currency: string;
    dailyLimit: number;
    monthlyLimit: number;
    flagged?: boolean;
};

// Augment the base mock data with missing CRM fields dynamically
const initialCustomers: ExtendedCustomerType[] = mockCustomers.map(c => {
    const parts = c.name.split(" ");
    return {
        ...c,
        firstName: parts[0],
        middleName: parts.length > 2 ? parts[1] : "",
        lastName: parts.length > 1 ? parts[parts.length - 1] : "",
        dob: "1988-04-12",
        bvn: `223${Math.floor(Math.random() * 90000000) + 10000000}`,
        address: "142 Security Block, Victoria Island",
        walletId: `WLT-${c.id.split("-")[1]}-${Math.floor(Math.random() * 9000) + 1000}`,
        currency: c.country === "Nigeria" ? "NGN" : "USD",
        dailyLimit: c.kycTier === "enhanced" ? 50000 : c.kycTier === "standard" ? 10000 : 2000,
        monthlyLimit: c.kycTier === "enhanced" ? 500000 : c.kycTier === "standard" ? 50000 : 10000,
        flagged: false,
    };
});

const statsConfig = [
    { label: "Total Customers", value: "248,392", icon: Users, bg: "color-mix(in srgb, var(--primary) 10%, transparent)", color: "var(--primary)" },
    { label: "KYC Verified", value: "198,420", icon: UserCheck, bg: "rgba(22, 163, 74, 0.1)", color: "#16a34a" },
    { label: "Frozen Accounts", value: "342", icon: UserX, bg: "rgba(220, 38, 38, 0.1)", color: "#dc2626" },
    { label: "High Risk", value: "89", icon: Shield, bg: "rgba(245, 158, 11, 0.1)", color: "#f59e0b" },
];

export default function CustomersPage() {
    const [customers, setCustomers] = useState<ExtendedCustomerType[]>(initialCustomers);
    const [selectedCustomer, setSelectedCustomer] = useState<ExtendedCustomerType | null>(null);
    const [activeTab, setActiveTab] = useState<"overview" | "kyc" | "ledger" | "support">("overview");
    const [modalMode, setModalMode] = useState<"profile" | "action_confirm" | null>(null);

    // Extensibility states
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState<Partial<ExtendedCustomerType>>({});

    const [actionConfig, setActionConfig] = useState<{
        type: string, title: string, desc: string, color: string, requireReason: boolean
    } | null>(null);
    const [actionReason, setActionReason] = useState("");

    const [filterStatus, setFilterStatus] = useState<string>("all");
    const [filterKyc, setFilterKyc] = useState<string>("all");

    const filteredCustomers = customers.filter(c => {
        if (filterStatus !== "all" && c.status !== filterStatus) return false;
        if (filterKyc !== "all" && c.kycTier !== filterKyc) return false;
        return true;
    });

    const handleAction = (type: string, title: string, desc: string, color: string, requireReason: boolean = true) => {
        setActionConfig({ type, title, desc, color, requireReason });
        setActionReason("");
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedCustomer || !actionConfig) return;

        let targetStatus = selectedCustomer.status;
        let isFlagged = selectedCustomer.flagged;
        let kyc = selectedCustomer.kycTier;

        switch (actionConfig.type) {
            case "freeze": targetStatus = "frozen"; break;
            case "terminate":
            case "blacklist": targetStatus = "suspended"; break;
            case "kyc_elevate": kyc = "enhanced"; break;
            case "flag": isFlagged = true; break;
        }

        const updated = customers.map(c =>
            c.id === selectedCustomer.id ? { ...c, status: targetStatus, flagged: isFlagged, kycTier: kyc } : c
        );

        setCustomers(updated);
        setSelectedCustomer(updated.find(c => c.id === selectedCustomer.id) || null);

        // Return to profile
        setModalMode("profile");
        setActionConfig(null);
    };

    const handleEditSave = () => {
        if (!selectedCustomer) return;
        const updatedCustomer = { ...selectedCustomer, ...editForm };

        const updatedData = customers.map(c =>
            c.id === selectedCustomer.id ? updatedCustomer : c
        );

        setCustomers(updatedData);
        setSelectedCustomer(updatedCustomer);
        setIsEditing(false);
    };

    const toggleEditMode = () => {
        if (!isEditing && selectedCustomer) {
            setEditForm(selectedCustomer);
        }
        setIsEditing(!isEditing);
    };

    const columns: ColumnDef<ExtendedCustomerType>[] = [
        {
            key: "name",
            header: "Customer",
            sortable: true,
            className: "w-[20%]",
            render: (customer) => (
                <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${customer.flagged ? 'bg-amber-500' : 'bg-primary'} text-white flex items-center justify-center shadow-inner font-bold text-[10px] relative`}>
                        {customer.firstName[0]}{customer.lastName[0]}
                        {customer.flagged && <div className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-[#0b0313]"></div>}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground/85 flex items-center gap-1.5">{customer.lastName}, {customer.firstName} {customer.flagged && <Flag className="w-3 h-3 text-rose-500" />}</span>
                        <span className="text-[10px] text-[#4a3f55] font-mono">{customer.email}</span>
                    </div>
                </div>
            )
        },
        {
            key: "kycTier",
            header: "KYC Tier",
            sortable: true,
            render: (customer) => (
                <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider flex w-max items-center gap-1.5 ${customer.kycTier === "enhanced" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                    customer.kycTier === "standard" ? "bg-primary/10 text-primary border border-primary/20" :
                        customer.kycTier === "basic" ? "bg-amber-500/10 text-amber-500 border border-amber-500/20" :
                            "bg-rose-500/10 text-rose-500 border border-rose-500/20"
                    }`}>
                    {customer.kycTier === "enhanced" || customer.kycTier === "standard" ? <Shield className="w-3 h-3" /> :
                        customer.kycTier === "basic" ? <Activity className="w-3 h-3" /> :
                            <AlertTriangle className="w-3 h-3" />}
                    {customer.kycTier}
                </span>
            )
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (customer) => (
                <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${getStatusColor(customer.status)}`}>
                    {customer.status}
                </span>
            )
        },
        {
            key: "accountBalance",
            header: "Wallet Balance",
            sortable: true,
            render: (customer) => (
                <div className="flex flex-col">
                    <span className="text-sm text-foreground font-bold tracking-tight">{formatCurrency(customer.accountBalance)}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{customer.currency}</span>
                </div>
            )
        },
        {
            key: "riskScore",
            header: "Risk",
            sortable: true,
            render: (customer) => (
                <div className="flex items-center gap-2">
                    <div className="w-12 h-1.5 rounded-full bg-foreground/[0.06] overflow-hidden">
                        <div
                            className={`h-full rounded-full ${customer.riskScore > 70 ? "bg-rose-500" : customer.riskScore > 40 ? "bg-amber-500" : "bg-emerald-500"}`}
                            style={{ width: `${customer.riskScore}%` }}
                        />
                    </div>
                    <span className={`text-[10px] font-bold ${customer.riskScore > 70 ? 'text-rose-500' : 'text-muted-foreground'}`}>{customer.riskScore}</span>
                </div>
            )
        },
        {
            key: "country",
            header: "Region",
            sortable: true,
            render: (customer) => (
                <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[11px] font-bold text-foreground/70 uppercase tracking-wider">{customer.country}</span>
                </div>
            )
        },
        {
            key: "actions",
            header: "Actions",
            render: (customer) => (
                <div className="flex items-center justify-end">
                    <button
                        onClick={() => { setSelectedCustomer(customer); setModalMode("profile"); setActiveTab("overview"); setIsEditing(false); }}
                        className="px-3 py-1.5 rounded-lg bg-foreground/[0.03] hover:bg-foreground/10 text-xs font-bold text-foreground transition-colors border border-border flex items-center gap-1.5"
                    >
                        <Eye className="w-3.5 h-3.5" /> Manage
                    </button>
                </div>
            )
        }
    ];

    // Ledger Inner Table Columns
    const ledgerColumns: ColumnDef<any>[] = [
        { key: "reference", header: "ID", render: (t) => <span className="text-[10px] font-mono font-bold text-muted-foreground">{t.reference}</span> },
        { key: "type", header: "Type", render: (t) => <span className="text-xs font-bold capitalize">{t.type}</span> },
        { key: "amount", header: "Amount", render: (t) => <span className="text-sm font-bold">{formatCurrency(t.amount)}</span> },
        { key: "status", header: "Status", render: (t) => <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded-md border w-max ${getStatusColor(t.status)}`}>{t.status}</span> },
        { key: "createdAt", header: "Date", render: (t) => <span className="text-xs text-muted-foreground">{formatDate(t.createdAt)}</span> }
    ];

    // Support Inner Table Columns
    const supportColumns: ColumnDef<any>[] = [
        { key: "id", header: "ID", render: (s) => <span className="text-[10px] font-mono font-bold text-muted-foreground">{s.id}</span> },
        { key: "category", header: "Node", render: (s) => <span className="text-xs font-bold">{s.category}</span> },
        { key: "status", header: "Status", render: (s) => <span className={`px-2 py-0.5 text-[10px] uppercase font-bold rounded-md border w-max ${getStatusColor(s.status)}`}>{s.status}</span> },
        { key: "priority", header: "Prio", render: (s) => <span className={`text-[10px] font-bold uppercase ${s.priority === 'critical' ? 'text-rose-500' : 'text-blue-500'}`}>{s.priority}</span> },
        { key: "createdAt", header: "Opened", render: (s) => <span className="text-xs text-muted-foreground">{formatDate(s.createdAt)}</span> }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground tracking-tight">Customer Operations</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Deep analytics, identity verification, and financial ledgers</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/[0.03] border border-border text-sm font-medium hover:bg-foreground/5 transition-colors shadow-sm text-foreground">
                    <Download className="w-4 h-4" /> Export Operations Data
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statsConfig.map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-5 border border-border flex items-start justify-between">
                        <div>
                            <p className="text-2xl font-bold text-foreground tracking-tight">{s.value}</p>
                            <p className="text-xs font-semibold text-[#6b5f75] mt-1">{s.label}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner" style={{ background: s.bg }}>
                            <s.icon className="w-5 h-5" style={{ color: s.color }} />
                        </div>
                    </div>
                ))}
            </div>

            <DataTable
                data={filteredCustomers}
                columns={columns}
                searchable={true}
                searchKey="lastName"
                searchPlaceholder="Search customers by active last name..."
                itemsPerPage={10}
                renderFilters={
                    <>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All Statuses</option>
                            <option value="active">Active Accounts</option>
                            <option value="suspended">Suspended Accounts</option>
                            <option value="frozen">Frozen Accounts</option>
                        </select>
                        <select
                            value={filterKyc}
                            onChange={(e) => setFilterKyc(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">Global KYC Network</option>
                            <option value="basic">Basic (Tier 1)</option>
                            <option value="standard">Standard (Tier 2)</option>
                            <option value="enhanced">Enhanced (Tier 3)</option>
                        </select>
                    </>
                }
            />

            {/* Customer Deep Profile Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => setModalMode(null)}
                title={modalMode === "profile" ? "Customer Operations Console" : "Confirm Administrative Action"}
                size={modalMode === "profile" ? "xl" : "md"}
                footer={
                    <>
                        <button onClick={() => modalMode === "action_confirm" ? setModalMode("profile") : (setModalMode(null), setIsEditing(false))} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "profile" ? "Close Console" : "Cancel Action"}
                        </button>
                        {modalMode === "profile" && isEditing && (
                            <button onClick={handleEditSave} className="px-5 py-2.5 text-sm font-bold bg-primary text-white rounded-lg transition-all shadow-md flex items-center gap-2">
                                <Save className="w-4 h-4" /> Save Profile Edits
                            </button>
                        )}
                        {modalMode === "action_confirm" && actionConfig && (
                            <button
                                onClick={confirmAction}
                                disabled={actionConfig.requireReason && actionReason.trim().length < 10}
                                className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md ${!actionConfig.requireReason || actionReason.trim().length >= 10 ? actionConfig.color : 'bg-slate-500 opacity-50 cursor-not-allowed'}`}>
                                Execute Override
                            </button>
                        )}
                    </>
                }
            >
                {modalMode === "profile" && selectedCustomer && (
                    <div className="flex flex-col md:flex-row gap-6 h-[650px] overflow-hidden">

                        {/* Left Sidebar - Persistent Identity */}
                        <div className="w-full md:w-1/3 flex flex-col gap-4 border-r border-border pr-2 overflow-y-auto custom-scrollbar">
                            <div className={`flex flex-col items-center text-center p-6 border rounded-2xl ${selectedCustomer.flagged ? 'bg-rose-500/5 border-rose-500/20' : 'bg-foreground/[0.02] border-border'}`}>
                                <div className={`w-24 h-24 rounded-full ${selectedCustomer.flagged ? 'bg-amber-500' : 'bg-primary'} text-white flex items-center justify-center shadow-lg text-3xl font-bold mb-4 relative`}>
                                    {selectedCustomer.firstName[0]}{selectedCustomer.lastName[0]}
                                    <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 border-[#0b0313] ${selectedCustomer.status === 'active' ? 'bg-emerald-500' : selectedCustomer.status === 'frozen' ? 'bg-amber-500' : 'bg-rose-500'}`}></div>
                                </div>
                                <h2 className="text-xl font-bold text-foreground tracking-tight flex items-center gap-2 justify-center">
                                    {selectedCustomer.lastName}, {selectedCustomer.firstName}
                                    {selectedCustomer.flagged && <Flag className="w-4 h-4 text-rose-500 fill-current" />}
                                </h2>
                                <p className="text-xs text-muted-foreground font-medium mt-1 uppercase tracking-widest">{selectedCustomer.id}</p>

                                <div className="mt-4 flex gap-2">
                                    <span className={`px-3 py-1 text-[10px] rounded-full font-bold uppercase tracking-wider border ${getStatusColor(selectedCustomer.status)}`}>
                                        {selectedCustomer.status}
                                    </span>
                                    <span className={`px-3 py-1 text-[10px] rounded-full font-bold uppercase tracking-wider border ${selectedCustomer.riskScore > 70 ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                                        Risk: {selectedCustomer.riskScore}
                                    </span>
                                </div>
                            </div>

                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl space-y-3">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">Administrative Commands</p>
                                <button onClick={() => handleAction("freeze", "Freeze Wallet", "Temporarily suspend all outbound transfers. Inbound deposits will still occur.", "bg-amber-600")} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/5 hover:bg-amber-500/10 text-amber-500 text-xs font-bold transition-colors border border-amber-500/20">
                                    <ShieldBan className="w-4 h-4" /> Freeze Account
                                </button>
                                <button onClick={() => handleAction("flag", "Flag Profile", "Apply a severe warning flag on this profile for monitoring purposes.", "bg-rose-600", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 text-xs font-bold transition-colors border border-rose-500/20">
                                    <Flag className="w-4 h-4" /> Flag Profile
                                </button>
                                <button onClick={() => handleAction("kyc_elevate", "Elevate KYC Tier", "Manually bump the KYC tier. This bypasses automated AI document checks.", "bg-emerald-600", false)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-500 text-xs font-bold transition-colors border border-emerald-500/20">
                                    <UserCheck className="w-4 h-4" /> Approve KYC Escalation
                                </button>
                                <div className="my-2 border-t border-border border-dashed"></div>
                                <p className="text-[10px] font-bold text-rose-500 uppercase tracking-wider pt-2">Destructive Actions</p>
                                <button onClick={() => handleAction("blacklist", "Blacklist Architecture", "Irreversibly ban SSN/BVN and underlying device fingerprints from network access.", "bg-[#000000] dark:bg-zinc-800 text-white border-zinc-700", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-black hover:bg-zinc-900 border transition-colors text-white text-xs font-bold border-zinc-800">
                                    <Shield className="w-4 h-4" /> Network Blacklist
                                </button>
                                <button onClick={() => handleAction("terminate", "Terminate & Liquidate", "Permanently close account and block SSN/BVN from future registrations.", "bg-rose-600", true)} className="w-full flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-bold transition-colors border border-rose-500/30">
                                    <UserX className="w-4 h-4" /> Terminate Account
                                </button>
                            </div>
                        </div>

                        {/* Right Sidebar - Dynamic Content */}
                        <div className="w-full md:w-2/3 flex flex-col overflow-hidden">
                            {/* Navigation */}
                            <div className="flex items-center justify-between border-b border-border pb-4 w-full">
                                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                                    {[
                                        { id: "overview", label: "Intelligence", icon: Activity },
                                        { id: "kyc", label: "Identity & KYC", icon: FileText },
                                        { id: "ledger", label: "Ledger", icon: Landmark },
                                        { id: "support", label: "Disputes", icon: LifeBuoy }
                                    ].map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id as any)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${activeTab === tab.id
                                                ? "bg-primary text-white shadow-md"
                                                : "bg-foreground/[0.03] text-muted-foreground hover:bg-foreground/10 border border-border"
                                                }`}
                                        >
                                            <tab.icon className="w-3.5 h-3.5" />
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center">
                                    {(activeTab === "overview" || activeTab === "kyc") && (
                                        <button onClick={toggleEditMode} className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold transition-colors border ${isEditing ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : 'bg-foreground/[0.03] text-foreground border-border hover:bg-foreground/10'}`}>
                                            {isEditing ? <><X className="w-3.5 h-3.5" /> Cancel</> : <><Edit className="w-3.5 h-3.5" /> Edit Mode</>}
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Scrollable Content Area */}
                            <div className="flex-1 overflow-y-auto pt-5 pb-2 custom-scrollbar pr-2">

                                {/* TAB 1: OVERVIEW */}
                                {activeTab === "overview" && (
                                    <div className="space-y-4 fade-in">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Available Liquidity</p>
                                                <p className="text-2xl font-bold text-foreground tracking-tight">{formatCurrency(selectedCustomer.accountBalance)}</p>
                                                <p className="text-xs font-bold text-primary mt-1">{selectedCustomer.walletId} • {selectedCustomer.currency}</p>
                                            </div>
                                            <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Lifetime Value (Est)</p>
                                                <p className="text-2xl font-bold text-foreground tracking-tight">{formatCurrency(selectedCustomer.accountBalance * 3.4)}</p>
                                                <p className="text-xs font-semibold text-muted-foreground mt-1">Based on projected velocity</p>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                            <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4"><Calendar className="w-4 h-4 text-primary" /> Lifecycle Metrics</h3>
                                            <div className="grid grid-cols-2 gap-y-4">
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Account Created</p>
                                                    <p className="text-sm font-semibold text-foreground">{formatDate(selectedCustomer.createdAt)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Country Node</p>
                                                    {isEditing ? (
                                                        <input type="text" className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm font-semibold" value={editForm.country || ''} onChange={e => setEditForm({ ...editForm, country: e.target.value })} />
                                                    ) : (
                                                        <p className="text-sm font-semibold text-foreground">{selectedCustomer.country}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                            <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4"><CreditCard className="w-4 h-4 text-primary" /> Velocity & Configuration</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex justify-between items-end mb-1">
                                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Dynamic Daily Limit Config</p>
                                                        {isEditing ? (
                                                            <input type="number" className="w-32 bg-foreground/[0.03] border border-border rounded p-1 text-xs text-right" value={editForm.dailyLimit || 0} onChange={e => setEditForm({ ...editForm, dailyLimit: parseInt(e.target.value) })} />
                                                        ) : (
                                                            <p className="text-xs font-bold text-foreground">{formatCurrency(selectedCustomer.dailyLimit)}</p>
                                                        )}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between items-end mb-1">
                                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Overall Monthly Capacity Limit</p>
                                                        {isEditing ? (
                                                            <input type="number" className="w-32 bg-foreground/[0.03] border border-border rounded p-1 text-xs text-right" value={editForm.monthlyLimit || 0} onChange={e => setEditForm({ ...editForm, monthlyLimit: parseInt(e.target.value) })} />
                                                        ) : (
                                                            <p className="text-xs font-bold text-foreground">{formatCurrency(selectedCustomer.monthlyLimit)}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* TAB 2: KYC */}
                                {activeTab === "kyc" && (
                                    <div className="space-y-4 fade-in">
                                        <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                            <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4"><UserCheck className="w-4 h-4 text-primary" /> Identity Vectors</h3>
                                            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Legal First Name</p>
                                                    {isEditing ? <input className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.firstName || ''} onChange={e => setEditForm({ ...editForm, firstName: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.firstName}</p>}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Legal Last Name</p>
                                                    {isEditing ? <input className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.lastName || ''} onChange={e => setEditForm({ ...editForm, lastName: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.lastName}</p>}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Middle Name</p>
                                                    {isEditing ? <input className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.middleName || ''} onChange={e => setEditForm({ ...editForm, middleName: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.middleName || "N/A"}</p>}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Date of Birth</p>
                                                    {isEditing ? <input type="date" className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.dob || ''} onChange={e => setEditForm({ ...editForm, dob: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.dob}</p>}
                                                </div>
                                                <div className="col-span-2">
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Registered Email</p>
                                                    {isEditing ? <input className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.email || ''} onChange={e => setEditForm({ ...editForm, email: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.email}</p>}
                                                </div>
                                                <div className="col-span-2">
                                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Primary Phone Contact</p>
                                                    {isEditing ? <input className="w-full bg-foreground/[0.03] border border-border rounded p-1.5 text-sm" value={editForm.phone || ''} onChange={e => setEditForm({ ...editForm, phone: e.target.value })} /> : <p className="text-sm font-semibold text-foreground">{selectedCustomer.phone}</p>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                            <h3 className="text-xs font-bold text-foreground flex items-center gap-2 mb-4"><Shield className="w-4 h-4 text-primary" /> Regulatory Compliance</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                                                    <div className="w-full pr-4">
                                                        <p className="text-sm font-bold text-foreground">National Identity (BVN/SSN)</p>
                                                        {isEditing ? <input className="w-full mt-1 bg-foreground/[0.03] border border-emerald-500/30 rounded p-1.5 text-xs font-mono font-bold" value={editForm.bvn || ''} onChange={e => setEditForm({ ...editForm, bvn: e.target.value })} /> : <p className="text-xs font-mono font-bold text-muted-foreground mt-0.5">{selectedCustomer.bvn}</p>}
                                                    </div>
                                                    {!isEditing && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
                                                </div>
                                                <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                                                    <div className="w-full pr-4">
                                                        <p className="text-sm font-bold text-foreground">Proof of Address Validation</p>
                                                        {isEditing ? <input className="w-full mt-1 bg-foreground/[0.03] border border-emerald-500/30 rounded p-1.5 text-xs" value={editForm.address || ''} onChange={e => setEditForm({ ...editForm, address: e.target.value })} /> : <p className="text-xs text-muted-foreground mt-0.5">{selectedCustomer.address}</p>}
                                                    </div>
                                                    {!isEditing && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* TAB 3: LEDGER */}
                                {activeTab === "ledger" && (
                                    <div className="fade-in">
                                        <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl mb-4 flex items-center gap-3">
                                            <Activity className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-xs font-bold text-foreground">Financial Ledger Subsystem</p>
                                                <p className="text-[10px] text-muted-foreground mt-0.5">Showing connected transactions for {selectedCustomer.firstName}. Read-only.</p>
                                            </div>
                                        </div>
                                        <div className="overflow-hidden rounded-xl border border-border bg-foreground/[0.02]">
                                            <DataTable
                                                data={mockTransactions.filter(t => t.sender.includes(selectedCustomer.firstName) || t.receiver.includes(selectedCustomer.firstName)).slice(0, 5)}
                                                columns={ledgerColumns}
                                            />
                                            {mockTransactions.filter(t => t.sender.includes(selectedCustomer.firstName) || t.receiver.includes(selectedCustomer.firstName)).length === 0 && (
                                                <div className="p-6 text-center text-sm font-medium text-muted-foreground">No transaction history found.</div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* TAB 4: SUPPORT */}
                                {activeTab === "support" && (
                                    <div className="fade-in">
                                        <div className="overflow-hidden rounded-xl border border-border bg-foreground/[0.02]">
                                            <DataTable
                                                data={mockSupportTickets.filter(t => t.customer.includes(selectedCustomer.firstName))}
                                                columns={supportColumns}
                                            />
                                            {mockSupportTickets.filter(t => t.customer.includes(selectedCustomer.firstName)).length === 0 && (
                                                <div className="p-6 text-center text-sm font-medium text-muted-foreground">No active support disputes for this profile.</div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                )}

                {/* Confirm Action Context */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="flex flex-col gap-4 p-5 rounded-xl bg-foreground/[0.02] border border-border">
                        <div className="flex items-start gap-4">
                            <AlertTriangle className={`w-8 h-8 shrink-0 ${actionConfig.type === 'terminate' ? 'text-rose-500' : 'text-amber-500'}`} />
                            <div>
                                <p className="text-lg font-bold text-foreground tracking-tight">{actionConfig.title}</p>
                                <p className="text-sm text-foreground/70 leading-relaxed mt-1">{actionConfig.desc}</p>

                                <div className="mt-4 py-3 px-4 bg-foreground/[0.03] rounded-xl border border-border">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Actioning Subject</p>
                                    <p className="text-sm font-bold text-primary">{selectedCustomer?.lastName}, {selectedCustomer?.firstName} <span className="text-xs font-mono text-muted-foreground ml-2">({selectedCustomer?.id})</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Audit Enforcement */}
                        {actionConfig.requireReason && (
                            <div className="mt-2 group">
                                <label className="flex items-center justify-between text-[10px] font-bold text-foreground uppercase tracking-wider pl-1 mb-2">
                                    <span className="flex items-center gap-1.5"><ShieldBan className="w-3 h-3 text-rose-500" /> Administrative Justification (Required)</span>
                                    <span className={`transition-colors ${actionReason.length >= 10 ? 'text-emerald-500' : 'text-rose-500'}`}>{actionReason.length}/10 Min</span>
                                </label>
                                <textarea
                                    value={actionReason}
                                    onChange={(e) => setActionReason(e.target.value)}
                                    placeholder={`Please detail the operational reason for executing the ${actionConfig.title} command on this account...`}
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
