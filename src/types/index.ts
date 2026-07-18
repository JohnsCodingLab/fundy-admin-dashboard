export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: string;
    department: string;
    status: "active" | "inactive" | "suspended";
    lastLogin: string;
    createdAt: string;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    kycTier: "none" | "basic" | "standard" | "enhanced";
    status: "active" | "inactive" | "frozen" | "suspended";
    accountBalance: number;
    riskScore: number;
    createdAt: string;
    lastActive: string;
    country: string;
}

export interface Transaction {
    id: string;
    type: "transfer" | "withdrawal" | "deposit" | "payment" | "loan" | "investment" | "card" | "crypto" | "international";
    category: "debit" | "credit" | "fee" | "card_charge" | "gas_fee" | "tax" | "vat" | "free";
    routeType: "internal" | "external";
    amount: number;
    currency: string;
    fee: number;
    tax: number;
    network: string;
    status: "completed" | "pending" | "processing" | "failed" | "flagged" | "reversed";
    sender: string;
    receiver: string;
    description: string;
    txHash?: string;
    riskScore: number;
    createdAt: string;
    reference: string;
}

export interface PaymentProvider {
    id: string;
    name: "Paystack" | "Stripe" | "Flutterwave" | "MTN MoMo" | "Binance Pay" | "Internal" | string;
    type: "fiat" | "crypto" | "mobile_money";
    volume: number;
    uptime: number;
    status: "healthy" | "degraded" | "down" | "paused";
    supportedCurrencies: string[];
    lastPing: string;
}

export interface Payment {
    id: string;
    method: "card" | "bank_transfer" | "mobile_money" | "crypto";
    provider: string;
    amount: number;
    currency: string;
    status: "completed" | "pending" | "processing" | "failed" | "refunded" | "reversed";
    sender: string;
    receiver: string;
    fee: number;
    gatewayResponse?: string;
    createdAt: string;
}

export interface Account {
    id: string;
    holderId: string;
    holderName: string;
    type: "Personal" | "Business" | "Corporate" | "System";
    status: "active" | "frozen" | "closed";
    restricted: boolean;
    createdAt: string;
    kycTier: "none" | "basic" | "standard" | "enhanced";
}

export interface Wallet {
    id: string;
    accountId: string;
    currency: string;
    ledgerBalance: number;
    availableBalance: number;
    status: "active" | "locked" | "suspended";
    type: "fiat" | "crypto";
    routingLocator: string;
}

export interface SavingsPlan {
    id: string;
    accountId: string;
    product: "Fixed Deposit" | "High-Yield Savings" | "Goal Savings";
    principal: number;
    currency: string;
    interestRate: number;
    tenureDays: number; // 0 means flexible
    startDate: string;
    maturityDate?: string;
    status: "active" | "matured" | "liquidated" | "closed";
    accruedInterest: number;
    autoRenew: boolean;
}

export interface Merchant {
    id: string;
    name: string;
    category: string;
    status: "active" | "pending" | "suspended" | "inactive";
    verified: boolean;
    totalTransactions: number;
    totalRevenue: number;
    riskScore: number;
    createdAt: string;
    email: string;
    country: string;
}

export interface Business {
    id: string;
    name: string;
    type: string;
    registrationNumber: string;
    kybStatus: "pending" | "approved" | "rejected" | "review";
    directors: string[];
    status: "active" | "inactive" | "suspended";
    createdAt: string;
    country: string;
    email?: string;
    phone?: string;
    address?: string;
    logo?: string;
    industry?: string;
}

export interface Loan {
    id: string;
    accountId: string; // Mandatory linkage
    borrower: string; // Denormalized for rapid display
    amount: number;
    interestRate: number; // APR
    term: number; // Months
    status: "active" | "pending" | "approved" | "rejected" | "defaulted" | "completed";
    creditScore: number;
    disbursementDate: string;
    nextPaymentDate: string;
    outstandingBalance: number;
    // Underwriting fields
    purpose: string;
    collateral: string;
    repaymentSchedule: "Weekly" | "Monthly" | "Lump Sum" | "Flexible";
}

export interface Card {
    id: string;
    accountId: string; // Mandatory linkage to Identity
    holder: string;
    type: "virtual" | "physical";
    network: "visa" | "mastercard" | "verve";
    lastFour: string;
    status: "active" | "frozen" | "blocked" | "expired" | "pending";
    spendLimit: number;
    currentSpend: number;
    expiryDate: string;
    createdAt: string;
    billingAddress?: string; // Physical context
}

export interface InsurancePolicy {
    id: string;
    accountId: string;
    holder: string;
    type: "Gadget" | "Vehicle" | "Property" | "Health" | "Travel" | "Life";
    assetIdentifier: string;
    planName: string; // "Basic", "Premium", "Platinum"
    provider: string;
    premium: number;
    billingCycle: "Monthly" | "Annual";
    coverage: number;
    status: "active" | "expired" | "suspended" | "lapsed" | "pending_approval";
    claimStatus: "none" | "under_review" | "approved" | "rejected" | "paid";
    claimAmount?: number;
    startDate: string;
    endDate: string;
}

export interface InsuranceServicePlan {
    id: string;
    name: string; // e.g. "Basic", "Platinum"
    basePremium: number;
    maxCoverage: number;
    deductibleRate: number;
    isActive: boolean;
}

export interface InsuranceCompliance {
    minimumKycTier: "basic" | "standard" | "enhanced";
    amlCheckRequired: boolean;
    geoFencedRegions?: string[]; // e.g. ["NG", "GB", "US"]
}

export interface InsuranceService {
    id: string;
    name: string;
    description: string;
    category: "Gadget" | "Vehicle" | "Property" | "Health" | "Travel" | "Life";
    underwriter: string;
    billingCycle: "Monthly" | "Annual";
    brokerFeeRate: number; // percentage 
    activePoliciesCount: number;
    isActive: boolean;
    createdAt: string;
    plans: InsuranceServicePlan[];
    complianceRules: InsuranceCompliance;
}

export interface Report {
    id: string;
    name: string;
    type: "Financial" | "Operations" | "Compliance" | "Growth" | "Regulatory" | "Technical";
    frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
    lastGenerated: string;
    status: "completed" | "generating" | "scheduled" | "failed";
    format: "PDF" | "CSV" | "Excel";
}

export interface TreasuryAccount {
    id: string;
    entityBank: string; // e.g., "Standard Chartered", "JPMorgan Chase"
    accountName: string; // e.g., "NGN Custody Main", "USD Settlement Pool"
    accountNumber: string; // masked
    currency: string;
    balance: number;
    usageCategory: "Operations" | "Customer Custody" | "Settlement" | "Yield Bearing" | "Reserve";
    status: "active" | "frozen" | "restricted";
    yieldRate?: number; // e.g., 4.5 for 4.5% APY
    lastSweptAt: string;
}

export interface SettlementBatch {
    id: string;
    batchRef: string;
    provider: "Paystack" | "Stripe" | "Flutterwave" | "MTN MoMo" | "Bank Transfer" | "Monnify";
    type: "T+0" | "T+1" | "T+2" | "T+3";
    currency: string;
    amount: number;
    transactionsCount: number;
    status: "completed" | "processing" | "pending" | "failed" | "on_hold";
    destinedTreasuryAccountId: string; // Link to the physical Treasury Account the funds clear into
    settledAt: string;
}

export interface SupportTicket {
    id: string;
    subject: string;
    customer: string;
    category: string;
    priority: "low" | "medium" | "high" | "critical";
    status: "open" | "in-progress" | "resolved" | "escalated" | "closed";
    assignee: string;
    createdAt: string;
    updatedAt: string;
    slaDeadline: string;
}

export interface AuditLog {
    id: string;
    action: string;
    performedBy: string;
    target: string;
    details: string;
    timestamp: string;
    ip: string;
    device: string;
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: "info" | "warning" | "error" | "success";
    read: boolean;
    createdAt: string;
}

export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    userCount: number;
    createdAt: string;
    isSystem: boolean;
}

export interface Permission {
    id: string;
    name: string;
    description: string;
    resource: string;
    action: "create" | "read" | "update" | "delete" | "manage" | "approve";
}

export interface FxRate {
    id: string;
    baseCurrency: string;
    quoteCurrency: string;
    rate: number;
    spread: number;
    effectiveRate: number;
    lastUpdated: string;
}

export interface LiquidityPool {
    id: string;
    currency: string;
    flag: string;
    balance: number;
    status: "healthy" | "warning" | "low" | "critical";
    lastReplenished: string;
    provider: string;
}

export interface P2PExchangeOffer {
    id: string;
    makerId: string;
    makerName: string;
    baseCurrency: string;
    quoteCurrency: string;
    offeredRate: number;
    amountAvailable: number;
    amountFilled: number;
    status: "active" | "completed" | "cancelled" | "disputed";
    createdAt: string;
    expiresAt: string;
}

export interface Investment {
    id: string;
    accountId: string;
    investor: string;
    product: string;
    assetClass: "Fixed Income" | "Equities" | "Mutual Funds" | "Real Estate" | "Commodities";
    amount: number;
    currentValue: number;
    yield: number;
    riskLevel: "low" | "medium" | "high";
    status: "active" | "matured" | "pending" | "withdrawn" | "liquidated";
    startDate: string;
    maturityDate: string;
    autoReinvest: boolean;
}

export interface Employee {
    id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    status: "active" | "on-leave" | "offboarded";
    hireDate: string;
    manager: string;
    // Personal Info
    dateOfBirth?: string;
    gender?: "male" | "female" | "prefer_not_to_say";
    nationality?: string;
    maritalStatus?: "single" | "married" | "divorced" | "widowed";
    stateOfOrigin?: string;
    // Contact
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    emergencyContactRelation?: string;
    // Bank Details
    bankName?: string;
    bankAccountNumber?: string;
    bankAccountName?: string;
    bankSortCode?: string;
    // Health
    bloodGroup?: string;
    genotype?: string;
    allergies?: string[];
    medicalConditions?: string;
    disabilityStatus?: "none" | "disclosed";
    // Next of Kin
    nextOfKinName?: string;
    nextOfKinRelationship?: string;
    nextOfKinPhone?: string;
    nextOfKinAddress?: string;
    // CV / Profile
    skills?: string[];
    certifications?: string[];
    educationLevel?: string;
    institution?: string;
    yearsOfExperience?: number;
    cvSummary?: string;
}

export interface FeatureFlag {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    rolloutPercentage: number;
    environment: "production" | "staging" | "development";
    lastModified: string;
    modifiedBy: string;
}

export interface Integration {
    id: string;
    name: string;
    provider: string;
    type: string;
    status: "healthy" | "degraded" | "down";
    uptime: number;
    lastHealthCheck: string;
    apiVersion: string;
}

export interface StatCard {
    title: string;
    value: string | number;
    change: number;
    changeLabel: string;
    icon: string;
    trend: "up" | "down" | "neutral";
}

export interface NavItem {
    title: string;
    href: string;
    icon: string;
    badge?: string | number;
    children?: NavItem[];
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface Dispute {
    id: string;
    transactionRef: string;
    customer: string;
    type: "Unauthorized Transaction" | "Fraud" | "Service Not Received" | "Double Charge" | "Wrong Amount Charged" | "Chargeback";
    amount: number;
    status: "open" | "investigating" | "escalated" | "resolved" | "rejected";
    priority: "low" | "medium" | "high" | "critical";
    createdAt: string;
    assignee: string;
    resolutionReason?: string;
}

export interface FeeRule {
    id: string;
    name: string;
    type: "flat" | "percentage" | "mixed";
    amount: number | null;
    percentage: number | null;
    currency: string;
    scope: "domestic" | "international" | "global" | "crypto" | "internal";
    direction: "incoming" | "outgoing" | "both";
    category: "transfer" | "card_transaction" | "card_renewal" | "card_maintenance" | "electronic";
    tier: "all" | "standard" | "premium" | "enterprise";
    frequency: "every_transfer" | "first_n_transfers" | "last_n_transfers" | "once_a_day" | "once_a_week" | "once_a_month" | "once_a_year";
    frequencyValue?: number;
    status: "active" | "disabled" | "pending";
    minAmount: number | null;
    maxAmount: number | null;
}

export interface RiskRule {
    id: string;
    name: string;
    targetEntity: "customer_behavior" | "device_fingerprint" | "geo_location" | "transaction_velocity";
    thresholdTrigger: string;
    riskScoreImpact: number;
    enforcementAction: "flag_only" | "hold_funds" | "freeze_account" | "reject_action";
    status: "active" | "disabled" | "pending";
}

export interface ComplianceIncident {
    id: string;
    type: "aml_alert" | "sar_filing" | "kyc_review" | "sanctions_check" | "regulatory_report";
    entity: string;
    riskLevel: "low" | "medium" | "high" | "critical";
    status: "open" | "investigating" | "pending" | "cleared" | "completed";
    date: string;
    description: string;
    assignee?: string;
    documentsAttached?: number;
}

export interface Incident {
    id: string;
    title: string;
    description: string;
    severity: "critical" | "high" | "medium" | "low";
    status: "active" | "investigating" | "monitoring" | "resolved" | "postmortem";
    assignee: string;
    affectedUsers: number;
    affectedServices: string[];
    createdAt: string;
    resolvedAt?: string;
    timeline: { time: string; note: string; author: string }[];
}

export interface LeaveRequest {
    id: string;
    employeeId: string;
    employeeName: string;
    department: string;
    type: "annual" | "sick" | "maternity" | "paternity" | "emergency" | "study" | "unpaid";
    startDate: string;
    endDate: string;
    days: number;
    reason: string;
    status: "pending" | "approved" | "rejected" | "cancelled";
    approvedBy?: string;
    appliedAt: string;
    note?: string;
}

export interface PerformanceReview {
    id: string;
    employeeId: string;
    employeeName: string;
    department: string;
    period: string;
    rating: "outstanding" | "exceeds_expectations" | "meets_expectations" | "needs_improvement" | "unsatisfactory";
    reviewer: string;
    goals: string[];
    feedback: string;
    status: "pending" | "in_review" | "completed";
    completedAt?: string;
}

export interface PromotionRequest {
    id: string;
    employeeId: string;
    employeeName: string;
    department: string;
    fromPosition: string;
    toPosition: string;
    justification: string;
    requestedBy: string;
    status: "pending" | "approved" | "rejected";
    effectiveDate?: string;
    approvedBy?: string;
    requestedAt: string;
    note?: string;
}

export interface DisciplinaryRecord {
    id: string;
    employeeId: string;
    employeeName: string;
    department: string;
    type: "verbal_warning" | "written_warning" | "final_warning" | "suspension" | "termination";
    issue: string;
    description: string;
    issuedBy: string;
    issuedAt: string;
    status: "open" | "acknowledged" | "resolved" | "appealed";
    hearingDate?: string;
    resolution?: string;
    appealNote?: string;
}

export interface Applicant {
    id: string;
    name: string;
    email: string;
    phone: string;
    position: string;
    department: string;
    appliedAt: string;
    status: "pending" | "reviewing" | "interview_scheduled" | "paused" | "hired" | "rejected";
    source: "LinkedIn" | "Referral" | "Job Board" | "Website" | "Agency";
    yearsExperience: number;
    educationLevel: string;
    skills: string[];
    cvSummary: string;
    salaryExpectation?: number;
    notes?: string;
    // Personal
    dateOfBirth?: string;
    gender?: string;
    nationality?: string;
    address?: string;
    phone2?: string;
    // Next of kin
    nextOfKinName?: string;
    nextOfKinPhone?: string;
    nextOfKinRelationship?: string;
}

export interface CompensationProfile {
    id: string;
    employeeId: string;
    employeeName: string;
    baseSalary: number;
    currency: string;
    recurringAllowances: { name: string; amount: number }[];
    taxRatePercentage: number;
    pensionRatePercentage?: number;
}

export interface SalarySlip {
    id: string;
    payrollRunId: string;
    employeeId: string;
    employeeName: string;
    department: string;
    role: string;
    period: string; // e.g., "March 2024"
    currency: string;
    baseSalary: number;
    proratedDays?: number;
    bonuses: { name: string; amount: number }[];
    allowances: { name: string; amount: number }[];
    deductions: { name: string; amount: number }[];
    taxAmount: number;
    pensionAmount?: number;
    grossPay: number;
    netPay: number;
    status: "pending" | "paid" | "failed";
    paymentDate?: string;
    accountDetails?: string; // e.g., "Chase Bank ****4521"
}

export interface PayrollRun {
    id: string;
    period: string; // e.g., "March 2024"
    runDate: string;
    totalEmployees: number;
    totalGross: number;
    totalNet: number;
    totalTaxes: number;
    totalDeductions: number;
    status: "draft" | "pending_approval" | "processing" | "completed" | "failed";
    approvedBy?: string;
    approvedAt?: string;
    disbursedAt?: string;
}

export interface CompensationBand {
    id: string;
    role: string;
    department: string;
    minSalary: number;
    maxSalary: number;
    currency: string;
    defaultAllowances: { name: string; amount: number }[];
}

export interface AdHocPayment {
    id: string;
    employeeId: string;
    employeeName: string;
    type: "bonus" | "award" | "commission";
    amount: number;
    currency: string;
    description: string;
    status: "pending" | "processed";
    date: string;
    payrollRunId?: string;
}

export interface Carrier {
    id: string;
    name: string;
    code: string;
    serviceLevels: ("standard" | "express" | "overnight")[];
    contactEmail: string;
    contactPhone: string;
    trackingUrlTemplate: string; // e.g. https://track.dhl.com/{trackingNumber}
    status: "active" | "inactive";
    avgDeliveryDays: number;
    failureRate: number; // percentage
    coveredRegions: string[];
}

export interface Shipment {
    id: string;
    trackingNumber: string;
    type: "Card Delivery" | "Hardware Token" | "Document Pack" | "SIM Card" | "POS Terminal";
    status: "pending" | "dispatched" | "in_transit" | "out_for_delivery" | "delivered" | "failed" | "returned";
    // Recipient
    customerId: string;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    city: string;
    country: string;
    // Carrier
    carrierId: string;
    carrierName: string;
    serviceLevel: "standard" | "express" | "overnight";
    // Dates
    createdAt: string;
    dispatchedAt?: string;
    eta: string;
    deliveredAt?: string;
    // Admin
    dispatchedBy?: string;
    notes?: string;
    failureReason?: string;
}

export interface RewardProgram {
    id: string;
    name: string;
    type: "Cashback" | "Referral" | "Tiered" | "Partner" | "Event";
    status: "active" | "paused" | "archived";
    members: number;
    pointsIssued: number;
    redemptionRate: number; // percentage
    description: string;
}

export interface LoyaltyTier {
    id: string;
    name: string;
    minPoints: number;
    maxPoints: number | null; // null means infinity
    members: number;
    color: string;
    benefits: string[];
}


