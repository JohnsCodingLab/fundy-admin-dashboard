"use client";
import { useState } from "react";
import { CompensationProfile, Employee, CompensationBand } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Edit, DollarSign, Plus, CheckCircle, Trash2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Props {
  profiles: CompensationProfile[];
  setProfiles: (fn: (p: CompensationProfile[]) => CompensationProfile[]) => void;
  employees: Employee[]; // To allow adding new profiles for employees who don't have one
  bands: CompensationBand[];
}

export default function SalaryDirectoryTab({ profiles, setProfiles, employees, bands }: Props) {
  const [selectedProfile, setSelectedProfile] = useState<CompensationProfile | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [form, setForm] = useState<Partial<CompensationProfile>>({});
  
  // For adding a new allowance in the edit modal
  const [newAllowanceName, setNewAllowanceName] = useState("");
  const [newAllowanceAmount, setNewAllowanceAmount] = useState<number | "">("");

  const handleEdit = (profile: CompensationProfile) => {
    setSelectedProfile(profile);
    setForm({ ...profile });
    setNewAllowanceName("");
    setNewAllowanceAmount("");
    setIsEditOpen(true);
  };

  const addAllowance = () => {
    if (!newAllowanceName || !newAllowanceAmount) return;
    setForm(prev => ({
      ...prev,
      recurringAllowances: [...(prev.recurringAllowances || []), { name: newAllowanceName, amount: Number(newAllowanceAmount) }]
    }));
    setNewAllowanceName("");
    setNewAllowanceAmount("");
  };

  const removeAllowance = (index: number) => {
    setForm(prev => {
      const newAllowances = [...(prev.recurringAllowances || [])];
      newAllowances.splice(index, 1);
      return { ...prev, recurringAllowances: newAllowances };
    });
  };

  const saveProfile = () => {
    if (!selectedProfile || !form.baseSalary || form.taxRatePercentage === undefined) return;
    
    setProfiles(prev => prev.map(p => p.id === selectedProfile.id ? { ...p, ...form } as CompensationProfile : p));
    setIsEditOpen(false);
  };

  const cols: ColumnDef<CompensationProfile>[] = [
    { 
      key: "employeeName", 
      header: "Employee", 
      sortable: true, 
      render: (p) => {
        const emp = employees.find(e => e.id === p.employeeId);
        return (
          <div>
             <p className="text-sm font-bold text-foreground">{p.employeeName}</p>
             <p className="text-[10px] text-muted-foreground">{emp?.department || "Unknown Dept"} · {emp?.position || "Unknown Role"}</p>
          </div>
        );
      }
    },
    { 
      key: "baseSalary", 
      header: "Base Salary", 
      sortable: true,
      render: (p) => {
          const emp = employees.find(e => e.id === p.employeeId);
          const band = bands.find(b => b.role === emp?.position);
          
          let alignmentIndicator = null;
          if (band) {
              if (p.baseSalary < band.minSalary) alignmentIndicator = <span className="ml-2 text-[10px] text-amber-500 font-medium whitespace-nowrap bg-amber-500/10 px-1.5 py-0.5 rounded">Below Band</span>;
              else if (p.baseSalary > band.maxSalary) alignmentIndicator = <span className="ml-2 text-[10px] text-rose-500 font-medium whitespace-nowrap bg-rose-500/10 px-1.5 py-0.5 rounded">Above Band</span>;
              else alignmentIndicator = <span className="ml-2 text-[10px] text-emerald-500 font-medium whitespace-nowrap bg-emerald-500/10 px-1.5 py-0.5 rounded">In Band</span>;
          }

          return (
              <div className="flex items-center">
                  <span className="text-sm font-bold text-foreground">{formatCurrency(p.baseSalary, p.currency)}</span> 
                  {alignmentIndicator}
              </div>
          );
      }
    },
    { 
      key: "recurringAllowances", 
      header: "Allowances", 
      render: (p) => {
        const total = p.recurringAllowances.reduce((sum, a) => sum + a.amount, 0);
        return (
          <div>
            <p className="text-xs font-bold text-indigo-400">{total > 0 ? `+${formatCurrency(total, p.currency)}` : "None"}</p>
            {p.recurringAllowances.length > 0 && <p className="text-[10px] text-muted-foreground">{p.recurringAllowances.length} item(s)</p>}
          </div>
        );
      }
    },
    { 
      key: "taxRatePercentage", 
      header: "Tax Rate", 
      render: (p) => <span className="text-xs font-bold text-rose-400">{p.taxRatePercentage}%</span> 
    },
    { 
      key: "grossEstimate", 
      header: "Est. Monthly Gross", 
      render: (p) => {
        const gross = p.baseSalary + p.recurringAllowances.reduce((sum, a) => sum + a.amount, 0);
        return <span className="text-sm font-bold text-primary">{formatCurrency(gross, p.currency)}</span>;
      }
    },
    { 
      key: "actions", 
      header: "", 
      render: (p) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => handleEdit(p)} className="p-1.5 rounded hover:bg-foreground/10 text-muted-foreground hover:text-foreground">
            <Edit className="w-4 h-4" />
          </button>
        </div>
      ) 
    },
  ];

  return (
    <div className="space-y-4">
      <div className="glass rounded-xl p-4">
        <DataTable data={profiles} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search employees..." />
      </div>

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title={`Edit Compensation: ${selectedProfile?.employeeName}`}>
        {selectedProfile && (
          <div className="space-y-5">
            <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border">
              <div className="flex justify-between items-center">
                 <p className="text-sm font-bold text-foreground">Employee: {selectedProfile.employeeName}</p>
                 <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded border border-primary/20 bg-primary/10 text-primary">{selectedProfile.currency}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Base Salary</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="number" className="w-full bg-background border border-border rounded-lg pl-9 pr-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                    value={form.baseSalary || ""} onChange={e => setForm(v => ({ ...v, baseSalary: Number(e.target.value) }))} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Currency</label>
                <select className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary"
                  value={form.currency} onChange={e => setForm(v => ({ ...v, currency: e.target.value }))}>
                  <option value="USD">USD - US Dollar</option>
                  <option value="NGN">NGN - Nigerian Naira</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Tax Rate (%)</label>
                <input type="number" className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                  value={form.taxRatePercentage || 0} onChange={e => setForm(v => ({ ...v, taxRatePercentage: Number(e.target.value) }))} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Pension Contribution (%)</label>
                <input type="number" className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                  value={form.pensionRatePercentage || 0} onChange={e => setForm(v => ({ ...v, pensionRatePercentage: Number(e.target.value) }))} />
              </div>
            </div>

            <div className="pt-4 border-t border-border space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-foreground">Recurring Allowances</p>
              
              <div className="space-y-2">
                {form.recurringAllowances?.map((allowance, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input type="text" className="flex-1 bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                      value={allowance.name} onChange={(e) => {
                        const newArr = [...(form.recurringAllowances || [])];
                        newArr[idx].name = e.target.value;
                        setForm(f => ({ ...f, recurringAllowances: newArr }));
                      }} />
                    <input type="number" className="w-32 bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                      value={allowance.amount} onChange={(e) => {
                        const newArr = [...(form.recurringAllowances || [])];
                        newArr[idx].amount = Number(e.target.value);
                        setForm(f => ({ ...f, recurringAllowances: newArr }));
                      }} />
                    <button onClick={() => removeAllowance(idx)} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 items-center mt-2">
                 <input type="text" placeholder="Allowance Name" className="flex-1 bg-background border border-dashed border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                    value={newAllowanceName} onChange={e => setNewAllowanceName(e.target.value)} />
                 <input type="number" placeholder="Amount" className="w-32 bg-background border border-dashed border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                    value={newAllowanceAmount} onChange={e => setNewAllowanceAmount(e.target.value === "" ? "" : Number(e.target.value))} />
                 <button onClick={addAllowance} disabled={!newAllowanceName || newAllowanceAmount === ""} className="p-2 bg-primary/10 text-primary hover:bg-primary/20 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed">
                    <Plus className="w-4 h-4" />
                 </button>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button 
                onClick={saveProfile} 
                className="w-full py-2.5 rounded-lg text-sm font-bold bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> Save Compensation Profile
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
