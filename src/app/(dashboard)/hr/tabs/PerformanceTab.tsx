"use client";
import { useState } from "react";
import { PerformanceReview } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Star, CheckCircle } from "lucide-react";
import { formatDate } from "@/lib/utils";

const RATINGS: PerformanceReview["rating"][] = ["outstanding","exceeds_expectations","meets_expectations","needs_improvement","unsatisfactory"];
const ratingStyle: Record<string,string> = {
  outstanding:"bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  exceeds_expectations:"bg-primary/10 text-primary border-primary/20",
  meets_expectations:"bg-blue-500/10 text-blue-400 border-blue-500/20",
  needs_improvement:"bg-amber-500/10 text-amber-400 border-amber-500/20",
  unsatisfactory:"bg-rose-500/10 text-rose-400 border-rose-500/20",
};
const ratingLabel: Record<string,string> = {
  outstanding:"Outstanding", exceeds_expectations:"Exceeds", meets_expectations:"Meets",
  needs_improvement:"Needs Work", unsatisfactory:"Unsatisfactory"
};

interface Props { reviews: PerformanceReview[]; setReviews: (fn:(p:PerformanceReview[])=>PerformanceReview[])=>void; }

export default function PerformanceTab({ reviews, setReviews }: Props) {
  const [selected, setSelected] = useState<PerformanceReview|null>(null);
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState<PerformanceReview["rating"]>("meets_expectations");

  const submitReview = () => {
    if(!selected||feedback.length<10) return;
    setReviews(p=>p.map(r=>r.id===selected.id?{...r,rating,feedback,status:"completed",completedAt:new Date().toISOString().split("T")[0]}:r));
    setSelected(null);
  };

  const statusStyle = (s:string) => s==="completed"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":s==="in_review"?"bg-amber-500/10 text-amber-400 border-amber-500/20":"bg-slate-500/10 text-slate-400 border-slate-500/20";

  const cols: ColumnDef<PerformanceReview>[] = [
    { key:"employeeName", header:"Employee", sortable:true, render:(r)=><div><p className="text-sm font-bold text-foreground">{r.employeeName}</p><p className="text-[10px] text-muted-foreground">{r.department}</p></div> },
    { key:"period", header:"Period", render:(r)=><span className="text-xs font-bold text-foreground/80">{r.period}</span> },
    { key:"rating", header:"Rating", render:(r)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${ratingStyle[r.rating]||""}`}>{ratingLabel[r.rating]||r.rating}</span> },
    { key:"reviewer", header:"Reviewer", render:(r)=><span className="text-xs text-muted-foreground">{r.reviewer}</span> },
    { key:"status", header:"Status", render:(r)=><span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(r.status)}`}>{r.status.replace("_"," ")}</span> },
    { key:"completedAt", header:"Completed", render:(r)=><span className="text-xs text-muted-foreground">{r.completedAt?formatDate(r.completedAt):"—"}</span> },
    { key:"actions", header:"", render:(r)=>r.status!=="completed"?(
      <button onClick={()=>{setSelected(r);setRating(r.rating);setFeedback(r.feedback||"");}} className="px-2.5 py-1 rounded text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20">Conduct Review</button>
    ):<button onClick={()=>{setSelected(r);setRating(r.rating);setFeedback(r.feedback);}} className="px-2.5 py-1 rounded text-xs font-bold bg-foreground/5 text-muted-foreground hover:bg-foreground/10">View</button> },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(["outstanding","exceeds_expectations","meets_expectations","needs_improvement"] as const).map(r=>{
          const count = reviews.filter(x=>x.rating===r&&x.status==="completed").length;
          return <div key={r} className="glass rounded-xl p-4"><p className={`text-2xl font-bold ${ratingStyle[r].split(" ")[1]}`}>{count}</p><p className="text-[10px] text-muted-foreground uppercase font-bold mt-0.5">{ratingLabel[r]}</p></div>;
        })}
      </div>
      <div className="glass rounded-xl p-4">
        <DataTable data={reviews} columns={cols} searchable searchKey="employeeName" searchPlaceholder="Search by employee..."/>
      </div>

      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Performance Review: ${selected?.employeeName}`}>
        {selected && (
          <div className="space-y-4">
            <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border">
              <div className="flex justify-between items-start">
                <div><p className="text-sm font-bold text-foreground">{selected.employeeName}</p><p className="text-xs text-muted-foreground">{selected.department} · {selected.period}</p></div>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyle(selected.status)}`}>{selected.status.replace("_"," ")}</span>
              </div>
              {selected.goals.length>0 && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Goals</p>
                  <ul className="space-y-1">{selected.goals.map((g,i)=><li key={i} className="text-xs text-foreground/80 flex items-start gap-1.5"><Star className="w-3 h-3 text-primary shrink-0 mt-0.5"/>{g}</li>)}</ul>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Overall Rating</label>
              <div className="flex flex-wrap gap-2">
                {RATINGS.map(r=>(
                  <button key={r} onClick={()=>setRating(r)} className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${rating===r?ratingStyle[r]:"border-border text-muted-foreground hover:bg-foreground/5"}`}>
                    {ratingLabel[r]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-foreground">Manager Feedback</label>
              <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm text-foreground focus:outline-none focus:border-primary resize-none min-h-[90px]" placeholder="Provide detailed feedback for the employee..." value={feedback} onChange={e=>setFeedback(e.target.value)} disabled={selected.status==="completed"}/>
            </div>

            {selected.status!=="completed" && (
              <button onClick={submitReview} disabled={feedback.length<10} className="w-full py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4"/> Submit Review
              </button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
