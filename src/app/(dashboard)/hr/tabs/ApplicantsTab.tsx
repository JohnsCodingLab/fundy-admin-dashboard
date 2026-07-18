"use client";
import { useState } from "react";
import { Applicant, Employee } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { UserCheck, UserX, PauseCircle, Eye, Star, Phone, Mail, MapPin, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props { applicants: Applicant[]; setApplicants: (fn:(p:Applicant[])=>Applicant[])=>void; onHire:(app:Applicant)=>void; }

const statusStyle: Record<string,string> = {
  pending:"bg-slate-500/10 text-slate-400 border-slate-500/20",
  reviewing:"bg-blue-500/10 text-blue-400 border-blue-500/20",
  interview_scheduled:"bg-primary/10 text-primary border-primary/20",
  paused:"bg-amber-500/10 text-amber-400 border-amber-500/20",
  hired:"bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  rejected:"bg-rose-500/10 text-rose-400 border-rose-500/20",
};
const sourceColor: Record<string,string> = {
  LinkedIn:"text-blue-400", Referral:"text-violet-400", "Job Board":"text-amber-400",
  Website:"text-cyan-400", Agency:"text-pink-400"
};

export default function ApplicantsTab({ applicants, setApplicants, onHire }: Props) {
  const [selected, setSelected] = useState<Applicant|null>(null);
  const [detailTab, setDetailTab] = useState("Profile");

  const updateStatus = (id:string, status:Applicant["status"]) => setApplicants(p=>p.map(a=>a.id===id?{...a,status}:a));

  const hire = (app:Applicant) => {
    updateStatus(app.id,"hired");
    onHire(app);
    if(selected?.id===app.id) setSelected({...app,status:"hired"});
  };

  const inf = (label:string, value?:string|number) => value!=null&&value!==""?<div><p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">{label}</p><p className="text-sm text-foreground">{value}</p></div>:null;

  const cols: ColumnDef<Applicant>[] = [
    { key:"name", header:"Applicant", sortable:true, render:(a)=>(
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-white">{a.name.split(" ").map(n=>n[0]).join("")}</span>
        </div>
        <div><p className="text-sm font-bold text-foreground">{a.name}</p><p className="text-[10px] text-muted-foreground">{a.email}</p></div>
      </div>
    )},
    { key:"position", header:"Position", render:(a)=><div><p className="text-xs font-bold text-foreground">{a.position}</p><p className="text-[10px] text-muted-foreground">{a.department}</p></div> },
    { key:"yearsExperience", header:"Exp.", render:(a)=><span className="text-sm font-bold text-primary">{a.yearsExperience}y</span> },
    { key:"source", header:"Source", render:(a)=><span className={`text-xs font-bold ${sourceColor[a.source]||"text-muted-foreground"}`}>{a.source}</span> },
    { key:"appliedAt", header:"Applied", render:(a)=><span className="text-xs text-muted-foreground">{formatDate(a.appliedAt)}</span> },
    { key:"status", header:"Status", render:(a)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle[a.status]||""}`}>{a.status.replace("_"," ")}</span> },
    { key:"actions", header:"Actions", render:(a)=>(
      <div className="flex justify-end gap-1">
        <button onClick={()=>{setSelected(a);setDetailTab("Profile");}} title="View Profile" className="p-1.5 rounded hover:bg-foreground/10"><Eye className="w-3.5 h-3.5 text-primary"/></button>
        {a.status!=="hired"&&a.status!=="rejected" && <>
          <button onClick={()=>hire(a)} title="Hire" className="p-1.5 rounded hover:bg-emerald-500/10"><UserCheck className="w-3.5 h-3.5 text-emerald-400"/></button>
          <button onClick={()=>updateStatus(a.id,"paused")} title="Pause" className="p-1.5 rounded hover:bg-amber-500/10"><PauseCircle className="w-3.5 h-3.5 text-amber-400"/></button>
          <button onClick={()=>updateStatus(a.id,"rejected")} title="Reject" className="p-1.5 rounded hover:bg-rose-500/10"><UserX className="w-3.5 h-3.5 text-rose-400"/></button>
        </>}
      </div>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {(["pending","reviewing","interview_scheduled","paused","hired","rejected"] as Applicant["status"][]).map(s=>{
          const count = applicants.filter(a=>a.status===s).length;
          return <div key={s} className={`glass rounded-xl p-3 border-l-2 text-center ${s==="hired"?"border-l-emerald-500":s==="rejected"?"border-l-rose-500":s==="paused"?"border-l-amber-500":"border-l-border"}`}>
            <p className={`text-xl font-bold ${statusStyle[s]?.split(" ")[1]||"text-foreground"}`}>{count}</p>
            <p className="text-[9px] text-muted-foreground uppercase font-bold mt-0.5">{s.replace("_"," ")}</p>
          </div>;
        })}
      </div>

      <div className="glass rounded-xl p-4">
        <DataTable data={applicants} columns={cols} searchable searchKey="name" searchPlaceholder="Search applicants..."/>
      </div>

      {/* Applicant Detail Modal */}
      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Applicant: ${selected?.name}`}>
        {selected && (
          <div className="space-y-4">
            {/* Hero */}
            <div className="flex items-center gap-4 p-4 bg-foreground/[0.02] rounded-xl border border-border">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
                <span className="text-xl font-bold text-white">{selected.name.split(" ").map(n=>n[0]).join("")}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-bold text-foreground">{selected.name}</p>
                <p className="text-xs text-muted-foreground">{selected.position} · {selected.department}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400"/>{selected.yearsExperience}y exp</span>
                  <span className={`font-bold ${sourceColor[selected.source]||""}`}>{selected.source}</span>
                  {selected.salaryExpectation && <span>Expected: <span className="font-bold text-foreground">${selected.salaryExpectation.toLocaleString()}/mo</span></span>}
                </div>
              </div>
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border shrink-0 ${statusStyle[selected.status]||""}`}>{selected.status.replace("_"," ")}</span>
            </div>

            {/* Tab pills */}
            <div className="flex gap-1 flex-wrap">
              {["Profile","Personal","Next of Kin"].map(t=>(
                <button key={t} onClick={()=>setDetailTab(t)} className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${detailTab===t?"bg-primary text-white":"bg-foreground/5 text-muted-foreground hover:bg-foreground/10"}`}>{t}</button>
              ))}
            </div>

            {detailTab==="Profile" && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {inf("Email",selected.email)} {inf("Phone",selected.phone)}
                  {inf("Education",selected.educationLevel)} {inf("Applied On",formatDate(selected.appliedAt))}
                </div>
                <div><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Skills</p>
                  <div className="flex flex-wrap gap-1.5">{selected.skills.map(s=><span key={s} className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary border border-primary/20">{s}</span>)}</div>
                </div>
                <div><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">CV Summary</p><p className="text-xs text-foreground/80 leading-relaxed">{selected.cvSummary}</p></div>
                {selected.notes && <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5"><p className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-0.5">Internal Note</p><p className="text-xs text-foreground/80">{selected.notes}</p></div>}
              </div>
            )}
            {detailTab==="Personal" && (
              <div className="grid grid-cols-2 gap-3">
                {inf("Full Name",selected.name)} {inf("Date of Birth",selected.dateOfBirth)}
                {inf("Gender",selected.gender)} {inf("Nationality",selected.nationality)}
                {inf("Address",selected.address)} {inf("Phone",selected.phone2||selected.phone)}
              </div>
            )}
            {detailTab==="Next of Kin" && (
              <div className="grid grid-cols-2 gap-3">
                {inf("Full Name",selected.nextOfKinName||"—")} {inf("Relationship",selected.nextOfKinRelationship||"—")}
                {inf("Phone",selected.nextOfKinPhone||"—")}
              </div>
            )}

            {/* Action Buttons */}
            {selected.status!=="hired"&&selected.status!=="rejected" && (
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border">
                <button onClick={()=>hire(selected)} className="py-2 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-1"><UserCheck className="w-3.5 h-3.5"/> Hire</button>
                <button onClick={()=>{updateStatus(selected.id,"interview_scheduled");setSelected(a=>a?{...a,status:"interview_scheduled"}:a);}} className="py-2 rounded-lg text-xs font-bold border border-primary/30 text-primary hover:bg-primary/10 flex items-center justify-center gap-1"><Calendar className="w-3.5 h-3.5"/> Schedule</button>
                <button onClick={()=>{updateStatus(selected.id,"paused");setSelected(a=>a?{...a,status:"paused"}:a);}} className="py-2 rounded-lg text-xs font-bold border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 flex items-center justify-center gap-1"><PauseCircle className="w-3.5 h-3.5"/> Pause</button>
                <button onClick={()=>{updateStatus(selected.id,"reviewing");setSelected(a=>a?{...a,status:"reviewing"}:a);}} className="py-2 rounded-lg text-xs font-bold border border-blue-500/30 text-blue-400 hover:bg-blue-500/10 col-span-2 flex items-center justify-center gap-1"><Eye className="w-3.5 h-3.5"/> Move to Review</button>
                <button onClick={()=>{updateStatus(selected.id,"rejected");setSelected(a=>a?{...a,status:"rejected"}:a);}} className="py-2 rounded-lg text-xs font-bold border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 flex items-center justify-center gap-1"><UserX className="w-3.5 h-3.5"/> Reject</button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
