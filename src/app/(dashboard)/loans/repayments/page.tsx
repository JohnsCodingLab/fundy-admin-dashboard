"use client";

import { useState } from "react";
import { mockLoans, mockAccounts } from "@/data/mock-data";
import { DataTable, ColumnDef } from "@/components/ui/data-table";

type LoanType = typeof mockLoans[0];

export default function LoansRepaymentsPage() {
    const [loans] = useState<LoanType[]>(mockLoans);

    const ledgers = loans.filter(l => l.status === "active" || l.status === "completed" || l.status === "defaulted");

    const getAccountName = (accountId: string) => {
        return mockAccounts.find(a => a.id === accountId)?.holderName || accountId;
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
            case "completed": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
            case "defaulted": return "text-rose-500 bg-rose-500/10 border-rose-500/20";
            default: return "text-primary bg-primary/10 border-primary/20";
        }
    };

    const columns: ColumnDef<LoanType>[] = [
        {
            key: "id",
            header: "Ledger Binding",
            className: "w-[15%]",
            render: (l) => (
                <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-foreground truncate">{l.purpose}</span>
                    <span className="text-[10px] text-muted-foreground font-mono bg-foreground/5 w-fit px-1 py-0.5 rounded border border-border">{l.id}</span>
                </div>
            )
        },
        {
            key: "identity",
            header: "Counterparty Entity",
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-foreground/80">{getAccountName(l.accountId)}</span>
                    <span className="text-[10px] text-muted-foreground font-mono">{l.accountId}</span>
                </div>
            )
        },
        {
            key: "principal",
            header: "Disbursed Origin",
            sortable: true,
            render: (l) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-bold text-foreground">₦{l.amount.toLocaleString()}</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-muted-foreground">Original Cap</span>
                </div>
            )
        },
        {
            key: "recovery",
            header: "Outstanding Balance",
            render: (l) => (
                <div className="flex flex-col gap-0.5 mt-1">
                    <span className={`text-sm font-bold ${l.status === 'completed' ? 'text-emerald-500' : l.status === 'defaulted' ? 'text-rose-500' : 'text-blue-500'}`}>₦{l.outstandingBalance.toLocaleString()}</span>
                    <span className="text-[9px] uppercase tracking-wider text-muted-foreground font-bold">{l.repaymentSchedule} Array</span>
                </div>
            )
        },
        {
            key: "status",
            header: "Ledger State",
            sortable: true,
            render: (l) => (
                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${getStatusColor(l.status)}`}>{l.status}</span>
            )
        }
    ];

    return (
        <div className="space-y-6 fade-in pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Cash Flow Repayments Ledger</h1>
                    <p className="text-sm text-[#6b5f75] mt-1">Immutable tracking of active, completed, and broken credit arrays.</p>
                </div>
            </div>

            <DataTable
                data={ledgers}
                columns={columns}
                searchable={true}
                searchKey="borrower"
                searchPlaceholder="Search matrix elements..."
                itemsPerPage={10}
            />
        </div>
    );
}
