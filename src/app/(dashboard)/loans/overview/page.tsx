"use client";

import { useState } from "react";
import { mockLoans } from "@/data/mock-data";
import { DollarSign, CheckCircle, Clock, AlertTriangle, Workflow, Sliders } from "lucide-react";
import Link from "next/link";

export default function LoansOverviewPage() {
    const [loans] = useState(mockLoans);

    const globalOutstanding = loans.filter(l => l.status === 'active' || l.status === 'defaulted').reduce((sum, l) => sum + l.outstandingBalance, 0);
    const globalDisbursed = loans.filter(l => l.status === 'active' || l.status === 'completed' || l.status === 'defaulted').reduce((sum, l) => sum + l.amount, 0);

    const countPending = loans.filter(l => l.status === 'pending').length;
    const countActive = loans.filter(l => l.status === 'active').length;
    const countOverdue = loans.filter(l => l.status === 'defaulted').length;

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Credit Analytics & Risk</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Macro-level intelligence on the active credit portfolio.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-blue-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-blue-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-blue-500/10 border-blue-500/20"><DollarSign className="w-4 h-4 text-blue-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">₦{globalOutstanding.toLocaleString()}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Active Value at Risk</p>
                    </div>
                </div>
                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-emerald-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-emerald-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-emerald-500/10 border-emerald-500/20"><CheckCircle className="w-4 h-4 text-emerald-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">₦{globalDisbursed.toLocaleString()}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Hist. Disbursed Principal</p>
                    </div>
                </div>
                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-amber-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-amber-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-amber-500/10 border-amber-500/20"><Clock className="w-4 h-4 text-amber-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-foreground mb-1">{countPending} Apps</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Pending Review Status</p>
                    </div>
                </div>
                <div className="bg-foreground/[0.02] border border-border p-5 rounded-xl flex flex-col justify-between overflow-hidden relative group hover:border-rose-500/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 bg-rose-500/10 pointer-events-none"></div>
                    <div className="flex items-center justify-between mb-4 z-10">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-rose-500/10 border-rose-500/20"><AlertTriangle className="w-4 h-4 text-rose-500" /></div>
                    </div>
                    <div className="z-10">
                        <h3 className="text-2xl font-bold text-rose-500 mb-1">{countOverdue} Loans</h3>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-rose-500/70">Flagged For Default</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                <div className="p-6 border border-border rounded-xl bg-foreground/[0.02]">
                    <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2"><Workflow className="w-4 h-4" /> Credit Funnel Intelligence</h3>
                    <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>Origination Rate</span>
                                <span className="text-emerald-500">82.4%</span>
                            </div>
                            <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden flex">
                                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '82.4%' }}></div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>Default Escalation Rate</span>
                                <span className="text-rose-500">4.1%</span>
                            </div>
                            <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden flex">
                                <div className="h-full bg-rose-500 rounded-full" style={{ width: '4.1%' }}></div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-center text-xs font-bold">
                                <span>On-Time Repayment</span>
                                <span className="text-blue-500">95.9%</span>
                            </div>
                            <div className="w-full h-1.5 bg-foreground/10 rounded-full overflow-hidden flex">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: '95.9%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border border-border rounded-xl bg-gradient-to-br from-primary/10 to-transparent relative overflow-hidden">
                    <Sliders className="absolute -bottom-6 -right-6 w-32 h-32 text-primary opacity-10 pointer-events-none" />
                    <h3 className="text-xs font-bold text-primary uppercase tracking-widest mb-2 flex items-center gap-2">Operations Terminal</h3>
                    <p className="text-sm text-foreground/80 leading-relaxed max-w-[80%]">This overview tracks top-level metrics. Use the sidebar to drill into applications, collections, and sub-ledgers.</p>
                    <Link href="/loans/applications" className="inline-block mt-6 px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded shadow-md hover:bg-primary-light transition-colors">Start Underwriting</Link>
                </div>
            </div>
        </div>
    );
}
