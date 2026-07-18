"use client";

import { useState, useMemo } from "react";
import { Users, Plus, Edit, Eye, Shield, Trash2, Search, Link, Server } from "lucide-react";
import { mockRoles } from "@/data/mock-data";
import { Modal } from "@/components/ui/modal";
import { DataTable, ColumnDef } from "@/components/ui/data-table";

type Group = {
    id: string;
    name: string;
    description: string;
    roles: string[];
};

type Endpoint = {
    id: string;
    name: string;
    path: string;
    verb: string;
    description: string;
};

// Mock Endpoints for binding DataTables
const mockEndpoints: Endpoint[] = [
    { id: "EP-001", name: "Create Transaction", path: "/api/v1/transactions", verb: "POST", description: "Initiates a new financial transaction" },
    { id: "EP-002", name: "List Transactions", path: "/api/v1/transactions", verb: "GET", description: "Retrieves a paginated list of transactions" },
    { id: "EP-003", name: "Approve Loan", path: "/api/v1/loans/:id/approve", verb: "POST", description: "Approves a pending loan application" },
    { id: "EP-004", name: "Update Customer Profile", path: "/api/v1/customers/:id", verb: "PUT", description: "Updates properties on a customer's standard profile" },
    { id: "EP-005", name: "Delete User Account", path: "/api/v1/users/:id", verb: "DELETE", description: "Permanently purges a system user" },
];

const initialGroups: Group[] = [
    { id: "GRP-001", name: "Engineering / Tech Team", description: "Internal development team", roles: ["Super Admin", "Backend Developer"] },
    { id: "GRP-002", name: "Risk & Compliance", description: "Roles for risk management and regulatory compliance", roles: ["Compliance Officer", "Risk Analyst"] },
    { id: "GRP-003", name: "Customer Support", description: "All customer-facing support roles", roles: ["Support Agent", "Senior Support Agent"] },
    { id: "GRP-004", name: "Executive Suite", description: "C-Level administration and platform management", roles: ["Super Admin", "Financial Controller"] },
];

export default function RoleGroupsPage() {
    const [groups, setGroups] = useState<Group[]>(initialGroups);
    const [searchTerm, setSearchTerm] = useState("");

    // Modal states
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "assign_roles" | "assign_endpoints" | null>(null);

    // Deep local binding states for UI Demo
    const [groupRoles, setGroupRoles] = useState<Record<string, string[]>>({});
    const [groupEndpoints, setGroupEndpoints] = useState<Record<string, string[]>>({});

    const filteredGroups = useMemo(() => {
        if (!searchTerm) return groups;
        return groups.filter(g =>
            g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            g.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [groups, searchTerm]);

    const handleView = (group: Group) => { setSelectedGroup(group); setModalMode("view"); };
    const handleEdit = (group: Group) => { setSelectedGroup(group); setModalMode("edit"); };
    const handleAssignRoles = (group: Group) => { setSelectedGroup(group); setModalMode("assign_roles"); };
    const handleAssignEndpoints = (group: Group) => { setSelectedGroup(group); setModalMode("assign_endpoints"); };

    const handleDelete = (groupId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm("Are you sure you want to permanently delete this operational group?")) {
            setGroups(groups.filter(g => g.id !== groupId));
        }
    };

    const toggleRoleBinding = (groupId: string, roleName: string) => {
        setGroupRoles(prev => {
            const current = (prev[groupId] || []).length > 0 ? prev[groupId] : groups.find(g => g.id === groupId)?.roles || [];
            if (current.includes(roleName)) return { ...prev, [groupId]: current.filter(r => r !== roleName) };
            return { ...prev, [groupId]: [...current, roleName] };
        });
    };

    const toggleEndpointBinding = (groupId: string, endpointId: string) => {
        setGroupEndpoints(prev => {
            const current = prev[groupId] || [];
            if (current.includes(endpointId)) return { ...prev, [groupId]: current.filter(e => e !== endpointId) };
            return { ...prev, [groupId]: [...current, endpointId] };
        });
    };

    // DataTables Config
    const roleColumns: ColumnDef<typeof mockRoles[0]>[] = [
        {
            key: "name", header: "Role Configuration", sortable: true, render: (r) => (
                <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-xs font-bold text-foreground">{r.name}</span>
                </div>
            )
        },
        { key: "users", header: "Bound User Capacity", render: (r) => <span className="text-[10px] font-semibold text-muted-foreground">{r.userCount} Active Assignments</span> },
        {
            key: "action", header: "Role Assignment", render: (r) => {
                const isBound = selectedGroup ? ((groupRoles[selectedGroup.id] || []).length > 0 ? groupRoles[selectedGroup.id] : selectedGroup.roles).includes(r.name) : false;
                return (
                    <button onClick={() => selectedGroup && toggleRoleBinding(selectedGroup.id, r.name)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20"}`}>
                        {isBound ? "Remove Role" : "Assign Role"}
                    </button>
                )
            }
        }
    ];

    const endpointColumns: ColumnDef<Endpoint>[] = [
        {
            key: "verb", header: "Method", sortable: true, render: (ep) => {
                let color = "bg-primary/10 text-primary border-primary/20";
                if (ep.verb === "POST") color = "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
                if (ep.verb === "DELETE") color = "bg-rose-500/10 text-rose-500 border-rose-500/20";
                if (ep.verb === "PUT") color = "bg-amber-500/10 text-amber-500 border-amber-500/20";

                return <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${color}`}>{ep.verb}</span>;
            }
        },
        { key: "path", header: "Internal Route", sortable: true, render: (ep) => <code className="text-[10px] font-bold text-muted-foreground">{ep.path}</code> },
        {
            key: "action", header: "Endpoint Access", render: (ep) => {
                const isBound = selectedGroup ? (groupEndpoints[selectedGroup.id] || []).includes(ep.id) : false;
                return (
                    <button onClick={() => selectedGroup && toggleEndpointBinding(selectedGroup.id, ep.id)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-cyan-500/10 text-cyan-500 border-cyan-500/20 hover:bg-cyan-500/20"}`}>
                        {isBound ? "Revoke Access" : "Grant Access"}
                    </button>
                )
            }
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Teams</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage teams and assign access to Roles and Endpoints.</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Create Team Group
                </button>
            </div>

            {/* Toolbar */}
            <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-foreground/[0.02] border border-border w-80 shadow-sm transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search operational teams by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent border-none outline-none text-sm text-foreground w-full placeholder-muted-foreground"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGroups.map((group) => {
                    const activeRoles = (groupRoles[group.id] || []).length > 0 ? groupRoles[group.id] : group.roles;

                    return (
                        <div
                            key={group.id}
                            onClick={() => handleView(group)}
                            className="glass rounded-xl p-5 border border-border hover:border-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md flex flex-col h-full"
                        >
                            <div className="flex items-start justify-between mb-4 flex-shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-inner">
                                        <Users className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-base font-bold text-foreground tracking-tight truncate">{group.name}</h4>
                                        <p className="text-xs font-semibold text-primary mt-0.5">{group.id}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{group.description}</p>
                                <div className="mb-4">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Assigned Roles</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {activeRoles.length > 0 ? activeRoles.map((role) => (
                                            <span key={role} className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] font-bold">
                                                <Shield className="w-3 h-3" />
                                                {role}
                                            </span>
                                        )) : <span className="text-xs text-muted-foreground italic">No inherited roles</span>}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-border mt-auto flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1 px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-500">
                                        <Server className="w-3 h-3" />
                                        <span className="text-[10px] font-bold tracking-wider">{(groupEndpoints[group.id] || []).length} ROUTES</span>
                                    </div>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={(e) => { e.stopPropagation(); handleAssignRoles(group); }} className="p-1.5 rounded-lg hover:bg-amber-500/10 text-amber-500 transition-colors" title="Bind Roles Base">
                                        <Shield className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleAssignEndpoints(group); }} className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-cyan-500 transition-colors" title="Assign Endpoints">
                                        <Link className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleEdit(group); }} className="p-1.5 rounded-lg hover:bg-foreground/5 text-muted-foreground transition-colors ml-1" title="Edit Properties">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button onClick={(e) => handleDelete(group.id, e)} className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-500 transition-colors" title="Purge Team">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {filteredGroups.length === 0 && (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-center glass rounded-xl border border-dashed border-border mt-4">
                        <Users className="w-12 h-12 text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-bold text-foreground mb-1">No operational teams found</h3>
                        <p className="text-sm text-muted-foreground">Adjust your search parameters or construct a new team.</p>
                    </div>
                )}
            </div>

            {/* Create Group Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Team"
                description="Create a new team and assign roles and endpoints."
                footer={
                    <>
                        <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                        <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Create Team</button>
                    </>
                }
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Team Name</label>
                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm" placeholder="e.g. Identity Management Operations" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                        <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm min-h-[80px]" placeholder="Briefly describe what this team does..." />
                    </div>
                </div>
            </Modal>

            {/* View/Edit/Assign Modals */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => { setSelectedGroup(null); setModalMode(null); }}
                title={
                    modalMode === "edit" ? "Edit Team Properties" :
                        modalMode === "assign_roles" ? "Assign Roles" :
                            modalMode === "assign_endpoints" ? "Assign Endpoints" :
                                "Team Details"
                }
                size={modalMode?.startsWith("assign") ? "lg" : "md"}
                description={selectedGroup?.name}
                footer={
                    modalMode === "edit" ? (
                        <>
                            <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Save Changes</button>
                        </>
                    ) : modalMode?.startsWith("assign") ? (
                        <>
                            <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg flex items-center gap-2"><Link className="w-4 h-4" /> Save Bindings</button>
                        </>
                    ) : (
                        <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Close Details</button>
                    )
                }
            >
                {/* Roles Bindings via DataTable */}
                {selectedGroup && modalMode === "assign_roles" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-amber-500 mb-1 flex items-center gap-2"><Shield className="w-4 h-4" /> Assign Roles</p>
                            <p className="text-xs text-muted-foreground">Select the roles that you want to assign to '{selectedGroup.name}'.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-foreground/[0.01]">
                            <DataTable data={mockRoles} columns={roleColumns} searchable={true} searchKey="name" searchPlaceholder="Search configurations..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* API Endpoints Assignment via DataTable */}
                {selectedGroup && modalMode === "assign_endpoints" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-cyan-500 mb-1 flex items-center gap-2"><Server className="w-4 h-4" /> Assign Endpoints</p>
                            <p className="text-xs text-muted-foreground">Select the endpoints that members of '{selectedGroup.name}' can access.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-foreground/[0.01]">
                            <DataTable data={mockEndpoints} columns={endpointColumns} searchable={true} searchKey="path" searchPlaceholder="Lock downstream routes..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* View/Edit Base Variables */}
                {selectedGroup && (modalMode === "view" || modalMode === "edit") && (
                    <div className="space-y-5">
                        <div className="grid grid-cols-[1fr_2fr] gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">ID</label>
                                <div className="px-3 py-2.5 bg-foreground/[0.02] border border-dashed border-border rounded-lg flex items-center justify-between gap-2">
                                    <code className="text-sm font-bold text-muted-foreground truncate">{selectedGroup.id}</code>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Team Name</label>
                                <input
                                    type="text"
                                    defaultValue={selectedGroup.name}
                                    disabled={modalMode === "view"}
                                    className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground transition-all shadow-sm focus:border-primary/50 disabled:opacity-60 disabled:bg-foreground/[0.05]"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                            <textarea
                                defaultValue={selectedGroup.description}
                                disabled={modalMode === "view"}
                                className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground transition-all shadow-sm min-h-[80px] focus:border-primary/50 disabled:opacity-60 disabled:bg-foreground/[0.05]"
                            />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
