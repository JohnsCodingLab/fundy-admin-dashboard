"use client";
import { useState, useMemo } from "react";
import { mockEmployees, mockLeaveRequests, mockPerformanceReviews, mockPromotionRequests, mockDisciplinaryRecords, mockApplicants, mockDepartments } from "@/data/mock-data";
import { Employee, LeaveRequest, PerformanceReview, PromotionRequest, DisciplinaryRecord, Applicant } from "@/types";
import { Users, Calendar, Star, TrendingUp, ShieldAlert, UserPlus, Building2, UserCheck, Coffee } from "lucide-react";
import DirectoryTab from "./tabs/DirectoryTab";
import LeaveTab from "./tabs/LeaveTab";
import PerformanceTab from "./tabs/PerformanceTab";
import PromotionsTab from "./tabs/PromotionsTab";
import DisciplineTab from "./tabs/DisciplineTab";
import ApplicantsTab from "./tabs/ApplicantsTab";

type Tab = "directory"|"leave"|"performance"|"promotions"|"discipline"|"applicants";

const TABS: { id:Tab; label:string; icon:React.ElementType }[] = [
  { id:"directory", label:"Directory", icon:Users },
  { id:"leave", label:"Leave", icon:Calendar },
  { id:"performance", label:"Performance", icon:Star },
  { id:"promotions", label:"Promotions", icon:TrendingUp },
  { id:"discipline", label:"Discipline", icon:ShieldAlert },
  { id:"applicants", label:"Applicants", icon:UserPlus },
];
const dept_grad: Record<string,string> = {
  "Executive":"from-violet-500 to-purple-700","Engineering":"from-blue-500 to-cyan-600",
  "Risk & Compliance":"from-rose-500 to-red-700","Support":"from-amber-500 to-orange-600",
  "Finance":"from-emerald-500 to-green-700","Marketing":"from-pink-500 to-fuchsia-700","Legal":"from-slate-500 to-slate-700"
};

export default function HrPage() {
  const [activeTab, setActiveTab] = useState<Tab>("directory");
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(mockLeaveRequests);
  const [reviews, setReviews] = useState<PerformanceReview[]>(mockPerformanceReviews);
  const [promotions, setPromotions] = useState<PromotionRequest[]>(mockPromotionRequests);
  const [records, setRecords] = useState<DisciplinaryRecord[]>(mockDisciplinaryRecords);
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);

  const stats = useMemo(()=>({
    total: employees.length,
    active: employees.filter(e=>e.status==="active").length,
    onLeave: employees.filter(e=>e.status==="on-leave").length,
    depts: new Set(employees.map(e=>e.department)).size,
    pendingLeave: leaves.filter(l=>l.status==="pending").length,
    openCases: records.filter(r=>r.status==="open").length,
    pendingApplicants: applicants.filter(a=>a.status==="pending"||a.status==="reviewing").length,
  }),[employees,leaves,records,applicants]);

  const employeeNames = employees.map(e=>e.name);

  const handleHire = (app:Applicant) => {
    const newEmp:Employee = {
      id:`EMP-${String(employees.length+1).padStart(3,"0")}`,
      name:app.name, email:app.email, department:app.department, position:app.position,
      status:"active", hireDate:new Date().toISOString().split("T")[0], manager:"",
      phone:app.phone, dateOfBirth:app.dateOfBirth, gender:app.gender as Employee["gender"],
      nationality:app.nationality, address:app.address,
      nextOfKinName:app.nextOfKinName, nextOfKinPhone:app.nextOfKinPhone, nextOfKinRelationship:app.nextOfKinRelationship,
      skills:app.skills, educationLevel:app.educationLevel, cvSummary:app.cvSummary,
    };
    setEmployees(p=>[...p, newEmp]);
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Users className="w-6 h-6 text-primary"/> HR Management</h1>
        <p className="text-sm text-[#6b5f75] mt-1">Full employee lifecycle — directory, leave, performance, promotions, discipline & recruitment</p>
      </div>

      {/* Global Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:"Total Headcount", value:stats.total, icon:Users, color:"text-primary", border:"border-l-primary" },
          { label:"Active Staff", value:stats.active, icon:UserCheck, color:"text-emerald-400", border:"border-l-emerald-500" },
          { label:"On Leave", value:stats.onLeave, icon:Coffee, color:"text-amber-400", border:"border-l-amber-500" },
          { label:"Pending Applicants", value:stats.pendingApplicants, icon:UserPlus, color:"text-violet-400", border:"border-l-violet-500" },
        ].map(s=>(
          <div key={s.label} className={`glass rounded-xl p-5 border-l-2 ${s.border} relative overflow-hidden`}>
            <s.icon className={`absolute top-4 right-4 w-10 h-10 opacity-5 ${s.color}`}/>
            <p className={`text-3xl font-bold tracking-tight ${s.color}`}>{s.value}</p>
            <p className="text-xs font-bold text-[#6b5f75] mt-1 uppercase tracking-wider">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Department Overview (only on directory tab) */}
      {activeTab==="directory" && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {mockDepartments.map(dept=>{
            const count = employees.filter(e=>e.department===dept.name).length;
            return (
              <div key={dept.id} className="glass rounded-xl p-4 border border-border hover:border-primary/30 transition-colors">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${dept_grad[dept.name]||"from-indigo-500 to-violet-600"} flex items-center justify-center mb-3`}>
                  <Building2 className="w-4 h-4 text-white"/>
                </div>
                <p className="text-sm font-bold text-foreground leading-tight">{dept.name}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{dept.head}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs font-bold text-primary">{count} active</span>
                  <span className="text-[10px] text-muted-foreground">{dept.headcount} total</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Alert banners */}
      {stats.pendingLeave>0 && activeTab==="leave" && (
        <div className="flex items-center gap-3 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 text-amber-400 text-sm">
          <Calendar className="w-4 h-4 shrink-0"/>
          <span><span className="font-bold">{stats.pendingLeave}</span> leave requests awaiting approval</span>
        </div>
      )}
      {stats.openCases>0 && activeTab==="discipline" && (
        <div className="flex items-center gap-3 p-3 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400 text-sm">
          <ShieldAlert className="w-4 h-4 shrink-0"/>
          <span><span className="font-bold">{stats.openCases}</span> open disciplinary cases requiring action</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setActiveTab(t.id)} className={`flex items-center gap-2 px-4 py-2.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab===t.id?"border-primary text-primary":"border-transparent text-muted-foreground hover:text-foreground"}`}>
              <t.icon className="w-4 h-4"/>
              {t.label}
              {t.id==="leave"&&stats.pendingLeave>0 && <span className="w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-bold flex items-center justify-center">{stats.pendingLeave}</span>}
              {t.id==="applicants"&&stats.pendingApplicants>0 && <span className="w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center">{stats.pendingApplicants}</span>}
              {t.id==="discipline"&&stats.openCases>0 && <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">{stats.openCases}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab==="directory" && <DirectoryTab employees={employees} setEmployees={setEmployees}/>}
      {activeTab==="leave" && <LeaveTab leaves={leaves} setLeaves={setLeaves} employeeNames={employeeNames}/>}
      {activeTab==="performance" && <PerformanceTab reviews={reviews} setReviews={setReviews}/>}
      {activeTab==="promotions" && <PromotionsTab promotions={promotions} setPromotions={setPromotions} employeeNames={employeeNames}/>}
      {activeTab==="discipline" && <DisciplineTab records={records} setRecords={setRecords} employeeNames={employeeNames}/>}
      {activeTab==="applicants" && <ApplicantsTab applicants={applicants} setApplicants={setApplicants} onHire={handleHire}/>}
    </div>
  );
}
