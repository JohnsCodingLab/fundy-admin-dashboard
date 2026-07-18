"use client";

import { useState } from "react";
import { mockInvestments } from "@/data/mock-data";
import { TrendingUp, Eye, Activity, LineChart, PieChart, Info, AlertTriangle, ShieldCheck, Download, RefreshCw, XCircle, CheckCircle } from "lucide-react";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type InvestmentType = typeof mockInvestments[0];

export default function InvestmentsPage() {
    const [investments, setInvestments] = useState<InvestmentType[]>(mockInvestments);
    const [selectedInvestment, setSelectedInvestment] = useState<InvestmentType | null>(null);
    const [actionMod, setActionMod] = useState<"liquidate" | "rollover" | "mature" | null>(null);

    const totalInvested = investments.reduce((s, i) => s + i.amount, 0);
    const totalValue = investments.reduce((s, i) => s + i.currentValue, 0);
    const avgYield = investments.reduce((s, i) => s + i.yield, 0) / investments.length;
    
    // Distribution counters
    const highRisk = investments.filter(i => i.riskLevel === "high").length;
    const activePortfolios = investments.filter(i => i.status === "active").length;

    const handleAction = () => {
        if (!selectedInvestment || !actionMod) return;
        
        const updated = investments.map(i => {
            if (i.id === selectedInvestment.id) {
                if (actionMod === "liquidate") return { ...i, status: "liquidated" as const, currentValue: i.amount * 1.01 }; // Example penalty
                if (actionMod === "mature") return { ...i, status: "matured" as const, currentValue: i.currentValue };
                if (actionMod === "rollover") return { ...i, status: "active" as const, amount: i.currentValue, startDate: new Date().toISOString().split('T')[0], autoReinvest: true };
            }
            return i;
        });

        setInvestments(updated);
        setSelectedInvestment(null);
        setActionMod(null);
    };

    const columns: ColumnDef<InvestmentType>[] = [
        {
            key: "investor",
            header: "Portfolio / Client",
            className: "w-[20%]",
            render: (inv) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground">{inv.investor}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{inv.accountId} • {inv.id}</span>
                </div>
            )
        },
        {
            key: "product",
            header: "Asset Structure",
            render: (inv) => (
                <div className="flex flex-col items-start gap-1">
                    <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase tracking-wider">
                        {inv.assetClass}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{inv.product}</span>
                </div>
            )
        },
        {
            key: "amount",
            header: "Capital Deployed",
            render: (inv) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{formatCurrency(inv.amount)}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">Principal</span>
                </div>
            )
        },
        {
            key: "currentValue",
            header: "Realized Value",
            render: (inv) => {
                const isProfitable = inv.currentValue > inv.amount;
                return (
                    <div className="flex flex-col">
                        <span className={`text-sm font-bold ${isProfitable ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {formatCurrency(inv.currentValue)}
                        </span>
                        <div className="flex items-center gap-1 mt-0.5">
                            <TrendingUp className={`w-3 h-3 ${isProfitable ? 'text-emerald-500' : 'text-rose-500'}`} />
                            <span className="text-[10px] font-bold text-muted-foreground tracking-widest uppercase">
                                +{formatCurrency(inv.currentValue - inv.amount)}
                            </span>
                        </div>
                    </div>
                )
            }
        },
        {
            key: "yield",
            header: "APY / Yield",
            render: (inv) => (
                <span className="flex items-center gap-1 text-xs font-bold text-foreground bg-foreground/5 px-2 py-1 rounded border border-border w-fit">
                    {inv.yield.toFixed(2)}%
                </span>
            )
        },
        {
            key: "riskLevel",
            header: "Risk",
            render: (inv) => (
                <span className={`flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${
                    inv.riskLevel === 'high' ? 'text-rose-500 bg-rose-500/10 border-rose-500/20' :
                    inv.riskLevel === 'medium' ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' :
                    'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                }`}>
                    {inv.riskLevel === 'high' ? <AlertTriangle className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                    {inv.riskLevel}
                </span>
            )
        },
        {
            key: "status",
            header: "Lifecycle",
            render: (inv) => <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(inv.status)}`}>{inv.status}</span>
        },
        {
            key: "actions",
            header: "Intervene",
            render: (inv) => (
                <div className="flex items-center justify-end">
                    <button onClick={() => setSelectedInvestment(inv)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm">
                        <Eye className="w-3.5 h-3.5 text-primary" /> Audit
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><PieChart className="w-6 h-6 text-primary" /> Wealth & Investments</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Deep-cycle portfolio monitoring, maturity forecasting, and early liquidation intercepts.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/[0.03] border border-border text-xs font-bold uppercase tracking-wider text-foreground hover:bg-foreground/5 transition-colors shadow-sm">
                        <Download className="w-4 h-4" /> Export Ledger
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                            <Activity className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{activePortfolios} Active Grids</span>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-foreground">{formatCurrency(totalInvested)}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Global Capital Deployed</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                            <TrendingUp className="w-4 h-4 text-emerald-500" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500">+{formatCurrency(totalValue - totalInvested)} Alpha</span>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-emerald-500">{formatCurrency(totalValue)}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Current Aggregated Net Value</p>
                </div>

                <div className="stat-card glass rounded-xl p-5 border border-border">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                            <LineChart className="w-4 h-4 text-amber-500" />
                        </div>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-foreground">{avgYield.toFixed(2)}%</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-border pt-2">Weighted Yield Average</p>
                </div>

                <div className="stat-card glass bg-rose-500/5 rounded-xl p-5 border border-rose-500/20">
                    <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                            <AlertTriangle className="w-4 h-4 text-rose-500" />
                        </div>
                    </div>
                    <p className="text-2xl font-bold tracking-tight text-rose-500">{highRisk}</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mt-1 border-t border-rose-500/20 pt-2">High-Risk Portfolios Actively Managed</p>
                </div>
            </div>

            <div className="border border-border bg-foreground/[0.02] rounded-xl overflow-hidden mt-6">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground flex items-center gap-2">Investment Portfolio Matrix</h3>
                </div>
                <div className="p-4">
                    <DataTable
                        data={investments}
                        columns={columns}
                        searchable={true}
                        searchKey="investor"
                        searchPlaceholder="Query investor name, exact account ID, or asset structure..."
                        itemsPerPage={10}
                    />
                </div>
            </div>

            <Modal
                isOpen={selectedInvestment !== null}
                onClose={() => { setSelectedInvestment(null); setActionMod(null); }}
                title="Wealth Interception Terminal"
                size="lg"
                footer={
                    <>
                        <button onClick={() => { setSelectedInvestment(null); setActionMod(null); }} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                        {actionMod && (
                            <button onClick={handleAction} className={`px-5 py-2.5 text-sm font-bold text-white rounded-lg transition-all shadow-md flex items-center gap-2 ${actionMod === 'liquidate' ? 'bg-rose-500 hover:bg-rose-600' : actionMod === 'rollover' ? 'bg-primary hover:bg-primary-light' : 'bg-emerald-500 hover:bg-emerald-600'}`}>
                                Commit {actionMod === 'liquidate' ? 'Liquidation' : actionMod === 'rollover' ? 'Rollover' : 'Maturity'} Event
                            </button>
                        )}
                    </>
                }
            >
                {selectedInvestment && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-8 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none bg-primary/10"></div>
                            <Activity className="w-12 h-12 text-primary mb-4 z-10 opacity-80" />
                            <h2 className="text-2xl font-bold text-foreground z-10 text-center relative">{selectedInvestment.investor}</h2>
                            <p className="text-xs text-muted-foreground mt-1 z-10 font-mono tracking-widest">{selectedInvestment.accountId} • {selectedInvestment.id}</p>
                            
                            <div className="flex items-center gap-2 mt-4 z-10">
                                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(selectedInvestment.status)}`}>
                                    Status: {selectedInvestment.status}
                                </span>
                                {selectedInvestment.autoReinvest && (
                                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border border-primary/20 bg-primary/10 text-primary flex items-center gap-1.5">
                                        <RefreshCw className="w-3 h-3" /> Auto-Rollover
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Underlying Asset</span>
                                <span className="text-sm font-bold text-foreground block truncate">{selectedInvestment.product}</span>
                                <span className="text-[10px] font-mono text-primary block mt-0.5">{selectedInvestment.assetClass}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Principal Invested</span>
                                <span className="text-lg font-bold text-foreground block">{formatCurrency(selectedInvestment.amount)}</span>
                                <div className="flex items-center justify-between mt-1">
                                    <span className="text-[10px] text-muted-foreground font-bold uppercase">Locked Cap</span>
                                    <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedInvestment.riskLevel === 'high' ? 'text-rose-500' : 'text-emerald-500'}`}>{selectedInvestment.riskLevel} Risk</span>
                                </div>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background border-emerald-500/20 bg-emerald-500/5">
                                <span className="text-[10px] text-emerald-500 uppercase tracking-wider font-bold block mb-1">Current Book Value</span>
                                <span className="text-lg font-bold text-emerald-500 block">{formatCurrency(selectedInvestment.currentValue)}</span>
                                <div className="flex items-center gap-1 mt-1">
                                    <TrendingUp className="w-3 h-3 text-emerald-500" />
                                    <span className="text-[10px] text-emerald-500 font-bold uppercase">+{formatCurrency(selectedInvestment.currentValue - selectedInvestment.amount)} Delta</span>
                                </div>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Weighted Yield (APY)</span>
                                <span className="text-lg font-bold text-foreground block">{selectedInvestment.yield.toFixed(2)}%</span>
                                <span className="text-[10px] text-muted-foreground block mt-1 uppercase font-bold tracking-wider">Compounded</span>
                            </div>
                        </div>

                        <div className="p-4 border border-border rounded-xl bg-background">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs font-bold text-foreground flex items-center gap-1.5"><Info className="w-4 h-4 text-primary" /> Contract Lifecycle</span>
                                <span className="text-[10px] font-mono font-bold text-muted-foreground">{selectedInvestment.startDate} → {selectedInvestment.maturityDate}</span>
                            </div>
                            
                            {/* Render a fake progress bar assuming maturity is halfway */}
                            <div className="w-full h-2 rounded-full bg-foreground/10 overflow-hidden relative mt-4">
                                <div className={`absolute top-0 left-0 h-full ${selectedInvestment.status === 'matured' ? 'w-full bg-emerald-500' : selectedInvestment.status === 'active' ? 'w-[65%] bg-primary' : 'w-[40%] bg-rose-500'}`} />
                            </div>
                            
                            <div className="flex justify-between mt-2">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-[#6b5f75]">Inception Time</span>
                                <span className="text-[9px] font-bold uppercase tracking-widest text-[#6b5f75]">Maturity Target</span>
                            </div>
                        </div>

                        {selectedInvestment.status === "active" && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-border pt-6">
                                <button
                                    onClick={() => setActionMod("liquidate")}
                                    className={`w-full p-4 rounded-xl border transition-all text-left flex flex-col gap-2 ${actionMod === 'liquidate' ? 'bg-rose-500/10 border-rose-500' : 'bg-background border-border hover:border-rose-500/50 hover:bg-rose-500/5'}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <XCircle className={`w-4 h-4 ${actionMod === 'liquidate' ? 'text-rose-500' : 'text-muted-foreground'}`} />
                                        <span className={`text-xs font-bold uppercase tracking-wider ${actionMod === 'liquidate' ? 'text-rose-500' : 'text-foreground'}`}>Liquidate (Penalty)</span>
                                    </div>
                                    <span className="text-[10px] text-muted-foreground leading-relaxed">Break contract early. Applies standard penalty deduction algorithms.</span>
                                </button>
                                
                                <button
                                    onClick={() => setActionMod("rollover")}
                                    className={`w-full p-4 rounded-xl border transition-all text-left flex flex-col gap-2 ${actionMod === 'rollover' ? 'bg-primary/10 border-primary' : 'bg-background border-border hover:border-primary/50 hover:bg-primary/5'}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <RefreshCw className={`w-4 h-4 ${actionMod === 'rollover' ? 'text-primary' : 'text-muted-foreground'}`} />
                                        <span className={`text-xs font-bold uppercase tracking-wider ${actionMod === 'rollover' ? 'text-primary' : 'text-foreground'}`}>Rollover Capital</span>
                                    </div>
                                    <span className="text-[10px] text-muted-foreground leading-relaxed">Reinstate original principal + exacted yield into a new 365-day tracking cycle.</span>
                                </button>
                                
                                <button
                                    onClick={() => setActionMod("mature")}
                                    className={`w-full p-4 rounded-xl border transition-all text-left flex flex-col gap-2 ${actionMod === 'mature' ? 'bg-emerald-500/10 border-emerald-500' : 'bg-background border-border hover:border-emerald-500/50 hover:bg-emerald-500/5'}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className={`w-4 h-4 ${actionMod === 'mature' ? 'text-emerald-500' : 'text-muted-foreground'}`} />
                                        <span className={`text-xs font-bold uppercase tracking-wider ${actionMod === 'mature' ? 'text-emerald-500' : 'text-foreground'}`}>Force Maturity</span>
                                    </div>
                                    <span className="text-[10px] text-muted-foreground leading-relaxed">Artificially mature the investment block natively pushing payout logic.</span>
                                </button>
                            </div>
                        )}
                        
                        {actionMod === "liquidate" && (
                            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 mt-4 fade-in">
                                <AlertTriangle className="w-5 h-5 text-rose-500 mt-0.5 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-rose-500">WARNING: Early Liquidation Deductions Applied</span>
                                    <span className="text-xs text-rose-500/80 mt-1 leading-relaxed">
                                        You are administratively liquidating a locked {selectedInvestment.assetClass} position before its {selectedInvestment.maturityDate} execution frame. The user will be refunded their {formatCurrency(selectedInvestment.amount)} Principal alongside a strictly limited {formatCurrency(selectedInvestment.amount * 0.01)} (+1.0%) consolation dividend, forfeiting {formatCurrency((selectedInvestment.currentValue - selectedInvestment.amount) - (selectedInvestment.amount * 0.01))} in accrued unvested yield globally. Do you wish to override?
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
