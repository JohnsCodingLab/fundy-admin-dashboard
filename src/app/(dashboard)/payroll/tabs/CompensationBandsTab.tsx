"use client";
import { useState } from "react";
import { CompensationBand } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { List, Plus, CheckCircle, Trash2, Edit } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface Props {
  bands: CompensationBand[];
  setBands: (fn: (b: CompensationBand[]) => CompensationBand[]) => void;
}

export default function CompensationBandsTab({ bands, setBands }: Props) {
  const [selectedBand, setSelectedBand] = useState<CompensationBand | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [form, setForm] = useState<Partial<CompensationBand>>({});

  const [newAllowanceName, setNewAllowanceName] = useState("");
  const [newAllowanceAmount, setNewAllowanceAmount] = useState<number | "">("");

  const handleEdit = (band: CompensationBand | null) => {
    if (band) {
        setSelectedBand(band);
        setForm({ ...band });
    } else {
        setSelectedBand(null);
        setForm({ currency: "USD", defaultAllowances: [] });
    }
    setNewAllowanceName("");
    setNewAllowanceAmount("");
    setIsEditOpen(true);
  };

  const addAllowance = () => {
    if (!newAllowanceName || !newAllowanceAmount) return;
    setForm(prev => ({
      ...prev,
      defaultAllowances: [...(prev.defaultAllowances || []), { name: newAllowanceName, amount: Number(newAllowanceAmount) }]
    }));
    setNewAllowanceName("");
    setNewAllowanceAmount("");
  };

  const removeAllowance = (index: number) => {
    setForm(prev => {
      const newAllowances = [...(prev.defaultAllowances || [])];
      newAllowances.splice(index, 1);
      return { ...prev, defaultAllowances: newAllowances };
    });
  };

  const saveBand = () => {
    if (!form.role || !form.department || !form.minSalary || !form.maxSalary || !form.currency) return;
    
    if (selectedBand) {
        setBands(prev => prev.map(b => b.id === selectedBand.id ? { ...b, ...form } as CompensationBand : b));
    } else {
        const newBand: CompensationBand = {
            id: `CB-${String(bands.length + 1).padStart(3, "0")}`,
            role: form.role,
            department: form.department,
            minSalary: form.minSalary,
            maxSalary: form.maxSalary,
            currency: form.currency,
            defaultAllowances: form.defaultAllowances || []
        };
        setBands(prev => [newBand, ...prev]);
    }
    setIsEditOpen(false);
  };

  const cols: ColumnDef<CompensationBand>[] = [
    { 
      key: "role", 
      header: "Role / Title", 
      sortable: true, 
      render: (b) => (
        <div>
           <p className="text-sm font-bold text-foreground">{b.role}</p>
           <p className="text-[10px] text-muted-foreground">{b.department}</p>
        </div>
      )
    },
    { 
      key: "salaryRange", 
      header: "Salary Band", 
      render: (b) => <span className="text-sm font-medium text-foreground">{formatCurrency(b.minSalary, b.currency)} — {formatCurrency(b.maxSalary, b.currency)}</span> 
    },
    { 
      key: "defaultAllowances", 
      header: "Standard Allowances", 
      render: (b) => {
        const total = b.defaultAllowances.reduce((sum, a) => sum + a.amount, 0);
        return (
          <div>
            <p className="text-xs font-bold text-indigo-400">{total > 0 ? `+${formatCurrency(total, b.currency)}` : "None"}</p>
            {b.defaultAllowances.length > 0 && <p className="text-[10px] text-muted-foreground">{b.defaultAllowances.length} item(s)</p>}
          </div>
        );
      }
    },
    { 
      key: "actions", 
      header: "", 
      render: (b) => (
        <div className="flex justify-end gap-1">
          <button onClick={() => handleEdit(b)} className="p-1.5 rounded hover:bg-foreground/10 text-muted-foreground hover:text-foreground">
            <Edit className="w-4 h-4" />
          </button>
        </div>
      ) 
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between mb-4">
         <div>
             <h3 className="text-base font-bold text-foreground">Role Compensation Bands</h3>
             <p className="text-xs text-muted-foreground">Standardized salary structures for consistent pay scales.</p>
         </div>
        <button onClick={() => handleEdit(null)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Create New Band
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={bands} columns={cols} searchable searchKey="role" searchPlaceholder="Search roles..." />
      </div>

      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title={selectedBand ? "Edit Compensation Band" : "Create Compensation Band"}>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Role Title</label>
                <input type="text" placeholder="e.g. Senior Developer" className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                  value={form.role || ""} onChange={e => setForm(v => ({ ...v, role: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Department</label>
                <select className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary"
                  value={form.department || ""} onChange={e => setForm(v => ({ ...v, department: e.target.value }))}>
                  <option value="">Select Dept...</option>
                  <option value="Executive">Executive</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Risk & Compliance">Risk & Compliance</option>
                  <option value="Support">Support</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Min Salary</label>
                <input type="number" className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                  value={form.minSalary || ""} onChange={e => setForm(v => ({ ...v, minSalary: Number(e.target.value) }))} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Max Salary</label>
                <input type="number" className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" 
                  value={form.maxSalary || ""} onChange={e => setForm(v => ({ ...v, maxSalary: Number(e.target.value) }))} />
              </div>
            </div>
            
            <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Base Currency</label>
                <select className="w-full bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary"
                  value={form.currency || "USD"} onChange={e => setForm(v => ({ ...v, currency: e.target.value }))}>
                  <option value="USD">USD - US Dollar</option>
                  <option value="NGN">NGN - Nigerian Naira</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                </select>
              </div>

            <div className="pt-4 border-t border-border space-y-3">
              <p className="text-xs font-bold uppercase tracking-wide text-foreground">Default Allowances</p>
              
              <div className="space-y-2">
                {form.defaultAllowances?.map((allowance, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input type="text" disabled className="flex-1 bg-background border border-border rounded-lg p-2 text-sm text-muted-foreground opacity-70" 
                      value={allowance.name} />
                    <input type="number" disabled className="w-32 bg-background border border-border rounded-lg p-2 text-sm text-muted-foreground opacity-70" 
                      value={allowance.amount} />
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

            <div className="pt-4 border-t border-border flex justify-end gap-3">
              <button onClick={() => setIsEditOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
              <button onClick={saveBand} disabled={!form.role || !form.minSalary || !form.maxSalary} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Save Template
              </button>
            </div>
          </div>
      </Modal>
    </div>
  );
}
