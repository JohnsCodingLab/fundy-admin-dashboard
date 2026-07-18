import { Customer, Transaction, Merchant, Loan, Card, SupportTicket, AuditLog, Role, Permission, FxRate, Investment, TreasuryAccount, SettlementBatch, Employee, FeatureFlag, Integration, Business, InsurancePolicy, Payment, PaymentProvider, Account, Wallet, SavingsPlan, Report, LiquidityPool, P2PExchangeOffer, InsuranceService, Dispute, FeeRule, RiskRule, ComplianceIncident, Incident, LeaveRequest, PerformanceReview, PromotionRequest, DisciplinaryRecord, Applicant, CompensationProfile, PayrollRun, SalarySlip, CompensationBand, AdHocPayment, Carrier, Shipment, RewardProgram, LoyaltyTier } from "@/types";

export const dashboardStats = [
    { title: "Total Customers", value: "248,392", change: 12.5, changeLabel: "vs last month", trend: "up" as const, icon: "Users" },
    { title: "Total Transactions", value: "1.2M", change: 8.3, changeLabel: "vs last month", trend: "up" as const, icon: "ArrowLeftRight" },
    { title: "Revenue", value: "$4.8M", change: 15.2, changeLabel: "vs last month", trend: "up" as const, icon: "DollarSign" },
    { title: "Active Loans", value: "12,847", change: -2.1, changeLabel: "vs last month", trend: "down" as const, icon: "Landmark" },
    { title: "Fraud Alerts", value: "23", change: -18.5, changeLabel: "vs last month", trend: "down" as const, icon: "AlertTriangle" },
    { title: "Open Tickets", value: "156", change: 5.7, changeLabel: "vs last month", trend: "up" as const, icon: "HeadphonesIcon" },
];

export const revenueData = [
    { month: "Jan", revenue: 3200000, transactions: 890000, fees: 120000 },
    { month: "Feb", revenue: 3500000, transactions: 920000, fees: 135000 },
    { month: "Mar", revenue: 3100000, transactions: 850000, fees: 110000 },
    { month: "Apr", revenue: 3800000, transactions: 980000, fees: 142000 },
    { month: "May", revenue: 4200000, transactions: 1050000, fees: 158000 },
    { month: "Jun", revenue: 4000000, transactions: 1020000, fees: 150000 },
    { month: "Jul", revenue: 4500000, transactions: 1100000, fees: 168000 },
    { month: "Aug", revenue: 4300000, transactions: 1080000, fees: 162000 },
    { month: "Sep", revenue: 4600000, transactions: 1120000, fees: 175000 },
    { month: "Oct", revenue: 4800000, transactions: 1180000, fees: 185000 },
    { month: "Nov", revenue: 4700000, transactions: 1150000, fees: 180000 },
    { month: "Dec", revenue: 5100000, transactions: 1250000, fees: 195000 },
];

export const transactionVolumeData = [
    { day: "Mon", volume: 45000, amount: 12500000 },
    { day: "Tue", volume: 52000, amount: 14200000 },
    { day: "Wed", volume: 48000, amount: 13100000 },
    { day: "Thu", volume: 55000, amount: 15000000 },
    { day: "Fri", volume: 61000, amount: 16800000 },
    { day: "Sat", volume: 38000, amount: 10500000 },
    { day: "Sun", volume: 32000, amount: 8800000 },
];

export const mockCustomers: Customer[] = [
    { id: "CUS-001", name: "James Wilson", email: "james.wilson@email.com", phone: "+1-555-0123", kycTier: "enhanced", status: "active", accountBalance: 45230.50, riskScore: 12, createdAt: "2024-01-15", lastActive: "2025-02-12", country: "United States" },
    { id: "CUS-002", name: "Amara Okafor", email: "amara.o@email.com", phone: "+234-801-234-5678", kycTier: "standard", status: "active", accountBalance: 128750.00, riskScore: 25, createdAt: "2024-03-22", lastActive: "2025-02-13", country: "Nigeria" },
    { id: "CUS-003", name: "Chen Wei", email: "chen.wei@email.com", phone: "+86-138-0013-8000", kycTier: "enhanced", status: "active", accountBalance: 892100.75, riskScore: 8, createdAt: "2023-11-08", lastActive: "2025-02-11", country: "China" },
    { id: "CUS-004", name: "Sofia Martinez", email: "sofia.m@email.com", phone: "+34-612-345-678", kycTier: "basic", status: "frozen", accountBalance: 3200.00, riskScore: 72, createdAt: "2024-06-30", lastActive: "2025-01-28", country: "Spain" },
    { id: "CUS-005", name: "Kwame Asante", email: "kwame.a@email.com", phone: "+233-20-123-4567", kycTier: "standard", status: "active", accountBalance: 67890.25, riskScore: 18, createdAt: "2024-02-14", lastActive: "2025-02-13", country: "Ghana" },
    { id: "CUS-006", name: "Priya Sharma", email: "priya.s@email.com", phone: "+91-98765-43210", kycTier: "enhanced", status: "active", accountBalance: 234500.00, riskScore: 5, createdAt: "2023-09-20", lastActive: "2025-02-12", country: "India" },
    { id: "CUS-007", name: "Marcus Brown", email: "marcus.b@email.com", phone: "+1-555-0456", kycTier: "none", status: "suspended", accountBalance: 0, riskScore: 95, createdAt: "2024-08-10", lastActive: "2024-12-15", country: "United States" },
    { id: "CUS-008", name: "Fatima Al-Hassan", email: "fatima.ah@email.com", phone: "+971-50-123-4567", kycTier: "enhanced", status: "active", accountBalance: 1500000.00, riskScore: 10, createdAt: "2023-07-05", lastActive: "2025-02-13", country: "UAE" },
];

export const mockTransactions: Transaction[] = [
    { id: "TXN-001", type: "transfer", category: "credit", routeType: "internal", amount: 5000.00, currency: "NGN", fee: 0, tax: 0, network: "NIBSS", status: "completed", sender: "James Wilson", receiver: "Amara Okafor", description: "Local transfer", riskScore: 8, createdAt: "2025-02-13T10:23:00", reference: "REF-2025021301" },
    { id: "TXN-002", type: "international", category: "debit", routeType: "external", amount: 1250.00, currency: "USD", fee: 15, tax: 2.5, network: "SWIFT", status: "completed", sender: "Chen Wei", receiver: "Netflix Inc", description: "Subscription payment", riskScore: 3, createdAt: "2025-02-13T09:45:00", reference: "REF-2025021302" },
    { id: "TXN-003", type: "withdrawal", category: "debit", routeType: "external", amount: 10000.00, currency: "NGN", fee: 50, tax: 0, network: "NIBSS", status: "pending", sender: "Amara Okafor", receiver: "Bank Account", description: "Cash withdrawal", riskScore: 45, createdAt: "2025-02-13T08:30:00", reference: "REF-2025021303" },
    { id: "TXN-004", type: "international", category: "debit", routeType: "external", amount: 75000.00, currency: "GBP", fee: 120, tax: 50, network: "CHAPS", status: "flagged", sender: "Marcus Brown", receiver: "Unknown Entity", description: "International transfer", riskScore: 92, createdAt: "2025-02-12T23:15:00", reference: "REF-2025021204" },
    { id: "TXN-005", type: "deposit", category: "credit", routeType: "external", amount: 25000.00, currency: "EUR", fee: 0, tax: 0, network: "SEPA", status: "completed", sender: "External Bank", receiver: "Kwame Asante", description: "Incoming wire", riskScore: 12, createdAt: "2025-02-12T16:00:00", reference: "REF-2025021205" },
    { id: "TXN-006", type: "crypto", category: "credit", routeType: "external", amount: 2.5, currency: "BTC", fee: 0.0001, tax: 0, network: "Bitcoin", txHash: "0x123...abc", status: "processing", sender: "Binance Wallet", receiver: "Priya Sharma", description: "Crypto deposit", riskScore: 40, createdAt: "2025-02-12T14:30:00", reference: "REF-2025021206" },
    { id: "TXN-007", type: "card", category: "card_charge", routeType: "external", amount: 320.50, currency: "CHF", fee: 2.5, tax: 0.5, network: "Visa", status: "completed", sender: "Sofia Martinez", receiver: "Amazon EU", description: "Card purchase", riskScore: 5, createdAt: "2025-02-12T11:20:00", reference: "REF-2025021207" },
    { id: "TXN-008", type: "crypto", category: "debit", routeType: "external", amount: 50000.00, currency: "USDT", fee: 1, tax: 0, network: "TRC20", txHash: "T...xyz", status: "completed", sender: "Fatima Al-Hassan", receiver: "Global Invest", description: "DeFi Investment", riskScore: 15, createdAt: "2025-02-12T09:00:00", reference: "REF-2025021208" },
    { id: "TXN-009", type: "crypto", category: "debit", routeType: "internal", amount: 25.00, currency: "ETH", fee: 0.05, tax: 0, network: "ERC20", txHash: "0xeth...99", status: "failed", sender: "James Wilson", receiver: "Chen Wei", description: "Failed transfer - gas fee too low", riskScore: 20, createdAt: "2025-02-11T17:45:00", reference: "REF-2025021109" },
    { id: "TXN-010", type: "payment", category: "debit", routeType: "internal", amount: 890.00, currency: "CAD", fee: 0, tax: 0, network: "Interac", status: "reversed", sender: "Kwame Asante", receiver: "Shopify Store", description: "Disputed payment", riskScore: 35, createdAt: "2025-02-11T15:30:00", reference: "REF-2025021110" },
    { id: "TXN-011", type: "transfer", category: "tax", routeType: "internal", amount: 15.00, currency: "NGN", fee: 0, tax: 15, network: "FIRS Internal", status: "completed", sender: "System", receiver: "Government", description: "VAT Deduction", riskScore: 0, createdAt: "2025-02-11T14:10:00", reference: "REF-2025021111" },
    { id: "TXN-012", type: "crypto", category: "debit", routeType: "external", amount: 1000.0, currency: "POL", fee: 0.01, tax: 0, network: "Polygon", txHash: "0xpol...77", status: "processing", sender: "Amara Okafor", receiver: "Polygon Bridge", description: "Cross-chain bridge", riskScore: 55, createdAt: "2025-02-11T12:00:00", reference: "REF-2025021112" },
];

export const mockProviders: PaymentProvider[] = [
    { id: "PRV-001", name: "Paystack", type: "fiat", volume: 15400200, uptime: 99.99, status: "healthy", supportedCurrencies: ["NGN", "USD", "ZAR", "GHS"], lastPing: "2025-02-13T10:35:00" },
    { id: "PRV-002", name: "Stripe", type: "fiat", volume: 8900500, uptime: 99.95, status: "healthy", supportedCurrencies: ["USD", "EUR", "GBP", "CAD", "AUD"], lastPing: "2025-02-13T10:34:00" },
    { id: "PRV-003", name: "Flutterwave", type: "fiat", volume: 4500000, uptime: 99.80, status: "healthy", supportedCurrencies: ["NGN", "KES", "RWF", "UGX"], lastPing: "2025-02-13T10:35:00" },
    { id: "PRV-004", name: "MTN MoMo", type: "mobile_money", volume: 2000000, uptime: 98.50, status: "degraded", supportedCurrencies: ["UGX", "RWF", "ZMW"], lastPing: "2025-02-13T10:30:00" },
    { id: "PRV-005", name: "Binance Pay", type: "crypto", volume: 32500000, uptime: 100.00, status: "healthy", supportedCurrencies: ["USDT", "BTC", "ETH", "USDC"], lastPing: "2025-02-13T10:35:00" },
    { id: "PRV-006", name: "Internal", type: "fiat", volume: 55000000, uptime: 100.00, status: "healthy", supportedCurrencies: ["NGN", "USD", "EUR", "GBP"], lastPing: "2025-02-13T10:35:00" }
];

export const mockPayments: Payment[] = [
    { id: "PAY-001", method: "bank_transfer", provider: "Paystack", amount: 45000, currency: "NGN", status: "completed", sender: "James Wilson", receiver: "Apex Holdings", fee: 100, gatewayResponse: '{"status": "success", "ref": "T123456"}', createdAt: "2025-02-13T10:30:00" },
    { id: "PAY-002", method: "card", provider: "Stripe", amount: 1200, currency: "USD", status: "completed", sender: "Chen Wei", receiver: "CloudTech Inc", fee: 35.40, gatewayResponse: '{"status": "succeeded", "charge": "ch_1J2v..."}', createdAt: "2025-02-13T10:15:00" },
    { id: "PAY-003", method: "mobile_money", provider: "MTN MoMo", amount: 350000, currency: "UGX", status: "pending", sender: "Amara Okafor", receiver: "Kwame Mensah", fee: 1500, gatewayResponse: '{"status": "pending_network"}', createdAt: "2025-02-13T10:00:00" },
    { id: "PAY-004", method: "bank_transfer", provider: "Flutterwave", amount: 89500, currency: "NGN", status: "processing", sender: "Sofia Martinez", receiver: "Nordic Ventures", fee: 150, gatewayResponse: '{"status": "processing", "flw_ref": "FLW12345"}', createdAt: "2025-02-13T09:45:00" },
    { id: "PAY-005", method: "card", provider: "Stripe", amount: 5600, currency: "GBP", status: "failed", sender: "Marcus Brown", receiver: "TechFlow Ltd", fee: 0, gatewayResponse: '{"status": "failed", "decline_code": "insufficient_funds"}', createdAt: "2025-02-13T09:30:00" },
    { id: "PAY-006", method: "crypto", provider: "Internal", amount: 25000, currency: "USDT", status: "completed", sender: "David Park", receiver: "Fatima Al-Hassan", fee: 1.0, gatewayResponse: '{"status": "confirmed", "txHash": "0xabc123"}', createdAt: "2025-02-13T09:15:00" },
    { id: "PAY-007", method: "crypto", provider: "Binance Pay", amount: 15, currency: "BTC", status: "failed", sender: "Binance Wallet", receiver: "Cold Storage", fee: 0, gatewayResponse: '{"status": "rejected", "reason": "aml_flag"}', createdAt: "2025-02-13T08:00:00" },
    { id: "PAY-008", method: "bank_transfer", provider: "Paystack", amount: 1250000, currency: "NGN", status: "refunded", sender: "System", receiver: "James Wilson", fee: 0, gatewayResponse: '{"status": "reversed", "ref": "T123456_REF"}', createdAt: "2025-02-12T16:20:00" }
];

export const mockAccounts: Account[] = [
    { id: "ACC-001", holderId: "CUS-001", holderName: "James Wilson", type: "Personal", status: "active", restricted: false, createdAt: "2024-01-15T08:00:00", kycTier: "enhanced" },
    { id: "ACC-002", holderId: "CUS-002", holderName: "Amara Okafor", type: "Personal", status: "active", restricted: false, createdAt: "2024-03-22T10:15:00", kycTier: "standard" },
    { id: "ACC-003", holderId: "CUS-003", holderName: "Chen Wei", type: "Business", status: "active", restricted: false, createdAt: "2023-11-08T14:30:00", kycTier: "enhanced" },
    { id: "ACC-004", holderId: "CUS-004", holderName: "Sofia Martinez", type: "Personal", status: "frozen", restricted: true, createdAt: "2024-06-30T09:45:00", kycTier: "basic" },
    { id: "ACC-005", holderId: "CUS-005", holderName: "Kwame Asante", type: "Personal", status: "active", restricted: false, createdAt: "2024-02-14T11:20:00", kycTier: "standard" },
    { id: "ACC-006", holderId: "MER-001", holderName: "TechMart Solutions", type: "Corporate", status: "active", restricted: false, createdAt: "2023-06-15T15:00:00", kycTier: "enhanced" },
];

export const mockWallets: Wallet[] = [
    // ACC-001 (James Wilson)
    { id: "WAL-101", accountId: "ACC-001", currency: "USD", ledgerBalance: 25000.00, availableBalance: 24500.00, status: "active", type: "fiat", routingLocator: "US123456789" },
    { id: "WAL-102", accountId: "ACC-001", currency: "NGN", ledgerBalance: 5500000.00, availableBalance: 5500000.00, status: "active", type: "fiat", routingLocator: "0123456789" },
    { id: "WAL-103", accountId: "ACC-001", currency: "BTC", ledgerBalance: 0.45, availableBalance: 0.45, status: "active", type: "crypto", routingLocator: "1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2" },

    // ACC-002 (Amara Okafor)
    { id: "WAL-201", accountId: "ACC-002", currency: "NGN", ledgerBalance: 12500000.00, availableBalance: 12500000.00, status: "active", type: "fiat", routingLocator: "0987654321" },
    { id: "WAL-202", accountId: "ACC-002", currency: "EUR", ledgerBalance: 5000.00, availableBalance: 5000.00, status: "active", type: "fiat", routingLocator: "IE12BOFI90000112345678" },

    // ACC-003 (Chen Wei - Business)
    { id: "WAL-301", accountId: "ACC-003", currency: "USD", ledgerBalance: 850000.00, availableBalance: 800000.00, status: "active", type: "fiat", routingLocator: "US987654321" },
    { id: "WAL-302", accountId: "ACC-003", currency: "CNY", ledgerBalance: 250000.00, availableBalance: 250000.00, status: "active", type: "fiat", routingLocator: "CN1234567890" },
    { id: "WAL-303", accountId: "ACC-003", currency: "USDT", ledgerBalance: 45000.00, availableBalance: 45000.00, status: "active", type: "crypto", routingLocator: "T9zXvT7Axyz123" },
    { id: "WAL-304", accountId: "ACC-003", currency: "GBP", ledgerBalance: 12000.00, availableBalance: 12000.00, status: "active", type: "fiat", routingLocator: "GB12BARC20000012345678" },

    // ACC-004 (Sofia Martinez - Frozen)
    { id: "WAL-401", accountId: "ACC-004", currency: "EUR", ledgerBalance: 3200.00, availableBalance: 0.00, status: "locked", type: "fiat", routingLocator: "ES12345678901234" },
    { id: "WAL-402", accountId: "ACC-004", currency: "USD", ledgerBalance: 150.00, availableBalance: 0.00, status: "locked", type: "fiat", routingLocator: "US90123456" },

    // ACC-005 (Kwame Asante)
    { id: "WAL-501", accountId: "ACC-005", currency: "GHS", ledgerBalance: 45000.00, availableBalance: 45000.00, status: "active", type: "fiat", routingLocator: "GH12345678" },

    // ACC-006 (TechMart - Corporate)
    { id: "WAL-601", accountId: "ACC-006", currency: "USD", ledgerBalance: 4200000.00, availableBalance: 4000000.00, status: "active", type: "fiat", routingLocator: "US111222333" },
    { id: "WAL-602", accountId: "ACC-006", currency: "EUR", ledgerBalance: 500000.00, availableBalance: 450000.00, status: "active", type: "fiat", routingLocator: "DE1234567890" },
    { id: "WAL-603", accountId: "ACC-006", currency: "ETH", ledgerBalance: 12.5, availableBalance: 12.5, status: "active", type: "crypto", routingLocator: "0xabc123def456" },
];

export const mockSavings: SavingsPlan[] = [
    { id: "SAV-001", accountId: "ACC-001", product: "Fixed Deposit", principal: 25000.00, currency: "USD", interestRate: 8.5, tenureDays: 365, startDate: "2025-01-15T00:00:00", maturityDate: "2026-01-15T00:00:00", status: "active", accruedInterest: 1062.50, autoRenew: true },
    { id: "SAV-002", accountId: "ACC-002", product: "High-Yield Savings", principal: 5000000.00, currency: "NGN", interestRate: 6.0, tenureDays: 0, startDate: "2024-06-01T00:00:00", status: "active", accruedInterest: 250000.00, autoRenew: false },
    { id: "SAV-003", accountId: "ACC-003", product: "Goal Savings", principal: 15000.00, currency: "GBP", interestRate: 5.5, tenureDays: 180, startDate: "2025-02-12T00:00:00", maturityDate: "2025-08-12T00:00:00", status: "active", accruedInterest: 412.50, autoRenew: false },
    { id: "SAV-004", accountId: "ACC-004", product: "Fixed Deposit", principal: 100000.00, currency: "EUR", interestRate: 10.0, tenureDays: 730, startDate: "2025-02-01T00:00:00", maturityDate: "2027-02-01T00:00:00", status: "active", accruedInterest: 5000.00, autoRenew: true },
    { id: "SAV-005", accountId: "ACC-005", product: "Goal Savings", principal: 8000.00, currency: "USD", interestRate: 6.0, tenureDays: 90, startDate: "2024-10-01T00:00:00", maturityDate: "2024-12-30T00:00:00", status: "matured", accruedInterest: 120.00, autoRenew: false },
    { id: "SAV-006", accountId: "ACC-001", product: "Fixed Deposit", principal: 10000.00, currency: "USD", interestRate: 7.5, tenureDays: 180, startDate: "2024-05-01T00:00:00", maturityDate: "2024-11-01T00:00:00", status: "liquidated", accruedInterest: 0.00, autoRenew: false },
    { id: "SAV-007", accountId: "ACC-006", product: "High-Yield Savings", principal: 250000.00, currency: "USD", interestRate: 4.5, tenureDays: 0, startDate: "2025-01-01T00:00:00", status: "active", accruedInterest: 2812.50, autoRenew: false },
];

export const mockMerchants: Merchant[] = [
    { id: "MER-001", name: "TechMart Solutions", category: "Electronics", status: "active", verified: true, totalTransactions: 45230, totalRevenue: 2340000, riskScore: 8, createdAt: "2023-06-15", email: "info@techmart.com", country: "United States" },
    { id: "MER-002", name: "AfriPay Networks", category: "Financial Services", status: "active", verified: true, totalTransactions: 128500, totalRevenue: 8900000, riskScore: 12, createdAt: "2023-03-10", email: "ops@afripay.com", country: "Nigeria" },
    { id: "MER-003", name: "GreenLeaf Organics", category: "Food & Beverage", status: "pending", verified: false, totalTransactions: 0, totalRevenue: 0, riskScore: 0, createdAt: "2025-02-01", email: "hello@greenleaf.com", country: "Kenya" },
    { id: "MER-004", name: "CloudServe Pro", category: "Technology", status: "active", verified: true, totalTransactions: 67800, totalRevenue: 5600000, riskScore: 5, createdAt: "2023-09-22", email: "support@cloudserve.com", country: "UK" },
    { id: "MER-005", name: "SwiftLogistics Co", category: "Logistics", status: "suspended", verified: true, totalTransactions: 23400, totalRevenue: 1200000, riskScore: 68, createdAt: "2024-01-05", email: "ops@swiftlog.com", country: "South Africa" },
    { id: "MER-006", name: "MediCare Plus", category: "Healthcare", status: "active", verified: true, totalTransactions: 89200, totalRevenue: 7200000, riskScore: 3, createdAt: "2023-04-18", email: "admin@medicare.com", country: "India" },
];

export const mockBusinesses: Business[] = [
    { id: "BUS-001", name: "Apex Holdings Ltd", type: "Corporation", registrationNumber: "RC-2023-001", kybStatus: "approved", directors: ["John Obi", "Sarah Chen"], status: "active", createdAt: "2023-05-15", country: "Nigeria", email: "contact@apexholdings.ng", phone: "+234 801 234 5678", address: "14 Victoria Island, Lagos", industry: "Trading" },
    { id: "BUS-002", name: "TechNova Solutions", type: "LLC", registrationNumber: "EIN-88-12345", kybStatus: "pending", directors: ["Michael Ross"], status: "active", createdAt: "2024-01-20", country: "United States", email: "info@technovasol.com", phone: "+1 415 555 0192", address: "100 Market St, San Francisco, CA", industry: "IT" },
    { id: "BUS-003", name: "Global Trade Partners", type: "Partnership", registrationNumber: "CR-0099-22", kybStatus: "review", directors: ["Liam Neeson", "Emma Watson"], status: "suspended", createdAt: "2022-11-05", country: "United Kingdom", email: "admin@globaltrade.co.uk", phone: "+44 20 7946 0958", address: "32 London Bridge St, London", industry: "Ecommerce" },
    { id: "BUS-004", name: "EcoEnergy Group", type: "PLC", registrationNumber: "PLC-045-89", kybStatus: "rejected", directors: ["David Park"], status: "inactive", createdAt: "2024-03-10", country: "Nigeria", email: "compliance@ecoenergy.ng", phone: "+234 902 345 6789", address: "40 Abuja Way, FCT", industry: "Energy" },
    { id: "BUS-005", name: "P2P Ventures", type: "LLC", registrationNumber: "EIN-88-66221", kybStatus: "approved", directors: ["Sarah Johnson", "Alex Kumar"], status: "active", createdAt: "2023-08-30", country: "United States", email: "hello@p2pventures.net", phone: "+1 212 555 0101", address: "7 World Trade Center, New York, NY", industry: "P2P Platform" },
];

export const mockLoans: Loan[] = [
    { id: "LN-001", accountId: "ACC-001", borrower: "James Wilson", amount: 25000, interestRate: 8.5, term: 24, status: "active", creditScore: 750, disbursementDate: "2024-06-15", nextPaymentDate: "2025-03-15", outstandingBalance: 18750, purpose: "Home Renovation", collateral: "Property Lien", repaymentSchedule: "Monthly" },
    { id: "LN-002", accountId: "ACC-002", borrower: "Amara Okafor", amount: 50000, interestRate: 7.2, term: 36, status: "active", creditScore: 820, disbursementDate: "2024-03-01", nextPaymentDate: "2025-03-01", outstandingBalance: 38200, purpose: "Business Expansion", collateral: "None", repaymentSchedule: "Monthly" },
    { id: "LN-003", accountId: "ACC-005", borrower: "Kwame Asante", amount: 15000, interestRate: 9.0, term: 12, status: "pending", creditScore: 680, disbursementDate: "", nextPaymentDate: "", outstandingBalance: 15000, purpose: "Medical Emergency", collateral: "None", repaymentSchedule: "Weekly" },
    { id: "LN-004", accountId: "ACC-004", borrower: "Priya Sharma", amount: 100000, interestRate: 6.5, term: 48, status: "approved", creditScore: 890, disbursementDate: "", nextPaymentDate: "", outstandingBalance: 100000, purpose: "Equipment Purchase", collateral: "Leased Equipment", repaymentSchedule: "Monthly" },
    { id: "LN-005", accountId: "ACC-003", borrower: "Marcus Brown", amount: 8000, interestRate: 12.0, term: 6, status: "defaulted", creditScore: 520, disbursementDate: "2024-08-01", nextPaymentDate: "2025-01-01", outstandingBalance: 6800, purpose: "Personal Expenses", collateral: "None", repaymentSchedule: "Lump Sum" },
    { id: "LN-006", accountId: "ACC-006", borrower: "TechMart Solutions", amount: 35000, interestRate: 7.8, term: 24, status: "completed", creditScore: 770, disbursementDate: "2023-01-15", nextPaymentDate: "", outstandingBalance: 0, purpose: "Working Capital", collateral: "Corporate Guarantee", repaymentSchedule: "Monthly" },
];

export const mockCards: Card[] = [
    { id: "CRD-001", accountId: "ACC-001", holder: "James Wilson", type: "physical", network: "visa", lastFour: "4532", status: "active", spendLimit: 10000, currentSpend: 3450, expiryDate: "2027-06", createdAt: "2024-06-15", billingAddress: "7A Admiralty Way, Lekki" },
    { id: "CRD-002", accountId: "ACC-002", holder: "Amara Okafor", type: "virtual", network: "mastercard", lastFour: "8821", status: "active", spendLimit: 25000, currentSpend: 12800, expiryDate: "2027-03", createdAt: "2024-03-10" },
    { id: "CRD-003", accountId: "ACC-003", holder: "Chen Wei", type: "physical", network: "verve", lastFour: "7756", status: "frozen", spendLimit: 50000, currentSpend: 48900, expiryDate: "2026-12", createdAt: "2023-12-05", billingAddress: "Block 14, Victoria Island" },
    { id: "CRD-004", accountId: "ACC-004", holder: "Sofia Martinez", type: "virtual", network: "mastercard", lastFour: "3344", status: "blocked", spendLimit: 5000, currentSpend: 0, expiryDate: "2026-09", createdAt: "2024-09-20" },
    { id: "CRD-005", accountId: "ACC-005", holder: "Fatima Al-Hassan", type: "physical", network: "visa", lastFour: "9912", status: "pending", spendLimit: 100000, currentSpend: 0, expiryDate: "2028-01", createdAt: "2024-01-15", billingAddress: "Ahmadu Bello Way, Abuja" },
    { id: "CRD-006", accountId: "ACC-006", holder: "TechMart Solutions", type: "virtual", network: "verve", lastFour: "1192", status: "active", spendLimit: 500000, currentSpend: 250000, expiryDate: "2025-11", createdAt: "2024-11-20" },
];

export const mockReports: Report[] = [
    { id: "RPT-001", name: "Monthly Financial Summary", type: "Financial", frequency: "Monthly", lastGenerated: "2025-02-01", status: "completed", format: "PDF" },
    { id: "RPT-002", name: "Transaction Volume Report", type: "Operations", frequency: "Daily", lastGenerated: "2025-02-13", status: "completed", format: "CSV" },
    { id: "RPT-003", name: "Risk Assessment Report", type: "Compliance", frequency: "Weekly", lastGenerated: "2025-02-10", status: "completed", format: "PDF" },
    { id: "RPT-004", name: "Customer Acquisition Target", type: "Growth", frequency: "Monthly", lastGenerated: "2025-02-01", status: "completed", format: "Excel" },
    { id: "RPT-005", name: "AML Framework Compliance", type: "Regulatory", frequency: "Quarterly", lastGenerated: "2025-01-15", status: "completed", format: "PDF" },
    { id: "RPT-006", name: "System Uptime Diagnostics", type: "Technical", frequency: "Daily", lastGenerated: "2025-02-13", status: "generating", format: "PDF" },
    { id: "RPT-007", name: "Revenue Breakdown Matrix", type: "Financial", frequency: "Weekly", lastGenerated: "2025-02-10", status: "scheduled", format: "Excel" },
    { id: "RPT-008", name: "Blocked Issuance Operations", type: "Operations", frequency: "Daily", lastGenerated: "2025-02-13", status: "failed", format: "CSV" },
];

export const mockSupportTickets: SupportTicket[] = [
    { id: "TKT-001", subject: "Unable to complete international transfer", customer: "James Wilson", category: "Transactions", priority: "high", status: "open", assignee: "Alex Kumar", createdAt: "2025-02-13T08:00:00", updatedAt: "2025-02-13T08:00:00", slaDeadline: "2025-02-13T16:00:00" },
    { id: "TKT-002", subject: "KYC verification stuck in review", customer: "Amara Okafor", category: "KYC", priority: "medium", status: "in-progress", assignee: "Maria Santos", createdAt: "2025-02-12T14:30:00", updatedAt: "2025-02-13T09:15:00", slaDeadline: "2025-02-14T14:30:00" },
    { id: "TKT-003", subject: "Unauthorized transaction on my account", customer: "Chen Wei", category: "Fraud", priority: "critical", status: "escalated", assignee: "David Park", createdAt: "2025-02-13T06:45:00", updatedAt: "2025-02-13T07:30:00", slaDeadline: "2025-02-13T10:45:00" },
    { id: "TKT-004", subject: "Card not working at POS terminal", customer: "Sofia Martinez", category: "Cards", priority: "medium", status: "open", assignee: "Unassigned", createdAt: "2025-02-13T10:00:00", updatedAt: "2025-02-13T10:00:00", slaDeadline: "2025-02-14T10:00:00" },
    { id: "TKT-005", subject: "Loan repayment schedule inquiry", customer: "Priya Sharma", category: "Loans", priority: "low", status: "resolved", assignee: "Alex Kumar", createdAt: "2025-02-11T11:00:00", updatedAt: "2025-02-12T16:00:00", slaDeadline: "2025-02-13T11:00:00" },
    { id: "TKT-006", subject: "Request for account statement", customer: "Kwame Asante", category: "Accounts", priority: "low", status: "closed", assignee: "Maria Santos", createdAt: "2025-02-10T09:00:00", updatedAt: "2025-02-11T14:00:00", slaDeadline: "2025-02-12T09:00:00" },
];

export const mockAuditLogs: AuditLog[] = [
    { id: "LOG-001", action: "User Role Updated", performedBy: "Sarah Johnson", target: "Alex Kumar", details: "Changed role from 'Support Agent' to 'Senior Support Agent'", timestamp: "2025-02-13T10:30:00", ip: "192.168.1.105", device: "Chrome / macOS" },
    { id: "LOG-002", action: "Account Frozen", performedBy: "David Park", target: "CUS-004 (Sofia Martinez)", details: "Froze account due to suspicious activity", timestamp: "2025-02-13T09:15:00", ip: "10.0.0.52", device: "Firefox / Windows" },
    { id: "LOG-003", action: "Transaction Reversed", performedBy: "Sarah Johnson", target: "TXN-010", details: "Reversed disputed payment of $890", timestamp: "2025-02-13T08:45:00", ip: "192.168.1.105", device: "Chrome / macOS" },
    { id: "LOG-004", action: "Permission Created", performedBy: "Sarah Johnson", target: "loans:approve", details: "Created new permission for loan approval workflow", timestamp: "2025-02-12T16:30:00", ip: "192.168.1.105", device: "Chrome / macOS" },
    { id: "LOG-005", action: "Merchant Suspended", performedBy: "Maria Santos", target: "MER-005 (SwiftLogistics Co)", details: "Suspended due to high risk score (68)", timestamp: "2025-02-12T14:00:00", ip: "10.0.0.78", device: "Safari / macOS" },
    { id: "LOG-006", action: "Feature Flag Toggled", performedBy: "Sarah Johnson", target: "new-payment-flow", details: "Enabled feature flag in production (100%)", timestamp: "2025-02-12T11:00:00", ip: "192.168.1.105", device: "Chrome / macOS" },
    { id: "LOG-007", action: "Bulk Export", performedBy: "Alex Kumar", target: "Transactions Report", details: "Exported 45,000 transactions for audit period Q4-2024", timestamp: "2025-02-12T09:30:00", ip: "10.0.0.45", device: "Chrome / Windows" },
    { id: "LOG-008", action: "System Config Updated", performedBy: "Sarah Johnson", target: "FX Spread Config", details: "Updated USD/NGN spread from 1.5% to 1.2%", timestamp: "2025-02-11T17:00:00", ip: "192.168.1.105", device: "Chrome / macOS" },
];

export const mockRoles: Role[] = [
    { id: "ROLE-001", name: "Super Admin", description: "Full system access with all permissions", permissions: ["*"], userCount: 2, createdAt: "2023-01-01", isSystem: true },
    { id: "ROLE-002", name: "Financial Controller", description: "Manages transactions, loans, and financial operations", permissions: ["transactions:*", "loans:*", "accounts:*", "treasury:*"], userCount: 5, createdAt: "2023-01-15", isSystem: true },
    { id: "ROLE-003", name: "Compliance Officer", description: "Handles compliance, AML, and audit operations", permissions: ["compliance:*", "audit:read", "fraud:read", "customers:read"], userCount: 3, createdAt: "2023-02-01", isSystem: true },
    { id: "ROLE-004", name: "Support Agent", description: "Customer support and ticket management", permissions: ["support:*", "customers:read", "transactions:read"], userCount: 12, createdAt: "2023-03-01", isSystem: false },
    { id: "ROLE-005", name: "Risk Analyst", description: "Monitors fraud, risk assessments, and security", permissions: ["fraud:*", "compliance:read", "transactions:read", "customers:read"], userCount: 4, createdAt: "2023-04-01", isSystem: false },
    { id: "ROLE-006", name: "HR Manager", description: "Manages employee records and HR operations", permissions: ["hr:*", "payroll:*", "staff:read"], userCount: 2, createdAt: "2023-05-01", isSystem: false },
];

export const mockPermissions: Permission[] = [
    { id: "PERM-001", name: "transactions:read", description: "View transactions", resource: "Transactions", action: "read" },
    { id: "PERM-002", name: "transactions:create", description: "Create transactions", resource: "Transactions", action: "create" },
    { id: "PERM-003", name: "transactions:approve", description: "Approve transactions", resource: "Transactions", action: "approve" },
    { id: "PERM-004", name: "customers:read", description: "View customer profiles", resource: "Customers", action: "read" },
    { id: "PERM-005", name: "customers:update", description: "Update customer information", resource: "Customers", action: "update" },
    { id: "PERM-006", name: "loans:create", description: "Create loan applications", resource: "Loans", action: "create" },
    { id: "PERM-007", name: "loans:approve", description: "Approve loan applications", resource: "Loans", action: "approve" },
    { id: "PERM-008", name: "compliance:manage", description: "Manage compliance settings", resource: "Compliance", action: "manage" },
    { id: "PERM-009", name: "fraud:read", description: "View fraud alerts", resource: "Fraud", action: "read" },
    { id: "PERM-010", name: "staff:manage", description: "Manage staff accounts", resource: "Staff", action: "manage" },
];

export const mockFxRates: FxRate[] = [
    { id: "FX-001", baseCurrency: "USD", quoteCurrency: "NGN", rate: 1580.50, spread: 1.2, effectiveRate: 1599.46, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-002", baseCurrency: "USD", quoteCurrency: "GBP", rate: 0.7892, spread: 0.3, effectiveRate: 0.7916, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-003", baseCurrency: "USD", quoteCurrency: "EUR", rate: 0.9245, spread: 0.25, effectiveRate: 0.9268, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-004", baseCurrency: "USD", quoteCurrency: "GHS", rate: 15.82, spread: 1.5, effectiveRate: 16.06, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-005", baseCurrency: "USD", quoteCurrency: "ZAR", rate: 18.45, spread: 0.8, effectiveRate: 18.60, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-006", baseCurrency: "USD", quoteCurrency: "KES", rate: 153.20, spread: 1.0, effectiveRate: 154.73, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-007", baseCurrency: "GBP", quoteCurrency: "NGN", rate: 2002.30, spread: 1.5, effectiveRate: 2032.34, lastUpdated: "2025-02-13T10:30:00" },
    { id: "FX-008", baseCurrency: "EUR", quoteCurrency: "NGN", rate: 1709.35, spread: 1.4, effectiveRate: 1733.28, lastUpdated: "2025-02-13T10:30:00" },
];

export const mockGroups = [
    { id: "GRP-001", name: "Engineering / Tech Team", description: "Internal development team", roles: ["Super Admin", "Backend Developer"], users: ["Alex Kumar", "Aisha Mohammed"] },
    { id: "GRP-002", name: "Risk & Compliance", description: "Roles for risk management and regulatory compliance", roles: ["Compliance Officer", "Risk Analyst"], users: ["David Park"] },
    { id: "GRP-003", name: "Customer Support", description: "All customer-facing support roles", roles: ["Support Agent", "Senior Support Agent"], users: ["Maria Santos", "David O'Brien", "Sarah Chen"] },
    { id: "GRP-004", name: "Executive Suite", description: "C-Level administration and platform management", roles: ["Super Admin", "Financial Controller"], users: ["Sarah Johnson"] },
];

export const mockDepartments = [
    { id: "DEPT-001", name: "Executive", head: "Sarah Johnson", headcount: 4 },
    { id: "DEPT-002", name: "Engineering", head: "Aisha Mohammed", headcount: 45 },
    { id: "DEPT-003", name: "Risk & Compliance", head: "David Park", headcount: 12 },
    { id: "DEPT-004", name: "Support", head: "Maria Santos", headcount: 80 },
    { id: "DEPT-005", name: "Finance", head: "Tom O'Brien", headcount: 18 },
];

export const mockInvestments: Investment[] = [
    { id: "INV-001", accountId: "ACC-001", investor: "Fatima Al-Hassan", product: "Fixed Deposit - 12M", assetClass: "Fixed Income", amount: 100000, currentValue: 106500, yield: 6.5, riskLevel: "low", status: "active", startDate: "2024-08-01", maturityDate: "2025-08-01", autoReinvest: true },
    { id: "INV-002", accountId: "ACC-002", investor: "Chen Wei", product: "Treasury Bills - 90D", assetClass: "Fixed Income", amount: 500000, currentValue: 506250, yield: 5.0, riskLevel: "low", status: "active", startDate: "2025-01-15", maturityDate: "2025-04-15", autoReinvest: false },
    { id: "INV-003", accountId: "ACC-003", investor: "Priya Sharma", product: "Mutual Fund - Global Growth", assetClass: "Mutual Funds", amount: 75000, currentValue: 82350, yield: 9.8, riskLevel: "high", status: "active", startDate: "2024-03-01", maturityDate: "2026-03-01", autoReinvest: true },
    { id: "INV-004", accountId: "ACC-004", investor: "James Wilson", product: "Corporate Bond - Series B", assetClass: "Fixed Income", amount: 25000, currentValue: 25750, yield: 6.0, riskLevel: "medium", status: "matured", startDate: "2024-06-01", maturityDate: "2024-12-01", autoReinvest: false },
    { id: "INV-005", accountId: "ACC-005", investor: "Elena Rodriguez", product: "S&P 500 ETF Target", assetClass: "Equities", amount: 250000, currentValue: 281200, yield: 12.48, riskLevel: "high", status: "active", startDate: "2023-11-01", maturityDate: "2028-11-01", autoReinvest: true },
    { id: "INV-006", accountId: "ACC-006", investor: "TechMart Solutions Corporate", product: "Commercial Real Estate Trust", assetClass: "Real Estate", amount: 1200000, currentValue: 1285000, yield: 7.08, riskLevel: "medium", status: "active", startDate: "2024-01-15", maturityDate: "2029-01-15", autoReinvest: false },
];

export const mockEmployees: Employee[] = [
    { id: "EMP-001", name: "Sarah Johnson", email: "sarah.j@fundy.com", department: "Executive", position: "CEO", status: "active", hireDate: "2022-01-15", manager: "", phone: "+1-555-0101", dateOfBirth: "1985-03-12", gender: "female", nationality: "American", maritalStatus: "married", stateOfOrigin: "California", address: "12 Sunset Blvd", city: "San Francisco", state: "CA", country: "United States", emergencyContactName: "Robert Johnson", emergencyContactPhone: "+1-555-0102", emergencyContactRelation: "Spouse", bankName: "Chase Bank", bankAccountNumber: "****4521", bankAccountName: "Sarah Johnson", bankSortCode: "021000021", bloodGroup: "O+", genotype: "AA", allergies: ["Penicillin"], medicalConditions: "None", disabilityStatus: "none", nextOfKinName: "Robert Johnson", nextOfKinRelationship: "Spouse", nextOfKinPhone: "+1-555-0102", nextOfKinAddress: "12 Sunset Blvd, San Francisco, CA", skills: ["Leadership", "Strategy", "Fintech", "Product"], certifications: ["MBA - Harvard", "CFA Level 3"], educationLevel: "Masters", institution: "Harvard Business School", yearsOfExperience: 15, cvSummary: "Seasoned fintech executive with 15+ years leading high-growth financial platforms across the US and Africa." },
    { id: "EMP-002", name: "Alex Kumar", email: "alex.k@fundy.com", department: "Support", position: "Senior Support Agent", status: "active", hireDate: "2023-03-01", manager: "David Park", phone: "+44-7700-900123", dateOfBirth: "1992-07-24", gender: "male", nationality: "British-Indian", maritalStatus: "single", address: "8 Baker Street", city: "London", country: "United Kingdom", emergencyContactName: "Priya Kumar", emergencyContactPhone: "+44-7700-900124", emergencyContactRelation: "Mother", bankName: "Barclays Bank", bankAccountNumber: "****8821", bankAccountName: "Alex Kumar", bankSortCode: "20-00-00", bloodGroup: "A+", genotype: "AS", allergies: [], medicalConditions: "None", disabilityStatus: "none", nextOfKinName: "Priya Kumar", nextOfKinRelationship: "Mother", nextOfKinPhone: "+44-7700-900124", nextOfKinAddress: "8 Baker Street, London", skills: ["Customer Service", "CRM", "Conflict Resolution", "Data Analysis"], certifications: ["ITIL Foundation", "Zendesk Certified"], educationLevel: "Bachelors", institution: "University of Manchester", yearsOfExperience: 4, cvSummary: "Dedicated support professional with expertise in fintech customer operations and high-volume ticket resolution." },
    { id: "EMP-003", name: "Maria Santos", email: "maria.s@fundy.com", department: "Support", position: "Support Agent", status: "active", hireDate: "2023-08-15", manager: "David Park", phone: "+34-612-345-678", dateOfBirth: "1995-11-05", gender: "female", nationality: "Spanish", maritalStatus: "single", address: "Calle Gran Via 45", city: "Madrid", country: "Spain", emergencyContactName: "Carlos Santos", emergencyContactPhone: "+34-612-345-679", emergencyContactRelation: "Father", bankName: "Santander", bankAccountNumber: "****3344", bankAccountName: "Maria Santos", bloodGroup: "B+", genotype: "AA", allergies: ["Latex"], medicalConditions: "None", disabilityStatus: "none", nextOfKinName: "Carlos Santos", nextOfKinRelationship: "Father", nextOfKinPhone: "+34-612-345-679", nextOfKinAddress: "Calle Gran Via 45, Madrid", skills: ["Spanish", "English", "Customer Support", "Ticketing"], certifications: ["B.Sc Computer Science"], educationLevel: "Bachelors", institution: "Universidad Complutense", yearsOfExperience: 2, cvSummary: "Bilingual support agent with strong interpersonal skills and experience in financial services customer care." },
    { id: "EMP-004", name: "David Park", email: "david.p@fundy.com", department: "Risk & Compliance", position: "Head of Risk", status: "active", hireDate: "2022-06-01", manager: "Sarah Johnson", phone: "+82-10-1234-5678", dateOfBirth: "1983-04-18", gender: "male", nationality: "Korean", maritalStatus: "married", address: "14 Gangnam-gu", city: "Seoul", country: "South Korea", emergencyContactName: "Ji-Yeon Park", emergencyContactPhone: "+82-10-1234-5679", emergencyContactRelation: "Spouse", bankName: "Kookmin Bank", bankAccountNumber: "****7756", bankAccountName: "David Park", bloodGroup: "AB+", genotype: "AA", allergies: [], medicalConditions: "Hypertension - managed", disabilityStatus: "none", nextOfKinName: "Ji-Yeon Park", nextOfKinRelationship: "Spouse", nextOfKinPhone: "+82-10-1234-5679", nextOfKinAddress: "14 Gangnam-gu, Seoul", skills: ["AML", "Risk Management", "Compliance", "KYC", "Fraud Detection"], certifications: ["CAMS", "FRM (GARP)", "MBA - KAIST"], educationLevel: "Masters", institution: "KAIST Graduate School", yearsOfExperience: 12, cvSummary: "Expert risk and compliance professional with deep expertise in AML frameworks, regulatory reporting, and fraud prevention across global fintech ecosystems." },
    { id: "EMP-005", name: "Aisha Mohammed", email: "aisha.m@fundy.com", department: "Engineering", position: "Lead Engineer", status: "active", hireDate: "2022-04-10", manager: "Sarah Johnson", phone: "+234-802-345-6789", dateOfBirth: "1990-09-30", gender: "female", nationality: "Nigerian", maritalStatus: "single", stateOfOrigin: "Kano", address: "15 Wuse Zone 4", city: "Abuja", state: "FCT", country: "Nigeria", emergencyContactName: "Musa Mohammed", emergencyContactPhone: "+234-802-345-6780", emergencyContactRelation: "Brother", bankName: "Zenith Bank", bankAccountNumber: "****9912", bankAccountName: "Aisha Mohammed", bankSortCode: "057", bloodGroup: "O-", genotype: "AS", allergies: ["Sulfa drugs"], medicalConditions: "None", disabilityStatus: "none", nextOfKinName: "Musa Mohammed", nextOfKinRelationship: "Brother", nextOfKinPhone: "+234-802-345-6780", nextOfKinAddress: "15 Wuse Zone 4, Abuja", skills: ["TypeScript", "Node.js", "PostgreSQL", "Kafka", "Redis", "System Design"], certifications: ["AWS Solutions Architect", "Google Cloud Professional", "B.Eng. Computer Engineering"], educationLevel: "Bachelors", institution: "University of Lagos", yearsOfExperience: 8, cvSummary: "Full-stack engineer and technical lead specialising in scalable distributed systems for high-throughput fintech platforms." },
    { id: "EMP-006", name: "Tom O'Brien", email: "tom.ob@fundy.com", department: "Finance", position: "Financial Controller", status: "on-leave", hireDate: "2023-01-20", manager: "Sarah Johnson", phone: "+353-1-234-5678", dateOfBirth: "1980-12-01", gender: "male", nationality: "Irish", maritalStatus: "divorced", address: "22 Grafton Street", city: "Dublin", country: "Ireland", emergencyContactName: "Claire O'Brien", emergencyContactPhone: "+353-1-234-5679", emergencyContactRelation: "Sister", bankName: "Bank of Ireland", bankAccountNumber: "****1192", bankAccountName: "Tom O'Brien", bankSortCode: "90-00-17", bloodGroup: "A-", genotype: "AA", allergies: [], medicalConditions: "Recovering from knee surgery", disabilityStatus: "none", nextOfKinName: "Claire O'Brien", nextOfKinRelationship: "Sister", nextOfKinPhone: "+353-1-234-5679", nextOfKinAddress: "22 Grafton Street, Dublin", skills: ["Financial Reporting", "Treasury Management", "IFRS", "Excel", "SAP"], certifications: ["ACCA", "CPA Ireland"], educationLevel: "Masters", institution: "University College Dublin", yearsOfExperience: 14, cvSummary: "Chartered accountant with deep expertise in financial controls, treasury operations, and regulatory reporting for fintech groups." },
];

export const mockFeatureFlags: FeatureFlag[] = [
    { id: "FF-001", name: "new-payment-flow", description: "Redesigned payment flow with improved UX", enabled: true, rolloutPercentage: 100, environment: "production", lastModified: "2025-02-12T11:00:00", modifiedBy: "Sarah Johnson" },
    { id: "FF-002", name: "ai-fraud-detection", description: "ML-based fraud detection engine v2", enabled: true, rolloutPercentage: 50, environment: "production", lastModified: "2025-02-10T14:00:00", modifiedBy: "Aisha Mohammed" },
    { id: "FF-003", name: "instant-fx-conversion", description: "Real-time currency conversion at point of sale", enabled: false, rolloutPercentage: 0, environment: "staging", lastModified: "2025-02-08T09:00:00", modifiedBy: "Aisha Mohammed" },
    { id: "FF-004", name: "biometric-login", description: "Biometric authentication for mobile app", enabled: true, rolloutPercentage: 25, environment: "production", lastModified: "2025-02-05T16:00:00", modifiedBy: "David Park" },
    { id: "FF-005", name: "crypto-wallet", description: "Cryptocurrency wallet integration", enabled: true, rolloutPercentage: 100, environment: "development", lastModified: "2025-01-28T10:00:00", modifiedBy: "Aisha Mohammed" },
];

export const mockIntegrations: Integration[] = [
    { id: "INT-001", name: "Paystack", provider: "Paystack", type: "Payment Gateway", status: "healthy", uptime: 99.98, lastHealthCheck: "2025-02-13T10:29:00", apiVersion: "v2.1" },
    { id: "INT-002", name: "Flutterwave", provider: "Flutterwave", type: "Payment Gateway", status: "healthy", uptime: 99.95, lastHealthCheck: "2025-02-13T10:28:00", apiVersion: "v3.0" },
    { id: "INT-003", name: "Smile Identity", provider: "Smile Identity", type: "KYC Provider", status: "healthy", uptime: 99.90, lastHealthCheck: "2025-02-13T10:27:00", apiVersion: "v1.5" },
    { id: "INT-004", name: "Twilio", provider: "Twilio", type: "SMS/Communication", status: "degraded", uptime: 98.50, lastHealthCheck: "2025-02-13T10:25:00", apiVersion: "v2.0" },
    { id: "INT-005", name: "AWS SES", provider: "Amazon", type: "Email Service", status: "healthy", uptime: 99.99, lastHealthCheck: "2025-02-13T10:30:00", apiVersion: "v2" },
    { id: "INT-006", name: "Chainalysis", provider: "Chainalysis", type: "Compliance/AML", status: "healthy", uptime: 99.92, lastHealthCheck: "2025-02-13T10:26:00", apiVersion: "v3.2" },
    { id: "INT-007", name: "Redis Cloud", provider: "Redis Labs", type: "Cache/Queue", status: "healthy", uptime: 99.99, lastHealthCheck: "2025-02-13T10:30:00", apiVersion: "v7.0" },
    { id: "INT-008", name: "OpenAI", provider: "OpenAI", type: "AI/ML", status: "down", uptime: 95.20, lastHealthCheck: "2025-02-13T09:15:00", apiVersion: "v1" },
];

export const mockInsurancePolicies: InsurancePolicy[] = [
    { id: "INS-001", accountId: "ACC-001", holder: "James Wilson", type: "Vehicle", assetIdentifier: "2023 Tesla Model 3 (ABC-1234)", planName: "Premium", provider: "AutoGuard Comprehensive", premium: 125.00, billingCycle: "Monthly", coverage: 45000, status: "active", claimStatus: "none", startDate: "2024-06-01", endDate: "2025-06-01" },
    { id: "INS-002", accountId: "ACC-002", holder: "Amara Okafor", type: "Gadget", assetIdentifier: "iPhone 15 Pro Max 512GB", planName: "Basic", provider: "ScreenProtect+", premium: 12.50, billingCycle: "Monthly", coverage: 1500, status: "active", claimStatus: "under_review", claimAmount: 1100, startDate: "2024-11-15", endDate: "2025-11-15" },
    { id: "INS-003", accountId: "ACC-003", holder: "Chen Wei", type: "Health", assetIdentifier: "Family HMO Plan (Gold Tier)", planName: "Platinum", provider: "CarePlus Med", premium: 350.00, billingCycle: "Monthly", coverage: 250000, status: "active", claimStatus: "paid", claimAmount: 4250, startDate: "2023-01-01", endDate: "2025-12-31" },
    { id: "INS-004", accountId: "ACC-004", holder: "Sofia Martinez", type: "Travel", assetIdentifier: "Europe Multitrip Schengen", planName: "Premium", provider: "Atlas Travel Insure", premium: 250.00, billingCycle: "Annual", coverage: 1000000, status: "expired", claimStatus: "none", startDate: "2023-02-10", endDate: "2024-02-10" },
    { id: "INS-005", accountId: "ACC-005", holder: "Kwame Asante", type: "Property", assetIdentifier: "4-Bed Duplex, Kumasi Estate", planName: "Basic", provider: "HomeShield Trust", premium: 4500.00, billingCycle: "Annual", coverage: 250000, status: "lapsed", claimStatus: "none", startDate: "2023-05-15", endDate: "2024-05-15" },
    { id: "INS-006", accountId: "ACC-006", holder: "TechMart Solutions Corporate", type: "Life", assetIdentifier: "Key Executive Life (CEO)", planName: "Platinum", provider: "Prudential Life", premium: 1200.00, billingCycle: "Monthly", coverage: 5000000, status: "active", claimStatus: "rejected", claimAmount: 5000000, startDate: "2022-09-01", endDate: "2032-09-01" },
    { id: "INS-007", accountId: "ACC-001", holder: "James Wilson", type: "Gadget", assetIdentifier: "MacBook Pro 16 M3 Max", planName: "Premium", provider: "AppleCare Broker", premium: 85.00, billingCycle: "Annual", coverage: 3500, status: "suspended", claimStatus: "under_review", claimAmount: 3500, startDate: "2024-01-10", endDate: "2025-01-10" },
    { id: "INS-008", accountId: "ACC-006", holder: "GreenLeaf Organics", type: "Property", assetIdentifier: "Commercial Warehouse (Lagos HQ)", planName: "Platinum", provider: "HomeShield Trust", premium: 12500.00, billingCycle: "Annual", coverage: 5000000, status: "pending_approval", claimStatus: "none", startDate: "", endDate: "" }
];

export const mockInsuranceServices: InsuranceService[] = [
    { 
        id: "SRV-INS-01", name: "ScreenProtect+", description: "Comprehensive coverage against screen-cracks, water damage, and theft for smartphone devices.", category: "Gadget", underwriter: "AppleCare Broker", billingCycle: "Monthly", brokerFeeRate: 2.5, activePoliciesCount: 14050, isActive: true, createdAt: "2023-01-15T08:00:00",
        complianceRules: { minimumKycTier: "basic", amlCheckRequired: false },
        plans: [
            { id: "P-1", name: "Basic", basePremium: 8.50, maxCoverage: 800, deductibleRate: 15, isActive: true },
            { id: "P-2", name: "Premium", basePremium: 15.00, maxCoverage: 2500, deductibleRate: 10, isActive: true },
            { id: "P-3", name: "Platinum (No Deductible)", basePremium: 25.00, maxCoverage: 3500, deductibleRate: 0, isActive: true }
        ]
    },
    { 
        id: "SRV-INS-02", name: "AutoGuard Comprehensive", description: "Bumper-to-bumper vehicle insurance handling third-party liability and gross damage.", category: "Vehicle", underwriter: "AutoGuard Risk", billingCycle: "Monthly", brokerFeeRate: 3.5, activePoliciesCount: 8200, isActive: true, createdAt: "2022-11-20T10:30:00",
        complianceRules: { minimumKycTier: "standard", amlCheckRequired: false },
        plans: [
            { id: "P-4", name: "Liability Only (Basic)", basePremium: 35.00, maxCoverage: 15000, deductibleRate: 20, isActive: true },
            { id: "P-5", name: "Comprehensive (Premium)", basePremium: 105.00, maxCoverage: 55000, deductibleRate: 5, isActive: true }
        ]
    },
    { 
        id: "SRV-INS-03", name: "CarePlus Corporate Health", description: "Top-tier health management proxy covering full inpatient surgery and outpatient prescriptions.", category: "Health", underwriter: "CarePlus Med", billingCycle: "Monthly", brokerFeeRate: 5.0, activePoliciesCount: 2240, isActive: true, createdAt: "2023-05-10T09:15:00",
        complianceRules: { minimumKycTier: "standard", amlCheckRequired: false },
        plans: [
            { id: "P-6", name: "Silver HMO", basePremium: 180.00, maxCoverage: 250000, deductibleRate: 10, isActive: true },
            { id: "P-7", name: "Gold HMO", basePremium: 420.00, maxCoverage: 1000000, deductibleRate: 0, isActive: true }
        ]
    },
    { 
        id: "SRV-INS-04", name: "HomeShield Trust", description: "Property damage liability encompassing structural damage, fire, and natural disasters.", category: "Property", underwriter: "HomeShield Re", billingCycle: "Annual", brokerFeeRate: 1.5, activePoliciesCount: 950, isActive: true, createdAt: "2022-09-01T14:45:00",
        complianceRules: { minimumKycTier: "enhanced", amlCheckRequired: true, geoFencedRegions: ["NG", "ZA", "GB"] },
        plans: [
            { id: "P-8", name: "Standard Dwelling", basePremium: 1200.00, maxCoverage: 150000, deductibleRate: 5.0, isActive: true },
            { id: "P-9", name: "Estate Prime", basePremium: 3500.00, maxCoverage: 500000, deductibleRate: 2.5, isActive: true },
            { id: "P-10", name: "Commercial Platinum", basePremium: 12500.00, maxCoverage: 5000000, deductibleRate: 1.0, isActive: true }
        ]
    }
];

export const recentActivities = [
    { id: "1", action: "Transaction flagged for review", details: "TXN-004 — $75,000 international transfer", time: "2 min ago", type: "warning" as const },
    { id: "2", action: "New merchant onboarded", details: "GreenLeaf Organics — pending verification", time: "15 min ago", type: "info" as const },
    { id: "3", action: "Loan approved", details: "LN-004 — $100,000 for Priya Sharma", time: "32 min ago", type: "success" as const },
    { id: "4", action: "Customer account frozen", details: "CUS-004 — suspicious activity detected", time: "1 hr ago", type: "error" as const },
    { id: "5", action: "System health alert", details: "OpenAI integration reporting downtime", time: "2 hrs ago", type: "warning" as const },
    { id: "6", action: "Bulk export completed", details: "45,000 transactions exported for Q4 audit", time: "3 hrs ago", type: "info" as const },
];

export const systemHealthMetrics = [
    { service: "API Gateway", status: "healthy" as const, latency: 45, uptime: 99.99, requests: 125000 },
    { service: "Payment Engine", status: "healthy" as const, latency: 82, uptime: 99.98, requests: 45000 },
    { service: "Auth Service", status: "healthy" as const, latency: 23, uptime: 99.99, requests: 89000 },
    { service: "Notification Service", status: "degraded" as const, latency: 250, uptime: 98.50, requests: 32000 },
    { service: "FX Engine", status: "healthy" as const, latency: 55, uptime: 99.95, requests: 18000 },
    { service: "Fraud Detection", status: "healthy" as const, latency: 120, uptime: 99.92, requests: 67000 },
    { service: "Database Primary", status: "healthy" as const, latency: 12, uptime: 99.99, requests: 280000 },
    { service: "Redis Cache", status: "healthy" as const, latency: 3, uptime: 99.99, requests: 450000 },
];

export const mockTreasuryAccounts: TreasuryAccount[] = [
    { id: "TR-001", entityBank: "Standard Chartered Bank", accountName: "NGN Custody Main", accountNumber: "****4521", currency: "NGN", balance: 5500000000, usageCategory: "Customer Custody", status: "active", lastSweptAt: "2024-06-15T08:00:00" },
    { id: "TR-002", entityBank: "JPMorgan Chase", accountName: "USD Core Operations", accountNumber: "****9812", currency: "USD", balance: 14500000, usageCategory: "Operations", status: "active", lastSweptAt: "2024-06-16T12:30:00" },
    { id: "TR-003", entityBank: "Barclays PLC", accountName: "GBP Settlement Buffer", accountNumber: "****1290", currency: "GBP", balance: 3100000, usageCategory: "Settlement", status: "active", lastSweptAt: "2024-06-10T09:15:00" },
    { id: "TR-004", entityBank: "Deutsche Bank", accountName: "EUR Settlement Pool", accountNumber: "****6543", currency: "EUR", balance: 2800000, usageCategory: "Settlement", status: "restricted", lastSweptAt: "2024-05-30T14:45:00" },
    { id: "TR-005", entityBank: "First Bank of Nigeria", accountName: "NGN Float & Reserve", accountNumber: "****1108", currency: "NGN", balance: 850000000, usageCategory: "Reserve", status: "active", yieldRate: 6.5, lastSweptAt: "2024-06-01T08:00:00" },
    { id: "TR-006", entityBank: "Goldman Sachs", accountName: "USD Yield Placements", accountNumber: "****3344", currency: "USD", balance: 25000000, usageCategory: "Yield Bearing", status: "active", yieldRate: 4.8, lastSweptAt: "2024-06-01T08:00:00" },
];

export const mockSettlements: SettlementBatch[] = [
    { id: "SET-PYS-001", batchRef: "BCH-250213-NGN", provider: "Paystack", type: "T+1", currency: "NGN", amount: 4500000, transactionsCount: 1234, status: "completed", destinedTreasuryAccountId: "TR-001", settledAt: "2025-02-13T08:00:00" },
    { id: "SET-STR-002", batchRef: "BCH-250213-USD", provider: "Stripe", type: "T+2", currency: "USD", amount: 189000, transactionsCount: 456, status: "completed", destinedTreasuryAccountId: "TR-002", settledAt: "2025-02-13T09:15:00" },
    { id: "SET-FLW-003", batchRef: "BCH-250214-GBP", provider: "Flutterwave", type: "T+1", currency: "GBP", amount: 23000, transactionsCount: 78, status: "pending", destinedTreasuryAccountId: "TR-003", settledAt: "2025-02-14T10:00:00" },
    { id: "SET-MTN-004", batchRef: "BCH-250213-UGX", provider: "MTN MoMo", type: "T+0", currency: "UGX", amount: 3500000, transactionsCount: 3234, status: "processing", destinedTreasuryAccountId: "TR-001", settledAt: "2025-02-13T12:00:00" },
    { id: "SET-PYS-005", batchRef: "BCH-250212-NGN-F", provider: "Paystack", type: "T+1", currency: "NGN", amount: 15200000, transactionsCount: 4567, status: "failed", destinedTreasuryAccountId: "TR-001", settledAt: "2025-02-12T08:00:00" },
    { id: "SET-STR-006", batchRef: "BCH-250212-EUR", provider: "Stripe", type: "T+2", currency: "EUR", amount: 45000, transactionsCount: 112, status: "on_hold", destinedTreasuryAccountId: "TR-004", settledAt: "2025-02-12T14:30:00" },
];

export const fraudAlerts = [
    { id: "FA-001", type: "Suspicious Transaction", severity: "high" as const, description: "Large international transfer to unverified entity", customer: "Marcus Brown", amount: 75000, timestamp: "2025-02-12T23:15:00", status: "open" as const },
    { id: "FA-002", type: "Login Anomaly", severity: "medium" as const, description: "Login from unusual location (VPN detected)", customer: "Sofia Martinez", amount: 0, timestamp: "2025-02-13T06:00:00", status: "investigating" as const },
    { id: "FA-003", type: "Velocity Check", severity: "high" as const, description: "15 transactions in 5 minutes exceeding threshold", customer: "Unknown (Bot)", amount: 45000, timestamp: "2025-02-13T08:30:00", status: "open" as const },
];

export const mockSystemHealth = [
    { label: "CPU Usage", value: "52%", status: "healthy" as const },
    { label: "Memory", value: "68%", status: "healthy" as const },
    { label: "Disk I/O", value: "34%", status: "healthy" as const },
    { label: "Network", value: "78%", status: "warning" as const },
];

export const mockLiquidityPools: LiquidityPool[] = [
    { id: "LIQ-001", currency: "USD", flag: "🇺🇸", balance: 12500000, status: "healthy", lastReplenished: "2025-02-10T08:00:00", provider: "JP Morgan Chase" },
    { id: "LIQ-002", currency: "NGN", flag: "🇳🇬", balance: 8200000000, status: "healthy", lastReplenished: "2025-02-13T09:00:00", provider: "Central Bank of Nigeria" },
    { id: "LIQ-003", currency: "GBP", flag: "🇬🇧", balance: 3100000, status: "healthy", lastReplenished: "2025-02-05T14:00:00", provider: "Barclays" },
    { id: "LIQ-004", currency: "EUR", flag: "🇪🇺", balance: 2800000, status: "warning", lastReplenished: "2025-01-20T11:00:00", provider: "Deutsche Bank" },
    { id: "LIQ-005", currency: "GHS", flag: "🇬🇭", balance: 45000000, status: "low", lastReplenished: "2025-01-10T09:00:00", provider: "Bank of Ghana" },
];

export const mockP2POffers: P2PExchangeOffer[] = [
    { id: "P2P-1001", makerId: "ACC-004", makerName: "Global Trade Inc.", baseCurrency: "USD", quoteCurrency: "NGN", offeredRate: 1530.00, amountAvailable: 15000, amountFilled: 5000, status: "active", createdAt: "2025-02-14T08:15:00", expiresAt: "2025-02-16T08:15:00" },
    { id: "P2P-1002", makerId: "ACC-005", makerName: "Elena Rodriguez", baseCurrency: "GBP", quoteCurrency: "NGN", offeredRate: 1980.50, amountAvailable: 4500, amountFilled: 4500, status: "completed", createdAt: "2025-02-13T14:30:00", expiresAt: "2025-02-15T14:30:00" },
    { id: "P2P-1003", makerId: "ACC-012", makerName: "Oluwaseun Adebayo", baseCurrency: "EUR", quoteCurrency: "NGN", offeredRate: 1685.20, amountAvailable: 12000, amountFilled: 8000, status: "disputed", createdAt: "2025-02-14T10:05:00", expiresAt: "2025-02-16T10:05:00" },
    { id: "P2P-1004", makerId: "ACC-028", makerName: "Pinnacle Holdings", baseCurrency: "USD", quoteCurrency: "KES", offeredRate: 155.40, amountAvailable: 50000, amountFilled: 0, status: "active", createdAt: "2025-02-14T11:20:00", expiresAt: "2025-02-17T11:20:00" },
    { id: "P2P-1005", makerId: "ACC-045", makerName: "Michael Chang", baseCurrency: "NGN", quoteCurrency: "USD", offeredRate: 1620.00, amountAvailable: 5000000, amountFilled: 0, status: "cancelled", createdAt: "2025-02-12T09:00:00", expiresAt: "2025-02-14T09:00:00" }
];

export const mockDisputes: Dispute[] = [
    { id: "DSP-001", customer: "James Wilson", type: "Unauthorized Transaction", amount: 5200, status: "open", priority: "high", createdAt: "2025-02-13", assignee: "Sarah Johnson", transactionRef: "TXN-7891" },
    { id: "DSP-002", customer: "Amara Okafor", type: "Double Charge", amount: 890, status: "investigating", priority: "medium", createdAt: "2025-02-12", assignee: "Alex Kumar", transactionRef: "TXN-6782" },
    { id: "DSP-003", customer: "Chen Wei", type: "Service Not Received", amount: 12500, status: "open", priority: "high", createdAt: "2025-02-12", assignee: "Unassigned", transactionRef: "TXN-5643" },
    { id: "DSP-004", customer: "Sofia Martinez", type: "Wrong Amount Charged", amount: 150, status: "resolved", priority: "low", createdAt: "2025-02-10", assignee: "Maria Santos", transactionRef: "TXN-4521" },
    { id: "DSP-005", customer: "Fatima Al-Hassan", type: "Fraud", amount: 45000, status: "escalated", priority: "critical", createdAt: "2025-02-09", assignee: "David Park", transactionRef: "TXN-3412" },
    { id: "DSP-006", customer: "Kwame Mensah", type: "Chargeback", amount: 3200, status: "resolved", priority: "medium", createdAt: "2025-02-08", assignee: "Alex Kumar", transactionRef: "TXN-2301" },
];

export const mockFeeRules: FeeRule[] = [
    { id: "FEE-001", name: "Domestic NGN Transfer Fee", type: "flat", amount: 25, percentage: null, currency: "NGN", scope: "domestic", direction: "outgoing", category: "transfer", tier: "all", status: "active", minAmount: 0, maxAmount: null, frequency: "every_transfer" },
    { id: "FEE-002", name: "International Incoming Transfer", type: "percentage", amount: null, percentage: 1.5, currency: "USD", scope: "international", direction: "incoming", category: "transfer", tier: "all", status: "active", minAmount: 5, maxAmount: 250, frequency: "every_transfer" },
    { id: "FEE-003", name: "Fundy to Fundy P2P", type: "flat", amount: 0, percentage: null, currency: "Multi", scope: "internal", direction: "both", category: "transfer", tier: "standard", status: "active", minAmount: 0, maxAmount: null, frequency: "every_transfer" },
    { id: "FEE-004", name: "Premium Card Maintenance", type: "flat", amount: 15, percentage: null, currency: "USD", scope: "global", direction: "outgoing", category: "card_maintenance", tier: "premium", status: "active", minAmount: null, maxAmount: null, frequency: "once_a_month" },
    { id: "FEE-005", name: "Crypto Deposit Fee", type: "percentage", amount: null, percentage: 0.5, currency: "USDT", scope: "crypto", direction: "incoming", category: "electronic", tier: "all", status: "active", minAmount: 1, maxAmount: 500, frequency: "every_transfer" },
    { id: "FEE-006", name: "Standard Account Maintenance", type: "flat", amount: 5, percentage: null, currency: "USD", scope: "global", direction: "outgoing", category: "card_maintenance", tier: "standard", status: "disabled", minAmount: null, maxAmount: null, frequency: "once_a_month" },
];

export const mockRiskRules: RiskRule[] = [
    { id: "RSK-001", name: "High Velocity Transfer", targetEntity: "transaction_velocity", thresholdTrigger: "> 5 txns / min", riskScoreImpact: +25, enforcementAction: "flag_only", status: "active" },
    { id: "RSK-002", name: "Unexpected IP Geolocation", targetEntity: "geo_location", thresholdTrigger: "Distance > 1000km from last login", riskScoreImpact: +55, enforcementAction: "hold_funds", status: "active" },
    { id: "RSK-003", name: "New Device Authentication", targetEntity: "device_fingerprint", thresholdTrigger: "Unrecognized Device Fingerprint", riskScoreImpact: +15, enforcementAction: "flag_only", status: "active" },
    { id: "RSK-004", name: "Massive Balance Drain", targetEntity: "customer_behavior", thresholdTrigger: "Withdrawing > 90% of High-Balance", riskScoreImpact: +85, enforcementAction: "freeze_account", status: "active" },
    { id: "RSK-005", name: "VPN/Proxy Detection", targetEntity: "device_fingerprint", thresholdTrigger: "Known TOR/VPN Exit Node", riskScoreImpact: +40, enforcementAction: "reject_action", status: "disabled" },
];

export const mockComplianceIncidents: ComplianceIncident[] = [
    { id: "AML-001", type: "aml_alert", entity: "Marcus Brown", riskLevel: "high", status: "open", date: "2025-02-13", description: "Multiple large transfers to unverified entities across 3 distinct countries.", documentsAttached: 0 },
    { id: "SAR-001", type: "sar_filing", entity: "Unknown Bot Network", riskLevel: "critical", status: "pending", date: "2025-02-13", description: "Automated transaction pattern detected simulating retail purchasing.", assignee: "FinCEN Coordinator", documentsAttached: 4 },
    { id: "AML-002", type: "aml_alert", entity: "Sofia Martinez", riskLevel: "medium", status: "investigating", date: "2025-02-12", description: "Unusual account activity pattern bypassing typical velocity controls.", assignee: "Alex Kumar", documentsAttached: 1 },
    { id: "REG-001", type: "regulatory_report", entity: "Q4 2024 Operations", riskLevel: "low", status: "completed", date: "2025-02-10", description: "Quarterly regulatory compliance export report spanning domestic operations.", documentsAttached: 12 },
    { id: "KYC-005", type: "kyc_review", entity: "Nordic Ventures AB", riskLevel: "low", status: "cleared", date: "2025-02-09", description: "Routine corporate enhanced due diligence.", assignee: "Sarah Jenkins", documentsAttached: 3 },
    { id: "SNC-007", type: "sanctions_check", entity: "Global Trade Corp", riskLevel: "high", status: "open", date: "2025-02-14", description: "Entity fuzzy match against the OFAC sanctions list.", documentsAttached: 0 },
];

export const mockIncidents: Incident[] = [
    {
        id: "INC-001", title: "Payment Gateway Timeout", description: "Paystack gateway returning 504 errors for all NGN transfer attempts. 2,340 users unable to complete transactions.",
        severity: "critical", status: "active", assignee: "DevOps Team", affectedUsers: 2340, affectedServices: ["Paystack", "NGN Wallet", "Transfer Engine"],
        createdAt: "2025-02-13T14:30:00",
        timeline: [
            { time: "2025-02-13T14:30:00", note: "Incident declared. Gateway timeouts detected by monitoring.", author: "System" },
            { time: "2025-02-13T14:45:00", note: "Escalated to DevOps team. Investigation started.", author: "Alex Kumar" }
        ]
    },
    {
        id: "INC-002", title: "KYC Verification Delays", description: "Smile Identity provider experiencing intermittent failures causing KYC verifications to queue and delay up to 2 hours.",
        severity: "high", status: "investigating", assignee: "Backend Team", affectedUsers: 890, affectedServices: ["KYC Service", "Smile Identity Integration", "Onboarding Flow"],
        createdAt: "2025-02-13T12:15:00",
        timeline: [
            { time: "2025-02-13T12:15:00", note: "Multiple user reports of KYC pending > 1 hour.", author: "Maria Santos" },
            { time: "2025-02-13T13:00:00", note: "Confirmed QueueBacklog on Smile Identity Webhook. Root cause: webhook retry flood.", author: "Aisha Mohammed" }
        ]
    },
    {
        id: "INC-003", title: "Card Issuance API Errors", description: "Card issuance endpoint returning 503 for virtual card requests. Physical cards unaffected.",
        severity: "medium", status: "monitoring", assignee: "Card Services", affectedUsers: 156, affectedServices: ["Card Issuance Service", "Virtual Card API"],
        createdAt: "2025-02-12T09:00:00", resolvedAt: "2025-02-12T12:45:00",
        timeline: [
            { time: "2025-02-12T09:00:00", note: "Error spike detected on /cards/virtual endpoint.", author: "System" },
            { time: "2025-02-12T10:30:00", note: "Root cause: memory leak in card provisioner. Fix deployed.", author: "Aisha Mohammed" },
            { time: "2025-02-12T12:45:00", note: "Error rate returned to baseline. Monitoring for recurrence.", author: "David Park" }
        ]
    },
    {
        id: "INC-004", title: "SMS Notification Failures", description: "Twilio integration intermittently failing to deliver OTP and transactional SMS. Approximately 30% delivery failure rate.",
        severity: "low", status: "resolved", assignee: "Comms Team", affectedUsers: 4500, affectedServices: ["Twilio", "Notification Service", "OTP Delivery"],
        createdAt: "2025-02-11T16:00:00", resolvedAt: "2025-02-11T17:15:00",
        timeline: [
            { time: "2025-02-11T16:00:00", note: "30% SMS failure rate detected across regions.", author: "System" },
            { time: "2025-02-11T16:30:00", note: "Twilio Nigeria region experiencing degraded capacity. Switched to fallback route.", author: "Alex Kumar" },
            { time: "2025-02-11T17:15:00", note: "Delivery rate restored to 99.5%. Incident closed.", author: "Alex Kumar" }
        ]
    },
    {
        id: "INC-005", title: "FX Rate Calculation Error", description: "USD/NGN rate applied incorrectly due to stale cache. Transactions in last 15 minutes used incorrect rate of 1,490 instead of 1,580.",
        severity: "critical", status: "active", assignee: "Treasury Team", affectedUsers: 78, affectedServices: ["FX Engine", "Redis Cache", "Treasury Operations"],
        createdAt: "2025-02-13T15:00:00",
        timeline: [
            { time: "2025-02-13T15:00:00", note: "Treasury team alerted to rate discrepancy. Cache TTL bug identified.", author: "Tom O'Brien" },
            { time: "2025-02-13T15:10:00", note: "Affected transactions flagged for review. FX cache manually flushed.", author: "Sarah Johnson" }
        ]
    },
];

export const mockLeaveRequests: LeaveRequest[] = [
    { id: "LVE-001", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", type: "annual", startDate: "2025-03-10", endDate: "2025-03-14", days: 5, reason: "Family vacation — pre-planned", status: "approved", approvedBy: "David Park", appliedAt: "2025-02-20T09:00:00" },
    { id: "LVE-002", employeeId: "EMP-006", employeeName: "Tom O'Brien", department: "Finance", type: "sick", startDate: "2025-02-01", endDate: "2025-03-15", days: 43, reason: "Post-operative recovery following knee replacement surgery", status: "approved", approvedBy: "Sarah Johnson", appliedAt: "2025-01-28T14:00:00" },
    { id: "LVE-003", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", type: "annual", startDate: "2025-04-01", endDate: "2025-04-04", days: 4, reason: "Easter holiday travel", status: "pending", appliedAt: "2025-02-13T10:30:00" },
    { id: "LVE-004", employeeId: "EMP-005", employeeName: "Aisha Mohammed", department: "Engineering", type: "study", startDate: "2025-03-20", endDate: "2025-03-21", days: 2, reason: "AWS re:Invent certification exam preparation", status: "approved", approvedBy: "Sarah Johnson", appliedAt: "2025-02-10T08:00:00" },
    { id: "LVE-005", employeeId: "EMP-004", employeeName: "David Park", department: "Risk & Compliance", type: "emergency", startDate: "2025-02-13", endDate: "2025-02-13", days: 1, reason: "Family emergency", status: "approved", approvedBy: "Sarah Johnson", appliedAt: "2025-02-13T06:00:00" },
    { id: "LVE-006", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", type: "sick", startDate: "2025-01-15", endDate: "2025-01-16", days: 2, reason: "Flu and fever", status: "approved", approvedBy: "David Park", appliedAt: "2025-01-15T07:30:00" },
    { id: "LVE-007", employeeId: "EMP-001", employeeName: "Sarah Johnson", department: "Executive", type: "annual", startDate: "2025-05-01", endDate: "2025-05-09", days: 9, reason: "Annual leave — executive offsite retreat", status: "pending", appliedAt: "2025-02-12T11:00:00" },
    { id: "LVE-008", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", type: "unpaid", startDate: "2025-02-05", endDate: "2025-02-05", days: 1, reason: "Personal commitment", status: "rejected", approvedBy: "David Park", note: "Insufficient staffing coverage on this date", appliedAt: "2025-02-03T15:00:00" },
];

export const mockPerformanceReviews: PerformanceReview[] = [
    { id: "PRF-001", employeeId: "EMP-001", employeeName: "Sarah Johnson", department: "Executive", period: "Q4 2024", rating: "outstanding", reviewer: "Board of Directors", goals: ["Scale platform to 500k users", "Launch crypto wallet feature", "Achieve SOC2 compliance"], feedback: "Sarah has exceeded all strategic KPIs this quarter. Platform growth is 34% above target.", status: "completed", completedAt: "2025-01-15" },
    { id: "PRF-002", employeeId: "EMP-005", employeeName: "Aisha Mohammed", department: "Engineering", period: "Q4 2024", rating: "exceeds_expectations", reviewer: "Sarah Johnson", goals: ["Reduce API latency by 20%", "Ship gRPC migration", "Mentor 2 junior devs"], feedback: "Aisha delivered the gRPC migration ahead of schedule and successfully reduced P99 latency by 28%. Exceptional technical leadership.", status: "completed", completedAt: "2025-01-14" },
    { id: "PRF-003", employeeId: "EMP-004", employeeName: "David Park", department: "Risk & Compliance", period: "Q4 2024", rating: "exceeds_expectations", reviewer: "Sarah Johnson", goals: ["Zero regulatory findings", "Implement new AML ruleset", "Complete CAMS certification"], feedback: "David achieved zero regulatory findings for the second consecutive quarter and successfully deployed the enhanced AML monitoring engine.", status: "completed", completedAt: "2025-01-13" },
    { id: "PRF-004", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", period: "Q4 2024", rating: "meets_expectations", reviewer: "David Park", goals: ["Maintain CSAT > 90%", "Resolve tickets within SLA 95%", "Train 3 new agents"], feedback: "Alex maintained strong CSAT at 92% but SLA resolution rate dipped to 88% in December. Leadership and training goals fully met.", status: "completed", completedAt: "2025-01-16" },
    { id: "PRF-005", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", period: "Q4 2024", rating: "meets_expectations", reviewer: "David Park", goals: ["Learn Spanish customer base handling", "Achieve 85% first-contact resolution"], feedback: "Maria has shown consistent improvement. First-contact resolution at 83% — just below target but trending upward.", status: "completed", completedAt: "2025-01-17" },
    { id: "PRF-006", employeeId: "EMP-006", employeeName: "Tom O'Brien", department: "Finance", period: "Q4 2024", rating: "meets_expectations", reviewer: "Sarah Johnson", goals: ["Close books within 5 days", "Implement new treasury dashboard"], feedback: "Books closed on day 4. Treasury dashboard delayed due to illness but plan is in place for Q1.", status: "completed", completedAt: "2025-01-18" },
    { id: "PRF-007", employeeId: "EMP-005", employeeName: "Aisha Mohammed", department: "Engineering", period: "Q1 2025", rating: "outstanding", reviewer: "Sarah Johnson", goals: ["Ship payments v3 architecture", "Achieve zero critical production bugs"], feedback: "", status: "in_review" },
    { id: "PRF-008", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", period: "Q1 2025", rating: "meets_expectations", reviewer: "David Park", goals: ["SLA compliance > 95%", "Reduce escalation rate by 10%"], feedback: "", status: "pending" },
];

export const mockPromotionRequests: PromotionRequest[] = [
    { id: "PRM-001", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", fromPosition: "Senior Support Agent", toPosition: "Support Team Lead", justification: "Alex has consistently exceeded performance targets, mentored 4 junior agents, and demonstrated strong leadership qualities over the past 18 months.", requestedBy: "David Park", status: "pending", requestedAt: "2025-02-10" },
    { id: "PRM-002", employeeId: "EMP-005", employeeName: "Aisha Mohammed", department: "Engineering", fromPosition: "Lead Engineer", toPosition: "VP of Engineering", justification: "Aisha has architected the platform's core infrastructure and led a team of 12 engineers to deliver 4 major platform upgrades in 2024.", requestedBy: "Sarah Johnson", status: "approved", approvedBy: "Sarah Johnson", effectiveDate: "2025-03-01", requestedAt: "2025-01-15", note: "Approved by board. Effective from Q1 2025." },
    { id: "PRM-003", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", fromPosition: "Support Agent", toPosition: "Senior Support Agent", justification: "Maria has handled complex cases independently and shown significant growth in technical support skills.", requestedBy: "David Park", status: "pending", requestedAt: "2025-02-12" },
    { id: "PRM-004", employeeId: "EMP-004", employeeName: "David Park", department: "Risk & Compliance", fromPosition: "Head of Risk", toPosition: "Chief Risk Officer", justification: "David has built the entire risk and compliance infrastructure from scratch and has kept the platform free of regulatory findings for 2 consecutive years.", requestedBy: "Sarah Johnson", status: "rejected", approvedBy: "Sarah Johnson", note: "Board requires CRO position to be externally filled per governance charter. David remains Head of Risk with expanded scope.", requestedAt: "2024-12-01" },
    { id: "PRM-005", employeeId: "EMP-006", employeeName: "Tom O'Brien", department: "Finance", fromPosition: "Financial Controller", toPosition: "CFO", justification: "Tom has successfully managed the company's financial operations through a period of rapid growth and has restructured the treasury operations.", requestedBy: "Sarah Johnson", status: "pending", requestedAt: "2025-02-08" },
];

export const mockDisciplinaryRecords: DisciplinaryRecord[] = [
    { id: "DSC-001", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", type: "verbal_warning", issue: "Repeated tardiness", description: "Maria has been late to her shift on 4 separate occasions in January 2025 without prior notification. This is a first verbal warning per the employee conduct policy.", issuedBy: "David Park", issuedAt: "2025-02-01", status: "acknowledged", hearingDate: "2025-02-01" },
    { id: "DSC-002", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", type: "written_warning", issue: "Improper data handling", description: "Alex shared a customer's account data via personal email when investigating a ticket, violating the data protection policy. A mandatory data security refresher training has been assigned.", issuedBy: "David Park", issuedAt: "2025-01-20", status: "resolved", hearingDate: "2025-01-22", resolution: "Completed mandatory data security training. Policy acknowledgement re-signed." },
    { id: "DSC-003", employeeId: "EMP-006", employeeName: "Tom O'Brien", department: "Finance", type: "verbal_warning", issue: "Missed reporting deadline", description: "The Q3 regulatory financial report was submitted 3 days past the internal deadline, causing a cascading delay in the external filing.", issuedBy: "Sarah Johnson", issuedAt: "2024-11-05", status: "acknowledged" },
    { id: "DSC-004", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", type: "verbal_warning", issue: "Insubordination", description: "During a team meeting, Alex publicly challenged a manager's decision in a disrespectful manner. Counselling session scheduled.", issuedBy: "David Park", issuedAt: "2024-09-10", status: "resolved", hearingDate: "2024-09-12", resolution: "Counselling completed. Alex has shown improved conduct." },
    { id: "DSC-005", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", type: "written_warning", issue: "Performance below standard", description: "First-contact resolution rate fell below 70% for 3 consecutive months, despite coaching sessions. Formal performance improvement plan (PIP) initiated.", issuedBy: "David Park", issuedAt: "2025-02-12", status: "open", hearingDate: "2025-02-20" },
];

export const mockApplicants: Applicant[] = [
    { id: "APP-001", name: "Emeka Okonkwo", email: "emeka.o@email.com", phone: "+234-803-456-7890", position: "Backend Engineer", department: "Engineering", appliedAt: "2025-02-10", status: "interview_scheduled", source: "LinkedIn", yearsExperience: 5, educationLevel: "B.Sc. Computer Science", skills: ["Node.js", "PostgreSQL", "Redis", "Docker", "Kafka"], cvSummary: "Backend engineer with 5 years building payment and financial APIs. Experience at Interswitch and Flutterwave.", salaryExpectation: 12000, dateOfBirth: "1993-06-15", gender: "Male", nationality: "Nigerian", address: "24 Opebi Road, Lagos", nextOfKinName: "Ngozi Okonkwo", nextOfKinPhone: "+234-803-456-7891", nextOfKinRelationship: "Mother" },
    { id: "APP-002", name: "Clara Mensah", email: "clara.m@email.com", phone: "+233-24-123-4567", position: "Compliance Officer", department: "Risk & Compliance", appliedAt: "2025-02-08", status: "reviewing", source: "Referral", yearsExperience: 7, educationLevel: "M.Sc. Finance & Law", skills: ["AML", "KYC", "CAMS", "Regulatory Reporting", "OFAC screening"], cvSummary: "Compliance specialist with 7 years in West African fintech regulation, CAMS certified, experienced in CBN and SEC frameworks.", salaryExpectation: 8500, dateOfBirth: "1990-03-22", gender: "Female", nationality: "Ghanaian", address: "45 Ring Road, Accra" },
    { id: "APP-003", name: "Liam O'Connor", email: "liam.oc@email.com", phone: "+353-87-123-4567", position: "Product Manager", department: "Executive", appliedAt: "2025-02-05", status: "pending", source: "Job Board", yearsExperience: 8, educationLevel: "MBA", skills: ["Product Strategy", "Agile", "Roadmapping", "User Research", "OKRs"], cvSummary: "Product leader with 8 years scaling B2B and B2C fintech products across European and African markets.", salaryExpectation: 15000, dateOfBirth: "1988-11-01", gender: "Male", nationality: "Irish" },
    { id: "APP-004", name: "Fatou Diallo", email: "fatou.d@email.com", phone: "+221-77-123-4567", position: "Support Team Lead", department: "Support", appliedAt: "2025-02-12", status: "pending", source: "Website", yearsExperience: 4, educationLevel: "B.A. Communications", skills: ["CRM", "Team Management", "SLA Management", "French", "English"], cvSummary: "Bilingual support leader with 4 years managing customer care teams across francophone Africa for digital banking platforms.", salaryExpectation: 5500, dateOfBirth: "1994-08-14", gender: "Female", nationality: "Senegalese", address: "12 Rue de Dakar, Dakar" },
    { id: "APP-005", name: "Raj Patel", email: "raj.p@email.com", phone: "+91-98765-12345", position: "Data Engineer", department: "Engineering", appliedAt: "2025-01-28", status: "paused", source: "LinkedIn", yearsExperience: 6, educationLevel: "M.Tech. Data Science", skills: ["Python", "Apache Spark", "BigQuery", "dbt", "Airflow"], cvSummary: "Data engineering specialist with deep expertise in real-time financial data pipelines and analytics infrastructure.", salaryExpectation: 11000, notes: "Position budget frozen pending Q2 headcount approval", dateOfBirth: "1991-02-19", gender: "Male", nationality: "Indian" },
    { id: "APP-006", name: "Amina Yusuf", email: "amina.y@email.com", phone: "+254-712-345-678", position: "UI/UX Designer", department: "Engineering", appliedAt: "2025-02-01", status: "rejected", source: "Agency", yearsExperience: 3, educationLevel: "B.Des. Interaction Design", skills: ["Figma", "Prototyping", "User Testing", "Design Systems"], cvSummary: "Creative UI/UX designer with a portfolio focused on mobile-first financial applications across East Africa.", salaryExpectation: 6000, notes: "Portfolio did not meet the complexity requirements for our design system. Encouraged to reapply in 12 months.", dateOfBirth: "1996-05-30", gender: "Female", nationality: "Kenyan" },
    { id: "APP-007", name: "James Adeyemi", email: "james.a@email.com", phone: "+234-806-789-0123", position: "DevOps Engineer", department: "Engineering", appliedAt: "2025-02-13", status: "hired", source: "Referral", yearsExperience: 6, educationLevel: "B.Sc. Software Engineering", skills: ["Kubernetes", "Terraform", "AWS", "CI/CD", "Prometheus"], cvSummary: "DevOps engineer specialising in cloud-native infrastructure for financial platforms. Former lead at Paystack.", salaryExpectation: 13000, dateOfBirth: "1992-10-08", gender: "Male", nationality: "Nigerian", address: "7 VI Close, Lagos", nextOfKinName: "Bola Adeyemi", nextOfKinPhone: "+234-806-789-0124", nextOfKinRelationship: "Wife" },
    { id: "APP-008", name: "Sophie Laurent", email: "sophie.l@email.com", phone: "+33-6-12-34-56-78", position: "Financial Analyst", department: "Finance", appliedAt: "2025-02-09", status: "reviewing", source: "Job Board", yearsExperience: 5, educationLevel: "M.Sc. Finance", skills: ["Financial Modelling", "Excel", "Bloomberg", "IFRS", "FX Analysis"], cvSummary: "French financial analyst with 5 years in cross-border fintech treasury and FX risk management.", salaryExpectation: 9000, dateOfBirth: "1993-07-22", gender: "Female", nationality: "French", address: "15 Rue de Rivoli, Paris" },
];

export const mockCompensationProfiles: CompensationProfile[] = [
    { id: "COMP-001", employeeId: "EMP-001", employeeName: "Sarah Johnson", baseSalary: 25000, currency: "USD", recurringAllowances: [{ name: "Executive Car", amount: 1500 }, { name: "Housing", amount: 3000 }], taxRatePercentage: 35, pensionRatePercentage: 5 },
    { id: "COMP-002", employeeId: "EMP-002", employeeName: "Alex Kumar", baseSalary: 6000, currency: "USD", recurringAllowances: [{ name: "Internet", amount: 100 }], taxRatePercentage: 20, pensionRatePercentage: 5 },
    { id: "COMP-003", employeeId: "EMP-003", employeeName: "Maria Santos", baseSalary: 4500, currency: "USD", recurringAllowances: [{ name: "Internet", amount: 100 }], taxRatePercentage: 18, pensionRatePercentage: 5 },
    { id: "COMP-004", employeeId: "EMP-004", employeeName: "David Park", baseSalary: 12000, currency: "USD", recurringAllowances: [{ name: "Housing", amount: 1500 }], taxRatePercentage: 28, pensionRatePercentage: 5 },
    { id: "COMP-005", employeeId: "EMP-005", employeeName: "Aisha Mohammed", baseSalary: 10000, currency: "USD", recurringAllowances: [{ name: "Internet", amount: 150 }, { name: "Equipment", amount: 200 }], taxRatePercentage: 25, pensionRatePercentage: 5 },
    { id: "COMP-006", employeeId: "EMP-006", employeeName: "Tom O'Brien", baseSalary: 14000, currency: "USD", recurringAllowances: [{ name: "Car Allowance", amount: 800 }], taxRatePercentage: 30, pensionRatePercentage: 5 },
];

export const mockPayrollRuns: PayrollRun[] = [
    { id: "PR-2024-03", period: "March 2024", runDate: "2024-03-25", totalEmployees: 6, totalGross: 80650, totalNet: 56910, totalTaxes: 19707.5, totalDeductions: 4032.5, status: "draft" },
    { id: "PR-2024-02", period: "February 2024", runDate: "2024-02-26", totalEmployees: 6, totalGross: 80650, totalNet: 56910, totalTaxes: 19707.5, totalDeductions: 4032.5, status: "completed", approvedBy: "Sarah Johnson", approvedAt: "2024-02-27T10:00:00", disbursedAt: "2024-02-28T09:00:00" },
    { id: "PR-2024-01", period: "January 2024", runDate: "2024-01-26", totalEmployees: 5, totalGross: 66650, totalNet: 47440, totalTaxes: 15877.5, totalDeductions: 3332.5, status: "completed", approvedBy: "Sarah Johnson", approvedAt: "2024-01-27T11:30:00", disbursedAt: "2024-01-28T09:30:00" },
];

export const mockSalarySlips: SalarySlip[] = [
    { id: "SS-2403-01", payrollRunId: "PR-2024-03", employeeId: "EMP-001", employeeName: "Sarah Johnson", department: "Executive", role: "CEO", period: "March 2024", currency: "USD", baseSalary: 25000, bonuses: [], allowances: [{ name: "Executive Car", amount: 1500 }, { name: "Housing", amount: 3000 }], deductions: [{ name: "Pension", amount: 1250 }], taxAmount: 10325, grossPay: 29500, netPay: 17925, status: "pending", accountDetails: "Chase Bank ****4521" },
    { id: "SS-2403-02", payrollRunId: "PR-2024-03", employeeId: "EMP-002", employeeName: "Alex Kumar", department: "Support", role: "Senior Support Agent", period: "March 2024", currency: "USD", baseSalary: 6000, bonuses: [{ name: "Performance Bonus", amount: 500 }], allowances: [{ name: "Internet", amount: 100 }], deductions: [{ name: "Pension", amount: 300 }], taxAmount: 1320, grossPay: 6600, netPay: 4980, status: "pending", accountDetails: "Barclays Bank ****8821" },
    { id: "SS-2403-03", payrollRunId: "PR-2024-03", employeeId: "EMP-003", employeeName: "Maria Santos", department: "Support", role: "Support Agent", period: "March 2024", currency: "USD", baseSalary: 4500, bonuses: [], allowances: [{ name: "Internet", amount: 100 }], deductions: [{ name: "Pension", amount: 225 }], taxAmount: 828, grossPay: 4600, netPay: 3547, status: "pending", accountDetails: "Santander ****3344" },
    { id: "SS-2403-04", payrollRunId: "PR-2024-03", employeeId: "EMP-004", employeeName: "David Park", department: "Risk & Compliance", role: "Head of Risk", period: "March 2024", currency: "USD", baseSalary: 12000, bonuses: [], allowances: [{ name: "Housing", amount: 1500 }], deductions: [{ name: "Pension", amount: 600 }], taxAmount: 3780, grossPay: 13500, netPay: 9120, status: "pending", accountDetails: "Kookmin Bank ****7756" },
    { id: "SS-2403-05", payrollRunId: "PR-2024-03", employeeId: "EMP-005", employeeName: "Aisha Mohammed", department: "Engineering", role: "Lead Engineer", period: "March 2024", currency: "USD", baseSalary: 10000, bonuses: [{ name: "Q1 Delivery", amount: 2000 }], allowances: [{ name: "Internet", amount: 150 }, { name: "Equipment", amount: 200 }], deductions: [{ name: "Pension", amount: 500 }], taxAmount: 3087.5, grossPay: 12350, netPay: 8762.5, status: "pending", accountDetails: "Zenith Bank ****9912" },
    { id: "SS-2403-06", payrollRunId: "PR-2024-03", employeeId: "EMP-006", employeeName: "Tom O'Brien", department: "Finance", role: "Financial Controller", period: "March 2024", currency: "USD", baseSalary: 14000, bonuses: [], allowances: [{ name: "Car Allowance", amount: 800 }], deductions: [{ name: "Pension", amount: 700 }], taxAmount: 4440, grossPay: 14800, netPay: 9660, status: "pending", accountDetails: "Bank of Ireland ****1192" },
];

export const mockCompensationBands: CompensationBand[] = [
    { id: "CB-001", role: "CEO", department: "Executive", minSalary: 20000, maxSalary: 40000, currency: "USD", defaultAllowances: [{ name: "Executive Car", amount: 1500 }, { name: "Housing", amount: 3000 }] },
    { id: "CB-002", role: "Head of Risk", department: "Risk & Compliance", minSalary: 10000, maxSalary: 18000, currency: "USD", defaultAllowances: [{ name: "Housing", amount: 1500 }] },
    { id: "CB-003", role: "Financial Controller", department: "Finance", minSalary: 9000, maxSalary: 16000, currency: "USD", defaultAllowances: [{ name: "Car Allowance", amount: 800 }] },
    { id: "CB-004", role: "Lead Engineer", department: "Engineering", minSalary: 8000, maxSalary: 15000, currency: "USD", defaultAllowances: [{ name: "Internet", amount: 150 }, { name: "Equipment", amount: 200 }] },
    { id: "CB-005", role: "Senior Support Agent", department: "Support", minSalary: 5000, maxSalary: 8000, currency: "USD", defaultAllowances: [{ name: "Internet", amount: 100 }] },
    { id: "CB-006", role: "Support Agent", department: "Support", minSalary: 3500, maxSalary: 5500, currency: "USD", defaultAllowances: [{ name: "Internet", amount: 100 }] },
];

export const mockAdHocPayments: AdHocPayment[] = [
    { id: "AHP-001", employeeId: "EMP-005", employeeName: "Aisha Mohammed", type: "bonus", amount: 2000, currency: "USD", description: "Q1 Delivery Bonus", status: "processed", date: "2024-03-20", payrollRunId: "PR-2024-03" },
    { id: "AHP-002", employeeId: "EMP-002", employeeName: "Alex Kumar", type: "award", amount: 500, currency: "USD", description: "Employee of the Quarter", status: "processed", date: "2024-03-15", payrollRunId: "PR-2024-03" },
    { id: "AHP-003", employeeId: "EMP-004", employeeName: "David Park", type: "bonus", amount: 3000, currency: "USD", description: "Annual Performance Bonus", status: "pending", date: new Date().toISOString().split("T")[0] },
    { id: "AHP-004", employeeId: "EMP-006", employeeName: "Tom O'Brien", type: "bonus", amount: 1500, currency: "USD", description: "Successful Audit Completion", status: "pending", date: new Date().toISOString().split("T")[0] },
];

export const mockCarriers: Carrier[] = [
    { id: "CAR-001", name: "DHL Express", code: "DHL", serviceLevels: ["standard", "express", "overnight"], contactEmail: "ops@dhl.com", contactPhone: "+49-800-100-2636", trackingUrlTemplate: "https://www.dhl.com/track/{trackingNumber}", status: "active", avgDeliveryDays: 3, failureRate: 1.2, coveredRegions: ["Nigeria", "Ghana", "Kenya", "South Africa", "UK", "USA"] },
    { id: "CAR-002", name: "FedEx International", code: "FEDEX", serviceLevels: ["standard", "express", "overnight"], contactEmail: "support@fedex.com", contactPhone: "+1-800-463-3339", trackingUrlTemplate: "https://www.fedex.com/track/{trackingNumber}", status: "active", avgDeliveryDays: 4, failureRate: 1.8, coveredRegions: ["Ghana", "Ivory Coast", "Senegal", "France", "USA"] },
    { id: "CAR-003", name: "UPS Worldwide", code: "UPS", serviceLevels: ["standard", "express"], contactEmail: "ops@ups.com", contactPhone: "+1-800-742-5877", trackingUrlTemplate: "https://www.ups.com/track?tracknum={trackingNumber}", status: "active", avgDeliveryDays: 5, failureRate: 2.1, coveredRegions: ["Kenya", "Tanzania", "Uganda", "Rwanda"] },
    { id: "CAR-004", name: "GIG Logistics", code: "GIG", serviceLevels: ["standard", "express"], contactEmail: "pickup@giglogistics.ng", contactPhone: "+234-1-888-8888", trackingUrlTemplate: "https://giglogistics.com/track/{trackingNumber}", status: "active", avgDeliveryDays: 2, failureRate: 3.5, coveredRegions: ["Nigeria"] },
    { id: "CAR-005", name: "Sendbox Africa", code: "SBX", serviceLevels: ["standard"], contactEmail: "hello@sendbox.co", contactPhone: "+234-81-111-1111", trackingUrlTemplate: "https://sendbox.co/track/{trackingNumber}", status: "active", avgDeliveryDays: 3, failureRate: 4.2, coveredRegions: ["Nigeria", "Ghana"] },
    { id: "CAR-006", name: "Aramex", code: "ARX", serviceLevels: ["standard", "express", "overnight"], contactEmail: "support@aramex.com", contactPhone: "+971-4-220-0333", trackingUrlTemplate: "https://www.aramex.com/track/{trackingNumber}", status: "inactive", avgDeliveryDays: 4, failureRate: 2.8, coveredRegions: ["Nigeria", "Egypt", "South Africa", "UAE"] },
];

export const mockShipments: Shipment[] = [
    { id: "SHP-001", trackingNumber: "DHL9823401230", type: "Card Delivery", status: "delivered", customerId: "CUST-0001", customerName: "John Adeyemi", customerPhone: "+234-803-123-4567", deliveryAddress: "14 Bode Thomas Street, Surulere", city: "Lagos", country: "Nigeria", carrierId: "CAR-001", carrierName: "DHL Express", serviceLevel: "express", createdAt: "2024-03-01T09:00:00", dispatchedAt: "2024-03-01T14:00:00", eta: "2024-03-04", deliveredAt: "2024-03-04T11:30:00", dispatchedBy: "Admin", notes: "Delivered to security guard at gate." },
    { id: "SHP-002", trackingNumber: "FEDEX7721990034", type: "Hardware Token", status: "in_transit", customerId: "CUST-0042", customerName: "Kwame Mensah", customerPhone: "+233-24-456-7890", deliveryAddress: "7 Ambassadorial Estate, East Legon", city: "Accra", country: "Ghana", carrierId: "CAR-002", carrierName: "FedEx International", serviceLevel: "standard", createdAt: "2024-03-05T10:00:00", dispatchedAt: "2024-03-06T08:00:00", eta: "2024-03-11", dispatchedBy: "Admin" },
    { id: "SHP-003", trackingNumber: "UPS1Z999AA1012345678", type: "Card Delivery", status: "out_for_delivery", customerId: "CUST-0089", customerName: "Grace Wanjiku", customerPhone: "+254-722-234-567", deliveryAddress: "Apt 5B, Westlands Suites, Waiyaki Way", city: "Nairobi", country: "Kenya", carrierId: "CAR-003", carrierName: "UPS Worldwide", serviceLevel: "express", createdAt: "2024-03-06T11:00:00", dispatchedAt: "2024-03-07T09:00:00", eta: "2024-03-10", dispatchedBy: "Admin" },
    { id: "SHP-004", trackingNumber: "DHL9823411111", type: "Document Pack", status: "failed", customerId: "CUST-0007", customerName: "Fatima Hassan", customerPhone: "+234-812-345-6789", deliveryAddress: "Plot 312, Cadastral Zone, Wuse 2", city: "Abuja", country: "Nigeria", carrierId: "CAR-001", carrierName: "DHL Express", serviceLevel: "overnight", createdAt: "2024-03-02T08:00:00", dispatchedAt: "2024-03-02T10:00:00", eta: "2024-03-03", dispatchedBy: "Admin", failureReason: "Address not found. Recipient phone unreachable after 3 attempts." },
    { id: "SHP-005", trackingNumber: "GIG20240309NG001", type: "Card Delivery", status: "dispatched", customerId: "CUST-0134", customerName: "Yaw Boateng", customerPhone: "+233-54-789-0123", deliveryAddress: "Ahodwo, Nhyiaso Road", city: "Kumasi", country: "Ghana", carrierId: "CAR-002", carrierName: "FedEx International", serviceLevel: "standard", createdAt: "2024-03-08T14:00:00", dispatchedAt: "2024-03-09T08:00:00", eta: "2024-03-14", dispatchedBy: "Admin" },
    { id: "SHP-006", trackingNumber: "DHL9823499922", type: "POS Terminal", status: "in_transit", customerId: "CUST-0201", customerName: "James Mwakio", customerPhone: "+255-744-567-890", deliveryAddress: "Msasani Peninsula, Plot 12", city: "Dar es Salaam", country: "Tanzania", carrierId: "CAR-003", carrierName: "UPS Worldwide", serviceLevel: "express", createdAt: "2024-03-07T09:00:00", dispatchedAt: "2024-03-08T10:00:00", eta: "2024-03-13", dispatchedBy: "Admin" },
    { id: "SHP-007", trackingNumber: "SBX2024031200001", type: "SIM Card", status: "delivered", customerId: "CUST-0300", customerName: "Amara Nwosu", customerPhone: "+234-806-111-2222", deliveryAddress: "22 Alaka Estate, Surulere", city: "Lagos", country: "Nigeria", carrierId: "CAR-005", carrierName: "Sendbox Africa", serviceLevel: "standard", createdAt: "2024-03-05T10:00:00", dispatchedAt: "2024-03-06T09:00:00", eta: "2024-03-09", deliveredAt: "2024-03-08T15:00:00", dispatchedBy: "Admin" },
    { id: "SHP-008", trackingNumber: "GIG20240310NG002", type: "Card Delivery", status: "returned", customerId: "CUST-0055", customerName: "Chidi Okeke", customerPhone: "+234-814-444-5555", deliveryAddress: "15 Nnobi Street, Ikeja GRA", city: "Lagos", country: "Nigeria", carrierId: "CAR-004", carrierName: "GIG Logistics", serviceLevel: "standard", createdAt: "2024-03-03T11:00:00", dispatchedAt: "2024-03-04T08:00:00", eta: "2024-03-06", dispatchedBy: "Admin", failureReason: "Customer rejected delivery. Returned to warehouse on 2024-03-07." },
    { id: "SHP-009", trackingNumber: "FEDEX7721990050", type: "Hardware Token", status: "pending", customerId: "CUST-0411", customerName: "Sophie Laurent", customerPhone: "+33-6-22-33-44-55", deliveryAddress: "15 Rue de Rivoli", city: "Paris", country: "France", carrierId: "CAR-002", carrierName: "FedEx International", serviceLevel: "overnight", createdAt: "2024-03-10T16:00:00", eta: "2024-03-12", dispatchedBy: "Admin" },
    { id: "SHP-010", trackingNumber: "DHL9823422200", type: "POS Terminal", status: "delivered", customerId: "CUST-0501", customerName: "Emeka Okafor", customerPhone: "+234-803-888-9999", deliveryAddress: "3b Goriola Street, Victoria Island", city: "Lagos", country: "Nigeria", carrierId: "CAR-001", carrierName: "DHL Express", serviceLevel: "express", createdAt: "2024-02-28T08:00:00", dispatchedAt: "2024-02-28T12:00:00", eta: "2024-03-02", deliveredAt: "2024-03-02T10:00:00", dispatchedBy: "Admin" },
    { id: "SHP-011", trackingNumber: "DHL9823433300", type: "Card Delivery", status: "failed", customerId: "CUST-0612", customerName: "Adeola Fashola", customerPhone: "+234-809-777-6655", deliveryAddress: "Unknown Estate, Phase 3", city: "Lekki", country: "Nigeria", carrierId: "CAR-004", carrierName: "GIG Logistics", serviceLevel: "standard", createdAt: "2024-03-06T13:00:00", dispatchedAt: "2024-03-07T08:00:00", eta: "2024-03-09", dispatchedBy: "Admin", failureReason: "Gate code incorrect. No one available to receive delivery after 2 attempts." },
];

export const mockRewardPrograms: RewardProgram[] = [
    { id: "PROG-001", name: "Cashback Rewards", type: "Cashback", status: "active", members: 45230, pointsIssued: 12500000, redemptionRate: 73, description: "Earn 1% cashback on all card transactions." },
    { id: "PROG-002", name: "Referral Bonus", type: "Referral", status: "active", members: 18920, pointsIssued: 3200000, redemptionRate: 91, description: "Get 5,000 points for every successful friend referral." },
    { id: "PROG-003", name: "Tier Rewards", type: "Tiered", status: "active", members: 156700, pointsIssued: 45800000, redemptionRate: 62, description: "Accelerated point earnings based on Loyalty Tier." },
    { id: "PROG-004", name: "Merchant Points", type: "Partner", status: "paused", members: 8450, pointsIssued: 1800000, redemptionRate: 45, description: "Earn extra points when shopping at partner merchants." },
    { id: "PROG-005", name: "Birthday Bonus", type: "Event", status: "active", members: 89000, pointsIssued: 890000, redemptionRate: 88, description: "1,000 bonus points credited automatically on user's birthday." },
];

export const mockLoyaltyTiers: LoyaltyTier[] = [
    { id: "TIER-001", name: "Bronze", minPoints: 0, maxPoints: 999, members: 89450, color: "#cd7f32", benefits: ["1% cashback", "Standard support"] },
    { id: "TIER-002", name: "Silver", minPoints: 1000, maxPoints: 4999, members: 42130, color: "#c0c0c0", benefits: ["2% cashback", "Free transfers", "Priority support queue"] },
    { id: "TIER-003", name: "Gold", minPoints: 5000, maxPoints: 19999, members: 18920, color: "#ffd700", benefits: ["3% cashback", "Zero FX markup", "Dedicated account manager"] },
    { id: "TIER-004", name: "Platinum", minPoints: 20000, maxPoints: null, members: 6200, color: "#e5e4e2", benefits: ["5% cashback", "Lounge access", "Concierge services", "Free secondary card"] },
];

