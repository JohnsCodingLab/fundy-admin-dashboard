"use client";
import { useState } from "react";
import { Employee } from "@/types";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { Eye, Edit, UserX, Plus, Mail, Phone, MapPin, Heart, CreditCard, Users, FileText, User } from "lucide-react";
import { formatDate } from "@/lib/utils";

const DEPARTMENTS = ["Executive","Engineering","Risk & Compliance","Support","Finance","Marketing","Legal"];
const dept_grad: Record<string,string> = {
  "Executive":"from-violet-500 to-purple-700","Engineering":"from-blue-500 to-cyan-600",
  "Risk & Compliance":"from-rose-500 to-red-700","Support":"from-amber-500 to-orange-600",
  "Finance":"from-emerald-500 to-green-700","Marketing":"from-pink-500 to-fuchsia-700","Legal":"from-slate-500 to-slate-700"
};
const grad = (dept:string) => dept_grad[dept] ?? "from-indigo-500 to-violet-600";
const PROFILE_TABS = ["Overview","Personal","Contact","Bank","Health","Next of Kin","CV"];

interface Props { employees: Employee[]; setEmployees: (e:Employee[]|((prev:Employee[])=>Employee[]))=>void; }

export default function DirectoryTab({ employees, setEmployees }: Props) {
  const [selected, setSelected] = useState<Employee|null>(null);
  const [profileTab, setProfileTab] = useState("Overview");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [edit, setEdit] = useState<Partial<Employee>>({});
  const [form, setForm] = useState<Partial<Employee>>({});

  const openProfile = (emp:Employee) => { setSelected(emp); setEdit({...emp}); setProfileTab("Overview"); };
  const save = () => { if(!selected) return; const u={...selected,...edit}; setEmployees(p=>p.map(e=>e.id===selected.id?u:e)); setSelected(u as Employee); };
  const addEmp = () => {
    if(!form.name||!form.email) return;
    const n:Employee={id:`EMP-${String(employees.length+1).padStart(3,"0")}`,name:form.name,email:form.email||"",department:form.department||"Engineering",position:form.position||"",status:"active",hireDate:new Date().toISOString().split("T")[0],manager:form.manager||"",...form};
    setEmployees(p=>[n,...p]); setIsAddOpen(false); setForm({});
  };

  const inf = (label:string, value?:string|number) => value ? (
    <div><p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-0.5">{label}</p><p className="text-sm text-foreground">{value}</p></div>
  ) : null;

  const cols: ColumnDef<Employee>[] = [
    { key:"name", header:"Employee", sortable:true, render:(e)=>(
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${grad(e.department)} flex items-center justify-center shrink-0`}>
          <span className="text-[11px] font-bold text-white">{e.name.split(" ").map(n=>n[0]).join("")}</span>
        </div>
        <div><p className="text-sm font-bold text-foreground">{e.name}</p><p className="text-[10px] text-muted-foreground">{e.id} · {e.email}</p></div>
      </div>
    )},
    { key:"department", header:"Department", sortable:true, render:(e)=><span className="text-xs px-2 py-0.5 rounded border border-border bg-foreground/5 text-foreground/80">{e.department}</span>},
    { key:"position", header:"Position", render:(e)=><span className="text-xs text-muted-foreground">{e.position}</span>},
    { key:"status", header:"Status", render:(e)=>(
      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${e.status==="active"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/20":e.status==="on-leave"?"bg-amber-500/10 text-amber-400 border-amber-500/20":"bg-slate-500/10 text-slate-400 border-slate-500/20"}`}>
        {e.status==="on-leave"?"On Leave":e.status}
      </span>
    )},
    { key:"hireDate", header:"Hired", render:(e)=><span className="text-xs text-muted-foreground">{formatDate(e.hireDate)}</span>},
    { key:"actions", header:"", render:(e)=>(
      <div className="flex justify-end gap-1">
        <button onClick={()=>openProfile(e)} className="p-1.5 rounded hover:bg-foreground/10"><Eye className="w-4 h-4 text-primary"/></button>
        <button onClick={()=>openProfile(e)} className="p-1.5 rounded hover:bg-foreground/10"><Edit className="w-4 h-4 text-muted-foreground"/></button>
      </div>
    )}
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={()=>setIsAddOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4"/> Add Employee
        </button>
      </div>
      <div className="glass rounded-xl p-4">
        <DataTable data={employees} columns={cols} searchable searchKey="name" searchPlaceholder="Search employees..."/>
      </div>

      {/* Profile Inspector */}
      <Modal isOpen={!!selected} onClose={()=>setSelected(null)} title={`Employee: ${selected?.name ?? ""}`}>
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-foreground/[0.02] rounded-xl border border-border">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${grad(selected.department)} flex items-center justify-center`}>
                <span className="text-xl font-bold text-white">{selected.name.split(" ").map(n=>n[0]).join("")}</span>
              </div>
              <div>
                <p className="text-base font-bold text-foreground">{selected.name}</p>
                <p className="text-xs text-muted-foreground">{selected.position} · {selected.department}</p>
                <p className="text-[10px] text-primary mt-0.5">{selected.id} · Hired {formatDate(selected.hireDate)}</p>
              </div>
            </div>

            {/* Tab Pills */}
            <div className="flex gap-1 flex-wrap">
              {PROFILE_TABS.map(t=>(
                <button key={t} onClick={()=>setProfileTab(t)} className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${profileTab===t?"bg-primary text-white":"bg-foreground/5 text-muted-foreground hover:bg-foreground/10"}`}>{t}</button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="grid grid-cols-2 gap-3">
              {profileTab==="Overview" && <>
                {inf("Position",edit.position)} {inf("Department",edit.department)}
                {inf("Manager",edit.manager||"C-Suite Direct")} {inf("Status",edit.status)}
                {inf("Employee ID",selected.id)} {inf("Hire Date",formatDate(selected.hireDate))}
              </>}
              {profileTab==="Personal" && <>
                {inf("Full Name",edit.name)} {inf("Date of Birth",edit.dateOfBirth)}
                {inf("Gender",edit.gender)} {inf("Nationality",edit.nationality)}
                {inf("Marital Status",edit.maritalStatus)} {inf("State of Origin",edit.stateOfOrigin)}
              </>}
              {profileTab==="Contact" && <>
                {inf("Phone",edit.phone)} {inf("Email",edit.email)}
                {inf("Address",edit.address)} {inf("City",edit.city)}
                {inf("State/Province",edit.state)} {inf("Country",edit.country)}
                {inf("Emergency Contact",edit.emergencyContactName)} {inf("Emergency Phone",edit.emergencyContactPhone)}
                {inf("Relationship",edit.emergencyContactRelation)}
              </>}
              {profileTab==="Bank" && <>
                {inf("Bank Name",edit.bankName)} {inf("Account Name",edit.bankAccountName)}
                {inf("Account Number",edit.bankAccountNumber)} {inf("Sort Code",edit.bankSortCode)}
              </>}
              {profileTab==="Health" && <>
                {inf("Blood Group",edit.bloodGroup)} {inf("Genotype",edit.genotype)}
                {inf("Allergies",edit.allergies?.join(", ")||"None")} {inf("Medical Conditions",edit.medicalConditions)}
                {inf("Disability Status",edit.disabilityStatus)}
              </>}
              {profileTab==="Next of Kin" && <>
                {inf("Full Name",edit.nextOfKinName)} {inf("Relationship",edit.nextOfKinRelationship)}
                {inf("Phone",edit.nextOfKinPhone)} {inf("Address",edit.nextOfKinAddress)}
              </>}
              {profileTab==="CV" && <>
                {inf("Education Level",edit.educationLevel)} {inf("Institution",edit.institution)}
                {inf("Years of Experience",edit.yearsOfExperience)}
                {inf("Skills",edit.skills?.join(", "))}
                {inf("Certifications",edit.certifications?.join(", "))}
                <div className="col-span-2"><p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">CV Summary</p><p className="text-xs text-foreground/80 leading-relaxed">{edit.cvSummary||"No summary provided."}</p></div>
              </>}
            </div>

            {/* Editable section for Overview */}
            {profileTab==="Overview" && (
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                <div><label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Status</label>
                  <select className="w-full mt-1 bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" value={edit.status} onChange={e=>setEdit(v=>({...v,status:e.target.value as Employee["status"]}))}>
                    <option value="active">Active</option><option value="on-leave">On Leave</option><option value="offboarded">Offboarded</option>
                  </select>
                </div>
                <div><label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Department</label>
                  <select className="w-full mt-1 bg-background border border-border rounded-lg p-2 text-sm text-foreground focus:outline-none focus:border-primary" value={edit.department} onChange={e=>setEdit(v=>({...v,department:e.target.value}))}>
                    {DEPARTMENTS.map(d=><option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2 border-t border-border">
              <button onClick={save} className="flex-1 py-2.5 rounded-lg text-sm font-bold bg-primary hover:bg-primary/90 text-white">Save Changes</button>
              <button onClick={()=>{setEdit(v=>({...v,status:"offboarded"}));save();}} className="px-4 py-2 rounded-lg text-xs font-bold border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 flex items-center gap-1">
                <UserX className="w-3.5 h-3.5"/> Offboard
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Employee Modal */}
      <Modal isOpen={isAddOpen} onClose={()=>setIsAddOpen(false)} title="Add New Employee">
        <div className="space-y-3">
          {[["Full Name","name","text"],["Work Email","email","email"],["Position","position","text"],["Phone","phone","text"]].map(([label,key,type])=>(
            <div key={key}><label className="text-xs font-bold uppercase tracking-wide text-foreground">{label}</label>
              <input type={type} className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={(form as Record<string,string>)[key]||""} onChange={e=>setForm(v=>({...v,[key]:e.target.value}))}/>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Department</label>
              <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.department||"Engineering"} onChange={e=>setForm(v=>({...v,department:e.target.value}))}>
                {DEPARTMENTS.map(d=><option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div><label className="text-xs font-bold uppercase tracking-wide text-foreground">Manager</label>
              <select className="w-full mt-1 bg-background border border-border rounded-lg p-2.5 text-sm text-foreground focus:outline-none focus:border-primary" value={form.manager||""} onChange={e=>setForm(v=>({...v,manager:e.target.value}))}>
                <option value="">— None —</option>
                {employees.map(e=><option key={e.id} value={e.name}>{e.name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-between pt-3 border-t border-border">
            <button onClick={()=>setIsAddOpen(false)} className="px-4 py-2 text-sm text-muted-foreground hover:bg-foreground/5 rounded-lg">Cancel</button>
            <button onClick={addEmp} disabled={!form.name||!form.email} className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-white disabled:opacity-40 flex items-center gap-2">
              <Plus className="w-4 h-4"/> Onboard Employee
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
