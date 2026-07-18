"use client";
import { PayrollRun, CompensationProfile } from "@/types";
import { DollarSign, Percent, TrendingDown, Users } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { useMemo } from "react";

interface Props {
  runs: PayrollRun[];
  profiles: CompensationProfile[];
}

export default function OverviewTab({ runs, profiles }: Props) {
  const latestRun = useMemo(() => runs.filter(r => r.status === "completed").sort((a,b) => b.period.localeCompare(a.period))[0], [runs]);
  
  const activeProfiles = profiles.length;
  const avgSalary = useMemo(() => activeProfiles ? profiles.reduce((sum, p) => sum + p.baseSalary, 0) / activeProfiles : 0, [profiles, activeProfiles]);
  const totalBaseCommitment = useMemo(() => profiles.reduce((sum, p) => sum + p.baseSalary, 0), [profiles]);
  const avgTaxRate = useMemo(() => activeProfiles ? profiles.reduce((sum, p) => sum + p.taxRatePercentage, 0) / activeProfiles : 0, [profiles, activeProfiles]);

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Monthly Base", value: formatCurrency(totalBaseCommitment), icon: DollarSign, color: "text-primary", border: "border-l-primary" },
          { label: "Enrolled Employees", value: activeProfiles, icon: Users, color: "text-indigo-400", border: "border-l-indigo-500" },
          { label: "Avg. Base Salary", value: formatCurrency(avgSalary), icon: TrendingDown, color: "text-emerald-400", border: "border-l-emerald-500" },
          { label: "Avg. Tax Rate", value: `${avgTaxRate.toFixed(1)}%`, icon: Percent, color: "text-amber-400", border: "border-l-amber-500" },
        ].map((s) => (
          <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
            <s.icon className={`absolute top-4 right-4 w-10 h-10 opacity-5 ${s.color}`} />
            <p className={`text-2xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
            <p className="text-xs font-bold text-[#6b5f75] mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Latest Run Snapshot */}
        <div className="glass rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground">Latest Completed Run</h3>
          {latestRun ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <div>
                  <p className="text-lg font-bold text-foreground">{latestRun.period}</p>
                  <p className="text-xs text-muted-foreground">{latestRun.totalEmployees} employees paid on {new Date(latestRun.disbursedAt || "").toLocaleDateString()}</p>
                </div>
                <span className="px-3 py-1 text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg">Completed</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-foreground/[0.02] p-3 rounded-lg border border-border">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Gross</p>
                  <p className="text-sm font-bold text-foreground">{formatCurrency(latestRun.totalGross)}</p>
                </div>
                <div className="bg-foreground/[0.02] p-3 rounded-lg border border-border">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Net</p>
                  <p className="text-sm font-bold text-emerald-400">{formatCurrency(latestRun.totalNet)}</p>
                </div>
                <div className="bg-foreground/[0.02] p-3 rounded-lg border border-border">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Taxes Remitted</p>
                  <p className="text-sm font-bold text-rose-400">{formatCurrency(latestRun.totalTaxes)}</p>
                </div>
                <div className="bg-foreground/[0.02] p-3 rounded-lg border border-border">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Other Deductions</p>
                  <p className="text-sm font-bold text-amber-400">{formatCurrency(latestRun.totalDeductions)}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No completed payroll runs found.</p>
          )}
        </div>

        {/* Compensation Distribution (Placeholder for chart) */}
        <div className="glass rounded-xl p-5 flex flex-col items-center justify-center text-center border-dashed border-2 border-border/50">
           <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
               <TrendingDown className="w-8 h-8 text-primary" />
           </div>
           <p className="text-sm font-bold text-foreground">Compensation Distribution Chart</p>
           <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">A visual breakdown of base salaries vs allowances across all departments.</p>
        </div>
      </div>
    </div>
  );
}
