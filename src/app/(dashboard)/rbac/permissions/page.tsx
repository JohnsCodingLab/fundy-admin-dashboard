"use client";

import { useState } from "react";
import { mockPermissions, mockRoles } from "@/data/mock-data";
import { Key, Plus, Edit, Trash2, Eye, Shield } from "lucide-react";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import { Modal } from "@/components/ui/modal";

type PermissionType = typeof mockPermissions[0];

export default function PermissionsPage() {
    const [permissions, setPermissions] = useState<PermissionType[]>(mockPermissions);

    // Modal States
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedPermission, setSelectedPermission] = useState<PermissionType | null>(null);
    const [modalMode, setModalMode] = useState<"view" | "edit" | "assign_roles" | null>(null);

    // Local binding state for UI demonstration
    const [permissionRoles, setPermissionRoles] = useState<Record<string, string[]>>({});

    const handleView = (perm: PermissionType) => {
        setSelectedPermission(perm);
        setModalMode("view");
    };

    const handleEdit = (perm: PermissionType) => {
        setSelectedPermission(perm);
        setModalMode("edit");
    };

    const handleAssignRoles = (perm: PermissionType) => {
        setSelectedPermission(perm);
        setModalMode("assign_roles");
    };

    const handleDelete = (permId: string) => {
        if (confirm("Are you sure you want to delete this permission token?")) {
            setPermissions(permissions.filter(p => p.id !== permId));
        }
    };

    const toggleRoleBinding = (permId: string, roleId: string) => {
        setPermissionRoles(prev => {
            const current = prev[permId] || [];
            if (current.includes(roleId)) return { ...prev, [permId]: current.filter(r => r !== roleId) };
            return { ...prev, [permId]: [...current, roleId] };
        });
    };

    const columns: ColumnDef<PermissionType>[] = [
        {
            key: "name",
            header: "Permission Code",
            sortable: true,
            render: (perm) => (
                <div className="flex items-center gap-2">
                    <Key className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <code className="text-sm font-medium text-violet-300 bg-violet-500/10 px-2 py-0.5 rounded tracking-tight">{perm.name}</code>
                </div>
            )
        },
        {
            key: "description",
            header: "Description",
            render: (perm) => <span className="text-xs text-[#9b8fa0] inline-block max-w-[250px] truncate">{perm.description}</span>
        },
        {
            key: "resource",
            header: "Resource Node",
            sortable: true,
            render: (perm) => <span className="text-xs font-semibold text-foreground/85 bg-foreground/5 px-2.5 py-1 rounded-md">{perm.resource}</span>
        },
        {
            key: "action",
            header: "Action Verb",
            sortable: true,
            render: (perm) => {
                const colors = {
                    create: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
                    read: "bg-primary/10 text-primary border-primary/20",
                    update: "bg-amber-500/10 text-amber-500 border-amber-500/20",
                    delete: "bg-rose-500/10 text-rose-500 border-rose-500/20",
                    approve: "bg-violet-500/10 text-violet-500 border-violet-500/20",
                    manage: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20"
                };
                const colorClass = colors[perm.action as keyof typeof colors] || "bg-slate-500/10 text-[#9b8fa0] border-slate-500/20";

                return (
                    <span className={`text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider border ${colorClass}`}>
                        {perm.action}
                    </span>
                );
            }
        },
        {
            key: "roles",
            header: "Attached Roles",
            render: (perm) => {
                const count = permissionRoles[perm.id] ? permissionRoles[perm.id].length : 0;
                return (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 text-amber-500 rounded-md border border-amber-500/20 w-fit">
                        <Shield className="w-3.5 h-3.5" />
                        <span className="text-xs font-semibold">{count}</span>
                    </div>
                );
            }
        },
        {
            key: "actions",
            header: "Actions",
            render: (perm) => (
                <div className="flex items-center justify-end gap-1">
                    <button onClick={() => handleAssignRoles(perm)} className="p-1.5 rounded hover:bg-amber-500/10 text-amber-500 transition-colors" title="Attach to Roles">
                        <Shield className="w-3.5 h-3.5" />
                    </button>
                    <div className="w-px h-4 bg-border mx-1" />
                    <button onClick={() => handleView(perm)} className="p-1.5 rounded hover:bg-foreground/5 text-muted-foreground transition-colors" title="View Details">
                        <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleEdit(perm)} className="p-1.5 rounded hover:bg-foreground/5 text-muted-foreground transition-colors" title="Modify Definition">
                        <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(perm.id)} className="p-1.5 rounded hover:bg-rose-500/10 text-rose-500 transition-colors" title="Purge Token">
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            )
        }
    ];

    // Binding DataTable Columns
    const roleColumns: ColumnDef<typeof mockRoles[0]>[] = [
        {
            key: "name", header: "Role Name", sortable: true, render: (r) => (
                <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-primary" />
                    <span className="text-xs font-bold text-foreground">{r.name}</span>
                    {r.isSystem && <span className="px-1.5 py-0.5 text-[8px] rounded font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">SYSTEM</span>}
                </div>
            )
        },
        { key: "users", header: "Staff Members", render: (r) => <span className="text-[10px] font-semibold text-muted-foreground">{r.userCount} Users</span> },
        {
            key: "action", header: "Binding Status", render: (r) => {
                // Initialize default bindings for the mock demo
                const isBound = selectedPermission ?
                    (permissionRoles[selectedPermission.id] || (r.permissions.includes(selectedPermission.name) ? [r.id] : [])).includes(r.id)
                    : false;

                return (
                    <button onClick={() => selectedRoleBinding(r.id)} className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all border ${isBound ? "bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20" : "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20"}`}>
                        {isBound ? "Revoke Role" : "Attach Role"}
                    </button>
                )
            }
        }
    ];

    const selectedRoleBinding = (roleId: string) => {
        if (!selectedPermission) return;
        toggleRoleBinding(selectedPermission.id, roleId);
    };

    return (
        <div className="space-y-6 fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Permissions Tokens</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage granular structural access controls and Role matrices.</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-light text-white transition-all shadow-md hover:shadow-lg text-sm font-medium"
                >
                    <Plus className="w-4 h-4" /> Create Permission Token
                </button>
            </div>

            <DataTable
                data={permissions}
                columns={columns}
                searchable={true}
                searchKey="name"
                searchPlaceholder="Search permissions by notation (e.g. users:read)..."
                itemsPerPage={8}
            />

            {/* Create Permission Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create Permission"
                description="Create a new permission."
                footer={
                    <>
                        <button onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-foreground/5 rounded-lg transition-colors border border-border">Cancel</button>
                        <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-light transition-all shadow-md hover:shadow-lg">Create Permission</button>
                    </>
                }
            >
                <div className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Resource Node</label>
                            <input type="text" className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm" placeholder="e.g. Transactions" />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Action Verb</label>
                            <select className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm">
                                <option>read</option>
                                <option>create</option>
                                <option>update</option>
                                <option>delete</option>
                                <option>approve</option>
                                <option>manage</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Computed Notation</label>
                        <div className="px-3 py-3 bg-foreground/[0.02] border border-dashed border-border rounded-lg flex items-center gap-2">
                            <Key className="w-4 h-4 text-violet-400" />
                            <code className="text-sm font-bold text-foreground opacity-60">Auto-generated upon creation...</code>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Description</label>
                        <textarea className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-sm min-h-[80px]" placeholder="What does this token grant?..." />
                    </div>
                </div>
            </Modal>

            {/* General Inspector & Assignment Modal */}
            <Modal
                isOpen={modalMode !== null}
                onClose={() => { setSelectedPermission(null); setModalMode(null); }}
                title={
                    modalMode === "edit" ? "Edit Permission" :
                        modalMode === "assign_roles" ? "Assign Roles" :
                            "Permission Details"
                }
                size={modalMode === "assign_roles" ? "lg" : "md"}
                description={selectedPermission?.name}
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
                {selectedPermission && modalMode === "assign_roles" && (
                    <div className="space-y-4">
                        <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                            <p className="text-sm font-semibold text-amber-500 mb-1 flex items-center gap-2"><Shield className="w-4 h-4" /> Role Binding Phase</p>
                            <p className="text-xs text-muted-foreground">Select system roles. Any users holding the connected roles will inherit the `{selectedPermission.name}` permission token.</p>
                        </div>
                        <div className="rounded-xl border border-border overflow-hidden bg-foreground/[0.01]">
                            <DataTable data={mockRoles} columns={roleColumns} searchable={true} searchKey="name" searchPlaceholder="Search system roles..." itemsPerPage={4} />
                        </div>
                    </div>
                )}

                {selectedPermission && (modalMode === "view" || modalMode === "edit") && (
                    <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Resource Node</label>
                                <input
                                    type="text"
                                    defaultValue={selectedPermission.resource}
                                    disabled={modalMode === "view"}
                                    className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground transition-all shadow-sm focus:border-primary/50 focus:ring-1 focus:ring-primary/50 disabled:opacity-60 disabled:bg-foreground/[0.05]"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Action Verb</label>
                                <input
                                    type="text"
                                    defaultValue={selectedPermission.action}
                                    disabled={modalMode === "view"}
                                    className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground transition-all shadow-sm focus:border-primary/50 focus:ring-1 focus:ring-primary/50 disabled:opacity-60 disabled:bg-foreground/[0.05]"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">System Notation</label>
                            <div className="px-3 py-3 bg-foreground/[0.02] border border-dashed border-border rounded-lg flex items-center gap-2">
                                <Key className="w-4 h-4 text-violet-400" />
                                <code className="text-sm font-bold text-violet-500">{selectedPermission.name}</code>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">Human Description</label>
                            <textarea
                                defaultValue={selectedPermission.description}
                                disabled={modalMode === "view"}
                                className="w-full px-3 py-2.5 bg-foreground/[0.02] border border-border rounded-lg outline-none text-sm text-foreground transition-all shadow-sm focus:border-primary/50 focus:ring-1 focus:ring-primary/50 min-h-[80px] disabled:opacity-60 disabled:bg-foreground/[0.05]"
                            />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
