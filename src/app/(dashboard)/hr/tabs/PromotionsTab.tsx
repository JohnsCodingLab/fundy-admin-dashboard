"use client";
import { useState } from "react";
import { PromotionRequest } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { TrendingUp, CheckCircle, XCircle, Plus } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props { promotions: PromotionRequest[]; setPromotions: (fn:(p:PromotionRequest[])=>PromotionRequest[])=>void; employeeNames: string[]; }

const statusStyle = (s:string) => s==="approved"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":s==="rejected"?"bg-rose-500/10 text-rose-400 border-rose-500/20":"bg-amber-500/10 text-amber-400 border-amber-500/20";

export default function PromotionsTab({ promotions, setPromotions, employeeNames }: Props) {
  const [selected, setSelected] = useState<PromotionRequest|null>(null);
  const [note, setNote] = useState("");
  const [isNomOpen, setIsNomOpen] = useState(false);
  const [form, setForm] = useState({ employeeName:"", fromPosition:"", toPosition:"", justification:"", requestedBy:"" });

  const act = (status:"approved"|"rejected") => {
    if(!selected) return;
    setPromotions(p=>p.map(r=>r.id===selected.id?{...r,status,approvedBy:"Admin",note,effectiveDate:status==="approved"?new Date().toISOString().split("T")[0]:undefined}:r));
    setSelected(null); setNote("");
  };

  const nominate = () => {
    if(!form.employeeName||!form.toPosition||!form.justification) return;
    const n:PromotionRequest={id:`PRM-${String(promotions.length+1).padStart(3,"0")}`,employeeId:"",employeeName:form.employeeName,department:"",fromPosition:form.fromPosition,toPosition:form.toPosition,justification:form.justification,requestedBy:form.requestedBy||"Admin",status:"pending",requestedAt:new Date().toISOString().split("T")[0]};
    setPromotions(p=>[n,...p]); setIsNomOpen(false); setForm({employeeName:"",fromPosition:"",toPosition:"",justification:"",requestedBy:""});
  };

  const cols: ColumnDef<PromotionRequest>[] = [
    { key:"employeeName", header:"Employee", sortable:true, render:(r)=><div><p className="text-sm font-bold text-foreground">{r.employeeName}</p><p className="text-[10px] text-muted-foreground">{r.department}</p></div> },
    { key:"fromPosition", header:"Current Role", render:(r)=><span className="text-xs text-muted-foreground">{r.fromPosition}</span> },
    { key:"toPosition", header:"Proposed Role", render:(r)=><span className="text-xs font-bold text-primary">{r.toPosition}</span> },
    { key:"requestedBy", header:"Requested By", render:(r)=><span className="text-xs text-muted-foreground">{r.requestedBy}</span> },
    { key:"status", header:"Status", render:(r)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(r.status)}`}>{r.status}</span> },
    { key:"requestedAt", header:"Date", render:(r)=><span className="text-xs text-muted-foreground">{formatDate(r.requestedAt)}</span> },
    { key:"actions", header:"", render:(r)=>(
      <button onClick={()=>{setSelected(r);setNote(r.note||"");}} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">{r.status==="pending"?"Review":"Details"}</button>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          {[{l:"Pending",v:promotions.filter(p=>p.status==="pending").length,c:"text-amber-400",b:"border-l-amber-500"},{l:"Approved",v:promotions.filter(p=>p.status==="approved").length,c:"text-emerald-400",b:"border-l-emerald-500"},{l:"Rejected",v:promotions.filter(p=>p.status==="rejected").length,c:"text-rose-400",b:"border-l-rose-500"}].map(s=>(
            <div key={s.l} className={`glass rounded-xl px-5 py-3 border-l-2 ${s.b}`}><p className={`text-2xl font-bold ${s.c}`}>{s.v}</p><p className="text-[10px] text-muted-foreground uppercase font-bold">{s.l}</p></div>
          ))}
        </div>
        <button onClick={()=>setIsNomOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <TrendingUp className="w-4 h-4"/> Nominate Employee
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={promotions} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search by employee..."/>
      </div>

      {/* Review Modal */}
      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Promotion Request: ${selected?.id}`}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border space-y-3">
              <div className="flex justify-between"><p className="text-sm font-bold text-foreground">{selected.employeeName}</p><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(selected.status)}`}>{selected.status}</span></div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">{selected.fromPosition}</span>
                <TrendingUp className="w-4 h-4 text-primary"/>
                <span className="font-bold text-primary">{selected.toPosition}</span>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Justification</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{selected.justification}</p>
              </div>
              {selected.note && <div className="pt-2 border-t border-border"><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">Decision Note</p><p className="text-xs text-foreground/80">{selected.note}</p></div>}
            </div>
            {selected.status==="pending" && <>
              <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Decision Note</label>
                <textarea className="w-full mt-1 bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[70px]" placeholder="Add context for your decision..." value={note} onChange={e=>setNote(e.target.value)}/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={()=>act("approved")} className="py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4"/> Approve</button>
                <button onClick={()=>act("rejected")} className="py-2.5 rounded-lg text-sm font-bold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-2"><XCircle className="w-4 h-4"/> Reject</button>
              </div>
            </>}
          </div>
        )}
      </Modal>

      {/* Nominate Modal */}
      <Modal isOpen={isNomOpen} onClose={()=>setIsNomOpen(false)} title="Nominate for Promotion">
        <div className="space-y-3">
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Employee</label>
            <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.employeeName} onChange={e=>setForm(v=>({...v,employeeName:e.target.value}))}>
              <option value="">Select employee...</option>{employeeNames.map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["Current Role","fromPosition"],["Proposed Role","toPosition"],["Requested By","requestedBy"]].map(([label,key])=>(
              <div key={key} className={key==="requestedBy"?"col-span-2":""}>
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">{label}</label>
                <input className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={(form as Record<string,string>)[key]||""} onChange={e=>setForm(v=>({...v,[key]:e.target.value}))}/>
              </div>
            ))}
          </div>
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Justification</label>
            <textarea className="w-full mt-1 bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[80px]" placeholder="Why does this employee deserve a promotion?" value={form.justification} onChange={e=>setForm(v=>({...v,justification:e.target.value}))}/>
          </div>
          <div className="flex justify-between pt-3 border-t border-border">
            <button onClick={()=>setIsNomOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={nominate} disabled={!form.employeeName||!form.toPosition||!form.justification} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2"><Plus className="w-4 h-4"/> Submit Nomination</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
