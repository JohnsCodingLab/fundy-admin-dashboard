"use client";
import { useState } from "react";
import { mockShipments, mockCarriers } from "@/data/mock-data";
import { Shipment, Carrier } from "@/types";
import { Truck, Package, List, AlertTriangle } from "lucide-react";
import OverviewTab from "./tabs/OverviewTab";
import ShipmentsTab from "./tabs/ShipmentsTab";
import CarriersTab from "./tabs/CarriersTab";
import FailedReturnsTab from "./tabs/FailedReturnsTab";

type Tab = "overview" | "shipments" | "carriers" | "failed";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "overview",  label: "Overview",         icon: Truck     },
  { id: "shipments", label: "Shipments",         icon: Package   },
  { id: "carriers",  label: "Carriers",          icon: List      },
  { id: "failed",    label: "Failed & Returns",  icon: AlertTriangle },
];

export default function LogisticsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [carriers, setCarriers] = useState<Carrier[]>(mockCarriers);

  const failedCount = shipments.filter(s => s.status === "failed" || s.status === "returned").length;

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Truck className="w-6 h-6 text-primary" /> Logistics Management
        </h1>
        <p className="text-sm text-[#6b5f75] mt-1">Track and manage physical asset shipments, carrier operations, and fulfilment workflows.</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>
              <t.icon className="w-4 h-4" />
              {t.label}
              {t.id === "failed" && failedCount > 0 && (
                <span className="min-w-[18px] h-[18px] rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center px-1">
                  {failedCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === "overview"  && <OverviewTab shipments={shipments} carriers={carriers} />}
        {activeTab === "shipments" && <ShipmentsTab shipments={shipments} setShipments={setShipments} carriers={carriers} />}
        {activeTab === "carriers"  && <CarriersTab carriers={carriers} setCarriers={setCarriers} />}
        {activeTab === "failed"    && <FailedReturnsTab shipments={shipments} setShipments={setShipments} />}
      </div>
    </div>
  );
}
