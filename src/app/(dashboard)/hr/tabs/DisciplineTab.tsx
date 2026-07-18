"use client";
import { useState } from "react";
import { DisciplinaryRecord } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { ShieldAlert, Plus, CheckCircle } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props { records: DisciplinaryRecord[]; setRecords: (fn:(p:DisciplinaryRecord[])=>DisciplinaryRecord[])=>void; employeeNames: string[]; }

const typeStyle: Record<string,string> = {
  verbal_warning:"bg-amber-500/10 text-amber-400 border-amber-500/20",
  written_warning:"bg-orange-500/10 text-orange-400 border-orange-500/20",
  final_warning:"bg-rose-500/10 text-rose-400 border-rose-500/20",
  suspension:"bg-red-700/10 text-red-400 border-red-500/20",
  termination:"bg-rose-900/20 text-rose-300 border-rose-700/30",
};
const typeLabel: Record<string,string> = {
  verbal_warning:"Verbal Warning", written_warning:"Written Warning",
  final_warning:"Final Warning", suspension:"Suspension", termination:"Termination"
};
const statusStyle = (s:string) => s==="resolved"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":s==="open"?"bg-rose-500/10 text-rose-400 border-rose-500/20":s==="appealed"?"bg-violet-500/10 text-violet-400 border-violet-500/20":"bg-amber-500/10 text-amber-400 border-amber-500/20";

export default function DisciplineTab({ records, setRecords, employeeNames }: Props) {
  const [selected, setSelected] = useState<DisciplinaryRecord|null>(null);
  const [resolution, setResolution] = useState("");
  const [isIssueOpen, setIsIssueOpen] = useState(false);
  const [form, setForm] = useState({ employeeName:"", type:"verbal_warning" as DisciplinaryRecord["type"], issue:"", description:"", issuedBy:"", hearingDate:"" });

  const resolve = () => {
    if(!selected||resolution.length<5) return;
    setRecords(p=>p.map(r=>r.id===selected.id?{...r,status:"resolved",resolution}:r));
    setSelected(null); setResolution("");
  };

  const ack = () => {
    if(!selected) return;
    setRecords(p=>p.map(r=>r.id===selected.id?{...r,status:"acknowledged"}:r));
    setSelected(s=>s?{...s,status:"acknowledged"}:s);
  };

  const issue = () => {
    if(!form.employeeName||!form.issue||!form.description) return;
    const n:DisciplinaryRecord={id:`DSC-${String(records.length+1).padStart(3,"0")}`,employeeId:"",employeeName:form.employeeName,department:"",type:form.type,issue:form.issue,description:form.description,issuedBy:form.issuedBy||"Admin",issuedAt:new Date().toISOString(),status:"open",hearingDate:form.hearingDate||undefined};
    setRecords(p=>[n,...p]); setIsIssueOpen(false); setForm({employeeName:"",type:"verbal_warning",issue:"",description:"",issuedBy:"",hearingDate:""});
  };

  const cols: ColumnDef<DisciplinaryRecord>[] = [
    { key:"employeeName", header:"Employee", sortable:true, render:(r)=><div><p className="text-sm font-bold text-foreground">{r.employeeName}</p><p className="text-[10px] text-muted-foreground">{r.department}</p></div> },
    { key:"type", header:"Type", render:(r)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${typeStyle[r.type]||""}`}>{typeLabel[r.type]||r.type}</span> },
    { key:"issue", header:"Issue", render:(r)=><span className="text-xs text-foreground/80">{r.issue}</span> },
    { key:"issuedBy", header:"Issued By", render:(r)=><span className="text-xs text-muted-foreground">{r.issuedBy}</span> },
    { key:"issuedAt", header:"Date", render:(r)=><span className="text-xs text-muted-foreground">{formatDate(r.issuedAt)}</span> },
    { key:"status", header:"Status", render:(r)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(r.status)}`}>{r.status}</span> },
    { key:"actions", header:"", render:(r)=><button onClick={()=>{setSelected(r);setResolution(r.resolution||"");}} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">Details</button> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          {[{l:"Open Cases",v:records.filter(r=>r.status==="open").length,c:"text-rose-400",b:"border-l-rose-500"},{l:"Acknowledged",v:records.filter(r=>r.status==="acknowledged").length,c:"text-amber-400",b:"border-l-amber-500"},{l:"Resolved",v:records.filter(r=>r.status==="resolved").length,c:"text-emerald-400",b:"border-l-emerald-500"}].map(s=>(
            <div key={s.l} className={`glass rounded-xl px-5 py-3 border-l-2 ${s.b}`}><p className={`text-2xl font-bold ${s.c}`}>{s.v}</p><p className="text-[10px] text-muted-foreground uppercase font-bold">{s.l}</p></div>
          ))}
        </div>
        <button onClick={()=>setIsIssueOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm font-bold hover:bg-rose-500/20">
          <ShieldAlert className="w-4 h-4"/> Issue Query
        </button>
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={records} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search by employee..."/>
      </div>

      {/* Case Detail Modal */}
      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Disciplinary Case: ${selected?.id}`}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border space-y-3">
              <div className="flex justify-between items-start">
                <div><p className="text-sm font-bold text-foreground">{selected.employeeName}</p><p className="text-xs text-muted-foreground">Issued by {selected.issuedBy} · {formatDate(selected.issuedAt)}</p></div>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${typeStyle[selected.type]||""}`}>{typeLabel[selected.type]}</span>
              </div>
              <div className="pt-2 border-t border-border">
                <p className="text-xs font-bold text-foreground mb-1">{selected.issue}</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{selected.description}</p>
              </div>
              {selected.hearingDate && <div className="text-xs text-muted-foreground pt-2 border-t border-border">Hearing Date: <span className="font-bold text-foreground">{formatDate(selected.hearingDate)}</span></div>}
              {selected.resolution && <div className="pt-2 border-t border-border"><p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">Resolution</p><p className="text-xs text-foreground/80">{selected.resolution}</p></div>}
            </div>

            {selected.status==="open" && (
              <button onClick={ack} className="w-full py-2 rounded-lg text-sm font-bold border border-amber-500/30 text-amber-400 hover:bg-amber-500/10">Mark as Acknowledged</button>
            )}
            {(selected.status==="open"||selected.status==="acknowledged") && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wide text-foreground">Resolution Notes</label>
                <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[70px]" placeholder="Describe how this case was resolved..." value={resolution} onChange={e=>setResolution(e.target.value)}/>
                <button onClick={resolve} disabled={resolution.length<5} className="w-full py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4"/> Mark Resolved
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Issue Query Modal */}
      <Modal isOpen={isIssueOpen} onClose={()=>setIsIssueOpen(false)} title="Issue Disciplinary Query">
        <div className="space-y-3">
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Employee</label>
            <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.employeeName} onChange={e=>setForm(v=>({...v,employeeName:e.target.value}))}>
              <option value="">Select employee...</option>{employeeNames.map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Type</label>
              <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.type} onChange={e=>setForm(v=>({...v,type:e.target.value as DisciplinaryRecord["type"]}))}>
                {Object.entries(typeLabel).map(([k,l])=><option key={k} value={k}>{l}</option>)}
              </select>
            </div>
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Issued By</label>
              <input className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" placeholder="Manager name" value={form.issuedBy} onChange={e=>setForm(v=>({...v,issuedBy:e.target.value}))}/>
            </div>
          </div>
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Issue Summary</label>
            <input className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" placeholder="e.g. Repeated tardiness" value={form.issue} onChange={e=>setForm(v=>({...v,issue:e.target.value}))}/>
          </div>
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Full Description</label>
            <textarea className="w-full mt-1 bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[80px]" placeholder="Describe the incident in detail..." value={form.description} onChange={e=>setForm(v=>({...v,description:e.target.value}))}/>
          </div>
          <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Hearing Date (optional)</label>
            <input type="date" className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.hearingDate} onChange={e=>setForm(v=>({...v,hearingDate:e.target.value}))}/>
          </div>
          <div className="flex justify-between pt-3 border-t border-border">
            <button onClick={()=>setIsIssueOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={issue} disabled={!form.employeeName||!form.issue||!form.description} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-rose-500 text-white disabled:opacity-40 flex items-center gap-2"><ShieldAlert className="w-4 h-4"/> Issue Query</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
