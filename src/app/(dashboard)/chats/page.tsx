"use client";

import { MessageCircle, Send, Search, Phone, Video, Paperclip, Smile, MoreVertical, CheckCheck, Clock } from "lucide-react";
import { useState } from "react";

const conversations = [
    { id: 1, name: "John Adeyemi", lastMsg: "Please help with my transaction", time: "2m ago", unread: 3, type: "customer", status: "active" },
    { id: 2, name: "Risk Team", lastMsg: "TXN-389 flagged for review", time: "15m ago", unread: 1, type: "internal", status: "active" },
    { id: 3, name: "Sarah Okafor", lastMsg: "KYC documents uploaded", time: "1h ago", unread: 0, type: "customer", status: "resolved" },
    { id: 4, name: "Compliance Dept", lastMsg: "Monthly audit report ready", time: "3h ago", unread: 0, type: "internal", status: "active" },
    { id: 5, name: "David Mensah", lastMsg: "Card dispute resolved, thanks!", time: "1d ago", unread: 0, type: "customer", status: "resolved" },
    { id: 6, name: "Tech Support", lastMsg: "API gateway issue resolved", time: "1d ago", unread: 0, type: "internal", status: "resolved" },
];

const messages = [
    { id: 1, sender: "John Adeyemi", text: "Hi, I sent a transfer of ₦250,000 to a friend but it hasn't arrived yet. Transaction ID: TXN-092.", time: "10:32 AM", self: false },
    { id: 2, sender: "You", text: "Hello John, let me look into that for you right away.", time: "10:33 AM", self: true },
    { id: 3, sender: "You", text: "I can see the transaction TXN-092. It's currently in a pending state due to our automated fraud detection. The amount exceeds your usual transaction pattern.", time: "10:35 AM", self: true },
    { id: 4, sender: "John Adeyemi", text: "Oh I see. It's a legitimate transfer for my brother's school fees. How can we resolve this?", time: "10:36 AM", self: false },
    { id: 5, sender: "You", text: "I'll escalate this to our verification team. You should receive a verification call within the next 15 minutes. Once confirmed, the funds will be released immediately.", time: "10:38 AM", self: true },
    { id: 6, sender: "John Adeyemi", text: "Please help with my transaction", time: "10:40 AM", self: false },
];

export default function ChatsPage() {
    const [activeChat, setActiveChat] = useState(0);
    const [tab, setTab] = useState<"all" | "customer" | "internal">("all");

    const filtered = tab === "all" ? conversations : conversations.filter(c => c.type === tab);

    return (
        <div className="space-y-6 page-enter">
            <div>
                <h1 className="text-2xl font-bold text-foreground">Chats</h1>
                <p className="text-sm text-[#6b5f75] mt-1">Internal team and customer conversations</p>
            </div>

            <div className="glass rounded-xl overflow-hidden flex" style={{ height: "calc(100vh - 200px)" }}>
                {/* Sidebar */}
                <div className="w-80 border-r border-border] flex flex-col shrink-0">
                    <div className="p-3 border-b border-border] space-y-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-foreground/[0.03] border border-border]">
                            <Search className="w-3.5 h-3.5 text-[#5a4d65]" />
                            <input type="text" placeholder="Search chats..." className="bg-transparent border-none outline-none text-xs text-foreground/70 placeholder-[#5a4d65] w-full" />
                        </div>
                        <div className="flex gap-1">
                            {(["all", "customer", "internal"] as const).map(t => (
                                <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${tab === t ? "bg-primary/10 text-primary" : "text-[#6b5f75] hover:bg-foreground/5"}`}>
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {filtered.map((conv, idx) => (
                            <div
                                key={conv.id}
                                onClick={() => setActiveChat(idx)}
                                className={`p-3 cursor-pointer border-b border-border] transition-colors ${idx === activeChat ? "bg-primary/[0.05]" : "hover:bg-foreground/[0.02]"}`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${conv.type === "internal" ? "bg-[#3d1f4e]" : "bg-primary text-white"}`}>
                                        <span className="text-[10px] font-bold text-foreground">{conv.name.split(" ").map(n => n[0]).join("")}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-medium text-foreground/80 truncate">{conv.name}</p>
                                            <span className="text-[10px] text-[#4a3f55]">{conv.time}</span>
                                        </div>
                                        <p className="text-[11px] text-[#5a4d65] truncate mt-0.5">{conv.lastMsg}</p>
                                    </div>
                                    {conv.unread > 0 && (
                                        <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white">{conv.unread}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col">
                    <div className="p-3 border-b border-border] flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                                <span className="text-[10px] font-bold text-foreground">JA</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-foreground/80">John Adeyemi</p>
                                <p className="text-[10px] text-emerald-400">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg hover:bg-foreground/5"><Phone className="w-4 h-4 text-[#6b5f75]" /></button>
                            <button className="p-2 rounded-lg hover:bg-foreground/5"><Video className="w-4 h-4 text-[#6b5f75]" /></button>
                            <button className="p-2 rounded-lg hover:bg-foreground/5"><MoreVertical className="w-4 h-4 text-[#6b5f75]" /></button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex ${msg.self ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[70%] p-3 rounded-xl ${msg.self ? "bg-primary/15 text-foreground/90" : "bg-foreground/[0.04] text-foreground/80"}`}>
                                    <p className="text-sm">{msg.text}</p>
                                    <div className={`flex items-center gap-1 mt-1 ${msg.self ? "justify-end" : ""}`}>
                                        <span className="text-[10px] text-[#4a3f55]">{msg.time}</span>
                                        {msg.self && <CheckCheck className="w-3 h-3 text-primary" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-3 border-t border-border]">
                        <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg hover:bg-foreground/5"><Paperclip className="w-4 h-4 text-[#6b5f75]" /></button>
                            <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground/[0.03] border border-border] focus-within:border-primary/30">
                                <input type="text" placeholder="Type a message..." className="bg-transparent border-none outline-none text-sm text-foreground/70 placeholder-[#5a4d65] w-full" />
                                <Smile className="w-4 h-4 text-[#5a4d65] cursor-pointer hover:text-[#9b8fa0]" />
                            </div>
                            <button className="btn-brand p-2.5 rounded-xl">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
