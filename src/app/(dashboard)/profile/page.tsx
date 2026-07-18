"use client";

import { UserCircle, Shield, Key, Clock, Bell, Palette, Globe, Lock, Camera, Edit, Save, Mail, Phone, MapPin, Building2 } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="space-y-6 page-enter max-w-4xl">
            <div>
                <h1 className="text-2xl font-bold text-foreground">User Profile</h1>
                <p className="text-sm text-[#6b5f75] mt-1">Manage your account settings and preferences</p>
            </div>

            {/* Profile Header */}
            <div className="glass rounded-xl p-6">
                <div className="flex items-start gap-6">
                    <div className="relative group">
                        <div className="w-20 h-20 rounded-2xl bg-primary text-white flex items-center justify-center ring-4 ring-primary/10">
                            <span className="text-2xl font-bold text-foreground">SJ</span>
                        </div>
                        <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                            <Camera className="w-3.5 h-3.5 text-foreground" />
                        </button>
                    </div>
                    <div className="flex-1">
                        <h2 className="text-xl font-bold text-foreground">Sarah Johnson</h2>
                        <p className="text-sm text-[#6b5f75] mt-0.5">Super Administrator</p>
                        <div className="flex items-center gap-4 mt-3 text-xs text-[#5a4d65]">
                            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> sarah@fundy.io</span>
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> +234 801 234 5678</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Lagos, Nigeria</span>
                        </div>
                    </div>
                    <button className="btn-brand flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium">
                        <Edit className="w-4 h-4" /> Edit
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Personal Information */}
                <div className="glass rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <UserCircle className="w-4 h-4 text-primary" /> Personal Information
                    </h3>
                    <div className="space-y-3">
                        {[
                            { label: "Full Name", value: "Sarah Johnson" },
                            { label: "Email", value: "sarah@fundy.io" },
                            { label: "Phone", value: "+234 801 234 5678" },
                            { label: "Department", value: "Executive" },
                            { label: "Employee ID", value: "EMP-001" },
                            { label: "Joined", value: "Jan 15, 2022" },
                        ].map(item => (
                            <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-border]">
                                <span className="text-xs text-[#5a4d65]">{item.label}</span>
                                <span className="text-sm text-foreground/80">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Security */}
                <div className="glass rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary" /> Security
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg bg-foreground/[0.02] border border-border]">
                            <div className="flex items-center gap-2">
                                <Key className="w-4 h-4 text-[#6b5f75]" />
                                <div>
                                    <p className="text-xs font-medium text-foreground/80">Password</p>
                                    <p className="text-[10px] text-[#4a3f55]">Last changed 15 days ago</p>
                                </div>
                            </div>
                            <button className="text-xs text-primary hover:text-primary-light font-medium">Change</button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-foreground/[0.02] border border-border]">
                            <div className="flex items-center gap-2">
                                <Lock className="w-4 h-4 text-[#6b5f75]" />
                                <div>
                                    <p className="text-xs font-medium text-foreground/80">Two-Factor Auth</p>
                                    <p className="text-[10px] text-emerald-400">Enabled via Authenticator App</p>
                                </div>
                            </div>
                            <button className="text-xs text-primary hover:text-primary-light font-medium">Manage</button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-foreground/[0.02] border border-border]">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-[#6b5f75]" />
                                <div>
                                    <p className="text-xs font-medium text-foreground/80">Active Sessions</p>
                                    <p className="text-[10px] text-[#4a3f55]">3 devices</p>
                                </div>
                            </div>
                            <button className="text-xs text-primary hover:text-primary-light font-medium">View</button>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="glass rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Palette className="w-4 h-4 text-primary" /> Preferences
                    </h3>
                    <div className="space-y-3">
                        {[
                            { label: "Theme", value: "Dark" },
                            { label: "Language", value: "English" },
                            { label: "Timezone", value: "WAT (UTC+1)" },
                            { label: "Date Format", value: "DD/MM/YYYY" },
                            { label: "Currency Display", value: "USD ($)" },
                        ].map(item => (
                            <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-border]">
                                <span className="text-xs text-[#5a4d65]">{item.label}</span>
                                <span className="text-sm text-foreground/80">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Notification Preferences */}
                <div className="glass rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Bell className="w-4 h-4 text-primary" /> Notifications
                    </h3>
                    <div className="space-y-3">
                        {[
                            { label: "Email Notifications", value: true },
                            { label: "Push Notifications", value: true },
                            { label: "SMS Alerts", value: false },
                            { label: "Weekly Summary", value: true },
                            { label: "Fraud Alerts", value: true },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-border]">
                                <span className="text-xs text-[#5a4d65]">{item.label}</span>
                                <div className={`w-9 h-5 rounded-full flex items-center px-0.5 cursor-pointer transition-colors ${item.value ? "bg-primary/30 justify-end" : "bg-foreground/[0.06] justify-start"}`}>
                                    <div className={`w-4 h-4 rounded-full transition-colors ${item.value ? "bg-primary" : "bg-[#4a3f55]"}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
