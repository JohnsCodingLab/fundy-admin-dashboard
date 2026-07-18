"use client";

export default function LoansProductsPage() {
    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Loan Product Engineering</h1>
                    <p className="text-sm text-muted-foreground mt-1">Configure interest bounds, duration caps, and strict limits per macro-product.</p>
                </div>
                <button className="px-4 py-2 bg-foreground text-background text-xs font-bold rounded-lg hover:bg-foreground/90 transition-colors uppercase tracking-wider shadow-md">Deploy New Instrument</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {[
                    { name: "Salary Advances", apy: "15-20%", max: "1,500,000 NGN", tenure: "1-3 Mo", status: "Active" },
                    { name: "SME Working Capital", apy: "10-14%", max: "50,000,000 NGN", tenure: "6-24 Mo", status: "Active" },
                    { name: "BNPL Integrations", apy: "0-5%", max: "500,000 NGN", tenure: "Flexible", status: "Maintenance" }
                ].map((prod, i) => (
                    <div key={i} className="p-5 border border-border rounded-xl bg-foreground/[0.02] group hover:border-primary/50 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-sm font-bold text-foreground">{prod.name}</h3>
                            <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded border ${prod.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>{prod.status}</span>
                        </div>
                        <div className="space-y-3 border-t border-border/50 pt-4">
                            <div className="flex justify-between items-center"><span className="text-[10px] uppercase text-muted-foreground font-bold">Bounded APY Matrix</span><span className="text-xs font-bold text-foreground">{prod.apy}</span></div>
                            <div className="flex justify-between items-center"><span className="text-[10px] uppercase text-muted-foreground font-bold">Hard Limit Cap</span><span className="text-xs font-bold text-blue-500">{prod.max}</span></div>
                            <div className="flex justify-between items-center"><span className="text-[10px] uppercase text-muted-foreground font-bold">Standard Tenure</span><span className="text-xs font-bold text-foreground">{prod.tenure}</span></div>
                        </div>
                        <button className="w-full mt-5 bg-background border border-border py-2 text-xs font-bold rounded hover:bg-foreground/5 transition-colors text-foreground">Modify Parameters</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
