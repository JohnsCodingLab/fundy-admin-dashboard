"use client";
import { useState } from "react";
import { RewardProgram } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Award, Plus, Edit, CheckCircle, PauseCircle, Archive } from "lucide-react";

interface Props {
  programs: RewardProgram[];
  setPrograms: (fn: (p: RewardProgram[]) => RewardProgram[]) => void;
}

const STATUS_STYLES: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  paused: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  archived: "bg-slate-500/10 text-slate-400 border-slate-500/20",
};

export default function ProgramsTab({ programs, setPrograms }: Props) {
  const [selected, setSelected] = useState<RewardProgram | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<Partial<RewardProgram>>({ type: "Cashback", status: "active" });

  const handleEdit = (prog: RewardProgram | null) => {
    if (prog) {
      setSelected(prog);
      setForm({ ...prog });
    } else {
      setSelected(null);
      setForm({ type: "Cashback", status: "active", members: 0, pointsIssued: 0, redemptionRate: 0 });
    }
    setIsOpen(true);
  };

  const save = () => {
    if (!form.name || !form.description) return;

    if (selected) {
      setPrograms(prev => prev.map(p => p.id === selected.id ? { ...p, ...form } as RewardProgram : p));
    } else {
      const newProg: RewardProgram = {
        id: `PROG-${String(programs.length + 1).padStart(3, "0")}`,
        name: form.name,
        type: form.type as RewardProgram["type"] || "Cashback",
        status: form.status as RewardProgram["status"] || "active",
        members: 0,
        pointsIssued: 0,
        redemptionRate: 0,
        description: form.description
      };
      setPrograms(prev => [newProg, ...prev]);
    }
    setIsOpen(false);
  };

  const setStatus = (id: string, s: RewardProgram["status"]) => {
      setPrograms(prev => prev.map(p => p.id === id ? { ...p, status: s } : p));
  };

  const cols: ColumnDef<RewardProgram>[] = [
    {
      key: "name", header: "Program", sortable: true,
      render: p => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Award className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{p.name}</p>
            <p className="text-[10px] text-muted-foreground max-w-[150px] truncate">{p.description}</p>
          </div>
        </div>
      )
    },
    { key: "type", header: "Type", sortable: true, render: p => <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-foreground/[0.04] px-2 py-0.5 rounded">{p.type}</span> },
    { key: "status", header: "Status", sortable: true, render: p => <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${STATUS_STYLES[p.status]}`}>{p.status}</span> },
    { key: "members", header: "Members", sortable: true, render: p => <span className="text-sm text-foreground/80">{p.members.toLocaleString()}</span> },
    { key: "pointsIssued", header: "Points Issued", sortable: true, render: p => <span className="text-sm font-bold text-amber-400">{(p.pointsIssued / 1000).toLocaleString()}K</span> },
    { key: "redemptionRate", header: "Redemption", sortable: true, render: p => <span className={`text-sm font-bold ${p.redemptionRate >= 70 ? "text-emerald-400" : p.redemptionRate >= 50 ? "text-amber-400" : "text-rose-400"}`}>{p.redemptionRate}%</span> },
    {
      key: "actions", header: "",
      render: p => (
        <div className="flex items-center justify-end gap-1">
            {p.status === "active" ? (
                <button onClick={() => setStatus(p.id, "paused")} className="p-1.5 rounded hover:bg-amber-500/10 text-muted-foreground hover:text-amber-400" title="Pause"><PauseCircle className="w-4 h-4" /></button>
            ) : p.status === "paused" ? (
                <button onClick={() => setStatus(p.id, "active")} className="p-1.5 rounded hover:bg-emerald-500/10 text-muted-foreground hover:text-emerald-400" title="Activate"><CheckCircle className="w-4 h-4" /></button>
            ) : null}
            <button onClick={() => handleEdit(p)} className="p-1.5 rounded hover:bg-foreground/10 text-muted-foreground hover:text-foreground"><Edit className="w-4 h-4" /></button>
            {p.status !== "archived" && (
                <button onClick={() => setStatus(p.id, "archived")} className="p-1.5 rounded hover:bg-rose-500/10 text-muted-foreground hover:text-rose-400" title="Archive"><Archive className="w-4 h-4" /></button>
            )}
        </div>
      )
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Reward Programs</h3>
          <p className="text-xs text-muted-foreground">Manage ongoing loyalty incentives and point distribution.</p>
        </div>
        <button onClick={() => handleEdit(null)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Create Program
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={programs} columns={cols} searchable searchKey="name" searchPlaceholder="Search programs..." itemsPerPage={10} />
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={selected ? `Edit: ${selected.name}` : "Create Reward Program"}>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">Program Name</label>
            <input type="text" placeholder="e.g. Summer Cashback Bonus" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={form.name || ""} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Program Type</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.type || "Cashback"} onChange={e => setForm(v => ({ ...v, type: e.target.value as RewardProgram["type"] }))}>
                <option value="Cashback">Cashback</option>
                <option value="Referral">Referral</option>
                <option value="Tiered">Tiered Multiplier</option>
                <option value="Partner">Partner Merchant</option>
                <option value="Event">Event Based</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Initial Status</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.status || "active"} onChange={e => setForm(v => ({ ...v, status: e.target.value as RewardProgram["status"] }))}>
                <option value="active">Active (Live)</option>
                <option value="paused">Paused (Draft)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">Description / Rules</label>
            <textarea placeholder="Explain how points are earned..." className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px]"
              value={form.description || ""} onChange={e => setForm(v => ({ ...v, description: e.target.value }))} />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={save} disabled={!form.name || !form.description} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white flex items-center gap-2 disabled:opacity-40">
              <CheckCircle className="w-4 h-4" /> Save Program
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
