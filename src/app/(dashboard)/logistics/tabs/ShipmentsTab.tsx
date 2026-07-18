"use client";
import { useState } from "react";
import { Shipment, Carrier } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Package, MapPin, Clock, CheckCircle, Truck, ExternalLink, AlertTriangle, Plus } from "lucide-react";

interface Props {
  shipments: Shipment[];
  setShipments: (fn: (s: Shipment[]) => Shipment[]) => void;
  carriers: Carrier[];
}

const STATUS_STYLES: Record<string, string> = {
  pending:          "bg-slate-500/10 text-slate-400 border-slate-500/20",
  dispatched:       "bg-blue-500/10 text-blue-400 border-blue-500/20",
  in_transit:       "bg-primary/10 text-primary border-primary/20",
  out_for_delivery: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  delivered:        "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  failed:           "bg-rose-500/10 text-rose-400 border-rose-500/20",
  returned:         "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

const STATUS_STAGES: Shipment["status"][] = ["pending", "dispatched", "in_transit", "out_for_delivery", "delivered"];

const DISPATCH_STATUSES: Shipment["status"][] = ["pending", "dispatched", "in_transit", "out_for_delivery", "delivered", "failed", "returned"];

export default function ShipmentsTab({ shipments, setShipments, carriers }: Props) {
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [isDispatchOpen, setIsDispatchOpen] = useState(false);
  const [form, setForm] = useState<Partial<Shipment & { carrierId: string }>>({ type: "Card Delivery", serviceLevel: "standard" });

  const handleDispatch = () => {
    if (!form.customerName || !form.deliveryAddress || !form.city || !form.country || !form.carrierId) return;
    const carrier = carriers.find(c => c.id === form.carrierId);
    if (!carrier) return;

    const newShipment: Shipment = {
      id: `SHP-${String(shipments.length + 1).padStart(3, "0")}`,
      trackingNumber: `${carrier.code}${Date.now()}`,
      type: form.type as Shipment["type"],
      status: "pending",
      customerId: `CUST-NEW`,
      customerName: form.customerName,
      customerPhone: form.customerPhone || "",
      deliveryAddress: form.deliveryAddress,
      city: form.city,
      country: form.country,
      carrierId: carrier.id,
      carrierName: carrier.name,
      serviceLevel: form.serviceLevel as Shipment["serviceLevel"],
      createdAt: new Date().toISOString(),
      eta: form.eta || new Date(Date.now() + carrier.avgDeliveryDays * 86400000).toISOString().split("T")[0],
      dispatchedBy: "Admin",
    };

    setShipments(prev => [newShipment, ...prev]);
    setIsDispatchOpen(false);
    setForm({ type: "Card Delivery", serviceLevel: "standard" });
  };

  const advanceStatus = () => {
    if (!selectedShipment) return;
    const idx = STATUS_STAGES.indexOf(selectedShipment.status as typeof STATUS_STAGES[number]);
    if (idx === -1 || idx === STATUS_STAGES.length - 1) return;
    const next = STATUS_STAGES[idx + 1];
    const updates: Partial<Shipment> = { status: next };
    if (next === "dispatched") updates.dispatchedAt = new Date().toISOString();
    if (next === "delivered") updates.deliveredAt = new Date().toISOString();

    setShipments(prev => prev.map(s => s.id === selectedShipment.id ? { ...s, ...updates } : s));
    setSelectedShipment(prev => prev ? { ...prev, ...updates } : null);
  };

  const currentStageIdx = selectedShipment ? STATUS_STAGES.indexOf(selectedShipment.status as typeof STATUS_STAGES[number]) : -1;

  const cols: ColumnDef<Shipment>[] = [
    {
      key: "id", header: "Shipment", sortable: true,
      render: s => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Package className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">{s.id}</p>
            <p className="text-[10px] text-muted-foreground font-mono">{s.trackingNumber}</p>
          </div>
        </div>
      )
    },
    { key: "type", header: "Type", sortable: true, render: s => <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.type}</span> },
    {
      key: "customerName", header: "Recipient", sortable: true,
      render: s => (
        <div>
          <p className="text-sm font-bold text-foreground">{s.customerName}</p>
          <p className="text-[10px] text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{s.city}, {s.country}</p>
        </div>
      )
    },
    { key: "carrierName", header: "Carrier", sortable: true, render: s => <span className="text-xs font-bold text-foreground/80 bg-foreground/[0.03] border border-border px-2 py-0.5 rounded">{s.carrierName}</span> },
    {
      key: "status", header: "Status", sortable: true,
      render: s => <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${STATUS_STYLES[s.status]}`}>{s.status.replace(/_/g, " ")}</span>
    },
    {
      key: "eta", header: "ETA", sortable: true,
      render: s => (
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">{s.eta}</span>
        </div>
      )
    },
    {
      key: "actions", header: "",
      render: s => (
        <button onClick={() => setSelectedShipment(s)} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">
          Track
        </button>
      )
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => setIsDispatchOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Dispatch Shipment
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={shipments} columns={cols} searchable searchKey="customerName" searchPlaceholder="Search by recipient, ID, or tracking number..." itemsPerPage={10} />
      </div>

      {/* Tracking Inspector Modal */}
      <Modal isOpen={!!selectedShipment} onClose={() => setSelectedShipment(null)} title={`Tracking: ${selectedShipment?.id}`}>
        {selectedShipment && (
          <div className="space-y-5">
            {/* Status Badge */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-bold text-foreground">{selectedShipment.customerName}</p>
                <p className="text-xs text-muted-foreground">{selectedShipment.type} · {selectedShipment.carrierName}</p>
                <p className="text-xs font-mono text-muted-foreground mt-1">#{selectedShipment.trackingNumber}</p>
              </div>
              <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg border ${STATUS_STYLES[selectedShipment.status]}`}>
                {selectedShipment.status.replace(/_/g, " ")}
              </span>
            </div>

            {/* Timeline */}
            <div className="relative py-2">
              <div className="flex items-center justify-between relative z-10">
                {STATUS_STAGES.map((stage, i) => {
                  const isPast = currentStageIdx > i;
                  const isCurrent = currentStageIdx === i;
                  return (
                    <div key={stage} className="flex flex-col items-center gap-1 flex-1">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isPast ? "bg-emerald-500 border-emerald-500" : isCurrent ? "bg-primary border-primary" : "bg-background border-border"
                      }`}>
                        {isPast && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                        {isCurrent && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                      <span className={`text-[9px] font-bold uppercase tracking-wide text-center ${isCurrent ? "text-primary" : isPast ? "text-emerald-400" : "text-muted-foreground"}`}>
                        {stage.replace(/_/g, " ")}
                      </span>
                    </div>
                  );
                })}
              </div>
              {/* Connector line */}
              <div className="absolute top-5 left-3 right-3 h-0.5 bg-border z-0">
                <div className="h-full bg-primary transition-all" style={{ width: `${Math.max(0, currentStageIdx) / (STATUS_STAGES.length - 1) * 100}%` }} />
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
              {[
                { label: "Address", value: selectedShipment.deliveryAddress },
                { label: "City / Country", value: `${selectedShipment.city}, ${selectedShipment.country}` },
                { label: "Phone", value: selectedShipment.customerPhone || "—" },
                { label: "Service Level", value: selectedShipment.serviceLevel },
                { label: "ETA", value: selectedShipment.eta },
                { label: "Dispatched At", value: selectedShipment.dispatchedAt ? new Date(selectedShipment.dispatchedAt).toLocaleString() : "Not yet" },
                { label: "Delivered At", value: selectedShipment.deliveredAt ? new Date(selectedShipment.deliveredAt).toLocaleString() : "—" },
                { label: "Dispatched By", value: selectedShipment.dispatchedBy || "—" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">{label}</p>
                  <p className="text-xs font-bold text-foreground mt-0.5">{value}</p>
                </div>
              ))}
            </div>

            {/* Failure reason */}
            {selectedShipment.failureReason && (
              <div className="flex gap-3 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-rose-400">Failure Reason</p>
                  <p className="text-xs text-foreground/80 mt-0.5">{selectedShipment.failureReason}</p>
                </div>
              </div>
            )}

            {/* Notes */}
            {selectedShipment.notes && (
              <div className="p-3 bg-foreground/[0.02] border border-border rounded-xl">
                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Notes</p>
                <p className="text-xs text-foreground/80">{selectedShipment.notes}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-border">
              {currentStageIdx >= 0 && currentStageIdx < STATUS_STAGES.length - 1 && (
                <button onClick={advanceStatus} className="flex-1 py-2.5 rounded-lg text-sm font-bold bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2">
                  <Truck className="w-4 h-4" /> Advance to: {STATUS_STAGES[currentStageIdx + 1].replace(/_/g, " ")}
                </button>
              )}
              <a href={carriers.find(c => c.id === selectedShipment.carrierId)?.trackingUrlTemplate.replace("{trackingNumber}", selectedShipment.trackingNumber) || "#"}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-bold border border-border text-foreground hover:bg-foreground/5">
                <ExternalLink className="w-4 h-4" /> Carrier Portal
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Dispatch Modal */}
      <Modal isOpen={isDispatchOpen} onClose={() => setIsDispatchOpen(false)} title="Dispatch New Shipment">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Payload Type</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.type} onChange={e => setForm(v => ({ ...v, type: e.target.value as Shipment["type"] }))}>
                {["Card Delivery", "Hardware Token", "Document Pack", "SIM Card", "POS Terminal"].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Carrier</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.carrierId || ""} onChange={e => setForm(v => ({ ...v, carrierId: e.target.value }))}>
                <option value="">Select carrier...</option>
                {carriers.filter(c => c.status === "active").map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 col-span-2">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Recipient Full Name</label>
              <input type="text" placeholder="e.g. John Adeyemi" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.customerName || ""} onChange={e => setForm(v => ({ ...v, customerName: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Phone</label>
              <input type="text" placeholder="+234-800-000-0000" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.customerPhone || ""} onChange={e => setForm(v => ({ ...v, customerPhone: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Service Level</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.serviceLevel || "standard"} onChange={e => setForm(v => ({ ...v, serviceLevel: e.target.value as Shipment["serviceLevel"] }))}>
                <option value="standard">Standard</option>
                <option value="express">Express</option>
                <option value="overnight">Overnight</option>
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">Delivery Address</label>
            <input type="text" placeholder="Street address..." className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={form.deliveryAddress || ""} onChange={e => setForm(v => ({ ...v, deliveryAddress: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">City</label>
              <input type="text" placeholder="Lagos" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.city || ""} onChange={e => setForm(v => ({ ...v, city: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Country</label>
              <input type="text" placeholder="Nigeria" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                value={form.country || ""} onChange={e => setForm(v => ({ ...v, country: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wide text-foreground">ETA (optional override)</label>
            <input type="date" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
              value={form.eta || ""} onChange={e => setForm(v => ({ ...v, eta: e.target.value }))} />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button onClick={() => setIsDispatchOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={handleDispatch} disabled={!form.customerName || !form.deliveryAddress || !form.city || !form.country || !form.carrierId}
              className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2">
              <Package className="w-4 h-4" /> Create Shipment
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
