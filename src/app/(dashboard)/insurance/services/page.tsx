"use client";

import { useState } from "react";
import { mockInsuranceServices } from "@/data/mock-data";
import { Layers, Activity, Smartphone, Car, Home, Heart, Plane, Briefcase, Plus, Power, PowerOff, Settings, ShieldCheck, MapPin, CheckCircle, Fingerprint, Map } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type ServiceType = typeof mockInsuranceServices[0];
type PlanType = ServiceType['plans'][0];

export default function InsuranceServicesPage() {
    const [services, setServices] = useState<ServiceType[]>(mockInsuranceServices);
    
    // Service Editing State
    const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
    const [configurablePlans, setConfigurablePlans] = useState<PlanType[]>([]);

    // Service Creation State
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [newService, setNewService] = useState<Partial<ServiceType>>({
        category: "Gadget",
        billingCycle: "Monthly",
        isActive: true,
        brokerFeeRate: 0,
        plans: [],
        complianceRules: { minimumKycTier: "basic", amlCheckRequired: false }
    });

    const activeCount = services.filter(s => s.isActive).length;
    const totalLinkedPolicies = services.reduce((s, p) => s + p.activePoliciesCount, 0);

    const openConfig = (srv: ServiceType) => {
        setSelectedService(srv);
        setConfigurablePlans([...srv.plans]);
    };

    const handleSaveConfig = () => {
        if (!selectedService) return;
        const updated = services.map(s => {
            if (s.id === selectedService.id) {
                return { ...s, plans: configurablePlans };
            }
            return s;
        });
        setServices(updated);
        setSelectedService(null);
    };

    const toggleServiceStatus = (serviceId: string) => {
        const updated = services.map(s => s.id === serviceId ? { ...s, isActive: !s.isActive } : s);
        setServices(updated);
        if (selectedService?.id === serviceId) {
            setSelectedService({ ...selectedService, isActive: !selectedService.isActive });
        }
    };

    const togglePlanStatus = (planId: string) => {
        setConfigurablePlans(configurablePlans.map(p => p.id === planId ? { ...p, isActive: !p.isActive } : p));
    };

    const updatePlanCeiling = (planId: string, val: string) => {
        setConfigurablePlans(configurablePlans.map(p => p.id === planId ? { ...p, maxCoverage: parseFloat(val) || 0 } : p));
    };

    const updatePlanPremium = (planId: string, val: string) => {
        setConfigurablePlans(configurablePlans.map(p => p.id === planId ? { ...p, basePremium: parseFloat(val) || 0 } : p));
    };

    const handleDeletePlan = (planId: string) => {
        setConfigurablePlans(configurablePlans.filter(p => p.id !== planId));
    };

    const handleAddPlan = () => {
        const newPlan: PlanType = {
            id: `P-NEW-${Date.now()}`,
            name: "New Tier",
            basePremium: 0,
            maxCoverage: 0,
            deductibleRate: 0,
            isActive: true
        };
        setConfigurablePlans([...configurablePlans, newPlan]);
    };

    const handleCreateService = () => {
        if (!newService.name || !newService.underwriter) return;
        
        const service: ServiceType = {
            ...newService,
            id: `SRV-INS-NEW-${Date.now()}`,
            name: newService.name!,
            description: newService.description || "",
            category: newService.category as any,
            underwriter: newService.underwriter!,
            billingCycle: newService.billingCycle as any,
            brokerFeeRate: newService.brokerFeeRate || 0,
            activePoliciesCount: 0,
            isActive: true,
            createdAt: new Date().toISOString(),
            complianceRules: newService.complianceRules || { minimumKycTier: "basic", amlCheckRequired: false },
            plans: []
        };
        
        setServices([service, ...services]);
        setIsCreateModalOpen(false);
        setNewService({ category: "Gadget", billingCycle: "Monthly", isActive: true, brokerFeeRate: 0, plans: [], complianceRules: { minimumKycTier: "basic", amlCheckRequired: false } });
    };

    const handleDeleteService = (serviceId: string) => {
        if (confirm("Are you sure you want to permanently delete this insurance service? This action cannot be reversed and may break links to active policies.")) {
            setServices(services.filter(s => s.id !== serviceId));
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

    const getKycColor = (tier: string) => {
        switch (tier) {
            case "enhanced": return "text-primary border-primary/20 bg-primary/10";
            case "standard": return "text-emerald-500 border-emerald-500/20 bg-emerald-500/10";
            default: return "text-muted-foreground border-border bg-foreground/5";
        }
    };

    const columns: ColumnDef<ServiceType>[] = [
        {
            key: "name",
            header: "Insurance Product",
            className: "w-[25%]",
            render: (s) => (
                <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-foreground/5 border border-border flex items-center justify-center shrink-0">
                        {getAssetIcon(s.category)}
                    </div>
                    <div className="flex flex-col gap-0.5 w-full">
                        <span className="text-sm font-bold text-foreground">{s.name}</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{s.id}</span>
                    </div>
                </div>
            )
        },
        {
            key: "metrics",
            header: "Underwriting Limits",
            render: (s) => (
                <div className="flex flex-col gap-1 w-[140px]">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground font-bold">Base (Starts):</span>
                        <span className="font-bold text-foreground">{s.plans.length > 0 ? formatCurrency(Math.min(...s.plans.map(p => p.basePremium))) : '$0'}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-muted-foreground font-bold">Ceiling (Max):</span>
                        <span className="font-bold text-emerald-500">{s.plans.length > 0 ? formatCurrency(Math.max(...s.plans.map(p => p.maxCoverage))) : '$0'}</span>
                    </div>
                </div>
            )
        },
        {
            key: "compliance",
            header: "Compliance Rules",
            render: (s) => (
                <div className="flex items-center gap-1.5 flex-wrap w-[160px]">
                    <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 ${getKycColor(s.complianceRules.minimumKycTier)}`}>
                        <Fingerprint className="w-2.5 h-2.5" /> {s.complianceRules.minimumKycTier}
                    </span>
                    {s.complianceRules.amlCheckRequired && (
                        <span className="px-1.5 py-0.5 rounded border border-rose-500/20 bg-rose-500/10 text-rose-500 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <ShieldCheck className="w-2.5 h-2.5" /> AML Lock
                        </span>
                    )}
                    {s.complianceRules.geoFencedRegions && (
                        <span className="px-1.5 py-0.5 rounded border border-sky-500/20 bg-sky-500/10 text-sky-500 text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <Map className="w-2.5 h-2.5" /> Geo: {s.complianceRules.geoFencedRegions.length}
                        </span>
                    )}
                </div>
            )
        },
        {
            key: "linked",
            header: "Volume",
            sortable: true,
            render: (s) => (
                <div className="flex flex-col items-start gap-1">
                    <span className="text-sm font-bold text-foreground">{s.activePoliciesCount.toLocaleString()}</span>
                    <span className="text-[9px] text-muted-foreground tracking-widest uppercase">Active Policies</span>
                </div>
            )
        },
        {
            key: "status",
            header: "State",
            render: (s) => (
                <span className={`flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${s.isActive ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-rose-500 bg-rose-500/10 border-rose-500/20'}`}>
                    {s.isActive ? <Activity className="w-3 h-3" /> : <PowerOff className="w-3 h-3" />}
                    {s.isActive ? 'Active' : 'Halted'}
                </span>
            )
        },
        {
            key: "actions",
            header: "Configure",
            render: (s) => (
                <div className="flex items-center justify-end gap-2">
                    <button 
                        onClick={() => openConfig(s)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm"
                    >
                        <Settings className="w-3.5 h-3.5 text-primary" /> Manage
                    </button>
                    <button 
                        onClick={() => handleDeleteService(s.id)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                        title="Delete Service"
                    >
                        <PowerOff className="w-4 h-4" />
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Layers className="w-6 h-6 text-primary" /> Service Catalog</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Configure multi-plan services, nested financial capacities, and onboarding compliance.</p>
                </div>
                <button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground border border-border hover:bg-foreground/90 transition-all text-xs font-bold uppercase tracking-wider text-background shadow-md"
                >
                    <Plus className="w-4 h-4" /> New Native Product
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-foreground">{services.length}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Total Service Lines</p>
                </div>

                <div className="stat-card glass bg-emerald-500/5 rounded-xl p-5 border border-emerald-500/20 relative overflow-hidden">
                    <p className="text-2xl font-bold tracking-tight text-emerald-500 z-10 relative">{activeCount}</p>
                    <p className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-wider mt-1 border-t border-emerald-500/20 pt-2 z-10 relative">Actively Onboarding</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <p className="text-2xl font-bold tracking-tight text-foreground">{totalLinkedPolicies.toLocaleString()}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Global Live Contracts</p>
                </div>

                <div className="stat-card glass bg-rose-500/5 rounded-xl p-5 border border-rose-500/20 relative overflow-hidden">
                    <p className="text-2xl font-bold tracking-tight text-rose-500 z-10 relative">{services.length - activeCount}</p>
                    <p className="text-[10px] font-bold text-rose-500/80 uppercase tracking-wider mt-1 border-t border-rose-500/20 pt-2 z-10 relative">Suspended (Halted)</p>
                </div>
            </div>

            <div className="border border-border bg-foreground/[0.02] rounded-xl overflow-hidden mt-6">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground">Underwriting Product Matrix</h3>
                </div>
                <div className="p-4">
                    <DataTable
                        data={services}
                        columns={columns}
                        searchable={true}
                        searchKey="name"
                        searchPlaceholder="Query service name, underwriter, or ID..."
                        itemsPerPage={10}
                    />
                </div>
            </div>

            <Modal
                isOpen={selectedService !== null}
                onClose={() => setSelectedService(null)}
                title="Service Multi-Tier Matrix"
                size="xl"
                footer={
                    <>
                        <button onClick={() => setSelectedService(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Cancel
                        </button>
                        <button onClick={handleSaveConfig} className="px-5 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-light rounded-lg transition-all shadow-md flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" /> Commit Limits
                        </button>
                    </>
                }
            >
                {selectedService && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-6 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
                            
                            <h2 className="text-xl font-bold text-foreground z-10 mb-1 tracking-tight text-center">{selectedService.name}</h2>
                            <p className="text-xs text-muted-foreground z-10 max-w-sm text-center leading-relaxed">"{selectedService.description}"</p>
                            
                            <div className="grid grid-cols-3 gap-4 w-full mt-6">
                                <div className="p-3 bg-background border border-border rounded-lg flex items-center gap-3">
                                    <div className="p-2 bg-foreground/5 rounded-md shrink-0">
                                        <Briefcase className="w-4 h-4 text-foreground" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Underwriter</span>
                                        <span className="text-xs font-bold text-foreground line-clamp-1">{selectedService.underwriter}</span>
                                    </div>
                                </div>
                                <div className="p-3 bg-background border border-border rounded-lg flex flex-col justify-center">
                                    <span className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold text-center mb-1">Broker Fee</span>
                                    <span className="text-sm font-bold text-primary text-center">{selectedService.brokerFeeRate}% Flat</span>
                                </div>
                                <div className="p-3 bg-background border border-border rounded-lg flex flex-col justify-center items-center relative">
                                    <button 
                                        onClick={() => toggleServiceStatus(selectedService.id)}
                                        className={`absolute inset-0 flex flex-col items-center justify-center rounded-lg transition-all ${selectedService.isActive ? 'bg-emerald-500/10 hover:bg-emerald-500/20' : 'bg-rose-500/10 hover:bg-rose-500/20'}`}
                                    >
                                        <span className={`text-[9px] uppercase tracking-widest font-bold mb-1 ${selectedService.isActive ? 'text-emerald-500/80' : 'text-rose-500/80'}`}>Global Catalog State</span>
                                        <div className={`flex items-center gap-1.5 text-sm font-bold ${selectedService.isActive ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            {selectedService.isActive ? <Activity className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
                                            {selectedService.isActive ? 'Active' : 'Suspended'}
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* COMPLIANCE GUARD */}
                        <div className="border border-border bg-background rounded-xl p-4">
                            <h3 className="text-xs font-bold text-foreground uppercase tracking-widest mb-3 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-primary" /> Required Compliance Onboarding</h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className={`flex items-center gap-3 px-4 py-2 rounded-lg border ${getKycColor(selectedService.complianceRules.minimumKycTier)}`}>
                                    <Fingerprint className="w-5 h-5 opacity-80" />
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">KYC Requirement</span>
                                        <span className="text-sm font-bold uppercase">{selectedService.complianceRules.minimumKycTier} Target</span>
                                    </div>
                                </div>
                                {selectedService.complianceRules.amlCheckRequired && (
                                    <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-rose-500/20 bg-rose-500/10 text-rose-500">
                                        <Activity className="w-5 h-5 opacity-80" />
                                        <div className="flex flex-col">
                                            <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">Sanctions</span>
                                            <span className="text-sm font-bold uppercase">AML Clearance Needed</span>
                                        </div>
                                    </div>
                                )}
                                {selectedService.complianceRules.geoFencedRegions && (
                                    <div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-500">
                                        <MapPin className="w-5 h-5 opacity-80" />
                                        <div className="flex flex-col">
                                            <span className="text-[10px] uppercase tracking-widest font-bold opacity-80">Geo-Fenced Jurisdictions</span>
                                            <span className="text-sm font-bold uppercase">{selectedService.complianceRules.geoFencedRegions.join(", ")} Only</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* PLANS MATRIX */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xs font-bold text-foreground uppercase tracking-widest">Multi-Tier Pricing Matrix ({selectedService.billingCycle})</h3>
                                <button 
                                    onClick={handleAddPlan}
                                    className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/20 rounded hover:bg-primary/10 transition-colors flex items-center gap-1"
                                >
                                    <Plus className="w-3 h-3" /> Add Tier
                                </button>
                            </div>
                            
                            <div className="border border-border rounded-xl overflow-hidden bg-background">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-border bg-foreground/[0.02]">
                                            <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Plan Designator</th>
                                            <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Base Premium</th>
                                            <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Max Coverage Ceiling</th>
                                            <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Deductible</th>
                                            <th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase tracking-wider text-right">Target State</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {configurablePlans.map((plan) => (
                                            <tr key={plan.id} className={plan.isActive ? '' : 'bg-rose-500/5'}>
                                                <td className="px-4 py-3 border-r border-border">
                                                    <input 
                                                        type="text" 
                                                        value={plan.name}
                                                        onChange={(e) => setConfigurablePlans(configurablePlans.map(p => p.id === plan.id ? { ...p, name: e.target.value } : p))}
                                                        disabled={!plan.isActive}
                                                        placeholder="Plan Name"
                                                        className={`w-full bg-transparent border-b border-transparent focus:border-border px-1 py-0.5 text-sm font-bold outline-none transition-colors ${plan.isActive ? 'text-foreground' : 'text-rose-500 line-through'}`}
                                                    />
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-muted-foreground text-xs">$</span>
                                                        <input 
                                                            type="number" 
                                                            value={plan.basePremium}
                                                            onChange={(e) => updatePlanPremium(plan.id, e.target.value)}
                                                            disabled={!plan.isActive}
                                                            className="w-20 bg-background border border-border rounded px-2 py-1 text-xs font-mono font-bold outline-none focus:border-primary disabled:opacity-50 transition-colors"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-emerald-500/70 text-xs">$</span>
                                                        <input 
                                                            type="number" 
                                                            value={plan.maxCoverage}
                                                            onChange={(e) => updatePlanCeiling(plan.id, e.target.value)}
                                                            disabled={!plan.isActive}
                                                            className="w-24 bg-emerald-500/5 border border-emerald-500/20 text-emerald-500 rounded px-2 py-1 text-xs font-mono font-bold outline-none focus:border-emerald-500 disabled:opacity-50 transition-colors"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-muted-foreground text-xs">%</span>
                                                        <input 
                                                            type="number" 
                                                            value={plan.deductibleRate}
                                                            onChange={(e) => setConfigurablePlans(configurablePlans.map(p => p.id === plan.id ? { ...p, deductibleRate: parseFloat(e.target.value) || 0 } : p))}
                                                            disabled={!plan.isActive}
                                                            className={`w-16 bg-background border border-border rounded px-2 py-1 text-xs font-bold outline-none disabled:opacity-50 transition-colors ${plan.deductibleRate === 0 ? 'text-emerald-500' : 'text-foreground'}`}
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button 
                                                            onClick={() => togglePlanStatus(plan.id)}
                                                            className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded border transition-colors ${plan.isActive ? 'text-rose-500 border-rose-500/20 hover:bg-rose-500/10' : 'text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/10'}`}
                                                        >
                                                            {plan.isActive ? 'Halt' : 'Restore'}
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeletePlan(plan.id)}
                                                            className="text-rose-500 opacity-50 hover:opacity-100 transition-opacity"
                                                            title="Delete Plan"
                                                        >
                                                            <PowerOff className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                )}
            </Modal>

            {/* CREATE SERVICE MODAL */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Internal Service Root"
                size="md"
                footer={
                    <>
                        <button onClick={() => setIsCreateModalOpen(false)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Discard
                        </button>
                        <button onClick={handleCreateService} className="px-5 py-2.5 text-sm font-bold text-white bg-primary hover:bg-primary-light rounded-lg transition-all shadow-md">
                            Provision Service
                        </button>
                    </>
                }
            >
                <div className="space-y-4">
                    <div className="p-4 border border-primary/20 bg-primary/5 rounded-xl flex items-start gap-3 mb-6">
                        <Activity className="w-5 h-5 text-primary shrink-0" />
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-primary">Service Provisioning</span>
                            <span className="text-[11px] text-foreground/80 mt-1 leading-relaxed">
                                Define the macro product container here. You will be able to inject and configure explicit multi-tier pricing plans once the base container is generated in the system.
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Service Designation</label>
                            <input 
                                type="text"
                                value={newService.name || ""}
                                onChange={(e) => setNewService({...newService, name: e.target.value})}
                                placeholder="e.g. Atlas Travel Insure+"
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Operational Description</label>
                            <textarea 
                                value={newService.description || ""}
                                onChange={(e) => setNewService({...newService, description: e.target.value})}
                                placeholder="Describe underwriting cover..."
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition-colors h-20 resize-none"
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Asset Category</label>
                            <select 
                                value={newService.category}
                                onChange={(e) => setNewService({...newService, category: e.target.value as any})}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition-colors"
                            >
                                <option value="Gadget">Gadget / Device</option>
                                <option value="Vehicle">Vehicle</option>
                                <option value="Property">Property</option>
                                <option value="Health">Health / HMO</option>
                                <option value="Travel">Travel</option>
                                <option value="Life">Life</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Billing Mechanism</label>
                            <select 
                                value={newService.billingCycle}
                                onChange={(e) => setNewService({...newService, billingCycle: e.target.value as any})}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition-colors"
                            >
                                <option value="Monthly">Monthly Cycle</option>
                                <option value="Annual">Annual Sweep</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">External Underwriter</label>
                            <input 
                                type="text"
                                value={newService.underwriter || ""}
                                onChange={(e) => setNewService({...newService, underwriter: e.target.value})}
                                placeholder="e.g. CarePlus Med"
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Broker Net Spread (%)</label>
                            <input 
                                type="number"
                                value={newService.brokerFeeRate}
                                onChange={(e) => setNewService({...newService, brokerFeeRate: parseFloat(e.target.value) || 0})}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm font-bold text-primary outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
