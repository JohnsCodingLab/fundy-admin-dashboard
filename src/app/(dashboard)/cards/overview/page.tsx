"use client";

import { useState } from "react";
import { mockCards } from "@/data/mock-data";
import { CreditCard, Smartphone, ShieldAlert, BarChart3, Activity } from "lucide-react";
import Link from "next/link";

export default function CardsOverviewPage() {
    const [cards] = useState(mockCards);

    const totalPhysical = cards.filter(c => c.type === "physical").length;
    const totalVirtual = cards.filter(c => c.type === "virtual").length;

    const countPending = cards.filter(c => c.status === "pending").length;
    const countFlagged = cards.filter(c => c.status === "frozen" || c.status === "blocked").length;

    const totalSpend = cards.reduce((sum, c) => sum + c.currentSpend, 0);
    const totalLimits = cards.reduce((sum, c) => sum + c.spendLimit, 0);

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Card Operations Hub</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Global scale metrics for active physical and virtual fleet utilization.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-emerald-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-emerald-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-emerald-500/10 border-emerald-500/20"><CreditCard className="w-4 h-4 text-emerald-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">{totalPhysical}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Total Physical Lines</p>
                    </div>
                </div>

                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-blue-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-blue-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-blue-500/10 border-blue-500/20"><Smartphone className="w-4 h-4 text-blue-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">{totalVirtual}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Live Virtual Arrays</p>
                    </div>
                </div>

                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-amber-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-amber-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-amber-500/10 border-amber-500/20"><Activity className="w-4 h-4 text-amber-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">₦{totalSpend.toLocaleString()}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Current Rolling Spend</p>
                    </div>
                </div>

                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-rose-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-rose-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-rose-500/10 border-rose-500/20"><ShieldAlert className="w-4 h-4 text-rose-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-rose-500 mb-1">{countFlagged} Blocked</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-rose-500/70">Flagged For Fraud</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                <div className="p-6 border border-border rounded-xl bg-foreground/[0.02]">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2"><BarChart3 className="w-4 h-4" /> Fleet Metrics</h3>
                    <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>Network Utilization (Spend vs Limits)</span>
                                <span className={totalSpend / totalLimits > 0.8 ? "text-rose-500" : "text-emerald-500"}>{Math.round((totalSpend / totalLimits) * 100)}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden flex">
                                <div className={`h-full rounded-full ${totalSpend / totalLimits > 0.8 ? "bg-rose-500" : "bg-emerald-500"}`} style={{ width: `${(totalSpend / totalLimits) * 100}%` }}></div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>Physical Delivery Backlog</span>
                                <span className="text-amber-500">{countPending} Pending</span>
                            </div>
                            <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden flex">
                                <div className="h-full bg-amber-500 rounded-full" style={{ width: '12%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border border-border rounded-xl bg-gradient-to-br from-primary/10 to-transparent relative overflow-hidden">
                    <CreditCard className="absolute -bottom-6 -right-6 w-32 h-32 text-primary opacity-10 pointer-events-none" />
                    <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">Administrative Node</h3>
                    <p className="text-sm text-foreground/80 leading-relaxed max-w-[80%]">The Cards routing matrix splits issuance pipelines explicitly. Review blocked assets under Fraud & Limits, or dispatch physical stock via the Physical directory.</p>
                    <Link href="/cards/physical" className="inline-block mt-6 px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded shadow-md hover:bg-primary-light transition-colors">Clear Dispatch Backlog</Link>
                </div>
            </div>
        </div>
    );
}
