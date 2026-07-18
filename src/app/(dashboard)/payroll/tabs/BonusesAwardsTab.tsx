"use client";
import { useState } from "react";
import { AdHocPayment, Employee } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Gift, Plus, CheckCircle, Clock } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Props {
  payments: AdHocPayment[];
  setPayments: (fn: (p: AdHocPayment[]) => AdHocPayment[]) => void;
  employees: Employee[];
}

export default function BonusesAwardsTab({ payments, setPayments, employees }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<Partial<AdHocPayment>>({ type: "bonus", currency: "USD" });

  const issuePayment = () => {
    if (!form.employeeId || !form.amount || !form.description) return;
    
    const emp = employees.find(e => e.id === form.employeeId);
    if (!emp) return;

    const newPayment: AdHocPayment = {
      id: `AHP-${String(payments.length + 1).padStart(3, "0")}`,
      employeeId: emp.id,
      employeeName: emp.name,
      type: form.type as AdHocPayment["type"],
      amount: Number(form.amount),
      currency: form.currency || "USD",
      description: form.description,
      status: "pending",
      date: new Date().toISOString().split("T")[0]
    };

    setPayments(prev => [newPayment, ...prev]);
    setIsModalOpen(false);
    setForm({ type: "bonus", currency: "USD" });
  };

  const statusStyle = (status: string) => {
      switch (status) {
          case "processed": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
          case "pending": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
          default: return "bg-slate-500/10 text-slate-400 border-slate-500/20";
      }
  };
  
  const typeStyle = (type: string) => {
      switch (type) {
          case "bonus": return "text-emerald-400";
          case "award": return "text-violet-400";
          case "commission": return "text-amber-400";
          default: return "text-primary";
      }
  };

  const cols: ColumnDef<AdHocPayment>[] = [
    { 
      key: "employeeName", 
      header: "Employee", 
      sortable: true, 
      render: (p) => <span className="text-sm font-bold text-foreground">{p.employeeName}</span> 
    },
    { 
      key: "type", 
      header: "Type", 
      render: (p) => <span className={`text-[10px] font-bold uppercase tracking-wider ${typeStyle(p.type)}`}>{p.type}</span> 
    },
    { 
      key: "amount", 
      header: "Amount", 
      render: (p) => <span className="text-sm font-bold text-foreground">{formatCurrency(p.amount, p.currency)}</span> 
    },
    { 
      key: "description", 
      header: "Description / Justification", 
      render: (p) => <span className="text-xs text-foreground/80">{p.description}</span> 
    },
    { 
      key: "date", 
      header: "Issued On", 
      render: (p) => <span className="text-xs text-muted-foreground">{p.date}</span> 
    },
    { 
      key: "status", 
      header: "Status", 
      render: (p) => (
          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border inline-flex items-center gap-1 ${statusStyle(p.status)}`}>
              {p.status === "processed" ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {p.status}
          </span>
      )
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between mb-4">
         <div>
             <h3 className="text-base font-bold text-foreground">Bonuses & Awards</h3>
             <p className="text-xs text-muted-foreground">Issue one-off payments. Placed bonuses will be automatically swept into the next standard payroll run.</p>
         </div>
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-sm font-bold transition-colors">
          <Gift className="w-4 h-4" /> Issue Award/Bonus
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
         <div className="glass rounded-xl p-4 border-l-2 border-l-amber-500">
             <p className="text-2xl font-bold text-amber-400">{payments.filter(p => p.status === "pending").length}</p>
             <p className="text-[10px] font-bold uppercase text-muted-foreground mt-1">Pending Dispersal (Awaiting Next Run)</p>
         </div>
         <div className="glass rounded-xl p-4 border-l-2 border-l-emerald-500">
             <p className="text-2xl font-bold text-emerald-400">{formatCurrency(payments.filter(p => p.status === "processed").reduce((sum, p) => sum + p.amount, 0), "USD")}</p>
             <p className="text-[10px] font-bold uppercase text-muted-foreground mt-1">Total Historically Processed</p>
         </div>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={payments} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search bonuses..." />
      </div>

      {/* Issue Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Issue One-Off Payment">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Select Employee</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.employeeId || ""} onChange={e => setForm(v => ({ ...v, employeeId: e.target.value }))}>
                <option value="">Search employees...</option>
                {employees.filter(e => e.status === "active").map(emp => (
                    <option key={emp.id} value={emp.id}>{emp.name} ({emp.department})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Payment Type</label>
                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                  value={form.type || "bonus"} onChange={e => setForm(v => ({ ...v, type: e.target.value as AdHocPayment["type"] }))}>
                  <option value="bonus">Performance Bonus</option>
                  <option value="award">Special Award</option>
                  <option value="commission">Sales Commission</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Currency</label>
                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                  value={form.currency || "USD"} onChange={e => setForm(v => ({ ...v, currency: e.target.value }))}>
                  <option value="USD">USD</option>
                  <option value="NGN">NGN</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Amount</label>
              <input type="number" placeholder="0.00" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" 
                value={form.amount || ""} onChange={e => setForm(v => ({ ...v, amount: Number(e.target.value) }))} />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Justification / Description</label>
              <textarea placeholder="e.g. Q1 Outperformance, Referral Bonus" className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px]" 
                value={form.description || ""} onChange={e => setForm(v => ({ ...v, description: e.target.value }))} />
            </div>
            
            <div className="pt-2 border-t border-border flex justify-end gap-3 mt-4">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
              <button onClick={issuePayment} disabled={!form.employeeId || !form.amount || !form.description} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Place Payment
              </button>
            </div>
          </div>
      </Modal>
    </div>
  );
}
