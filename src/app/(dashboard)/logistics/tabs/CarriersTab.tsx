"use client";
import { useState } from "react";
import { Carrier } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Truck, Globe, Phone, Mail, Edit, CheckCircle, AlertCircle, Plus } from "lucide-react";

interface Props {
  carriers: Carrier[];
  setCarriers: (fn: (c: Carrier[]) => Carrier[]) => void;
}

export default function CarriersTab({ carriers, setCarriers }: Props) {
  const [selected, setSelected] = useState<Carrier | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<Partial<Carrier>>({});

  const handleEdit = (carrier: Carrier | null) => {
    if (carrier) {
      setSelected(carrier);
      setForm({ ...carrier });
    } else {
      setSelected(null);
      setForm({ status: "active", serviceLevels: ["standard"], coveredRegions: [], failureRate: 0, avgDeliveryDays: 3 });
    }
    setIsOpen(true);
  };

  const save = () => {
    if (!form.name || !form.code || !form.contactEmail) return;
    if (selected) {
      setCarriers(prev => prev.map(c => c.id === selected.id ? { ...c, ...form } as Carrier : c));
    } else {
      const newCarrier: Carrier = {
        id: `CAR-${String(carriers.length + 1).padStart(3, "0")}`,
        name: form.name!,
        code: form.code!.toUpperCase(),
        serviceLevels: form.serviceLevels || ["standard"],
        contactEmail: form.contactEmail!,
        contactPhone: form.contactPhone || "",
        trackingUrlTemplate: form.trackingUrlTemplate || "",
        status: form.status as Carrier["status"] || "active",
        avgDeliveryDays: form.avgDeliveryDays || 3,
        failureRate: form.failureRate || 0,
        coveredRegions: form.coveredRegions || [],
      };
      setCarriers(prev => [newCarrier, ...prev]);
    }
    setIsOpen(false);
  };

  const toggleStatus = (id: string) => {
    setCarriers(prev => prev.map(c => c.id === id ? { ...c, status: c.status === "active" ? "inactive" : "active" } : c));
  };

  const cols: ColumnDef<Carrier>[] = [
    {
      key: "name", header: "Carrier", sortable: true,
      render: c => (
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Truck className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">{c.name}</p>
            <p className="text-[10px] font-mono text-muted-foreground">{c.code}</p>
          </div>
        </div>
      )
    },
    {
      key: "serviceLevels", header: "Service Levels",
      render: c => (
        <div className="flex gap-1 flex-wrap">
          {c.serviceLevels.map(s => (
            <span key={s} className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border border-border bg-foreground/[0.02] text-muted-foreground">{s}</span>
          ))}
        </div>
      )
    },
    {
      key: "coveredRegions", header: "Coverage",
      render: c => <span className="text-xs text-muted-foreground">{c.coveredRegions.slice(0, 3).join(", ")}{c.coveredRegions.length > 3 ? ` +${c.coveredRegions.length - 3}` : ""}</span>
    },
    { key: "avgDeliveryDays", header: "Avg Days", render: c => <span className="text-sm font-bold text-foreground">{c.avgDeliveryDays}d</span> },
    { key: "failureRate", header: "Failure Rate", render: c => <span className={`text-sm font-bold ${c.failureRate > 3 ? "text-rose-400" : "text-emerald-400"}`}>{c.failureRate}%</span> },
    {
      key: "status", header: "Status",
      render: c => (
        <button onClick={() => toggleStatus(c.id)} className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border inline-flex items-center gap-1 transition-colors ${
          c.status === "active" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20" : "bg-slate-500/10 text-slate-400 border-slate-500/20 hover:bg-slate-500/20"
        }`}>
          {c.status === "active" ? <CheckCircle className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
          {c.status}
        </button>
      )
    },
    {
      key: "actions", header: "",
      render: c => (
        <button onClick={() => handleEdit(c)} className="p-1.5 rounded hover:bg-foreground/10 text-muted-foreground hover:text-foreground">
          <Edit className="w-4 h-4" />
        </button>
      )
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-base font-bold text-foreground">Carrier Directory</h3>
          <p className="text-xs text-muted-foreground">Manage logistics partners and their service configurations.</p>
        </div>
        <button onClick={() => handleEdit(null)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Add Carrier
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={carriers} columns={cols} searchable searchKey="name" searchPlaceholder="Search carriers..." />
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={selected ? `Edit: ${selected.name}` : "Add New Carrier"}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Carrier Name</label>
              <input type="text" placeholder="e.g. DHL Express" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.name || ""} onChange={e => setForm(v => ({ ...v, name: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Code / Short Name</label>
              <input type="text" placeholder="e.g. DHL" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.code || ""} onChange={e => setForm(v => ({ ...v, code: e.target.value.toUpperCase() }))} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground flex items-center gap-1"><Mail className="w-3 h-3" /> Contact Email</label>
              <input type="email" placeholder="ops@carrier.com" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.contactEmail || ""} onChange={e => setForm(v => ({ ...v, contactEmail: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground flex items-center gap-1"><Phone className="w-3 h-3" /> Contact Phone</label>
              <input type="text" placeholder="+1-800-000-0000" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.contactPhone || ""} onChange={e => setForm(v => ({ ...v, contactPhone: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground flex items-center gap-1"><Globe className="w-3 h-3" /> Tracking URL Template</label>
            <input type="text" placeholder="https://carrier.com/track/{trackingNumber}" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={form.trackingUrlTemplate || ""} onChange={e => setForm(v => ({ ...v, trackingUrlTemplate: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Avg Delivery Days</label>
              <input type="number" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.avgDeliveryDays || 3} onChange={e => setForm(v => ({ ...v, avgDeliveryDays: Number(e.target.value) }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Failure Rate (%)</label>
              <input type="number" step="0.1" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.failureRate || 0} onChange={e => setForm(v => ({ ...v, failureRate: Number(e.target.value) }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">Coverage Regions (comma separated)</label>
            <input type="text" placeholder="Nigeria, Ghana, Kenya" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={(form.coveredRegions || []).join(", ")} onChange={e => setForm(v => ({ ...v, coveredRegions: e.target.value.split(",").map(r => r.trim()).filter(Boolean) }))} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">Status</label>
            <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={form.status || "active"} onChange={e => setForm(v => ({ ...v, status: e.target.value as Carrier["status"] }))}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={save} disabled={!form.name || !form.code || !form.contactEmail} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2">
              <CheckCircle className="w-4 h-4" /> Save Carrier
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
