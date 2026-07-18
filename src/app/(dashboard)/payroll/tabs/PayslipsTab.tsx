"use client";
import { useState } from "react";
import { SalarySlip } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Receipt, FileText, Download, Upload, Eye } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Props {
  slips: SalarySlip[];
}

export default function PayslipsTab({ slips }: Props) {
  const [selectedSlip, setSelectedSlip] = useState<SalarySlip | null>(null);

  const statusStyle = (status: string) => {
      switch (status) {
          case "paid": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
          case "pending": return "bg-amber-500/10 text-amber-400 border-amber-500/20";
          case "failed": return "bg-rose-500/10 text-rose-400 border-rose-500/20";
          default: return "bg-slate-500/10 text-slate-400 border-slate-500/20";
      }
  };

  const cols: ColumnDef<SalarySlip>[] = [
    { 
      key: "employeeName", 
      header: "Employee", 
      sortable: true, 
      render: (s) => (
        <div>
           <p className="text-sm font-bold text-foreground">{s.employeeName}</p>
           <p className="text-[10px] text-muted-foreground">{s.department}</p>
        </div>
      )
    },
    { 
      key: "period", 
      header: "Period", 
      render: (s) => <span className="text-xs font-bold text-foreground/80">{s.period}</span> 
    },
    { 
      key: "baseSalary", 
      header: "Gross", 
      render: (s) => <span className="text-sm text-foreground">{formatCurrency(s.grossPay, s.currency)}</span> 
    },
    { 
      key: "netPay", 
      header: "Net Pay", 
      render: (s) => <span className="text-sm font-bold text-emerald-400">{formatCurrency(s.netPay, s.currency)}</span> 
    },
    { 
      key: "status", 
      header: "Status", 
      render: (s) => <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(s.status)}`}>{s.status}</span> 
    },
    { 
      key: "actions", 
      header: "", 
      render: (s) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => setSelectedSlip(s)} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">
            View Slip
          </button>
        </div>
      ) 
    },
  ];

  return (
    <div className="space-y-4">
      <div className="glass rounded-xl p-4">
        <DataTable data={slips} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search payslips..." />
      </div>

      {/* View Payslip Modal */}
      <Modal isOpen={!!selectedSlip} onClose={() => setSelectedSlip(null)} title="Salary Slip">
        {selectedSlip && (
          <div className="space-y-6">
            <div className="flex justify-between items-start border-b border-border pb-4">
              <div>
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-primary" /> Fundy Fintech Payslip
                </h2>
                <p className="text-xs text-muted-foreground mt-1">Period: <span className="font-bold text-foreground">{selectedSlip.period}</span></p>
                {selectedSlip.paymentDate && <p className="text-xs text-muted-foreground mt-0.5">Paid On: {new Date(selectedSlip.paymentDate).toLocaleDateString()}</p>}
              </div>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(selectedSlip.status)}`}>
                  {selectedSlip.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Employee Details</p>
                  <p className="text-sm font-bold text-foreground">{selectedSlip.employeeName}</p>
                  <p className="text-xs text-muted-foreground">{selectedSlip.role}</p>
                  <p className="text-xs text-muted-foreground">{selectedSlip.department}</p>
               </div>
               <div className="text-right">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-1">Payment Details</p>
                  <p className="text-xs text-muted-foreground">ID: {selectedSlip.id}</p>
                  <p className="text-xs font-bold text-foreground mt-1">{selectedSlip.accountDetails || "No account on file"}</p>
               </div>
            </div>

            <div className="bg-foreground/[0.02] border border-border rounded-xl mt-4 overflow-hidden">
               <table className="w-full text-sm">
                   <thead className="bg-foreground/[0.02] border-b border-border">
                       <tr>
                           <th className="text-left py-2 px-4 font-bold text-muted-foreground text-xs uppercase tracking-wide">Earnings</th>
                           <th className="text-right py-2 px-4 font-bold text-muted-foreground text-xs uppercase tracking-wide">Amount</th>
                       </tr>
                   </thead>
                   <tbody>
                       <tr>
                           <td className="py-2 px-4 text-foreground">Base Salary</td>
                           <td className="py-2 px-4 text-right text-foreground font-medium">{formatCurrency(selectedSlip.baseSalary, selectedSlip.currency)}</td>
                       </tr>
                       {selectedSlip.allowances.map((a, i) => (
                           <tr key={`a-${i}`}>
                               <td className="py-2 px-4 text-foreground/80 pl-8">Allowance: {a.name}</td>
                               <td className="py-2 px-4 text-right text-foreground/80">{formatCurrency(a.amount, selectedSlip.currency)}</td>
                           </tr>
                       ))}
                       {selectedSlip.bonuses.map((b, i) => (
                           <tr key={`b-${i}`}>
                               <td className="py-2 px-4 text-emerald-400 pl-8">Bonus: {b.name}</td>
                               <td className="py-2 px-4 text-right text-emerald-400 font-medium">+{formatCurrency(b.amount, selectedSlip.currency)}</td>
                           </tr>
                       ))}
                       <tr className="bg-primary/5 font-bold">
                           <td className="py-3 px-4 text-foreground border-y border-border">Gross Earnings</td>
                           <td className="py-3 px-4 text-right text-primary border-y border-border">{formatCurrency(selectedSlip.grossPay, selectedSlip.currency)}</td>
                       </tr>
                   </tbody>
                   <thead className="bg-foreground/[0.02] border-b border-border">
                       <tr>
                           <th className="text-left py-2 px-4 font-bold text-muted-foreground text-xs uppercase tracking-wide">Deductions</th>
                           <th className="text-right py-2 px-4 font-bold text-muted-foreground text-xs uppercase tracking-wide">Amount</th>
                       </tr>
                   </thead>
                   <tbody>
                       <tr>
                           <td className="py-2 px-4 text-foreground">Tax Deducted</td>
                           <td className="py-2 px-4 text-right text-rose-400 font-medium">-{formatCurrency(selectedSlip.taxAmount, selectedSlip.currency)}</td>
                       </tr>
                       {selectedSlip.pensionAmount ? (
                           <tr>
                               <td className="py-2 px-4 text-foreground">Pension Contribution</td>
                               <td className="py-2 px-4 text-right text-rose-400 font-medium">-{formatCurrency(selectedSlip.pensionAmount, selectedSlip.currency)}</td>
                           </tr>
                       ) : null}
                       {selectedSlip.deductions.map((d, i) => (
                           d.name !== "Pension" && (
                             <tr key={`d-${i}`}>
                                 <td className="py-2 px-4 text-foreground/80 pl-8">{d.name}</td>
                                 <td className="py-2 px-4 text-right text-rose-400 font-medium">-{formatCurrency(d.amount, selectedSlip.currency)}</td>
                             </tr>
                           )
                       ))}
                       <tr className="bg-emerald-500/10 font-bold border-t-2 border-border">
                           <td className="py-4 px-4 text-foreground text-lg">Net Pay</td>
                           <td className="py-4 px-4 text-right text-emerald-400 text-xl">{formatCurrency(selectedSlip.netPay, selectedSlip.currency)}</td>
                       </tr>
                   </tbody>
               </table>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button className="px-4 py-2 rounded-lg text-sm font-bold bg-foreground/5 text-foreground hover:bg-foreground/10 flex items-center gap-2 transition-colors">
                    <Download className="w-4 h-4" /> Download PDF
                </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
