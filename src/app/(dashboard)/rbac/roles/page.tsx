"use client";

import { useState } from "react";
import { mockRoles, mockEmployees, mockPermissions, mockGroups } from "@/data/mock-data";
import { Shield, Plus, Copy, Eye, Edit, Trash2, Users, UserPlus, Key, Network } from "lucide-react";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type RoleType = typeof mockRoles[0];

export default function RolesPage() {
    const [roles, setRoles] = useState<RoleType[]>(mockRoles);

    // Modal States
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "assign_users" | "assign_permissions" | "assign_groups" | null>(null);

    // Local binding states (mocking backend relationships for UI)
    const [roleUsers, setRoleUsers] = useState<Record<string, string[]>>({});
    const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>({});
    const [roleGroups, setRoleGroups] = useState<Record<string, string[]>>({});

    const handleView = (role: RoleType) => {
        setSelectedRole(role);
        setModalMode("view");
    };

    const handleEdit = (role: RoleType) => {
        setSelectedRole(role);
        setModalMode("edit");
    };

    const handleAssignUsers = (role: RoleType) => {
        setSelectedRole(role);
        setModalMode("assign_users");
    };

    const handleAssignPermissions = (role: RoleType) => {
        setSelectedRole(role);
        setModalMode("assign_permissions");
    };

    const handleAssignGroups = (role: RoleType) => {
        setSelectedRole(role);
        setModalMode("assign_groups");
    };

    const handleDelete = (roleId: string) => {
        if (confirm("Are you sure you want to delete this role?")) {
            setRoles(roles.filter(r => r.id !== roleId));
        }
    };

    const toggleUserBinding = (roleId: string, userEmail: string) => {
        setRoleUsers(prev => {
            const current = prev[roleId] || [];
            if (current.includes(userEmail)) return { ...prev, [roleId]: current.filter(e => e !== userEmail) };
            return { ...prev, [roleId]: [...current, userEmail] };
        });
    };

    const togglePermissionBinding = (roleId: string, permId: string) => {
        setRolePermissions(prev => {
            const current = (prev[roleId] || []).length > 0 ? prev[roleId] : roles.find(r => r.id === roleId)?.permissions || [];
            if (current.includes(permId)) return { ...prev, [roleId]: current.filter(p => p !== permId) };
            return { ...prev, [roleId]: [...current, permId] };
        });
    };

    const toggleGroupBinding = (roleId: string, groupId: string) => {
        setRoleGroups(prev => {
            const current = prev[roleId] || [];
            if (current.includes(groupId)) return { ...prev, [roleId]: current.filter(g => g !== groupId) };
            return { ...prev, [roleId]: [...current, groupId] };
        });
    };

    const columns: ColumnDef<RoleType>[] = [
        {
            key: "name",
            header: "Role Name",
            sortable: true,
            render: (role) => (
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm font-bold text-foreground/90 tracking-tight">{role.name}</span>
                    {role.isSystem && (
                        <span className="px-1.5 py-0.5 text-[9px] rounded font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">SYSTEM</span>
                    )}
                </div>
            )
        },
        {
            key: "description",
            header: "Description",
            render: (role) => <span className="text-xs text-[#9b8fa0] inline-block max-w-[200px] truncate">{role.description}</span>
        },
        {
            key: "permissions",
            header: "Granted Permissions",
            render: (role) => {
                const count = rolePermissions[role.id] ? rolePermissions[role.id].length : role.permissions.length;
                return <span className="text-xs font-semibold px-2 py-1 bg-violet-500/10 text-violet-500 rounded-md border border-violet-500/20">{count} Rules</span>
            }
        },
        {
            key: "userCount",
            header: "Bound Users",
            render: (role) => {
                const count = roleUsers[role.id] ? roleUsers[role.id].length : 0;
                return (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded-md border border-emerald-500/20 w-fit">
                        <Users className="w-3.5 h-3.5" />
                        <span className="text-xs font-semibold">{count}</span>
                    </div>
                );
            }
        },
        {
            key: "groups",
            header: "Bound Groups",
            render: (role) => {
                const count = roleGroups[role.id] ? roleGroups[role.id].length : 0;
                return (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-cyan-500/10 text-cyan-500 rounded-md border border-cyan-500/20 w-fit">
                        <Network className="w-3.5 h-3.5" />
                        <span className="text-xs font-semibold">{count}</span>
                    </div>
                );
            }
        },
        {
            key: "actions",
            header: "Actions",
            render: (role) => (
                <div className="flex items-center justify-end gap-1">
                    <button onClick={() => handleAssignUsers(role)} className="p-1.5 rounded hover:bg-emerald-500/10 transition-colors" title="Bind Users">
                        <UserPlus className="w-3.5 h-3.5 text-emerald-500" />
                    </button>
                    <button onClick={() => handleAssignPermissions(role)} className="p-1.5 rounded hover:bg-violet-500/10 transition-colors" title="Bind Permissions">
                        <Key className="w-3.5 h-3.5 text-violet-500" />
                    </button>
                    <button onClick={() => handleAssignGroups(role)} className="p-1.5 rounded hover:bg-cyan-500/10 transition-colors" title="Bind Groups">
                        <Network className="w-3.5 h-3.5 text-cyan-500" />
                    </button>
                    <div className="w-px h-4 bg-border mx-1" />
                    <button onClick={() => handleView(role)} className="p-1.5 rounded hover:bg-foreground/5 transition-colors" title="View Details">
                        <Eye className="w-3.5 h-3.5 text-[#6b5f75]" />
                    </button>
                    <button onClick={() => handleEdit(role)} className="p-1.5 rounded hover:bg-foreground/5 transition-colors" title="Edit Role">
                        <Edit className="w-3.5 h-3.5 text-[#6b5f75]" />
                    </button>
                    {!role.isSystem ? (
                        <button onClick={() => handleDelete(role.id)} className="p-1.5 rounded hover:bg-rose-500/10 transition-colors" title="Delete Role">
                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                        </button>
                    ) : (
                        <div className="w-6 shrink-0" />
                    )}
                </div>
            )
        }
    ];

    // Binding DataTables Columns
    const userColumns: ColumnDef<typeof mockEmployees[0]>[] = [
        {
            key: "name", header: "Staff Member", sortable: true, render: (u) => (
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-[9px] font-bold">{u.name.charAt(0)}</div>
                    <span className="text-xs font-medium text-foreground">{u.name}</span>
                </div>
            )
        },
        { key: "department", header: "Department", sortable: true, render: (u) => <span className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">{u.department}</span> },
        {
            key: "action", header: "Binding Status", render: (u) => {
                const isBound = selectedRole ? (roleUsers[selectedRole.id] || []).includes(u.email) : false;
                return (
                    <button onClick={() => selectedRole && toggleUserBinding(selectedRole.id, u.email)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20"}`}>
                        {isBound ? "Unbind" : "Bind User"}
                    </button>
                )
            }
        }
    ];

    const permissionColumns: ColumnDef<typeof mockPermissions[0]>[] = [
        {
            key: "name", header: "Permission Token", sortable: true, render: (p) => (
                <div className="flex items-center gap-2">
                    <Key className="w-3 h-3 text-violet-400" />
                    <code className="text-[10px] font-bold text-violet-500 bg-violet-500/10 px-1.5 py-0.5 rounded">{p.name}</code>
                </div>
            )
        },
        { key: "resource", header: "Resource", sortable: true, render: (p) => <span className="text-[10px] font-semibold text-foreground/80">{p.resource}</span> },
        {
            key: "action", header: "Binding Status", render: (p) => {
                const currentPerms = selectedRole ? ((rolePermissions[selectedRole.id] || []).length > 0 ? rolePermissions[selectedRole.id] : selectedRole.permissions) : [];
                const isBound = currentPerms.includes(p.name);
                return (
                    <button onClick={() => selectedRole && togglePermissionBinding(selectedRole.id, p.name)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-violet-500/10 text-violet-500 border-violet-500/20 hover:bg-violet-500/20"}`}>
                        {isBound ? "Revoke" : "Grant"}
                    </button>
                )
            }
        }
    ];

    const groupColumns: ColumnDef<typeof mockGroups[0]>[] = [
        {
            key: "name", header: "Operational Team", sortable: true, render: (g) => (
                <div className="flex items-center gap-2">
                    <Network className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-xs font-bold text-foreground">{g.name}</span>
                </div>
            )
        },
        { key: "users", header: "Members Size", render: (g) => <span className="text-[10px] font-semibold text-muted-foreground">{g.users.length} Users</span> },
        {
            key: "action", header: "Binding Status", render: (g) => {
                const isBound = selectedRole ? (roleGroups[selectedRole.id] || []).includes(g.id) : false;
                return (
                    <button onClick={() => selectedRole && toggleGroupBinding(selectedRole.id, g.id)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-cyan-500/10 text-cyan-500 border-cyan-500/20 hover:bg-cyan-500/20"}`}>
                        {isBound ? "Unbind" : "Attach Group"}
                    </button>
                )
            }
        }
    ];

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Roles Architecture</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Define system roles and deeply bind to Staff, Permissions, and Operational Teams.</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Create Core Role
                </button>
            </div>

            <DataTable
                data={roles}
                columns={columns}
                searchable={true}
                searchKey="name"
                searchPlaceholder="Search roles architecture..."
                itemsPerPage={8}
            />

            {/* Create Role Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Role"
                description="Create a new role."
                footer={
                    <>
                        <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                        <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Create Role</button>
                    </>
                }
            >
                <div className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Role Name</label>
                        <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm" placeholder="e.g. Compliance Manager" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                        <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm min-h-[80px]" placeholder="Describe the purpose of this role..." />
                    </div>
                </div>
            </Modal>

            {/* View/Edit/Assign Modals */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => { setSelectedRole(null); setModalMode(null); }}
                title={
                    modalMode === "edit" ? "Edit Role" :
                        modalMode === "assign_users" ? "Assign Users" :
                            modalMode === "assign_permissions" ? "Assign Permissions" :
                                modalMode === "assign_groups" ? "Assign Teams" :
                                    "Role Details"
                }
                size={modalMode?.startsWith("assign") ? "lg" : "md"}
                description={selectedRole?.name}
                footer={
                    modalMode === "edit" ? (
                        <>
                            <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Save Changes</button>
                        </>
                    ) : (
                        <button onClick={() => setModalMode(null)} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Close Details</button>
                    )
                }
            >
                {/* User Assignments */}
                {selectedRole && modalMode === "assign_users" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-emerald-500 mb-1 flex items-center gap-2"><Users className="w-4 h-4" /> Assign Users</p>
                            <p className="text-xs text-muted-foreground">Search and paginate through the global staff directory to provision individuals with '{selectedRole.name}'.</p>
                        </div>
                        <div className="rounded-xl border border-border overflow-hidden bg-foreground/[0.01]">
                            <DataTable data={mockEmployees} columns={userColumns} searchable={true} searchKey="name" searchPlaceholder="Search staff by name..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* Permissions Assignments */}
                {selectedRole && modalMode === "assign_permissions" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-violet-500/5 border border-violet-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-violet-500 mb-1 flex items-center gap-2"><Key className="w-4 h-4" /> Assign Permissions</p>
                            <p className="text-xs text-muted-foreground">Attach specific granular access tokens directly to '{selectedRole.name}'.</p>
                        </div>
                        <div className="rounded-xl border border-border overflow-hidden bg-foreground/[0.01]">
                            <DataTable data={mockPermissions} columns={permissionColumns} searchable={true} searchKey="name" searchPlaceholder="Search permission tokens..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* Groups Assignments */}
                {selectedRole && modalMode === "assign_groups" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-cyan-500 mb-1 flex items-center gap-2"><Network className="w-4 h-4" /> Assign Teams</p>
                            <p className="text-xs text-muted-foreground">Select system groups. All members of bound groups will inherit the '{selectedRole.name}' role.</p>
                        </div>
                        <div className="rounded-xl border border-border overflow-hidden bg-foreground/[0.01]">
                            <DataTable data={mockGroups} columns={groupColumns} searchable={true} searchKey="name" searchPlaceholder="Search operational teams..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {/* View / Edit Mode */}
                {selectedRole && (modalMode === "view" || modalMode === "edit") && (
                    <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Role Name</label>
                                <input
                                    type="text"
                                    defaultValue={selectedRole.name}
                                    disabled={modalMode === "view" || selectedRole.isSystem}
                                    className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm disabled:opacity-60 disabled:bg-foreground/[0.05]"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Status</label>
                                <div className="h-[42px] px-3 bg-foreground/[0.02] border border-border rounded-lg flex items-center">
                                    {selectedRole.isSystem ? (
                                        <span className="px-2 py-1 text-[10px] font-bold rounded bg-amber-500/10 text-amber-500 tracking-wider">SYSTEM PROTECTED</span>
                                    ) : (
                                        <span className="px-2 py-1 text-[10px] font-bold rounded bg-emerald-500/10 text-emerald-500 tracking-wider">CUSTOM ACTIVE</span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                            <textarea
                                defaultValue={selectedRole.description}
                                disabled={modalMode === "view"}
                                className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm min-h-[80px] disabled:opacity-60 disabled:bg-foreground/[0.05]"
                            />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
