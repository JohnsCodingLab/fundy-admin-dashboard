"use client";
import { useState, useMemo } from "react";
import { LeaveRequest } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Plus, CheckCircle, XCircle, Calendar } from "lucide-react";

const LEAVE_TYPES = ["annual","sick","maternity","paternity","emergency","study","unpaid"];
const typeColor: Record<string,string> = {
  annual:"bg-blue-500/10 text-blue-400 border-blue-500/20",
  sick:"bg-rose-500/10 text-rose-400 border-rose-500/20",
  maternity:"bg-pink-500/10 text-pink-400 border-pink-500/20",
  paternity:"bg-violet-500/10 text-violet-400 border-violet-500/20",
  emergency:"bg-amber-500/10 text-amber-400 border-amber-500/20",
  study:"bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  unpaid:"bg-slate-500/10 text-slate-400 border-slate-500/20",
};

interface Props { leaves: LeaveRequest[]; setLeaves: (fn:(p:LeaveRequest[])=>LeaveRequest[])=>void; employeeNames: string[]; }

export default function LeaveTab({ leaves, setLeaves, employeeNames }: Props) {
  const [selected, setSelected] = useState<LeaveRequest|null>(null);
  const [actionNote, setActionNote] = useState("");
  const [isRaiseOpen, setIsRaiseOpen] = useState(false);
  const [form, setForm] = useState({ employeeName:"", type:"annual", startDate:"", endDate:"", days:1, reason:"" });

  const stats = useMemo(()=>({
    pending: leaves.filter(l=>l.status==="pending").length,
    approved: leaves.filter(l=>l.status==="approved").length,
    rejected: leaves.filter(l=>l.status==="rejected").length,
    totalDays: leaves.filter(l=>l.status==="approved").reduce((s,l)=>s+l.days,0),
  }),[leaves]);

  const act = (status:"approved"|"rejected") => {
    if(!selected) return;
    setLeaves(p=>p.map(l=>l.id===selected.id?{...l,status,approvedBy:"Admin",note:actionNote}:l));
    setSelected(null); setActionNote("");
  };

  const raise = () => {
    if(!form.employeeName||!form.startDate||!form.reason) return;
    const n:LeaveRequest={id:`LVE-${String(leaves.length+1).padStart(3,"0")}`,employeeId:"",employeeName:form.employeeName,department:"",type:form.type as LeaveRequest["type"],startDate:form.startDate,endDate:form.endDate||form.startDate,days:form.days,reason:form.reason,status:"pending",appliedAt:new Date().toISOString()};
    setLeaves(p=>[n,...p]); setIsRaiseOpen(false); setForm({employeeName:"",type:"annual",startDate:"",endDate:"",days:1,reason:""});
  };

  const statusStyle = (s:string) => s==="approved"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":s==="rejected"?"bg-rose-500/10 text-rose-400 border-rose-500/20":s==="cancelled"?"bg-slate-500/10 text-slate-400 border-slate-500/20":"bg-amber-500/10 text-amber-400 border-amber-500/20";

  const cols: ColumnDef<LeaveRequest>[] = [
    { key:"employeeName", header:"Employee", sortable:true, render:(l)=><span className="text-sm font-bold text-foreground">{l.employeeName}</span> },
    { key:"type", header:"Type", render:(l)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${typeColor[l.type]||""}`}>{l.type}</span> },
    { key:"startDate", header:"Period", render:(l)=><span className="text-xs text-foreground/80">{l.startDate} → {l.endDate}</span> },
    { key:"days", header:"Days", render:(l)=><span className="text-sm font-bold text-primary">{l.days}d</span> },
    { key:"status", header:"Status", render:(l)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(l.status)}`}>{l.status}</span> },
    { key:"approvedBy", header:"Actioned By", render:(l)=><span className="text-xs text-muted-foreground">{l.approvedBy||"—"}</span> },
    { key:"actions", header:"", render:(l)=>l.status==="pending"?(
      <div className="flex justify-end gap-1">
        <button onClick={()=>{setSelected(l);setActionNote("");}} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">Review</button>
      </div>
    ):<></> },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[{l:"Pending",v:stats.pending,c:"text-amber-400",b:"border-l-amber-500"},{l:"Approved",v:stats.approved,c:"text-emerald-400",b:"border-l-emerald-500"},{l:"Rejected",v:stats.rejected,c:"text-rose-400",b:"border-l-rose-500"},{l:"Days Approved",v:stats.totalDays,c:"text-primary",b:"border-l-primary"}].map(s=>(
          <div key={s.l} className={`glass rounded-xl p-4 border-l-2 ${s.b}`}><p className={`text-2xl font-bold ${s.c}`}>{s.v}</p><p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">{s.l}</p></div>
        ))}
      </div>
      <div className="flex justify-end">
        <button onClick={()=>setIsRaiseOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90">
          <Plus className="w-4 h-4"/> Raise Leave Request
        </button>
      </div>
      <div className="glass rounded-xl p-4">
        <DataTable data={leaves} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search by employee..."/>
      </div>

      {/* Review Modal */}
      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Leave Request: ${selected?.id}`}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border space-y-2">
              <div className="flex justify-between"><p className="text-sm font-bold text-foreground">{selected.employeeName}</p><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${typeColor[selected.type]||""}`}>{selected.type}</span></div>
              <p className="text-xs text-muted-foreground">{selected.startDate} → {selected.endDate} · <span className="font-bold text-primary">{selected.days} days</span></p>
              <p className="text-xs text-foreground/80 leading-relaxed">{selected.reason}</p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Manager Note (optional)</label>
              <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[70px]" placeholder="Add a note for the employee..." value={actionNote} onChange={e=>setActionNote(e.target.value)}/>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={()=>act("approved")} className="py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2"><CheckCircle className="w-4 h-4"/> Approve</button>
              <button onClick={()=>act("rejected")} className="py-2.5 rounded-lg text-sm font-bold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-2"><XCircle className="w-4 h-4"/> Reject</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Raise Leave Modal */}
      <Modal isOpen={isRaiseOpen} onClose={()=>setIsRaiseOpen(false)} title="Raise Leave Request">
        <div className="space-y-3">
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Employee</label>
            <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.employeeName} onChange={e=>setForm(v=>({...v,employeeName:e.target.value}))}>
              <option value="">Select employee...</option>{employeeNames.map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Leave Type</label>
              <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.type} onChange={e=>setForm(v=>({...v,type:e.target.value}))}>
                {LEAVE_TYPES.map(t=><option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Days</label>
              <input type="number" min={1} className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.days} onChange={e=>setForm(v=>({...v,days:+e.target.value}))}/>
            </div>
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Start Date</label>
              <input type="date" className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.startDate} onChange={e=>setForm(v=>({...v,startDate:e.target.value}))}/>
            </div>
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">End Date</label>
              <input type="date" className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.endDate} onChange={e=>setForm(v=>({...v,endDate:e.target.value}))}/>
            </div>
          </div>
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Reason</label>
            <textarea className="w-full mt-1 bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[70px]" placeholder="Reason for leave..." value={form.reason} onChange={e=>setForm(v=>({...v,reason:e.target.value}))}/>
          </div>
          <div className="flex justify-between pt-3 border-t border-border">
            <button onClick={()=>setIsRaiseOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={raise} disabled={!form.employeeName||!form.startDate||!form.reason} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2"><Calendar className="w-4 h-4"/> Submit Request</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
