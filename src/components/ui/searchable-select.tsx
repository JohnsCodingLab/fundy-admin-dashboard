import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

interface SearchableSelectProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function SearchableSelect({ options, value, onChange, placeholder = "Select...", className = "" }: SearchableSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const filteredOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

    const handleSelect = (opt: string) => {
        onChange(opt);
        setIsOpen(false);
        setSearch("");
    };

    return (
        <div ref={wrapperRef} className={`relative ${className}`}>
            <div
                className="w-full h-10 px-3 bg-foreground/[0.02] border border-border rounded-md text-sm flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`truncate ${value ? "text-foreground font-medium" : "text-muted-foreground"}`}>{value || placeholder}</span>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </div>

            {isOpen && (
                <div className="absolute z-[100] w-full mt-1 bg-background border border-border shadow-2xl rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="flex items-center px-3 py-2.5 border-b border-border bg-foreground/[0.02]">
                        <Search className="w-3.5 h-3.5 text-muted-foreground mr-2 shrink-0" />
                        <input
                            type="text"
                            className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            autoFocus
                        />
                    </div>
                    <div className="max-h-56 overflow-y-auto p-1 custom-scrollbar">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((opt) => (
                                <div
                                    key={opt}
                                    className={`px-3 py-2 text-sm rounded-md cursor-pointer flex items-center justify-between transition-colors ${value === opt ? "bg-primary/10 text-primary font-bold" : "text-foreground/80 hover:bg-foreground/5 hover:text-foreground"}`}
                                    onClick={() => handleSelect(opt)}
                                >
                                    {opt}
                                    {value === opt && <Check className="w-3.5 h-3.5 text-primary" />}
                                </div>
                            ))
                        ) : (
                            <div className="px-3 py-6 text-center text-xs text-muted-foreground flex flex-col items-center gap-2">
                                <Search className="w-5 h-5 text-border" />
                                No matches found.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
