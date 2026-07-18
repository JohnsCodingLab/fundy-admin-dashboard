"use client";
import { useState } from "react";
import { PayrollRun, SalarySlip, CompensationProfile, Employee, AdHocPayment } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Receipt, PlayCircle, Eye, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Props {
  runs: PayrollRun[];
  setRuns: (fn: (p: PayrollRun[]) => PayrollRun[]) => void;
  slips: SalarySlip[];
  setSlips: (fn: (p: SalarySlip[]) => SalarySlip[]) => void;
  profiles: CompensationProfile[];
  employees: Employee[];
  adHocPayments: AdHocPayment[];
  setAdHocPayments: (fn: (p: AdHocPayment[]) => AdHocPayment[]) => void;
}

export default function PayrollRunsTab({ runs, setRuns, slips, setSlips, profiles, employees, adHocPayments, setAdHocPayments }: Props) {
  const [selectedRun, setSelectedRun] = useState<PayrollRun | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardPeriod, setWizardPeriod] = useState("");

  const statusStyle = (status: string) => {
    switch (status) {
      case "completed": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "processing": return "bg-primary/10 text-primary border-primary/20";
      case "pending_approval": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "draft": return "bg-slate-500/10 text-slate-400 border-slate-500/20";
      case "failed": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default: return "";
    }
  };

  const handleRunPayroll = () => {
    if (!wizardPeriod || profiles.length === 0) return;

    // Find pending bonuses
    const pendingAdHocs = adHocPayments.filter(a => a.status === "pending");

    // Build theoretical slips from CompensationProfiles
    const newSlips: SalarySlip[] = profiles.map((p, idx) => {
      const emp = employees.find(e => e.id === p.employeeId);
      
      // Sweep ad-hoc payments for this employee
      const empAdHocs = pendingAdHocs.filter(a => a.employeeId === p.employeeId);
      const bonuses = empAdHocs.map(a => ({ name: a.description || a.type, amount: a.amount }));
      const bonusTotal = bonuses.reduce((sum, b) => sum + b.amount, 0);

      const allowanceTotal = p.recurringAllowances.reduce((sum, a) => sum + a.amount, 0);
      const gross = p.baseSalary + allowanceTotal + bonusTotal;
      const tax = gross * (p.taxRatePercentage / 100);
      const pension = gross * ((p.pensionRatePercentage || 0) / 100);
      const deductions = [{ name: "Pension", amount: pension }];
      const net = gross - tax - pension;

      return {
        id: `SS-${wizardPeriod.replace(" ", "")}-${idx}`,
        payrollRunId: `PR-${wizardPeriod.replace(" ", "")}`,
        employeeId: p.employeeId,
        employeeName: p.employeeName,
        department: emp?.department || "N/A",
        role: emp?.position || "N/A",
        period: wizardPeriod,
        currency: p.currency,
        baseSalary: p.baseSalary,
        bonuses,
        allowances: p.recurringAllowances,
        deductions,
        taxAmount: tax,
        pensionAmount: pension,
        grossPay: gross,
        netPay: net,
        status: "pending"
      };
    });

    const totalGross = newSlips.reduce((sum, s) => sum + s.grossPay, 0);
    const totalNet = newSlips.reduce((sum, s) => sum + s.netPay, 0);
    const totalTaxes = newSlips.reduce((sum, s) => sum + s.taxAmount, 0);
    const totalDeductions = newSlips.reduce((sum, s) => sum + s.deductions.reduce((dSum, d) => dSum + d.amount, 0), 0);

    const newRun: PayrollRun = {
      id: `PR-${wizardPeriod.replace(" ", "")}`,
      period: wizardPeriod,
      runDate: new Date().toISOString().split("T")[0],
      totalEmployees: profiles.length,
      totalGross,
      totalNet,
      totalTaxes,
      totalDeductions,
      status: "pending_approval"
    };

    setRuns(prev => [newRun, ...prev]);
    setSlips(prev => [...newSlips, ...prev]);
    
    // Mark swept bonuses as processed
    if (pendingAdHocs.length > 0) {
        setAdHocPayments(prev => prev.map(a => 
            a.status === "pending" ? { ...a, status: "processed", payrollRunId: newRun.id } : a
        ));
    }

    setIsWizardOpen(false);
    setWizardPeriod("");
  };

  const handleApprove = () => {
    if (!selectedRun || selectedRun.status !== "pending_approval") return;
    setRuns(prev => prev.map(r => r.id === selectedRun.id ? { ...r, status: "completed", approvedBy: "Admin", approvedAt: new Date().toISOString(), disbursedAt: new Date().toISOString() } : r));
    setSlips(prev => prev.map(s => s.payrollRunId === selectedRun.id ? { ...s, status: "paid", paymentDate: new Date().toISOString() } : s));
    setSelectedRun(prev => prev ? { ...prev, status: "completed" } : null);
  };

  const cols: ColumnDef<PayrollRun>[] = [
    { key: "period", header: "Period", sortable: true, render: (r) => <span className="font-bold text-foreground">{r.period}</span> },
    { key: "runDate", header: "Run Date", sortable: true, render: (r) => <span className="text-sm text-foreground/80">{r.runDate}</span> },
    { key: "totalEmployees", header: "Employees", render: (r) => <span className="text-sm text-muted-foreground">{r.totalEmployees}</span> },
    { key: "totalGross", header: "Total Gross", render: (r) => <span className="text-sm text-foreground">{formatCurrency(r.totalGross, "USD")}</span> },
    { key: "totalNet", header: "Total Net", render: (r) => <span className="text-sm font-bold text-emerald-400">{formatCurrency(r.totalNet, "USD")}</span> },
    { key: "status", header: "Status", render: (r) => <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(r.status)}`}>{r.status.replace("_", " ")}</span> },
    { key: "actions", header: "", render: (r) => (
      <div className="flex justify-end gap-1">
         <button onClick={() => setSelectedRun(r)} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">
           {r.status === "pending_approval" ? "Review" : "View"}
         </button>
      </div>
    )},
  ];

  const slipsInSelectedRun = slips.filter(s => s.payrollRunId === selectedRun?.id);

  return (
    <div className="space-y-4">
      <div className="flex justify-end mb-4">
        <button onClick={() => setIsWizardOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <PlayCircle className="w-4 h-4" /> Run Payroll
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={runs} columns={cols} />
      </div>

      {/* Review Payroll Run Modal */}
      <Modal isOpen={!!selectedRun} onClose={() => setSelectedRun(null)} title={`Payroll Run: ${selectedRun?.period}`}>
        {selectedRun && (
          <div className="space-y-6">
            <div className="flex justify-between items-start">
               <div>
                  <h3 className="text-lg font-bold text-foreground">Run ID: {selectedRun.id}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Generated: {selectedRun.runDate}</p>
               </div>
               <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg border ${statusStyle(selectedRun.status)}`}>
                  {selectedRun.status.replace("_", " ")}
               </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
               <div className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Gross</p>
                  <p className="text-sm font-bold text-foreground">{formatCurrency(selectedRun.totalGross)}</p>
               </div>
               <div className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Net Payout</p>
                  <p className="text-sm font-bold text-emerald-400">{formatCurrency(selectedRun.totalNet)}</p>
               </div>
               <div className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Total Taxes</p>
                  <p className="text-sm font-bold text-rose-400">{formatCurrency(selectedRun.totalTaxes)}</p>
               </div>
               <div className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Employees</p>
                  <p className="text-sm font-bold text-primary">{selectedRun.totalEmployees}</p>
               </div>
            </div>

            <div className="border border-border rounded-xl mt-4 overflow-hidden">
                <div className="bg-foreground/[0.02] border-b border-border px-4 py-3">
                    <p className="text-xs font-bold text-foreground uppercase tracking-wide">Included Salary Slips</p>
                </div>
                <div className="max-h-60 overflow-y-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-foreground/5 sticky top-0">
                            <tr>
                                <th className="text-left py-2 px-4 font-bold text-muted-foreground text-[10px] uppercase">Employee</th>
                                <th className="text-right py-2 px-4 font-bold text-muted-foreground text-[10px] uppercase">Gross</th>
                                <th className="text-right py-2 px-4 font-bold text-muted-foreground text-[10px] uppercase">Net</th>
                            </tr>
                        </thead>
                        <tbody>
                            {slipsInSelectedRun.map(slip => (
                                <tr key={slip.id} className="border-b border-border/50 hover:bg-foreground/[0.02]">
                                    <td className="py-2 px-4 text-foreground">{slip.employeeName}</td>
                                    <td className="py-2 px-4 text-right text-foreground">{formatCurrency(slip.grossPay, slip.currency)}</td>
                                    <td className="py-2 px-4 text-right font-medium text-emerald-400">{formatCurrency(slip.netPay, slip.currency)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {selectedRun.status === "pending_approval" && (
                <div className="pt-4 border-t border-border flex justify-end gap-3">
                    <button className="px-5 py-2.5 rounded-lg text-sm font-bold border border-rose-500/20 text-rose-400 hover:bg-rose-500/10">
                        Reject Run
                    </button>
                    <button onClick={handleApprove} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" /> Approve & Disburse
                    </button>
                </div>
            )}
            
            {selectedRun.status === "completed" && (
                <div className="pt-3 border-t border-border">
                   <p className="text-xs text-muted-foreground">Approved by {selectedRun.approvedBy || "Admin"} on {new Date(selectedRun.approvedAt || "").toLocaleString()}</p>
                </div>
            )}
          </div>
        )}
      </Modal>

      {/* Run Payroll Wizard Modal */}
      <Modal isOpen={isWizardOpen} onClose={() => setIsWizardOpen(false)} title="Run Payroll">
         <div className="space-y-4">
             <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-start gap-3">
                 <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                 <div>
                     <p className="text-sm font-bold text-primary">Pre-Run Checklist</p>
                     <p className="text-xs text-foreground/80 mt-1">This will generate a payroll draft based on current active Compensation Profiles. You will have a chance to review the generated slips before final dispersal.</p>
                 </div>
             </div>

             <div className="space-y-1.5">
                 <label className="text-xs font-bold uppercase tracking-wide text-foreground">Select Payroll Period</label>
                 <select className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary" 
                    value={wizardPeriod} onChange={e => setWizardPeriod(e.target.value)}>
                    <option value="">Select a period...</option>
                    <option value="April 2024">April 2024</option>
                    <option value="May 2024">May 2024</option>
                    <option value="June 2024">June 2024</option>
                 </select>
             </div>
             
             <div className="pt-4 border-t border-border flex justify-end gap-3">
                 <button onClick={() => setIsWizardOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
                 <button onClick={handleRunPayroll} disabled={!wizardPeriod} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2">
                     <Receipt className="w-4 h-4" /> Generate Slips
                 </button>
             </div>
         </div>
      </Modal>
    </div>
  );
}
