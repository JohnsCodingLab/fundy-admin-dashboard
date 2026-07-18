"use client";

import { useState } from "react";
import { UserPlus, Shield, Mail, Eye, Edit, Power, Key, AlertTriangle, MessageSquare, Briefcase, List, Ban, MapPin, Calendar, CreditCard, Laptop, Phone, User, Landmark, Building } from "lucide-react";
import { formatDate, getStatusColor, formatCurrency } from "@/lib/utils";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";
import { mockRoles, mockDepartments } from "@/data/mock-data";

export type StaffStatus = "active" | "inactive" | "suspended" | "pending" | "on-hold" | "flagged" | "terminated";

type StaffType = {
    id: string;
    // Identity
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth: string;
    gender: "Male" | "Female" | "Other" | "Prefer not to say";
    nationality: string;
    maritalStatus: "Single" | "Married" | "Divorced" | "Widowed";
    nationalId: string;

    // Contact
    personalEmail: string;
    corporateEmail: string;
    primaryPhone: string;
    alternatePhone: string;
    residentialAddress: string;
    city: string;
    country: string;

    // Emergency
    emergencyName: string;
    emergencyRelation: string;
    emergencyPhone: string;

    // Employment
    role: string;
    department: string;
    employmentType: "Full-time" | "Part-time" | "Contract" | "Intern";
    manager: string;
    dateOfHire: string;

    // Payroll
    baseSalary: number;
    currency: string;
    payGrade: string;
    bankName: string;
    accountNumber: string;

    // Security & Infrastructure
    status: StaffStatus;
    lastLogin: string;
    mfa: boolean;
    assetsAssigned: string[];
};

const staffMembers: StaffType[] = [
    {
        id: "STF-001", firstName: "Sarah", middleName: "Elizabeth", lastName: "Johnson",
        dateOfBirth: "1985-04-12", gender: "Female", nationality: "Nigerian", maritalStatus: "Married", nationalId: "NIN-83920183X",
        personalEmail: "sarah.ej@gmail.com", corporateEmail: "sarah.j@fundy.com", primaryPhone: "+234 803 123 4567", alternatePhone: "", residentialAddress: "Block 4, Victoria Island", city: "Lagos", country: "Nigeria",
        emergencyName: "Michael Johnson", emergencyRelation: "Spouse", emergencyPhone: "+234 803 987 6543",
        role: "Super Admin", department: "Executive", employmentType: "Full-time", manager: "Board of Directors", dateOfHire: "2020-01-15",
        baseSalary: 45000000, currency: "NGN", payGrade: "EXC-1", bankName: "Guaranty Trust Bank", accountNumber: "0123456789",
        status: "active", lastLogin: "2025-02-13T10:30:00", mfa: true, assetsAssigned: ["MacBook Pro 16", "iPhone 14 Pro", "Executive Access Badge"]
    },
    {
        id: "STF-002", firstName: "Alex", middleName: "", lastName: "Kumar",
        dateOfBirth: "1992-11-23", gender: "Male", nationality: "Kenyan", maritalStatus: "Single", nationalId: "KEN-11928442",
        personalEmail: "alex.kt@gmail.com", corporateEmail: "alex.k@fundy.com", primaryPhone: "+254 712 345 678", alternatePhone: "", residentialAddress: "Westlands Rd, Nairobi", city: "Nairobi", country: "Kenya",
        emergencyName: "Priya Kumar", emergencyRelation: "Mother", emergencyPhone: "+254 722 987 654",
        role: "Backend Developer", department: "Engineering", employmentType: "Full-time", manager: "Aisha Mohammed", dateOfHire: "2023-03-01",
        baseSalary: 18000000, currency: "KES", payGrade: "ENG-3", bankName: "Equity Bank", accountNumber: "1122334455",
        status: "active", lastLogin: "2025-02-13T09:15:00", mfa: true, assetsAssigned: ["MacBook Air M2", "WFH Monitor Setup"]
    },
    {
        id: "STF-003", firstName: "Maria", middleName: "Isabella", lastName: "Santos",
        dateOfBirth: "1995-07-08", gender: "Female", nationality: "Brazilian", maritalStatus: "Single", nationalId: "BRA-991283",
        personalEmail: "m.santos95@yahoo.com", corporateEmail: "maria.s@fundy.com", primaryPhone: "+55 11 98765 4321", alternatePhone: "", residentialAddress: "Av. Paulista 1000", city: "São Paulo", country: "Brazil",
        emergencyName: "Carlos Santos", emergencyRelation: "Father", emergencyPhone: "+55 11 91234 5678",
        role: "Support Agent", department: "Support", employmentType: "Contract", manager: "Sarah Johnson", dateOfHire: "2024-01-10",
        baseSalary: 45000, currency: "BRL", payGrade: "CS-1", bankName: "Nubank", accountNumber: "9988776655",
        status: "active", lastLogin: "2025-02-12T17:00:00", mfa: true, assetsAssigned: ["Dell Latitude", "Jabra Headset"]
    },
    {
        id: "STF-004", firstName: "David", middleName: "Jin", lastName: "Park",
        dateOfBirth: "1988-02-19", gender: "Male", nationality: "South Korean", maritalStatus: "Married", nationalId: "KOR-448291",
        personalEmail: "david.jpark@gmail.com", corporateEmail: "david.p@fundy.com", primaryPhone: "+82 10 1234 5678", alternatePhone: "", residentialAddress: "Gangnam-gu 55", city: "Seoul", country: "South Korea",
        emergencyName: "Sun-Hwa Park", emergencyRelation: "Spouse", emergencyPhone: "+82 10 9876 5432",
        role: "Risk Analyst", department: "Risk & Compliance", employmentType: "Full-time", manager: "Sarah Johnson", dateOfHire: "2022-06-01",
        baseSalary: 85000, currency: "USD", payGrade: "RSC-4", bankName: "KakaoBank", accountNumber: "5544332211",
        status: "on-hold", lastLogin: "2025-02-13T08:00:00", mfa: true, assetsAssigned: ["Lenovo ThinkPad X1", "RSA SecurID Token"]
    }
];

export default function StaffPage() {
    const [staff, setStaff] = useState<StaffType[]>(staffMembers);
    const [selectedStaff, setSelectedStaff] = useState<StaffType | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "create" | "action_confirm" | "message" | "query" | null>(null);

    // Tabbed view state
    const [activeTab, setActiveTab] = useState<"overview" | "personal" | "employment" | "payroll" | "assets">("overview");

    // Sub-modal variables for data tables inside forms
    const [selectionMode, setSelectionMode] = useState<"role" | "department" | null>(null);
    const [tempRole, setTempRole] = useState("Support Agent");
    const [tempDepartment, setTempDepartment] = useState("Support");

    // Setup for admin actions
    const [actionConfig, setActionConfig] = useState<{ type: string, title: string, desc: string, color: string } | null>(null);

    const [filterDepartment, setFilterDepartment] = useState<string>("all");
    const [filterStatus, setFilterStatus] = useState<string>("all");

    const filteredStaff = staff.filter(s => {
        if (filterDepartment !== "all" && s.department !== filterDepartment) return false;
        if (filterStatus !== "all" && s.status !== filterStatus) return false;
        return true;
    });

    const handleAction = (staff: StaffType, type: string, title: string, desc: string, color: string) => {
        setSelectedStaff(staff);
        setActionConfig({ type, title, desc, color });
        setModalMode("action_confirm");
    };

    const confirmAction = () => {
        if (!selectedStaff || !actionConfig) return;

        if (actionConfig.type === "delete") {
            setStaff(staff.filter(s => s.id !== selectedStaff.id));
        } else if (actionConfig.type === "end_contract") {
            setStaff(staff.map(s => s.id === selectedStaff.id ? { ...s, status: "terminated" } : s));
        } else {
            setStaff(staff.map(s => s.id === selectedStaff.id ? { ...s, status: actionConfig.type as StaffStatus } : s));
        }

        setModalMode(null);
        setSelectedStaff(null);
    };

    const columns: ColumnDef<StaffType>[] = [
        {
            key: "name",
            header: "Staff Member",
            sortable: true,
            className: "w-[25%]",
            render: (s) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-inner">
                        <span className="text-[10px] font-bold text-white">{s.firstName[0]}{s.lastName[0]}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-foreground tracking-tight">{s.firstName} {s.lastName}</span>
                        <span className="text-[10px] text-muted-foreground font-medium">{s.corporateEmail}</span>
                    </div>
                </div>
            )
        },
        {
            key: "role",
            header: "Role",
            sortable: true,
            render: (s) => (
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {s.role}
                </span>
            )
        },
        {
            key: "department",
            header: "Department",
            sortable: true,
            render: (s) => <span className="text-xs font-medium text-foreground/80">{s.department}</span>
        },
        {
            key: "status",
            header: "Status",
            sortable: true,
            render: (s) => (
                <span className={`px-2.5 py-1 text-[10px] rounded-md font-bold uppercase tracking-wider border ${getStatusColor(s.status)}`}>
                    {s.status}
                </span>
            )
        },
        {
            key: "mfa",
            header: "2FA Status",
            sortable: true,
            render: (s) => (
                s.mfa ? (
                    <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">Enabled</span>
                ) : (
                    <span className="text-[10px] font-bold tracking-wider uppercase text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-md">Disabled</span>
                )
            )
        },
        {
            key: "actions",
            header: "Actions",
            render: (s) => (
                <div className="flex items-center justify-end gap-1">
                    <button onClick={() => { setSelectedStaff(s); setActiveTab("overview"); setModalMode("view"); }} className="p-1.5 rounded-lg hover:bg-foreground/5 text-muted-foreground transition-colors" title="Manage Account Profile">
                        <Shield className="w-4 h-4" />
                    </button>
                    <button onClick={() => { setSelectedStaff(s); setTempRole(s.role); setTempDepartment(s.department); setActiveTab("personal"); setModalMode("edit"); }} className="p-1.5 rounded-lg hover:bg-foreground/5 text-muted-foreground transition-colors" title="Edit Full HR Details">
                        <Edit className="w-4 h-4" />
                    </button>
                </div>
            )
        }
    ];

    const roleCols: ColumnDef<typeof mockRoles[0]>[] = [
        { key: "name", header: "Role Name", sortable: true, render: r => <span className="text-sm font-bold text-foreground">{r.name}</span> },
        { key: "users", header: "Users", sortable: true, render: r => <span className="text-xs text-muted-foreground">{r.userCount}</span> },
        {
            key: "action", header: "Action", render: r => (
                <button onClick={() => { setTempRole(r.name); setSelectionMode(null); }} className="px-3 py-1 bg-primary/10 text-primary font-bold text-[10px] uppercase rounded-md hover:bg-primary/20 transition-colors">Select Role</button>
            )
        }
    ];

    const deptCols: ColumnDef<typeof mockDepartments[0]>[] = [
        { key: "name", header: "Department", sortable: true, render: d => <span className="text-sm font-bold text-foreground">{d.name}</span> },
        { key: "head", header: "Head", render: d => <span className="text-xs font-semibold text-foreground/80">{d.head}</span> },
        {
            key: "action", header: "Action", render: d => (
                <button onClick={() => { setTempDepartment(d.name); setSelectionMode(null); }} className="px-3 py-1 bg-primary/10 text-primary font-bold text-[10px] uppercase rounded-md hover:bg-primary/20 transition-colors">Select Dept</button>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Staff & HR Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage comprehensive employee profiles, roles, and administrative data</p>
                </div>
                <button
                    onClick={() => { setTempRole("Support Agent"); setTempDepartment("Support"); setActiveTab("personal"); setModalMode("create"); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <UserPlus className="w-4 h-4" /> Add Staff Profile
                </button>
            </div>

            <DataTable
                data={filteredStaff}
                columns={columns}
                searchable={true}
                searchKey="lastName"
                searchPlaceholder="Search staff by last name..."
                itemsPerPage={8}
                renderFilters={
                    <>
                        <select
                            value={filterDepartment}
                            onChange={(e) => setFilterDepartment(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">Global Roster</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Executive">Executive</option>
                            <option value="Risk & Compliance">Risk & Compliance</option>
                            <option value="Support">Support</option>
                        </select>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="bg-foreground/[0.03] border border-border rounded-lg px-3 py-2 text-xs font-medium text-foreground outline-none cursor-pointer"
                        >
                            <option value="all">All Statuses</option>
                            <option value="active">Active</option>
                            <option value="on-hold">On Hold</option>
                            <option value="terminated">Terminated</option>
                        </select>
                    </>
                }
            />

            {/* Main Orchestrator Overlay */}
            <Modal
                isOpen={modalMode !== null && selectionMode === null}
                onClose={() => setModalMode(null)}
                title={
                    modalMode === "create" ? "Establish Staff Profile" :
                        modalMode === "edit" ? "Modify HR Record" :
                            modalMode === "view" ? "Comprehensive Staff Profile" :
                                modalMode === "action_confirm" ? actionConfig?.title || "Confirm Protocol" :
                                    modalMode === "message" ? "Dispatch Direct Message" :
                                        modalMode === "query" ? "Issue Formal Query" : ""
                }
                size={modalMode === "action_confirm" || modalMode === "message" || modalMode === "query" ? "md" : "lg"}
                footer={
                    <>
                        <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">
                            {modalMode === "view" ? "Close Viewer" : "Cancel"}
                        </button>
                        {modalMode === "create" && <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md">Create & Dispacth Invite</button>}
                        {modalMode === "edit" && <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md">Commit Changes</button>}
                        {modalMode === "action_confirm" && <button onClick={confirmAction} className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all shadow-md ${actionConfig?.color || 'bg-primary'}`}>Execute Command</button>}
                        {(modalMode === "message" || modalMode === "query") && <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md">Transmit</button>}
                    </>
                }
            >
                {/* Tabbed Navigation specifically for Full Profile & Create/Edit modes */}
                {(modalMode === "view" || modalMode === "edit" || modalMode === "create") && (
                    <div className="flex items-center gap-6 border-b border-border/50 mb-6 pb-2 overflow-x-auto">
                        {modalMode === "view" && (
                            <button onClick={() => setActiveTab("overview")} className={`text-sm font-bold tracking-tight pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === "overview" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Overview & Control</button>
                        )}
                        <button onClick={() => setActiveTab("personal")} className={`text-sm font-bold tracking-tight pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === "personal" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Personal Data</button>
                        <button onClick={() => setActiveTab("employment")} className={`text-sm font-bold tracking-tight pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === "employment" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Employment & Binding</button>
                        <button onClick={() => setActiveTab("payroll")} className={`text-sm font-bold tracking-tight pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === "payroll" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Payroll Data</button>
                        <button onClick={() => setActiveTab("assets")} className={`text-sm font-bold tracking-tight pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === "assets" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>Assets & Security</button>
                    </div>
                )}

                {/* Form Contexts corresponding to Tabs */}
                {(modalMode === "create" || modalMode === "edit") && (
                    <div className="space-y-6">
                        {activeTab === "personal" && (
                            <div className="space-y-5 fade-in">
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">First Name</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.firstName : ""} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Middle Name (Optional)</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.middleName : ""} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Last Name</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.lastName : ""} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Corporate Email</label>
                                        <input type="email" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.corporateEmail : ""} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Personal Email</label>
                                        <input type="email" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.personalEmail : ""} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Primary Phone</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.primaryPhone : ""} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Gender</label>
                                        <select className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50">
                                            <option>Male</option><option>Female</option><option>Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Date of Birth</label>
                                        <input type="date" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.dateOfBirth : ""} />
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 mt-4 mb-3">Emergency Contact Link</h4>
                                    <div className="grid grid-cols-3 gap-4">
                                        <input type="text" placeholder="Full Name" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.emergencyName : ""} />
                                        <input type="text" placeholder="Relationship" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.emergencyRelation : ""} />
                                        <input type="text" placeholder="Phone Number" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.emergencyPhone : ""} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "employment" && (
                            <div className="space-y-5 fade-in">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Assigned Department</label>
                                        <button onClick={() => setSelectionMode("department")} className="w-full flex items-center justify-between px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg text-sm text-left hover:bg-foreground/[0.05] transition-colors">
                                            <span className="font-semibold text-foreground">{tempDepartment}</span>
                                            <List className="w-4 h-4 text-muted-foreground" />
                                        </button>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Assigned Role</label>
                                        <button onClick={() => setSelectionMode("role")} className="w-full flex items-center justify-between px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg text-sm text-left hover:bg-foreground/[0.05] transition-colors">
                                            <span className="font-semibold text-primary">{tempRole}</span>
                                            <List className="w-4 h-4 text-primary" />
                                        </button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Employment Type</label>
                                        <select className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50">
                                            <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Intern</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Direct Manager</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.manager : ""} />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Date of Hire</label>
                                        <input type="date" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.dateOfHire : ""} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "payroll" && (
                            <div className="space-y-5 fade-in">
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Base Salary</label>
                                        <input type="number" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.baseSalary : ""} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Currency</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.currency : "USD"} />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Pay Grade</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.payGrade : ""} />
                                    </div>
                                </div>
                                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl flex items-start gap-3 mt-4">
                                    <Landmark className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-bold text-foreground tracking-tight">Direct Deposit Framework</p>
                                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                            Banking metadata is required to sync with the Payroll module for automated cyclical payments.
                                        </p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Bank Name</label>
                                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "edit" ? selectedStaff?.bankName : ""} />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Account Number</label>
                                        <input type="password" placeholder="••••••••••" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "assets" && (
                            <div className="space-y-5 fade-in">
                                <div className="p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                    <h4 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2"><Laptop className="w-4 h-4" /> Physical Assets Issued</h4>
                                    <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 min-h-[100px]" placeholder="e.g. MacBook Pro M3, Executive Access Badge..." defaultValue={modalMode === "edit" ? selectedStaff?.assetsAssigned.join(", ") : ""}></textarea>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* View Structure Components (Read-only mapped panels) */}
                {modalMode === "view" && selectedStaff && (
                    <div className="space-y-6 fade-in">
                        {/* 1. OVERVIEW TAB */}
                        {activeTab === "overview" && (
                            <div>
                                <div className="flex items-start justify-between bg-gradient-to-br from-primary/5 to-transparent p-5 rounded-2xl border border-primary/10 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg">
                                            <span className="text-2xl font-bold">{selectedStaff.firstName[0]}{selectedStaff.lastName[0]}</span>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-foreground tracking-tighter">{selectedStaff.firstName} {selectedStaff.middleName} {selectedStaff.lastName}</h2>
                                            <div className="flex items-center gap-2 mt-1.5">
                                                <span className={`px-2 py-0.5 text-[10px] rounded-md font-bold uppercase tracking-wider border ${getStatusColor(selectedStaff.status)}`}>{selectedStaff.status}</span>
                                                <span className="text-sm font-medium text-muted-foreground">{selectedStaff.corporateEmail}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2"><Shield className="w-4 h-4" /> Administration Commands</h3>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                                    <button onClick={() => setModalMode("message")} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-foreground/[0.02] border border-border hover:bg-primary/5 hover:border-primary/30 transition-all text-foreground hover:text-primary">
                                        <MessageSquare className="w-4 h-4" />
                                        <span className="text-[10px] font-bold uppercase">Message</span>
                                    </button>
                                    <button onClick={() => setModalMode("query")} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-foreground/[0.02] border border-border hover:bg-amber-500/10 hover:border-amber-500/30 transition-all text-foreground hover:text-amber-500">
                                        <AlertTriangle className="w-4 h-4" />
                                        <span className="text-[10px] font-bold uppercase">Query</span>
                                    </button>
                                    <button onClick={() => handleAction(selectedStaff, "suspended", "Suspend Staff Member", "Forcibly eject the active session and paralyze login capabilities until manually unsuspended.", "bg-rose-500")} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-foreground/[0.02] border border-border hover:bg-amber-500/10 hover:border-amber-500/30 transition-all text-foreground hover:text-amber-500">
                                        <Power className="w-4 h-4" />
                                        <span className="text-[10px] font-bold uppercase">Suspend</span>
                                    </button>
                                    <button onClick={() => handleAction(selectedStaff, "end_contract", "Terminate Contract", "Permanently finalize the employment state. Irreversible.", "bg-rose-600")} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-foreground/[0.02] border border-border hover:bg-rose-500/10 hover:border-rose-500/30 transition-all text-foreground hover:text-rose-500">
                                        <Ban className="w-4 h-4" />
                                        <span className="text-[10px] font-bold uppercase">Terminate</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* 2. PERSONAL TAB */}
                        {activeTab === "personal" && (
                            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Full Legal Name</p>
                                    <p className="text-sm font-semibold text-foreground">{selectedStaff.firstName} {selectedStaff.middleName} {selectedStaff.lastName}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Date of Birth & Gender</p>
                                    <p className="text-sm font-semibold text-foreground">{formatDate(selectedStaff.dateOfBirth)} — {selectedStaff.gender}</p>
                                </div>
                                <div className="col-span-2 border-t border-border pt-4">
                                    <p className="text-sm font-bold text-foreground mb-3 flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> Contact Framework</p>
                                    <div className="grid grid-cols-2 gap-4 bg-foreground/[0.02] p-4 rounded-xl border border-border">
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Primary Email</p>
                                            <p className="text-sm font-semibold text-foreground">{selectedStaff.corporateEmail}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Mobile Network</p>
                                            <p className="text-sm font-semibold text-foreground">{selectedStaff.primaryPhone}</p>
                                        </div>
                                        <div className="col-span-2 mt-2">
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Residential Vector</p>
                                            <p className="text-sm font-semibold text-foreground">{selectedStaff.residentialAddress}, {selectedStaff.city}, {selectedStaff.country}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 3. EMPLOYMENT TAB */}
                        {activeTab === "employment" && (
                            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                                <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                                    <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Assigned Role</p>
                                    <p className="text-lg font-bold text-foreground">{selectedStaff.role}</p>
                                </div>
                                <div className="p-4 bg-foreground/[0.02] rounded-xl border border-border">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Department</p>
                                    <p className="text-lg font-bold text-foreground flex items-center gap-2">{selectedStaff.department}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Employment Context</p>
                                    <p className="text-sm font-semibold text-foreground">{selectedStaff.employmentType}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Supervisor Node</p>
                                    <p className="text-sm font-semibold text-foreground">{selectedStaff.manager}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Hire Date</p>
                                    <p className="text-sm font-semibold text-foreground">{formatDate(selectedStaff.dateOfHire)}</p>
                                </div>
                            </div>
                        )}

                        {/* 4. PAYROLL TAB */}
                        {activeTab === "payroll" && (
                            <div className="space-y-6">
                                <div className="p-6 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Base Salary Output</p>
                                        <p className="text-3xl font-bold text-foreground tracking-tight">{formatCurrency(selectedStaff.baseSalary, selectedStaff.currency)} <span className="text-sm text-primary font-bold">/ yr</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Pay Grade Level</p>
                                        <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20">{selectedStaff.payGrade}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-6 p-5 border border-border rounded-xl bg-foreground/[0.01]">
                                    <div>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Deposit Institution</p>
                                        <p className="text-sm font-bold text-foreground">{selectedStaff.bankName}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Masked Account Number</p>
                                        <p className="text-sm font-bold text-foreground">•••• •••• {selectedStaff.accountNumber.slice(-4)}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 5. ASSETS TAB */}
                        {activeTab === "assets" && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-foreground/[0.02] border border-border rounded-xl">
                                    <div>
                                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Authentication Protocol</span>
                                        <p className={`text-sm font-bold mt-1 ${selectedStaff.mfa ? "text-emerald-500" : "text-amber-500"}`}>{selectedStaff.mfa ? "Strict MFA (Hardware Key Protocol)" : "Basic Password (Vulnerable)"}</p>
                                    </div>
                                    <Key className={`w-8 h-8 opacity-20 ${selectedStaff.mfa ? "text-emerald-500" : "text-amber-500"}`} />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2"><Laptop className="w-4 h-4" /> Logged Hardware & Gear</h4>
                                    <div className="flex flex-col gap-2">
                                        {selectedStaff.assetsAssigned.map((asset, idx) => (
                                            <div key={idx} className="p-3 bg-foreground/[0.02] border border-border rounded-lg text-sm font-semibold text-foreground flex items-center justify-between">
                                                {asset} <span className="text-[10px] uppercase text-muted-foreground border border-border px-2 py-0.5 rounded-md">Assigned</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Confirm Action Context */}
                {modalMode === "action_confirm" && actionConfig && (
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-foreground/[0.02] border border-border">
                        <AlertTriangle className={`w-6 h-6 shrink-0 ${actionConfig.type === 'delete' || actionConfig.type === 'end_contract' || actionConfig.type === 'suspended' ? 'text-rose-500' : 'text-amber-500'}`} />
                        <div>
                            <p className="text-base font-bold text-foreground mb-1">Confirm Protocol</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{actionConfig.desc}</p>
                            <p className="text-xs font-bold text-foreground mt-3 uppercase tracking-wider">Target Node: <span className="text-primary">{selectedStaff?.firstName} {selectedStaff?.lastName}</span></p>
                        </div>
                    </div>
                )}

                {/* Message / Query Context */}
                {(modalMode === "message" || modalMode === "query") && (
                    <div className="space-y-4">
                        <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                            <p className="text-sm font-bold text-foreground tracking-tight">Destination: <span className="text-primary">{selectedStaff?.firstName} {selectedStaff?.lastName}</span></p>
                            <p className="text-xs text-muted-foreground mt-0.5">Dispatched securely via internal system & {selectedStaff?.corporateEmail}</p>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Communication Vector</label>
                            <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50" defaultValue={modalMode === "query" ? "Formal Query: Mandatory Interaction Required" : ""} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Direct Access Load (Body)</label>
                            <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 min-h-[120px]" placeholder="Establish communication parameters..."></textarea>
                        </div>
                    </div>
                )}
            </Modal>

            {/* Inner Selection Modals for Role and Department via DataTable Integration */}
            <Modal
                isOpen={selectionMode !== null}
                onClose={() => setSelectionMode(null)}
                title={selectionMode === "role" ? "Assign Operational Role" : "Assign Structural Department"}
                size="lg"
                footer={<button onClick={() => setSelectionMode(null)} className="px-4 py-2 text-sm font-medium border border-border rounded-lg text-foreground hover:bg-foreground/[0.05]">Cancel Bind Operation</button>}
            >
                <div>
                    {selectionMode === "role" && (
                        <DataTable data={mockRoles} columns={roleCols} searchable={true} searchKey="name" searchPlaceholder="Index by architectural clearance..." itemsPerPage={5} />
                    )}
                    {selectionMode === "department" && (
                        <DataTable data={mockDepartments} columns={deptCols} searchable={true} searchKey="name" searchPlaceholder="Scan operational quadrants..." itemsPerPage={5} />
                    )}
                </div>
            </Modal>
        </div>
    );
}
