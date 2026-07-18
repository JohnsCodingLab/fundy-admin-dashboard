"use client";

import { MessageSquare, Users, TrendingUp, Flag, Eye, ThumbsUp, MessageCircle, Search, Filter, Hash, Pin, Star } from "lucide-react";

const forumData = [
    { id: 1, title: "Tips for first-time investors", author: "Emily Chen", replies: 42, views: 1892, likes: 156, category: "Investing", pinned: true, time: "2h ago" },
    { id: 2, title: "Understanding loan interest rates", author: "Michael Brown", replies: 28, views: 945, likes: 89, category: "Loans", pinned: false, time: "5h ago" },
    { id: 3, title: "Best savings strategies for 2024", author: "Sarah Kim", replies: 67, views: 3201, likes: 234, category: "Savings", pinned: true, time: "1d ago" },
    { id: 4, title: "Foreign exchange tips & tricks", author: "David Lee", replies: 15, views: 456, likes: 45, category: "FX", pinned: false, time: "2d ago" },
    { id: 5, title: "Insurance coverage explained", author: "Lisa Wang", replies: 31, views: 1234, likes: 98, category: "Insurance", pinned: false, time: "3d ago" },
];

const statsConfig = [
    { label: "Active Members", value: "12,458", icon: Users, bg: "color-mix(in srgb, var(--primary) 10%, transparent)", color: "var(--primary)" },
    { label: "Forum Posts", value: "45,230", icon: MessageSquare, bg: "rgba(61, 31, 78, 0.2)", color: "#8b6aae" },
    { label: "Engagement Rate", value: "78.5%", icon: TrendingUp, bg: "rgba(22, 163, 74, 0.1)", color: "#16a34a" },
    { label: "Reports", value: "23", icon: Flag, bg: "rgba(220, 38, 38, 0.1)", color: "#dc2626" },
];

export default function CommunityPage() {
    return (
        <div className="space-y-6 page-enter">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Community Management</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Monitor forums, moderate content, and engage with users</p>
                </div>
                <button className="btn-brand flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium">
                    <MessageSquare className="w-4 h-4" /> New Announcement
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {statsConfig.map((s) => (
                    <div key={s.label} className="stat-card glass rounded-xl p-4">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                            <s.icon className="w-4 h-4" style={{ color: s.color }} />
                        </div>
                        <p className="text-lg font-bold text-foreground">{s.value}</p>
                        <p className="text-[11px] text-[#6b5f75]">{s.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                {/* Categories */}
                <div className="glass rounded-xl p-4">
                    <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
                    <div className="space-y-2">
                        {["All Topics", "Investing", "Savings", "Loans", "Insurance", "FX", "General"].map((cat, i) => (
                            <button
                                key={cat}
                                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors ${i === 0 ? "bg-primary/10 text-primary" : "text-[#9b8fa0] hover:bg-foreground/5"}`}
                            >
                                <Hash className="w-3 h-3" />
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Forum Threads */}
                <div className="lg:col-span-3 glass rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-border] flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-foreground">Forum Threads</h3>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border]">
                                <Search className="w-3.5 h-3.5 text-[#5a4d65]" />
                                <input type="text" placeholder="Search threads..." className="bg-transparent border-none outline-none text-xs text-foreground/70 placeholder-[#5a4d65] w-40" />
                            </div>
                        </div>
                    </div>
                    <div className="divide-y divide-white/[0.03]">
                        {forumData.map((thread) => (
                            <div key={thread.id} className="p-4 hover:bg-foreground/[0.02] transition-colors cursor-pointer">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                                        <span className="text-[10px] font-bold text-foreground">{thread.author.split(" ").map(n => n[0]).join("")}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            {thread.pinned && <Pin className="w-3 h-3 text-primary" />}
                                            <h4 className="text-sm font-medium text-foreground/90 truncate">{thread.title}</h4>
                                        </div>
                                        <div className="flex items-center gap-3 text-[11px] text-[#5a4d65]">
                                            <span>{thread.author}</span>
                                            <span>•</span>
                                            <span className="px-1.5 py-0.5 rounded bg-[#3d1f4e]/30 text-[#8b6aae]">{thread.category}</span>
                                            <span>•</span>
                                            <span>{thread.time}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-[11px] text-[#5a4d65] shrink-0">
                                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{thread.replies}</span>
                                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{thread.views}</span>
                                        <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3" />{thread.likes}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
