"use client";

import { mockRoles, mockPermissions } from "@/data/mock-data";
import { Shield, Plus, Search, Copy, Eye, Edit, Trash2, Users, Key, MoreHorizontal, Layers } from "lucide-react";
import Link from "next/link";

export default function RBACPage() {
    return (
        <div className="space-y-6 page-enter">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">RBAC Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Manage roles, permissions, resources, and access groups</p>
                </div>
                <button className="btn-brand flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium">
                    <Plus className="w-4 h-4" /> Create Role
                </button>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { title: "Roles", count: mockRoles.length, icon: Shield, href: "/rbac/roles", bg: "color-mix(in srgb, var(--primary) 10%, transparent)", color: "var(--primary)" },
                    { title: "Permissions", count: mockPermissions.length, icon: Key, href: "/rbac/permissions", bg: "color-mix(in srgb, var(--accent) 15%, transparent)", color: "var(--accent-light)" },
                    { title: "Resources", count: 8, icon: Layers, href: "/rbac/resources", bg: "rgba(61, 31, 78, 0.2)", color: "#8b6aae" },
                    { title: "Role Groups", count: 4, icon: Users, href: "/rbac/groups", bg: "rgba(22, 163, 74, 0.1)", color: "#16a34a" },
                ].map((item) => (
                    <Link key={item.title} href={item.href} className="stat-card glass rounded-xl p-5 block group">
                        <div className="flex items-center justify-between mb-3">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: item.bg }}>
                                <item.icon className="w-5 h-5" style={{ color: item.color }} />
                            </div>
                            <span className="text-2xl font-bold text-foreground">{item.count}</span>
                        </div>
                        <p className="text-sm font-medium text-foreground/80">{item.title}</p>
                        <p className="text-xs text-[#4a3f55] mt-0.5">Click to manage →</p>
                    </Link>
                ))}
            </div>

            {/* Roles Table */}
            <div className="glass rounded-xl overflow-hidden">
                <div className="p-4 border-b border-border] flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">All Roles</h3>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border] focus-within:border-primary/30 transition-colors">
                            <Search className="w-3.5 h-3.5 text-[#5a4d65]" />
                            <input type="text" placeholder="Search roles..." className="bg-transparent border-none outline-none text-xs text-foreground/70 placeholder-[#5a4d65] w-40" />
                        </div>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border]">
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Role</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Description</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Permissions</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Users</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Type</th>
                                <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#5a4d65] uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockRoles.map((role) => (
                                <tr key={role.id} className="border-b border-border] table-row-hover">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "color-mix(in srgb, var(--primary) 10%, transparent)" }}>
                                                <Shield className="w-4 h-4 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-foreground/85">{role.name}</p>
                                                <p className="text-[10px] text-[#4a3f55]">{role.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-[#9b8fa0] max-w-[200px] truncate">{role.description}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex flex-wrap gap-1">
                                            {role.permissions.slice(0, 2).map((p) => (
                                                <span key={p} className="px-2 py-0.5 text-[10px] rounded-full bg-[#3d1f4e]/30 text-[#8b6aae] border border-[#3d1f4e]/30">
                                                    {p}
                                                </span>
                                            ))}
                                            {role.permissions.length > 2 && (
                                                <span className="px-2 py-0.5 text-[10px] rounded-full bg-foreground/[0.04] text-[#6b5f75]">
                                                    +{role.permissions.length - 2}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-1.5">
                                            <Users className="w-3.5 h-3.5 text-[#5a4d65]" />
                                            <span className="text-sm text-foreground/80">{role.userCount}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-0.5 text-[10px] rounded-full border ${role.isSystem ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-foreground/[0.04] text-[#6b5f75] border-border]"}`}>
                                            {role.isSystem ? "System" : "Custom"}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-1">
                                            <button className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors" title="View">
                                                <Eye className="w-3.5 h-3.5 text-[#6b5f75]" />
                                            </button>
                                            <button className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors" title="Clone">
                                                <Copy className="w-3.5 h-3.5 text-[#6b5f75]" />
                                            </button>
                                            <button className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors" title="Edit">
                                                <Edit className="w-3.5 h-3.5 text-[#6b5f75]" />
                                            </button>
                                            {!role.isSystem && (
                                                <button className="p-1.5 rounded-lg hover:bg-foreground/5 transition-colors" title="Delete">
                                                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Permission Matrix Preview */}
            <div className="glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-sm font-semibold text-foreground">Permissions Overview</h3>
                        <p className="text-xs text-[#5a4d65] mt-0.5">Quick view of role-permission mappings</p>
                    </div>
                    <button className="text-xs text-primary hover:text-primary-light font-medium transition-colors">View All Permissions</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border]">
                                <th className="text-left px-3 py-2 text-[10px] font-semibold text-[#5a4d65]">Resource</th>
                                {mockRoles.slice(0, 4).map((r) => (
                                    <th key={r.id} className="text-center px-3 py-2 text-[10px] font-semibold text-[#5a4d65]">{r.name}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {["Transactions", "Customers", "Loans", "Compliance", "Staff"].map((resource) => (
                                <tr key={resource} className="border-b border-border]">
                                    <td className="px-3 py-2 text-xs text-foreground/80">{resource}</td>
                                    {mockRoles.slice(0, 4).map((role) => (
                                        <td key={role.id} className="text-center px-3 py-2">
                                            {role.permissions.includes("*") || role.permissions.some(p => p.startsWith(resource.toLowerCase())) ? (
                                                <span className="inline-block w-5 h-5 rounded bg-emerald-500/15 text-emerald-400 text-xs leading-5">✓</span>
                                            ) : (
                                                <span className="inline-block w-5 h-5 rounded bg-foreground/[0.04] text-[#4a3f55] text-xs leading-5">—</span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
