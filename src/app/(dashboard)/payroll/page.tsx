"use client";
import { useState } from "react";
import { mockPayrollRuns, mockSalarySlips, mockCompensationProfiles, mockEmployees, mockCompensationBands, mockAdHocPayments } from "@/data/mock-data";
import { PayrollRun, SalarySlip, CompensationProfile, CompensationBand, AdHocPayment } from "@/types";
import { Receipt, DollarSign, List, FileText, Briefcase, Gift } from "lucide-react";
import OverviewTab from "./tabs/OverviewTab";
import PayrollRunsTab from "./tabs/PayrollRunsTab";
import SalaryDirectoryTab from "./tabs/SalaryDirectoryTab";
import PayslipsTab from "./tabs/PayslipsTab";
import CompensationBandsTab from "./tabs/CompensationBandsTab";
import BonusesAwardsTab from "./tabs/BonusesAwardsTab";

type Tab = "overview" | "runs" | "bands" | "directory" | "payslips" | "bonuses";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: DollarSign },
  { id: "runs", label: "Payroll Runs", icon: Receipt },
  { id: "bands", label: "Role Bands", icon: Briefcase },
  { id: "directory", label: "Profiles", icon: List },
  { id: "payslips", label: "Payslips", icon: FileText },
  { id: "bonuses", label: "Bonuses & Awards", icon: Gift },
];

export default function PayrollPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  
  // State from Mock Data
  const [runs, setRuns] = useState<PayrollRun[]>(mockPayrollRuns);
  const [slips, setSlips] = useState<SalarySlip[]>(mockSalarySlips);
  const [profiles, setProfiles] = useState<CompensationProfile[]>(mockCompensationProfiles);
  const [bands, setBands] = useState<CompensationBand[]>(mockCompensationBands);
  const [adHocPayments, setAdHocPayments] = useState<AdHocPayment[]>(mockAdHocPayments);
  
  const pendingRuns = runs.filter(r => r.status === "pending_approval").length;

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
           <Receipt className="w-6 h-6 text-primary" /> Salary & Payroll
        </h1>
        <p className="text-sm text-[#6b5f75] mt-1">Manage compensation profiles, execute payroll runs, and view payslips.</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} 
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>
              <t.icon className="w-4 h-4" />
              {t.label}
              {t.id === "runs" && pendingRuns > 0 && (
                <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {pendingRuns}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {activeTab === "overview" && <OverviewTab runs={runs} profiles={profiles} />}
        {activeTab === "runs" && <PayrollRunsTab runs={runs} setRuns={setRuns} slips={slips} setSlips={setSlips} profiles={profiles} employees={mockEmployees} adHocPayments={adHocPayments} setAdHocPayments={setAdHocPayments} />}
        {activeTab === "bands" && <CompensationBandsTab bands={bands} setBands={setBands} />}
        {activeTab === "directory" && <SalaryDirectoryTab profiles={profiles} setProfiles={setProfiles} employees={mockEmployees} bands={bands} />}
        {activeTab === "payslips" && <PayslipsTab slips={slips} />}
        {activeTab === "bonuses" && <BonusesAwardsTab payments={adHocPayments} setPayments={setAdHocPayments} employees={mockEmployees} />}
      </div>
    </div>
  );
}
