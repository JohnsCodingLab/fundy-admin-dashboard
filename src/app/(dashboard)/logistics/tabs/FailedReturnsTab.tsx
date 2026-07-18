"use client";
import { useState } from "react";
import { Shipment } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { AlertTriangle, RotateCcw, Package, XCircle, CheckCircle, MapPin } from "lucide-react";

interface Props {
  shipments: Shipment[];
  setShipments: (fn: (s: Shipment[]) => Shipment[]) => void;
}

export default function FailedReturnsTab({ shipments, setShipments }: Props) {
  const [selected, setSelected] = useState<Shipment | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [resolveNote, setResolveNote] = useState("");

  const problematic = shipments.filter(s => s.status === "failed" || s.status === "returned");

  const handleRedispatch = () => {
    if (!selected) return;
    const reDispatched: Shipment = {
      ...selected,
      id: `SHP-R${String(shipments.length + 1).padStart(3, "0")}`,
      trackingNumber: `REDISPATCH${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      dispatchedAt: undefined,
      deliveredAt: undefined,
      failureReason: undefined,
      notes: `Re-dispatch of ${selected.id}. Reason: ${resolveNote || "Admin re-dispatch"}`,
      eta: new Date(Date.now() + 5 * 86400000).toISOString().split("T")[0],
    };
    setShipments(prev => [reDispatched, ...prev]);
    // Mark original as resolved
    setShipments(prev => prev.map(s => s.id === selected.id ? { ...s, status: "returned" as Shipment["status"], notes: `Resolved: ${resolveNote || "Re-dispatched"}` } : s));
    setIsOpen(false);
    setSelected(null);
    setResolveNote("");
  };

  const markWriteOff = () => {
    if (!selected) return;
    setShipments(prev => prev.map(s => s.id === selected.id ? { ...s, notes: `Written off: ${resolveNote || "Admin decision"}` } : s));
    setIsOpen(false);
    setSelected(null);
    setResolveNote("");
  };

  const statusStyle = (s: string) => s === "failed" ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : "bg-orange-500/10 text-orange-400 border-orange-500/20";

  const cols: ColumnDef<Shipment>[] = [
    {
      key: "id", header: "Shipment",
      render: s => (
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${s.status === "failed" ? "bg-rose-500/10 border-rose-500/20" : "bg-orange-500/10 border-orange-500/20"}`}>
            {s.status === "failed" ? <XCircle className="w-4 h-4 text-rose-400" /> : <RotateCcw className="w-4 h-4 text-orange-400" />}
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">{s.id}</p>
            <p className="text-[10px] font-mono text-muted-foreground">{s.trackingNumber}</p>
          </div>
        </div>
      )
    },
    { key: "type", header: "Type", render: s => <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.type}</span> },
    {
      key: "customerName", header: "Recipient",
      render: s => (
        <div>
          <p className="text-sm font-bold text-foreground">{s.customerName}</p>
          <p className="text-[10px] text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{s.city}, {s.country}</p>
        </div>
      )
    },
    { key: "carrierName", header: "Carrier", render: s => <span className="text-xs font-bold text-muted-foreground">{s.carrierName}</span> },
    { key: "status", header: "Status", render: s => <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(s.status)}`}>{s.status}</span> },
    {
      key: "failureReason", header: "Reason",
      render: s => <p className="text-xs text-muted-foreground max-w-xs truncate">{s.failureReason || s.notes || "—"}</p>
    },
    {
      key: "actions", header: "",
      render: s => (
        <button onClick={() => { setSelected(s); setIsOpen(true); setResolveNote(""); }}
          className="px-2.5 py-1 rounded text-xs font-bold bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20">
          Resolve
        </button>
      )
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-4 mb-4">
        <div className="glass rounded-xl p-4 border-l-2 border-l-rose-500 flex-1">
          <p className="text-2xl font-bold text-rose-400">{problematic.filter(s => s.status === "failed").length}</p>
          <p className="text-[10px] font-bold uppercase text-muted-foreground mt-1">Failed Deliveries</p>
        </div>
        <div className="glass rounded-xl p-4 border-l-2 border-l-orange-500 flex-1">
          <p className="text-2xl font-bold text-orange-400">{problematic.filter(s => s.status === "returned").length}</p>
          <p className="text-[10px] font-bold uppercase text-muted-foreground mt-1">Returned Shipments</p>
        </div>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={problematic} columns={cols} searchable searchKey="customerName" searchPlaceholder="Search failed/returned..." />
      </div>

      {/* Resolution Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={`Resolve: ${selected?.id}`}>
        {selected && (
          <div className="space-y-5">
            <div className={`flex gap-3 p-4 rounded-xl border ${selected.status === "failed" ? "bg-rose-500/10 border-rose-500/20" : "bg-orange-500/10 border-orange-500/20"}`}>
              <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${selected.status === "failed" ? "text-rose-400" : "text-orange-400"}`} />
              <div>
                <p className={`text-sm font-bold ${selected.status === "failed" ? "text-rose-400" : "text-orange-400"}`}>
                  {selected.status === "failed" ? "Delivery Failed" : "Shipment Returned"}
                </p>
                <p className="text-xs text-foreground/80 mt-1">{selected.failureReason || selected.notes || "No reason specified."}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Recipient", value: selected.customerName },
                { label: "Address", value: `${selected.deliveryAddress}, ${selected.city}` },
                { label: "Carrier", value: selected.carrierName },
                { label: "Original ETA", value: selected.eta },
              ].map(({ label, value }) => (
                <div key={label} className="bg-foreground/[0.02] border border-border p-3 rounded-lg">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">{label}</p>
                  <p className="text-xs font-bold text-foreground mt-0.5">{value}</p>
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Resolution / Admin Note</label>
              <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary min-h-[80px]"
                placeholder="e.g. Customer confirmed new address. Re-dispatching..." value={resolveNote} onChange={e => setResolveNote(e.target.value)} />
            </div>

            <div className="flex gap-3 pt-4 border-t border-border">
              <button onClick={handleRedispatch} className="flex-1 py-2.5 rounded-lg text-sm font-bold bg-primary text-white hover:bg-primary/90 flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" /> Re-Dispatch
              </button>
              <button onClick={markWriteOff} className="px-4 py-2.5 rounded-lg text-sm font-bold border border-border text-muted-foreground hover:bg-foreground/5 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Write Off / Resolved
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
