"use client";
import { RewardProgram, LoyaltyTier } from "@/types";
import { Users, Star, TrendingUp, Zap, PieChart } from "lucide-react";

interface Props {
  programs: RewardProgram[];
  tiers: LoyaltyTier[];
}

export default function OverviewTab({ programs, tiers }: Props) {
  const activePrograms = programs.filter(p => p.status === "active").length;
  const totalMembers = tiers.reduce((sum, t) => sum + t.members, 0);
  const totalPoints = programs.reduce((sum, p) => sum + p.pointsIssued, 0);
  const avgRedemption = programs.length > 0 
    ? Math.round(programs.reduce((sum, p) => sum + p.redemptionRate, 0) / programs.length)
    : 0;

  const stats = [
    { label: "Total Tier Members", value: totalMembers.toLocaleString(), icon: Users, color: "text-primary", border: "border-l-primary" },
    { label: "Points Issued", value: `${(totalPoints / 1000000).toFixed(1)}M`, icon: Star, color: "text-amber-400", border: "border-l-amber-500" },
    { label: "Avg Redemption Rate", value: `${avgRedemption}%`, icon: TrendingUp, color: "text-emerald-400", border: "border-l-emerald-500" },
    { label: "Active Programs", value: activePrograms, icon: Zap, color: "text-violet-400", border: "border-l-violet-500" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
            <s.icon className={`absolute top-4 right-4 w-10 h-10 opacity-5 ${s.color}`} />
            <p className={`text-3xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tier Distribution Snapshot */}
        <div className="glass rounded-xl p-5 border border-border">
          <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-primary" /> Tier Distribution
          </h3>
          <div className="space-y-4">
            {tiers.map(t => {
              const percentage = totalMembers > 0 ? (t.members / totalMembers) * 100 : 0;
              return (
                <div key={t.id}>
                  <div className="flex justify-between items-end mb-1.5">
                    <div>
                      <p className="text-xs font-bold text-foreground" style={{ color: t.color }}>{t.name}</p>
                      <p className="text-[10px] text-muted-foreground">{t.members.toLocaleString()} members</p>
                    </div>
                    <span className="text-xs font-bold text-foreground">{percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-foreground/5 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${percentage}%`, backgroundColor: t.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Program Types Snapshot */}
        <div className="glass rounded-xl p-5 border border-border">
          <h3 className="text-sm font-bold text-foreground mb-4">Program Redemptions</h3>
          <div className="space-y-3">
             {programs.filter(p => p.status === "active").sort((a,b) => b.redemptionRate - a.redemptionRate).map(p => (
                 <div key={p.id} className="bg-foreground/[0.02] border border-border rounded-xl p-3 flex justify-between items-center">
                    <div>
                        <p className="text-xs font-bold text-foreground">{p.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{p.type} · {(p.pointsIssued / 1000000).toFixed(1)}M pts</p>
                    </div>
                    <div className="text-right">
                        <p className={`text-sm font-bold ${p.redemptionRate >= 70 ? "text-emerald-400" : p.redemptionRate >= 50 ? "text-amber-400" : "text-rose-400"}`}>
                           {p.redemptionRate}%
                        </p>
                        <p className="text-[9px] uppercase font-bold text-muted-foreground">Redeemed</p>
                    </div>
                 </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
