export const navigationConfig = [
    {
        title: "OVERVIEW",
        items: [
            { title: "Dashboard", href: "/", icon: "LayoutDashboard" },
            { title: "Analytics", href: "/analytics", icon: "BarChart3" },
            { title: "Reports", href: "/reports", icon: "FileText" },
        ],
    },
    {
        title: "ACCESS CONTROL",
        items: [
            {
                title: "RBAC Management",
                href: "/rbac",
                icon: "Shield",
                children: [
                    { title: "Roles", href: "/rbac/roles", icon: "UserCog" },
                    { title: "Permissions", href: "/rbac/permissions", icon: "Key" },
                    { title: "Resources", href: "/rbac/resources", icon: "Layers" },
                    { title: "Role Groups", href: "/rbac/groups", icon: "Users" },
                ],
            },
            { title: "Staff Management", href: "/staff", icon: "UserPlus" },
            { title: "Security", href: "/security", icon: "Lock" },
        ],
    },
    {
        title: "CUSTOMER OPS",
        items: [
            { title: "Customers", href: "/customers", icon: "Users" },
            { title: "KYC / KYB", href: "/kyc", icon: "UserCheck" },
            { title: "Merchants", href: "/merchants", icon: "Store" },
            { title: "Businesses", href: "/businesses", icon: "Building2" },
        ],
    },
    {
        title: "FINANCIAL",
        items: [
            { title: "Transactions", href: "/transactions", icon: "ArrowLeftRight", badge: "12" },
            { title: "Payments", href: "/payments", icon: "Banknote" },
            { title: "Accounts & Wallets", href: "/accounts", icon: "Wallet" },
            { title: "Savings & Deposits", href: "/savings", icon: "PiggyBank" },
            {
                title: "Credit & Loans",
                href: "/loans",
                icon: "Landmark",
                children: [
                    { title: "Overview", href: "/loans/overview", icon: "BarChart3" },
                    { title: "Applications", href: "/loans/applications", icon: "Inbox" },
                    { title: "Active Portfolio", href: "/loans/active", icon: "CheckCircle" },
                    { title: "Repayments Ledger", href: "/loans/repayments", icon: "HandCoins" },
                    { title: "Collections & NPA", href: "/loans/collections", icon: "AlertOctagon" },
                    { title: "Product Config", href: "/loans/products", icon: "Sliders" },
                ],
            },
            {
                title: "Card Operations",
                href: "/cards",
                icon: "CreditCard",
                children: [
                    { title: "Overview", href: "/cards/overview", icon: "BarChart3" },
                    { title: "Virtual Cards", href: "/cards/virtual", icon: "Smartphone" },
                    { title: "Physical Cards", href: "/cards/physical", icon: "CreditCard" },
                    { title: "Fraud & Limits", href: "/cards/fraud-limits", icon: "ShieldAlert" },
                ],
            },
            {
                title: "FX Management",
                href: "/fx",
                icon: "Globe",
                children: [
                    { title: "Platform Spreads", href: "/fx/platform", icon: "TrendingUp" },
                    { title: "P2P Marketplace", href: "/fx/p2p", icon: "ArrowLeftRight" },
                ],
            },
            { title: "Investments", href: "/investments", icon: "TrendingUp" },
            {
                title: "Insurance Ops",
                href: "/insurance",
                icon: "ShieldCheck",
                children: [
                    { title: "Active Policies", href: "/insurance/policies", icon: "CheckCircle" },
                    { title: "Service Catalog", href: "/insurance/services", icon: "Layers" },
                ],
            },
            { title: "Treasury", href: "/treasury", icon: "Vault" },
            { title: "Settlements", href: "/settlements", icon: "CheckCircle" },
            { title: "Disputes", href: "/disputes", icon: "Scale" },
            { title: "Fees", href: "/fees", icon: "DollarSign" },
        ],
    },
    {
        title: "RISK & COMPLIANCE",
        items: [
            { title: "Fraud & Risk", href: "/fraud", icon: "AlertTriangle", badge: "3" },
            { title: "Compliance", href: "/compliance", icon: "FileCheck" },
            { title: "Audit Logs", href: "/audit", icon: "ScrollText" },
            { title: "Incident Console", href: "/incidents", icon: "Siren" },
        ],
    },
    {
        title: "OPERATIONS",
        items: [
            { title: "Support", href: "/support", icon: "HeadphonesIcon", badge: "8" },
            { title: "Notifications", href: "/notifications", icon: "Bell" },
            { title: "Chats", href: "/chats", icon: "MessageCircle" },
            { title: "HR", href: "/hr", icon: "Briefcase" },
            { title: "Salary & Payroll", href: "/payroll", icon: "Receipt" },
            { title: "Logistics", href: "/logistics", icon: "Package" },
        ],
    },
    {
        title: "ENGAGEMENT",
        items: [
            { title: "Rewards & Loyalty", href: "/rewards", icon: "Award" },
            { title: "Community", href: "/community", icon: "MessageSquare" },
        ],
    },
    {
        title: "PLATFORM",
        items: [
            { title: "System Health", href: "/system", icon: "Activity" },
            { title: "Feature Flags", href: "/feature-flags", icon: "Flag" },
            { title: "API Management", href: "/api", icon: "Plug" },
            { title: "Webhooks", href: "/webhooks", icon: "Webhook" },
            { title: "Configuration", href: "/config", icon: "Settings" },
            { title: "User Profile", href: "/profile", icon: "UserCircle" },
        ],
    },
];

export const APP_NAME = "Fundy";
export const APP_DESCRIPTION = "Fintech Admin Dashboard";
