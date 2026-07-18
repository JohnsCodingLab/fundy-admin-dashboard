"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ColumnDef<T> {
    key: string;
    header: string;
    sortable?: boolean;
    render?: (row: T) => React.ReactNode;
    className?: string; // allow custom column widths
}

interface DataTableProps<T> {
    data: T[];
    columns: ColumnDef<T>[];
    searchable?: boolean;
    searchPlaceholder?: string;
    searchKey?: keyof T; // the key to search on
    itemsPerPage?: number;
    onRowClick?: (row: T) => void;
    renderFilters?: React.ReactNode;
}

export function DataTable<T extends Record<string, any>>({
    data,
    columns,
    searchable = true,
    searchPlaceholder = "Search...",
    searchKey,
    itemsPerPage = 10,
    onRowClick,
    renderFilters,
}: DataTableProps<T>) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    // Apply Filter
    const filteredData = useMemo(() => {
        if (!searchTerm || !searchKey) return data;
        const lowerTerm = searchTerm.toLowerCase();
        return data.filter((item) => {
            const val = item[searchKey];
            if (typeof val === "string") return val.toLowerCase().includes(lowerTerm);
            return false;
        });
    }, [data, searchTerm, searchKey]);

    // Apply Sort
    const sortedData = useMemo(() => {
        if (!sortConfig) return filteredData;
        return [...filteredData].sort((a, b) => {
            const aVal = a[sortConfig.key];
            const bVal = b[sortConfig.key];

            if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
            if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
            return 0;
        });
    }, [filteredData, sortConfig]);

    // Apply Pagination
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return sortedData.slice(start, start + itemsPerPage);
    }, [sortedData, currentPage, itemsPerPage]);

    const handleSort = (key: string) => {
        let direction: "asc" | "desc" = "asc";
        if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="flex flex-col w-full">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                {searchable && searchKey ? (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-foreground/[0.03] border border-border w-full sm:w-72">
                        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1); // reset page on search
                            }}
                            className="bg-transparent border-none outline-none text-sm text-foreground w-full placeholder-muted-foreground"
                        />
                    </div>
                ) : <div />}

                {renderFilters && (
                    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto pb-1 sm:pb-0">
                        {renderFilters}
                    </div>
                )}
            </div>

            {/* Table */}
            <div className="glass rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="border-b border-border bg-muted/20">
                                {columns.map((col) => (
                                    <th
                                        key={col.key}
                                        className={cn(
                                            "px-4 py-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider",
                                            col.sortable && "cursor-pointer hover:bg-foreground/5 transition-colors select-none",
                                            col.className
                                        )}
                                        onClick={() => col.sortable && handleSort(col.key)}
                                    >
                                        <div className="flex items-center gap-1.5">
                                            {col.header}
                                            {col.sortable && sortConfig?.key === col.key && (
                                                sortConfig.direction === "asc" ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />
                                            )}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.length > 0 ? (
                                paginatedData.map((row, idx) => (
                                    <tr
                                        key={idx}
                                        className={cn(
                                            "border-b border-border table-row-hover",
                                            onRowClick && "cursor-pointer"
                                        )}
                                        onClick={() => onRowClick && onRowClick(row)}
                                    >
                                        {columns.map((col) => (
                                            <td key={col.key} className="px-4 py-3 text-foreground/80">
                                                {col.render ? col.render(row) : row[col.key]}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={columns.length} className="px-4 py-12 text-center text-muted-foreground">
                                        No results found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Always Visible if data exists) */}
                {data.length > 0 && (
                    <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/10">
                        <span className="text-xs text-muted-foreground">
                            Showing {Math.min(((currentPage - 1) * itemsPerPage) + 1, sortedData.length)} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} entries
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="p-1 rounded-md border border-border hover:bg-foreground/5 disabled:opacity-50 disabled:cursor-not-allowed text-foreground transition-colors"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="text-xs font-medium text-foreground px-2">
                                Page {currentPage} of {Math.max(1, totalPages)}
                            </span>
                            <button
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="p-1 rounded-md border border-border hover:bg-foreground/5 disabled:opacity-50 disabled:cursor-not-allowed text-foreground transition-colors"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
