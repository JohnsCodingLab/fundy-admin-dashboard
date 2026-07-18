"use client";
import { useState } from "react";
import { mockRewardPrograms, mockLoyaltyTiers } from "@/data/mock-data";
import { RewardProgram, LoyaltyTier } from "@/types";
import { Gift, LayoutDashboard, Crown, Target } from "lucide-react";
import OverviewTab from "./tabs/OverviewTab";
import ProgramsTab from "./tabs/ProgramsTab";
import TiersTab from "./tabs/TiersTab";

type Tab = "overview" | "programs" | "tiers";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Dashboard",       icon: LayoutDashboard },
  { id: "programs", label: "Reward Programs", icon: Target          },
  { id: "tiers",    label: "Loyalty Tiers",   icon: Crown           },
];

export default function RewardsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [programs, setPrograms] = useState<RewardProgram[]>(mockRewardPrograms);
  const [tiers, setTiers] = useState<LoyaltyTier[]>(mockLoyaltyTiers);

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Gift className="w-6 h-6 text-primary" /> Rewards & Loyalty
        </h1>
        <p className="text-sm text-[#6b5f75] mt-1">Manage active loyalty programs, tier benefits, and track point distribution.</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === "overview" && <OverviewTab programs={programs} tiers={tiers} />}
        {activeTab === "programs" && <ProgramsTab programs={programs} setPrograms={setPrograms} />}
        {activeTab === "tiers"    && <TiersTab tiers={tiers} setTiers={setTiers} />}
      </div>
    </div>
  );
}
