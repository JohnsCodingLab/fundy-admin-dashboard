"use client";

import { useState } from "react";
import { mockP2POffers } from "@/data/mock-data";
import { Globe, ArrowRightLeft, ShieldAlert, CheckCircle, RefreshCw, Settings, AlertTriangle, Scale, Lock } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type P2POfferType = typeof mockP2POffers[0];

export default function P2PFxPage() {
    const [offers, setOffers] = useState<P2POfferType[]>(mockP2POffers);
    const [selectedOffer, setSelectedOffer] = useState<P2POfferType | null>(null);
    const [guardrailModal, setGuardrailModal] = useState(false);
    
    // Guardrail State
    const [maxSpread, setMaxSpread] = useState(5.0);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "text-primary bg-primary/10 border-primary/20";
            case "completed": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "disputed": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
            case "cancelled": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-foreground bg-foreground/10 border-border";
        }
    };

    const handleAction = (offerId: string, action: "release" | "refund" | "cancel") => {
        if (!selectedOffer) return;
        
        let newStatus = selectedOffer.status;
        if (action === "release") newStatus = "completed";
        if (action === "refund" || action === "cancel") newStatus = "cancelled";

        const updated = offers.map(o => o.id === offerId ? { ...o, status: newStatus } : o);
        setOffers(updated);
        setSelectedOffer({ ...selectedOffer, status: newStatus });
    };

    const columns: ColumnDef<P2POfferType>[] = [
        {
            key: "id",
            header: "Market Order",
            className: "w-[20%]",
            render: (o) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-foreground/5 border border-border flex items-center justify-center">
                        <ArrowRightLeft className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-bold text-foreground">{o.makerName}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{o.id}</span>
                    </div>
                </div>
            )
        },
        {
            key: "pair",
            header: "Exchange Vector",
            render: (o) => (
                <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground/80">
                        <span>{o.baseCurrency}</span>
                        <ArrowRightLeft className="w-3 h-3 text-muted-foreground" />
                        <span>{o.quoteCurrency}</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-500 font-bold tracking-widest">{o.offeredRate.toFixed(2)} Rate</span>
                </div>
            )
        },
        {
            key: "volume",
            header: "Liquidity Available",
            render: (o) => {
                const fillPercentage = o.amountAvailable > 0 ? (o.amountFilled / o.amountAvailable) * 100 : 0;
                return (
                    <div className="flex flex-col gap-1 w-full max-w-[120px]">
                        <div className="flex items-center justify-between text-[10px] font-bold">
                            <span className="text-primary">{o.amountFilled.toLocaleString()}</span>
                            <span className="text-muted-foreground">{o.amountAvailable.toLocaleString()} {o.baseCurrency}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-foreground/5 overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${fillPercentage}%` }} />
                        </div>
                    </div>
                );
            }
        },
        {
            key: "status",
            header: "Execution State",
            sortable: true,
            render: (o) => (
                <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded border w-fit ${getStatusColor(o.status)}`}>
                    {o.status === "completed" ? <CheckCircle className="w-3 h-3" /> :
                        o.status === "active" ? <RefreshCw className="w-3 h-3 animate-spin" /> :
                        o.status === "disputed" ? <AlertTriangle className="w-3 h-3" /> :
                            <Scale className="w-3 h-3" />}
                    {o.status}
                </span>
            )
        },
        {
            key: "actions",
            header: "Oversight",
            render: (o) => (
                <div className="flex items-center justify-end">
                    <button 
                        onClick={() => setSelectedOffer(o)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-background hover:bg-foreground/5 transition-all text-[11px] font-bold text-foreground shadow-sm"
                    >
                        {o.status === "disputed" ? <Scale className="w-3.5 h-3.5 text-amber-500" /> : <ShieldAlert className="w-3.5 h-3.5 text-primary" />} 
                        {o.status === "disputed" ? "Arbitrate" : "Inspect"}
                    </button>
                </div>
            )
        }
    ];

    const disputedCount = offers.filter(o => o.status === "disputed").length;

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><ArrowRightLeft className="w-6 h-6 text-emerald-500" /> P2P FX Marketplace</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Cross-check peer-to-peer liquidity grids, enforce arbitrage guardrails, and arbitrate escrow.</p>
                </div>
                <button onClick={() => setGuardrailModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground border border-border hover:bg-foreground/90 transition-all text-xs font-bold uppercase tracking-wider text-background shadow-md">
                    <Lock className="w-4 h-4" /> Enforce Guardrails
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Active Escrow Grids", value: offers.filter(o => o.status === 'active').length.toString(), color: "text-primary", bg: "bg-primary/10", border: "border-primary/20", icon: RefreshCw },
                    { label: "Cleared Liquidity", value: "₦142.5M", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20", icon: CheckCircle },
                    { label: "Disputed Contracts", value: disputedCount.toString(), color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", icon: AlertTriangle },
                    { label: "Rate Ceiling Violation", value: "2", color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20", icon: ShieldAlert },
                ].map((s, i) => (
                    <div key={i} className="bg-foreground/[0.02] border border-border rounded-xl p-5 flex flex-col justify-between group overflow-hidden relative">
                        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none transition-opacity opacity-40 group-hover:opacity-60 ${s.bg}`}></div>
                        <div className="flex items-center justify-between mb-2 z-10">
                            <s.icon className={`w-4 h-4 ${s.color}`} />
                        </div>
                        <div className="z-10 relative">
                            <p className="text-2xl font-bold tracking-tight text-foreground">{s.value}</p>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-4">
                <DataTable
                    data={offers}
                    columns={columns}
                    searchable={true}
                    searchKey="makerName"
                    searchPlaceholder="Search makers, liquidity pools, or order IDs..."
                    itemsPerPage={10}
                />
            </div>

            <Modal
                isOpen={guardrailModal}
                onClose={() => setGuardrailModal(false)}
                title="P2P Market Guardrails"
                size="md"
                footer={
                    <>
                        <button onClick={() => setGuardrailModal(false)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Cancel
                        </button>
                        <button onClick={() => setGuardrailModal(false)} className="px-5 py-2.5 text-sm font-bold text-background bg-foreground rounded-lg transition-all shadow-md">
                            Deploy Ceiling Matrix
                        </button>
                    </>
                }
            >
                <div className="space-y-6">
                    <div className="p-4 border border-border bg-foreground/[0.02] rounded-xl flex items-start gap-4">
                        <Lock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-foreground">Anti-Arbitrage Corridor Bounds</span>
                            <span className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                Prevent money laundering and extreme arbitrage by limiting how far a maker's rate can deviate from the central treasury rate. Orders outside this spread will be automatically suspended.
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-foreground uppercase tracking-widest mb-2">Maximum Spread Deviation (%)</label>
                            <input
                                type="number"
                                value={maxSpread}
                                onChange={(e) => setMaxSpread(parseFloat(e.target.value))}
                                className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        
                        <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
                            <h4 className="text-xs font-bold text-primary mb-2">Real-Time Impact Simulation:</h4>
                            <div className="flex justify-between items-center text-xs text-foreground/80 mb-1">
                                <span>Platform USD/NGN Base Rate:</span>
                                <span className="font-mono font-bold">₦1,580.50</span>
                            </div>
                            <div className="flex justify-between items-center text-xs text-foreground/80 mb-1">
                                <span>P2P Floor (Maker Buy):</span>
                                <span className="font-mono font-bold text-rose-500">₦{(1580.50 * (1 - (maxSpread/100))).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-xs text-foreground/80">
                                <span>P2P Ceiling (Maker Sell):</span>
                                <span className="font-mono font-bold text-emerald-500">₦{(1580.50 * (1 + (maxSpread/100))).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={selectedOffer !== null}
                onClose={() => setSelectedOffer(null)}
                title={selectedOffer?.status === "disputed" ? "Escrow Arbitration Terminal" : "P2P Order Oversight"}
                size="lg"
                footer={
                    <>
                        <button onClick={() => setSelectedOffer(null)} className="px-5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border border-transparent">
                            Dismiss
                        </button>
                    </>
                }
            >
                {selectedOffer && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center justify-center p-8 border border-border rounded-xl bg-foreground/[0.02] relative overflow-hidden">
                            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none ${selectedOffer.status === 'disputed' ? 'bg-amber-500/10' : 'bg-primary/5'}`}></div>
                            {selectedOffer.status === "disputed" ? <Scale className="w-12 h-12 text-amber-500 mb-4 z-10" /> : <ArrowRightLeft className="w-12 h-12 text-emerald-500 mb-4 z-10" />}
                            <div className="flex items-center gap-4 z-10 mb-2">
                                <span className="text-2xl font-bold bg-background px-4 py-2 border border-border rounded-xl shadow-sm">{selectedOffer.baseCurrency}</span>
                                <ArrowRightLeft className="w-6 h-6 text-muted-foreground" />
                                <span className="text-2xl font-bold bg-background px-4 py-2 border border-border rounded-xl shadow-sm">{selectedOffer.quoteCurrency}</span>
                            </div>
                            <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border z-10 ${getStatusColor(selectedOffer.status)}`}>
                                STATE: {selectedOffer.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Maker Identity</span>
                                <span className="text-sm font-bold text-primary">{selectedOffer.makerName}</span>
                                <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">{selectedOffer.makerId}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Exchange Rate</span>
                                <span className="text-sm font-bold text-foreground">{selectedOffer.offeredRate.toFixed(2)}</span>
                                <span className="text-[10px] font-mono text-emerald-500 block mt-0.5">Custom Rate</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Volume Executed</span>
                                <span className="text-sm font-bold text-foreground">{(selectedOffer.amountFilled / selectedOffer.amountAvailable * 100).toFixed(1)}%</span>
                                <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">{selectedOffer.amountFilled.toLocaleString()} / {selectedOffer.amountAvailable.toLocaleString()} {selectedOffer.baseCurrency}</span>
                            </div>
                            <div className="p-4 border border-border rounded-xl bg-background">
                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold block mb-1">Network Time</span>
                                <span className="text-sm font-bold text-foreground">{formatDate(selectedOffer.createdAt)}</span>
                                <span className="text-[10px] font-mono text-muted-foreground block mt-0.5">Expiry: {formatDate(selectedOffer.expiresAt)}</span>
                            </div>
                        </div>

                        {selectedOffer.status === "disputed" && (
                            <div className="p-5 border border-amber-500/30 bg-amber-500/10 rounded-xl space-y-4">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-amber-500 uppercase tracking-widest">Escrow Deadlock Detected</span>
                                        <span className="text-xs text-amber-600/80 dark:text-amber-500/80 mt-1 leading-relaxed">
                                            The taker claims to have transferred the required fiat equivalent, but the maker has refused to release the locked {selectedOffer.baseCurrency} from the platform escrow vault. Manual intervention is required to unjam the liquidity loop.
                                        </span>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-amber-500/20">
                                    <button 
                                        onClick={() => handleAction(selectedOffer.id, "refund")}
                                        className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded border border-rose-500/20 transition-all text-xs font-bold uppercase tracking-wider shadow-sm"
                                    >
                                        Execute Refund (Maker Win)
                                    </button>
                                    <button 
                                        onClick={() => handleAction(selectedOffer.id, "release")}
                                        className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded transition-all text-xs font-bold uppercase tracking-wider shadow-md"
                                    >
                                        Force Output (Taker Win)
                                    </button>
                                </div>
                            </div>
                        )}
                        
                        {(selectedOffer.status === "active") && (
                            <div className="flex justify-end pt-4 border-t border-border">
                                <button 
                                    onClick={() => handleAction(selectedOffer.id, "cancel")}
                                    className="px-5 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg border border-rose-500/20 transition-all text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-2"
                                >
                                    <ShieldAlert className="w-4 h-4" /> Shred Order (Admin Root)
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
