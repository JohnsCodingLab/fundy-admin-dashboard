"use client";
import { Shipment, Carrier } from "@/types";
import { Truck, CheckCircle, AlertTriangle, Package, Navigation, Clock, RotateCcw, ArrowUpRight } from "lucide-react";

interface Props {
  shipments: Shipment[];
  carriers: Carrier[];
}

const STATUS_DOTS: Record<string, string> = {
  pending: "bg-slate-400",
  dispatched: "bg-blue-400",
  in_transit: "bg-primary",
  out_for_delivery: "bg-amber-400",
  delivered: "bg-emerald-400",
  failed: "bg-rose-500",
  returned: "bg-orange-400",
};

export default function OverviewTab({ shipments, carriers }: Props) {
  const active = shipments.filter(s => ["dispatched", "in_transit", "out_for_delivery"].includes(s.status)).length;
  const delivered = shipments.filter(s => s.status === "delivered").length;
  const failed = shipments.filter(s => s.status === "failed").length;
  const returned = shipments.filter(s => s.status === "returned").length;
  const pending = shipments.filter(s => s.status === "pending").length;

  const stats = [
    { label: "Active Shipments", value: active, icon: Truck, color: "text-primary", border: "border-l-primary" },
    { label: "Delivered", value: delivered, icon: CheckCircle, color: "text-emerald-400", border: "border-l-emerald-500" },
    { label: "Failed Deliveries", value: failed, icon: AlertTriangle, color: "text-rose-400", border: "border-l-rose-500" },
    { label: "Returned", value: returned, icon: RotateCcw, color: "text-orange-400", border: "border-l-orange-500" },
  ];

  // Recent 5 shipments sorted by createdAt
  const recent = [...shipments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
            <s.icon className={`absolute top-4 right-4 w-10 h-10 opacity-5 ${s.color}`} />
            <p className={`text-3xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Live Map Placeholder */}
        <div className="md:col-span-2 glass rounded-xl p-5 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Navigation className="w-4 h-4 text-primary" /> Live Shipment Telemetry
            </h3>
            <span className="text-xs font-bold text-muted-foreground">{active} vectors in transit</span>
          </div>
          <div className="relative h-52 rounded-xl bg-foreground/[0.02] border border-border overflow-hidden">
            {/* Animated grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            {/* Pulse dots */}
            <div className="absolute top-10 left-[20%] flex flex-col items-center gap-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-[8px] text-muted-foreground font-bold">Lagos</span>
            </div>
            <div className="absolute top-[40%] left-[38%] flex flex-col items-center gap-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" style={{animationDelay: "0.5s"}}></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
              </span>
              <span className="text-[8px] text-muted-foreground font-bold">Accra</span>
            </div>
            <div className="absolute top-[55%] right-[25%] flex flex-col items-center gap-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" style={{animationDelay: "1s"}}></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span className="text-[8px] text-muted-foreground font-bold">Nairobi</span>
            </div>
            <div className="absolute bottom-8 left-[55%] flex flex-col items-center gap-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" style={{animationDelay: "1.5s"}}></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-400"></span>
              </span>
              <span className="text-[8px] text-muted-foreground font-bold">Dar es Salaam</span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-[10px] text-muted-foreground/50 font-bold uppercase tracking-widest">Geospatial Overlay</p>
            </div>
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-3">
            {Object.entries(STATUS_DOTS).map(([status, cls]) => (
              <div key={status} className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${cls}`} />
                <span className="text-[10px] text-muted-foreground capitalize">{status.replace("_", " ")}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass rounded-xl p-5 border border-border">
          <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {recent.map(s => (
              <div key={s.id} className="flex items-start gap-3">
                <span className={`mt-1 w-2 h-2 rounded-full shrink-0 ${STATUS_DOTS[s.status]}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{s.customerName}</p>
                  <p className="text-[10px] text-muted-foreground">{s.type} · {s.id}</p>
                </div>
                <span className="text-[10px] text-muted-foreground shrink-0">{s.status.replace("_", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carrier breakdown */}
      <div className="glass rounded-xl p-5 border border-border">
        <h3 className="text-sm font-bold text-foreground mb-4">Carrier Performance</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {carriers.filter(c => c.status === "active").map(c => {
            const carrierShipments = shipments.filter(s => s.carrierId === c.id);
            const carrierDelivered = carrierShipments.filter(s => s.status === "delivered").length;
            return (
              <div key={c.id} className="bg-foreground/[0.02] border border-border rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-xs font-bold text-foreground">{c.name}</p>
                  <span className="text-[9px] font-bold uppercase text-muted-foreground bg-foreground/5 px-1.5 py-0.5 rounded">{c.code}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  <div>
                    <p className="text-lg font-bold text-foreground">{carrierShipments.length}</p>
                    <p className="text-[9px] text-muted-foreground uppercase">Shipments</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-emerald-400">{carrierDelivered}</p>
                    <p className="text-[9px] text-muted-foreground uppercase">Delivered</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1">
                  <span className="text-[10px] text-rose-400 font-bold">{c.failureRate}%</span>
                  <span className="text-[10px] text-muted-foreground">failure rate · avg {c.avgDeliveryDays}d</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
