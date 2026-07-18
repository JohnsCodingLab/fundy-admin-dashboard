"use client";

import { useState, useMemo } from "react";
import { DollarSign, Plus, Edit, ToggleLeft, ToggleRight, Settings, Calculator, ShieldAlert, Zap, Globe, ArrowRightLeft, CreditCard, MonitorSmartphone } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { mockFeeRules } from "@/data/mock-data";
import { FeeRule } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

export default function FeesPage() {
    const [fees, setFees] = useState<FeeRule[]>(mockFeeRules);
    const [isInspectorOpen, setIsInspectorOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<"general" | "pricing" | "limits">("general");
    
    // Form States
    const [editingFeeId, setEditingFeeId] = useState<string | null>(null);
    const [formName, setFormName] = useState("");
    const [formType, setFormType] = useState<"flat" | "percentage" | "mixed">("flat");
    const [formAmount, setFormAmount] = useState<number>(0);
    const [formPercentage, setFormPercentage] = useState<number>(0);
    const [formCurrency, setFormCurrency] = useState("USD");
    
    // Advanced Routing States
    const [formScope, setFormScope] = useState<FeeRule["scope"]>("global");
    const [formDirection, setFormDirection] = useState<FeeRule["direction"]>("both");
    const [formCategory, setFormCategory] = useState<FeeRule["category"]>("transfer");
    
    // Limit States
    const [formTier, setFormTier] = useState<FeeRule["tier"]>("all");
    const [formFrequency, setFormFrequency] = useState<FeeRule["frequency"]>("every_transfer");
    const [formFrequencyValue, setFormFrequencyValue] = useState<string>("");
    const [formMinAmount, setFormMinAmount] = useState<string>("");
    const [formMaxAmount, setFormMaxAmount] = useState<string>("");

    // Statistics Reducers
    const stats = useMemo(() => {
        const activeCnt = fees.filter(f => f.status === "active").length;
        const disabledCnt = fees.filter(f => f.status === "disabled").length;
        const totalRevenue = 342000;
        const flatFees = fees.filter(f => f.type === "flat" && f.amount !== null);
        const avgFlatFee = flatFees.length ? flatFees.reduce((sum, f) => sum + (f.amount || 0), 0) / flatFees.length : 0;
        return { activeCnt, disabledCnt, totalRevenue, avgFlatFee };
    }, [fees]);

    const openCreateModal = () => {
        setEditingFeeId(null);
        setFormName("");
        setFormType("flat");
        setFormAmount(0);
        setFormPercentage(0);
        setFormCurrency("Multi");
        setFormScope("global");
        setFormDirection("both");
        setFormCategory("transfer");
        setFormTier("all");
        setFormFrequency("every_transfer");
        setFormFrequencyValue("");
        setFormMinAmount("");
        setFormMaxAmount("");
        setActiveTab("general");
        setIsInspectorOpen(true);
    };

    const openEditModal = (fee: FeeRule) => {
        setEditingFeeId(fee.id);
        setFormName(fee.name);
        setFormType(fee.type);
        setFormAmount(fee.amount || 0);
        setFormPercentage(fee.percentage || 0);
        setFormCurrency(fee.currency);
        setFormScope(fee.scope);
        setFormDirection(fee.direction);
        setFormCategory(fee.category);
        setFormTier(fee.tier);
        setFormFrequency(fee.frequency);
        setFormFrequencyValue(fee.frequencyValue !== undefined ? fee.frequencyValue.toString() : "");
        setFormMinAmount(fee.minAmount !== null ? fee.minAmount.toString() : "");
        setFormMaxAmount(fee.maxAmount !== null ? fee.maxAmount.toString() : "");
        setActiveTab("general");
        setIsInspectorOpen(true);
    };

    const toggleStatus = (id: string, currentStatus: string) => {
        setFees(prev => prev.map(f => f.id === id ? { ...f, status: currentStatus === "active" ? "disabled" : "active" } : f));
    };

    const handleActionSubmit = () => {
        if (!formName) return;
        
        const newFeeRule: FeeRule = {
            id: editingFeeId || `FEE-00${Math.floor(Math.random() * 90) + 10}`,
            name: formName,
            type: formType,
            amount: formType === "percentage" ? null : formAmount,
            percentage: formType === "flat" ? null : formPercentage,
            currency: formCurrency,
            scope: formScope,
            direction: formDirection,
            category: formCategory,
            tier: formTier,
            frequency: formFrequency,
            frequencyValue: ["first_n_transfers", "last_n_transfers"].includes(formFrequency) && formFrequencyValue ? parseInt(formFrequencyValue) : undefined,
            status: editingFeeId ? fees.find(f => f.id === editingFeeId)!.status : "active",
            minAmount: formMinAmount ? parseFloat(formMinAmount) : null,
            maxAmount: formMaxAmount ? parseFloat(formMaxAmount) : null
        };

        if (editingFeeId) {
            setFees(prev => prev.map(f => f.id === editingFeeId ? newFeeRule : f));
        } else {
            setFees(prev => [newFeeRule, ...prev]);
        }
        
        setIsInspectorOpen(false);
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case "transfer": return <ArrowRightLeft className="w-3.5 h-3.5" />;
            case "card_transaction": return <CreditCard className="w-3.5 h-3.5" />;
            case "card_renewal": return <CreditCard className="w-3.5 h-3.5" />;
            case "card_maintenance": return <Settings className="w-3.5 h-3.5" />;
            case "electronic": return <MonitorSmartphone className="w-3.5 h-3.5" />;
            default: return <DollarSign className="w-3.5 h-3.5" />;
        }
    };

    const columns: ColumnDef<FeeRule>[] = [
        {
            key: "rule",
            header: "Fee Rule",
            render: (fee: FeeRule) => (
                <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-md ${fee.status === "active" ? "bg-emerald-500/10 text-emerald-400" : "bg-slate-500/10 text-slate-400"}`}>
                        {getCategoryIcon(fee.category)}
                    </div>
                    <div>
                        <span className="text-sm font-medium text-foreground">{fee.name}</span>
                        <p className="text-[10px] text-muted-foreground uppercase">{fee.id}</p>
                    </div>
                </div>
            )
        },
        {
            key: "routing",
            header: "Routing",
            render: (fee: FeeRule) => (
                <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-1 text-xs text-foreground capitalize">
                        {fee.scope === "crypto" && <Zap className="w-3 h-3 text-amber-500" />}
                        {fee.scope === "global" || fee.scope === "international" ? <Globe className="w-3 h-3 text-blue-500" /> : null}
                        {fee.scope}
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-wider ${
                        fee.direction === "incoming" ? "text-emerald-400" : fee.direction === "outgoing" ? "text-rose-400" : "text-primary/70"
                    }`}>
                        {fee.direction === "both" ? "Bi-directional" : fee.direction}
                    </span>
                </div>
            )
        },
        {
            key: "pricing",
            header: "Pricing Mechanism",
            render: (fee: FeeRule) => (
                <div className="flex flex-col gap-1 items-start">
                    <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${
                        fee.type === "flat" ? "bg-violet-500/10 text-violet-400" : 
                        fee.type === "percentage" ? "bg-primary/10 text-primary" : "bg-orange-500/10 text-orange-400"
                    }`}>
                        {fee.type}
                    </span>
                    <span className="font-medium text-foreground text-xs">
                        {fee.type === "flat" && fee.amount !== null ? `${fee.currency === 'Multi' ? '$' : fee.currency} ${fee.amount}` : ""}
                        {fee.type === "percentage" && fee.percentage !== null ? `${fee.percentage}%` : ""}
                        {fee.type === "mixed" && `${fee.currency === 'Multi' ? '$' : fee.currency} ${fee.amount} + ${fee.percentage}%`}
                    </span>
                </div>
            )
        },
        {
            key: "constraints",
            header: "Constraints & Tier",
            render: (fee: FeeRule) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-muted-foreground uppercase">{fee.frequency.replace(/_/g, ' ')} {fee.frequencyValue && `(${fee.frequencyValue})`}</span>
                    <span className="text-[10px] text-foreground/80 capitalize bg-foreground/5 w-min px-1.5 rounded">{fee.tier}</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Status",
            render: (fee: FeeRule) => (
                <span className={`px-2 py-0.5 text-[10px] rounded-full capitalize font-medium ${
                    fee.status === "active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : 
                    "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                }`}>
                    {fee.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Actions",
            render: (fee: FeeRule) => (
                <div className="flex items-center justify-end gap-1">
                    <button onClick={() => openEditModal(fee)} className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors group" title="Edit Rule">
                        <Edit className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
                    </button>
                    <button onClick={() => toggleStatus(fee.id, fee.status)} className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors group" title={fee.status === "active" ? "Disable Rule" : "Enable Rule"}>
                        {fee.status === "active" ? <ToggleRight className="w-4 h-4 text-emerald-400" /> : <ToggleLeft className="w-4 h-4 text-slate-500 group-hover:text-slate-400" />}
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
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Settings className="w-6 h-6 text-primary" /> Advanced Fee Configurations</h1>
                    <p className="text-sm text-muted-foreground mt-1">Multi-dimensional matrix for granular transaction targeting and revenue modeling</p>
                </div>
                <button onClick={openCreateModal} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white transition-all shadow-md text-sm font-medium">
                    <Plus className="w-4 h-4" /> New Fee Target
                </button>
            </div>

            {/* Dynamics Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass rounded-xl p-4 border-l-2 border-l-emerald-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Fee Revenue</p>
                    <div className="flex items-end gap-2 mt-1">
                        <p className="text-2xl font-bold text-foreground">{formatCurrency(stats.totalRevenue)}</p>
                        <span className="text-[10px] text-emerald-400 mb-1">(30d Vol)</span>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 border-l-2 border-l-primary">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Active Tariffs</p>
                    <div className="flex items-end gap-2 mt-1">
                        <p className="text-2xl font-bold text-foreground">{stats.activeCnt}</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 border-l-2 border-l-violet-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Avg Flat Fee</p>
                    <div className="flex items-end gap-2 mt-1">
                        <p className="text-2xl font-bold text-foreground">{formatCurrency(stats.avgFlatFee)}</p>
                    </div>
                </div>
                <div className="glass rounded-xl p-4 border-l-2 border-l-slate-500">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Disabled / Sunset</p>
                    <div className="flex items-end gap-2 mt-1">
                        <p className="text-2xl font-bold text-foreground">{stats.disabledCnt}</p>
                    </div>
                </div>
            </div>

            {/* Data Table */}
            <div className="glass rounded-xl p-4">
                <DataTable data={fees} columns={columns} searchable={true} searchKey="name" />
            </div>

            {/* Advanced Configuration Modal */}
            <Modal isOpen={isInspectorOpen} onClose={() => setIsInspectorOpen(false)} title={editingFeeId ? "Edit Fee Target" : "Configure Fee Target"}>
                <div className="flex gap-4 border-b border-border pl-2 -mx-4 px-4 sticky top-0 bg-[#0f0e13] z-10">
                    {[
                        { id: "general", label: "Targeting", icon: <Globe className="w-4 h-4"/> },
                        { id: "pricing", label: "Mechanics", icon: <Calculator className="w-4 h-4"/> },
                        { id: "limits", label: "Frequency", icon: <ShieldAlert className="w-4 h-4"/> }
                    ].map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`flex items-center gap-2 py-3 px-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <div className="py-4">
                    {/* General / Targeting Tab */}
                    {activeTab === "general" && (
                        <div className="space-y-4 animate-in fade-in">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide">Identifier Name</label>
                                <input className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="e.g. Outgoing Crypto Deposit" value={formName} onChange={(e) => setFormName(e.target.value)} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">Event Category</label>
                                    <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formCategory} onChange={(e) => setFormCategory(e.target.value as any)}>
                                        <option value="transfer">General Transfer</option>
                                        <option value="electronic">Electronic Payment</option>
                                        <option value="card_transaction">Card Transaction</option>
                                        <option value="card_renewal">Card Renewal</option>
                                        <option value="card_maintenance">Card Maintenance</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">Directionality</label>
                                    <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formDirection} onChange={(e) => setFormDirection(e.target.value as any)}>
                                        <option value="incoming">Incoming</option>
                                        <option value="outgoing">Outgoing</option>
                                        <option value="both">Both / Bi-Directional</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">Network Scope</label>
                                    <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary capitalize" value={formScope} onChange={(e) => setFormScope(e.target.value as any)}>
                                        <option value="domestic">Domestic</option>
                                        <option value="international">International</option>
                                        <option value="global">Global</option>
                                        <option value="crypto">Crypto Network</option>
                                        <option value="internal">Fundy-to-Fundy</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">User Tier Requirement</label>
                                    <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary capitalize" value={formTier} onChange={(e) => setFormTier(e.target.value as any)}>
                                        <option value="all">Apply to All Tiers</option>
                                        <option value="standard">Standard Users</option>
                                        <option value="premium">Premium Users</option>
                                        <option value="enterprise">Enterprise Organizations</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Pricing Mechanics Tab */}
                    {activeTab === "pricing" && (
                        <div className="space-y-4 animate-in fade-in">
                            <div className="space-y-1">
                                <label className="text-xs font-medium text-foreground tracking-wide">Charge Type Mechanism</label>
                                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formType} onChange={(e) => setFormType(e.target.value as any)}>
                                    <option value="flat">Fixed Flat Amount</option>
                                    <option value="percentage">Percentage Scale</option>
                                    <option value="mixed">Mixed (Flat + Percentage)</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-foreground/[0.02] p-4 rounded-xl border border-border">
                                {(formType === "flat" || formType === "mixed") && (
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-foreground tracking-wide flex justify-between">
                                            Flat Amount Value <span className="text-[10px] text-muted-foreground">Base Currency</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">$</span>
                                            <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 pl-7 text-sm text-foreground focus:outline-none focus:border-primary" value={formAmount} onChange={(e) => setFormAmount(parseFloat(e.target.value) || 0)} />
                                        </div>
                                    </div>
                                )}

                                {(formType === "percentage" || formType === "mixed") && (
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-foreground tracking-wide flex justify-between">
                                            Percentage Calculation <span className="text-[10px] text-muted-foreground">% Margin</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">%</span>
                                            <input type="number" step="0.01" className="w-full bg-background border border-border rounded-lg p-2.5 pl-8 text-sm text-foreground focus:outline-none focus:border-primary" value={formPercentage} onChange={(e) => setFormPercentage(parseFloat(e.target.value) || 0)} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Frequency & Limits Tab */}
                    {activeTab === "limits" && (
                        <div className="space-y-4 animate-in fade-in">
                            <div className="bg-foreground/[0.02] p-4 rounded-xl border border-border">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-medium text-foreground tracking-wide">Charge Frequency Logic</label>
                                        <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={formFrequency} onChange={(e) => setFormFrequency(e.target.value as any)}>
                                            <option value="every_transfer">On Every Event/Transfer</option>
                                            <option value="first_n_transfers">First N Transfers</option>
                                            <option value="last_n_transfers">Last N Transfers</option>
                                            <option value="once_a_day">Once a Day</option>
                                            <option value="once_a_week">Once a Week</option>
                                            <option value="once_a_month">Once a Month</option>
                                            <option value="once_a_year">Once a Year</option>
                                        </select>
                                    </div>
                                    {["first_n_transfers", "last_n_transfers"].includes(formFrequency) && (
                                        <div className="space-y-1 animate-in slide-in-from-right-4">
                                            <label className="text-xs font-medium text-foreground tracking-wide text-primary">Provide Integer (N)</label>
                                            <input type="number" className="w-full bg-background border border-primary/50 shadow-[0_0_15px_rgba(139,92,246,0.1)] rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="e.g. 5" value={formFrequencyValue} onChange={(e) => setFormFrequencyValue(e.target.value)} />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">Minimum Fee Deducted (Floor)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">$</span>
                                        <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 pl-7 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="Optional" value={formMinAmount} onChange={(e) => setFormMinAmount(e.target.value)} />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-medium text-foreground tracking-wide">Maximum Fee Deducted (Cap)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">$</span>
                                        <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 pl-7 text-sm text-foreground focus:outline-none focus:border-primary placeholder-slate-600" placeholder="Optional" value={formMaxAmount} onChange={(e) => setFormMaxAmount(e.target.value)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-between pt-4 border-t border-border mt-4">
                    <button onClick={() => setIsInspectorOpen(false)} className="px-5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-foreground/5 transition-colors">
                        Discard
                    </button>
                    <button onClick={handleActionSubmit} disabled={!formName} className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors text-white ${formName ? "bg-primary hover:bg-primary/90 shadow-md shadow-primary/20" : "bg-primary/50 cursor-not-allowed"}`}>
                        {editingFeeId ? "Update Target" : "Deploy Matrix"}
                    </button>
                </div>
            </Modal>
        </div>
    );
}
