"use client";

import { useState, useMemo } from "react";
import { Server, Plus, Search, Edit, Eye, Trash2, Key, Shield, Network } from "lucide-react";
import { mockRoles, mockPermissions, mockGroups } from "@/data/mock-data";
import { Modal } from "@/components/ui/modal";
import { DataTable, ColumnDef } from "@/components/ui/data-table";

type Endpoint = {
    id: string;
    name: string;
    path: string;
    verb: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" | "ALL";
    description: string;
    permissions: string[];
};

const initialEndpoints: Endpoint[] = [
    { id: "EP-001", name: "Create Transaction", path: "/api/v1/transactions", verb: "POST", description: "Initiates a new financial transaction", permissions: ["transactions:create"] },
    { id: "EP-002", name: "List Transactions", path: "/api/v1/transactions", verb: "GET", description: "Retrieves a paginated list of transactions", permissions: ["transactions:read"] },
    { id: "EP-003", name: "Approve Loan", path: "/api/v1/loans/:id/approve", verb: "POST", description: "Approves a pending loan application", permissions: ["loans:approve"] },
    { id: "EP-004", name: "Update Customer Profile", path: "/api/v1/customers/:id", verb: "PUT", description: "Updates properties on a customer's standard profile", permissions: ["customers:update"] },
    { id: "EP-005", name: "Delete User Account", path: "/api/v1/users/:id", verb: "DELETE", description: "Permanently purges a system user", permissions: ["staff:manage"] },
    { id: "EP-006", name: "Fetch Fraud Alerts", path: "/api/v1/fraud/alerts", verb: "GET", description: "Polls recent AI flagged fraud incidents", permissions: ["fraud:read"] },
    { id: "EP-007", name: "System Configuration", path: "/api/v1/config/system", verb: "PATCH", description: "Modifies global environment or operational variables", permissions: ["compliance:manage"] },
    { id: "EP-008", name: "Wildcard Resource Read", path: "/api/v1/resources/*", verb: "GET", description: "Generic catch-all for reading structural resources", permissions: ["transactions:read", "customers:read"] },
];

const getVerbColor = (verb: string) => {
    switch (verb) {
        case "GET": return "bg-blue-500/10 text-blue-500 border-blue-500/20";
        case "POST": return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
        case "PUT": return "bg-amber-500/10 text-amber-500 border-amber-500/20";
        case "PATCH": return "bg-violet-500/10 text-violet-500 border-violet-500/20";
        case "DELETE": return "bg-rose-500/10 text-rose-500 border-rose-500/20";
        default: return "bg-foreground/[0.05] text-foreground border-border";
    }
};

export default function ResourcesPage() {
    const [endpoints, setEndpoints] = useState<Endpoint[]>(initialEndpoints);
    const [searchTerm, setSearchTerm] = useState("");

    // Modal states
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "assign_roles" | "assign_permissions" | "assign_groups" | null>(null);

    // Deep local binding states
    const [endpointRoles, setEndpointRoles] = useState<Record<string, string[]>>({});
    const [endpointPermissions, setEndpointPermissions] = useState<Record<string, string[]>>({});
    const [endpointGroups, setEndpointGroups] = useState<Record<string, string[]>>({});

    const filteredEndpoints = useMemo(() => {
        if (!searchTerm) return endpoints;
        return endpoints.filter(ep =>
            ep.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ep.path.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [endpoints, searchTerm]);

    const handleView = (ep: Endpoint) => { setSelectedEndpoint(ep); setModalMode("view"); };
    const handleEdit = (ep: Endpoint) => { setSelectedEndpoint(ep); setModalMode("edit"); };
    const handleAssignRoles = (ep: Endpoint) => { setSelectedEndpoint(ep); setModalMode("assign_roles"); };
    const handleAssignPermissions = (ep: Endpoint) => { setSelectedEndpoint(ep); setModalMode("assign_permissions"); };
    const handleAssignGroups = (ep: Endpoint) => { setSelectedEndpoint(ep); setModalMode("assign_groups"); };

    const handleDelete = (epId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm("Are you sure you want to permanently delete this endpoint binding?")) {
            setEndpoints(endpoints.filter(r => r.id !== epId));
        }
    };

    const toggleRoleBinding = (epId: string, roleId: string) => {
        setEndpointRoles(prev => {
            const current = prev[epId] || [];
            if (current.includes(roleId)) return { ...prev, [epId]: current.filter(id => id !== roleId) };
            return { ...prev, [epId]: [...current, roleId] };
        });
    };

    const togglePermissionBinding = (epId: string, permId: string) => {
        setEndpointPermissions(prev => {
            const current = (prev[epId] || []).length > 0 ? prev[epId] : endpoints.find(e => e.id === epId)?.permissions || [];
            if (current.includes(permId)) return { ...prev, [epId]: current.filter(id => id !== permId) };
            return { ...prev, [epId]: [...current, permId] };
        });
    };

    const toggleGroupBinding = (epId: string, groupId: string) => {
        setEndpointGroups(prev => {
            const current = prev[epId] || [];
            if (current.includes(groupId)) return { ...prev, [epId]: current.filter(id => id !== groupId) };
            return { ...prev, [epId]: [...current, groupId] };
        });
    };

    // Binding DataTable Columns
    const roleColumns: ColumnDef<typeof mockRoles[0]>[] = [
        {
            key: "name", header: "Role Config", sortable: true, render: (r) => (
                <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-bold text-foreground">{r.name}</span>
                </div>
            )
        },
        { key: "users", header: "Staff Setup", render: (r) => <span className="text-[10px] font-semibold text-muted-foreground">{r.userCount} Users</span> },
        {
            key: "action", header: "Route Access", render: (r) => {
                const isBound = selectedEndpoint ? (endpointRoles[selectedEndpoint.id] || []).includes(r.id) : false;
                return (
                    <button onClick={() => selectedEndpoint && toggleRoleBinding(selectedEndpoint.id, r.id)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20"}`}>
                        {isBound ? "Revoke Access" : "Grant Role"}
                    </button>
                )
            }
        }
    ];

    const permissionColumns: ColumnDef<typeof mockPermissions[0]>[] = [
        {
            key: "name", header: "Policy Requirement", sortable: true, render: (p) => (
                <div className="flex items-center gap-2">
                    <Key className="w-3.5 h-3.5 text-violet-400" />
                    <code className="text-[10px] font-bold text-violet-500 bg-violet-500/10 px-1.5 py-0.5 rounded">{p.name}</code>
                </div>
            )
        },
        { key: "resource", header: "System Bound", render: (p) => <span className="text-[10px] font-semibold text-foreground/80">{p.resource}</span> },
        {
            key: "action", header: "Constraint", render: (p) => {
                const isBound = selectedEndpoint ? ((endpointPermissions[selectedEndpoint.id] || []).length > 0 ? endpointPermissions[selectedEndpoint.id] : selectedEndpoint.permissions).includes(p.name) : false;
                return (
                    <button onClick={() => selectedEndpoint && togglePermissionBinding(selectedEndpoint.id, p.name)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-violet-500/10 text-violet-500 border-violet-500/20 hover:bg-violet-500/20"}`}>
                        {isBound ? "Lift Policy" : "Require Policy"}
                    </button>
                )
            }
        }
    ];

    const groupColumns: ColumnDef<typeof mockGroups[0]>[] = [
        {
            key: "name", header: "Team Designation", sortable: true, render: (g) => (
                <div className="flex items-center gap-2">
                    <Network className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-xs font-bold text-foreground">{g.name}</span>
                </div>
            )
        },
        { key: "users", header: "Capacity", render: (g) => <span className="text-[10px] font-semibold text-muted-foreground">{g.users.length} Linked Members</span> },
        {
            key: "action", header: "Global Access", render: (g) => {
                const isBound = selectedEndpoint ? (endpointGroups[selectedEndpoint.id] || []).includes(g.id) : false;
                return (
                    <button onClick={() => selectedEndpoint && toggleGroupBinding(selectedEndpoint.id, g.id)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-cyan-500/10 text-cyan-500 border-cyan-500/20 hover:bg-cyan-500/20"}`}>
                        {isBound ? "Isolate Team" : "Attach Team"}
                    </button>
                )
            }
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">API Endpoints</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage system endpoints and assign access to Roles, Teams, and Permissions.</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Create Endpoint
                </button>
            </div>

            {/* Toolbar */}
            <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-foreground/[0.02] border border-border w-80 shadow-sm transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50">
                    <Search className="w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search system routes or descriptions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-transparent border-none outline-none text-sm text-foreground w-full placeholder-muted-foreground"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredEndpoints.map((ep) => {
                    const activePermissions = (endpointPermissions[ep.id] || []).length > 0 ? endpointPermissions[ep.id] : ep.permissions;

                    return (
                        <div
                            key={ep.id}
                            onClick={() => handleView(ep)}
                            className="glass rounded-xl p-5 border border-border hover:border-primary/30 transition-all cursor-pointer group shadow-sm hover:shadow-md flex flex-col h-full"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`px-2 py-1 rounded-md text-[9px] font-bold tracking-widest border ${getVerbColor(ep.verb)} flex-shrink-0`}>
                                    {ep.verb}
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={(e) => { e.stopPropagation(); handleAssignRoles(ep); }} className="p-1.5 rounded-lg hover:bg-amber-500/10 text-amber-500 transition-colors" title="Bind Roles">
                                        <Shield className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleAssignGroups(ep); }} className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-cyan-500 transition-colors" title="Bind Groups">
                                        <Network className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleAssignPermissions(ep); }} className="p-1.5 rounded-lg hover:bg-violet-500/10 text-violet-500 transition-colors" title="Bind Policies">
                                        <Key className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); handleEdit(ep); }} className="p-1.5 rounded-lg hover:bg-foreground/5 text-muted-foreground transition-colors ml-1">
                                        <Edit className="w-3 h-3" />
                                    </button>
                                    <button onClick={(e) => handleDelete(ep.id, e)} className="p-1.5 rounded-lg hover:bg-rose-500/10 text-rose-500 transition-colors">
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1">
                                <h4 className="text-[13px] font-bold text-foreground tracking-tight line-clamp-1">{ep.name}</h4>
                                <code className="text-[9px] font-bold tracking-wider text-muted-foreground bg-foreground/[0.03] border border-border px-1.5 py-0.5 mt-2 rounded block w-fit truncate max-w-full">
                                    {ep.path}
                                </code>
                                <p className="text-[11px] text-muted-foreground mt-3 line-clamp-2 leading-relaxed">{ep.description}</p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-1.5">
                                {activePermissions.length > 0 ? activePermissions.slice(0, 3).map(perm => (
                                    <span key={perm} className="text-[8px] font-bold tracking-wider text-violet-500 bg-violet-500/10 border border-violet-500/20 px-1.5 py-0.5 rounded">
                                        {perm}
                                    </span>
                                )) : (
                                    <span className="text-[8px] font-bold tracking-wider text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                                        OPEN ACCESS
                                    </span>
                                )}
                                {activePermissions.length > 3 && (
                                    <span className="text-[8px] font-semibold tracking-wider text-muted-foreground">+{activePermissions.length - 3}</span>
                                )}
                            </div>
                        </div>
                    );
                })}

                {filteredEndpoints.length === 0 && (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-center glass rounded-xl border border-dashed border-border mt-4">
                        <Server className="w-12 h-12 text-muted-foreground/30 mb-4" />
                        <h3 className="text-lg font-bold text-foreground mb-1">No endpoints registered</h3>
                        <p className="text-sm text-muted-foreground">Adjust search parameters or establish a new route context.</p>
                    </div>
                )}
            </div>

            {/* Create Endpoint Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Endpoint"
                description="Add a new API endpoint to the system."
                footer={
                    <>
                        <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                        <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Create Endpoint</button>
                    </>
                }
            >
                <div className="space-y-5">
                    <div className="grid grid-cols-[1fr_2fr] gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Method</label>
                            <select className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm font-bold text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm">
                                <option value="GET">GET</option>
                                <option value="POST">POST</option>
                                <option value="PUT">PUT</option>
                                <option value="PATCH">PATCH</option>
                                <option value="DELETE">DELETE</option>
                                <option value="ALL">ALL</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Endpoint Path</label>
                            <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm font-mono" placeholder="e.g. /api/v1/auth/login" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Name</label>
                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm" placeholder="e.g. User Login" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                        <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm min-h-[80px]" placeholder="Briefly describe what this endpoint does..." />
                    </div>
                </div>
            </Modal>

            {/* View/Edit/Bind Modal Layer */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => { setSelectedEndpoint(null); setModalMode(null); }}
                title={
                    modalMode === "edit" ? "Edit Endpoint" :
                        modalMode === "assign_roles" ? "Assign Roles" :
                            modalMode === "assign_permissions" ? "Assign Permissions" :
                                modalMode === "assign_groups" ? "Assign Teams" :
                                    "Endpoint Details"
                }
                size={modalMode?.startsWith("assign") ? "lg" : "md"}
                description={selectedEndpoint?.name}
                footer={
                    modalMode === "edit" ? (
                        <>
                            <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Save Changes</button>
                        </>
                    ) : modalMode?.startsWith("assign") ? (
                        <>
                            <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg flex items-center gap-2">Save Bindings</button>
                        </>
                    ) : (
                        <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Close Dashboard</button>
                    )
                }
            >
                {/* Roles Assignment */}
                {selectedEndpoint && modalMode === "assign_roles" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-amber-500 mb-1 flex items-center gap-2"><Shield className="w-4 h-4" /> Assign Roles</p>
                            <p className="text-xs text-muted-foreground">Select the roles that are allowed to access the `{selectedEndpoint.verb} {selectedEndpoint.path}` endpoint.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-foreground/[0.01]">
                            <DataTable data={mockRoles} columns={roleColumns} searchable={true} searchKey="name" searchPlaceholder="Search roles..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* Permissions Assignment */}
                {selectedEndpoint && modalMode === "assign_permissions" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-violet-500/5 border border-violet-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-violet-500 mb-1 flex items-center gap-2"><Key className="w-4 h-4" /> Assign Permissions</p>
                            <p className="text-xs text-muted-foreground">Select the permissions required to access the `{selectedEndpoint.path}` endpoint.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-foreground/[0.01]">
                            <DataTable data={mockPermissions} columns={permissionColumns} searchable={true} searchKey="name" searchPlaceholder="Search permissions..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* Groups Assignment */}
                {selectedEndpoint && modalMode === "assign_groups" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-cyan-500 mb-1 flex items-center gap-2"><Network className="w-4 h-4" /> Assign Teams</p>
                            <p className="text-xs text-muted-foreground">Select the teams that are allowed to access this endpoint.</p>
                        </div>
                        <div className="rounded-xl border border-border bg-foreground/[0.01]">
                            <DataTable data={mockGroups} columns={groupColumns} searchable={true} searchKey="name" searchPlaceholder="Search teams..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* View / Edit Payload */}
                {selectedEndpoint && (modalMode === "view" || modalMode === "edit") && (
                    <div className="space-y-5">
                        <div className="grid grid-cols-[1fr_2fr] gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">HTTP Method</label>
                                <div className="px-3 py-2.5 bg-foreground/[0.02] border border-dashed border-border rounded-lg flex items-center gap-2">
                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${getVerbColor(selectedEndpoint.verb)}`}>{selectedEndpoint.verb}</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Endpoint Path</label>
                                <input type="text" defaultValue={selectedEndpoint.path} disabled={modalMode === "view"} className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm font-mono text-foreground focus:border-primary/50 disabled:opacity-60 disabled:bg-foreground/[0.05]" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Name</label>
                            <input type="text" defaultValue={selectedEndpoint.name} disabled={modalMode === "view"} className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 transition-all shadow-sm disabled:opacity-60 disabled:bg-foreground/[0.05]" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                            <textarea defaultValue={selectedEndpoint.description} disabled={modalMode === "view"} className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 transition-all shadow-sm min-h-[80px] disabled:opacity-60 disabled:bg-foreground/[0.05]" />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
