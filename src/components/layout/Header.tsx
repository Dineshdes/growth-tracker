import { ArrowLeft, LayoutDashboard, Database, TrendingUp, FileText, CheckSquare, Search } from "lucide-react";

export function Header() {
    return (
        <header className="flex h-24 items-center justify-between gap-4 px-8 bg-[var(--background)]">
            <div className="flex-1 max-w-lg">
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--foreground-muted)] group-focus-within:text-[var(--foreground)] transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for employees, skills..."
                        className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[var(--background-card)] border-none shadow-sm text-sm font-medium focus:ring-2 focus:ring-[var(--primary)]/50 focus:outline-none transition-all placeholder:text-gray-400"
                    />
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-bold text-[var(--foreground)]">Daniel Craig</p>
                    <p className="text-xs text-[var(--foreground-muted)]">Super Admin</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-[var(--foreground)] text-[var(--background-card)] flex items-center justify-center font-bold text-sm">
                    DC
                </div>
            </div>
        </header>
    );
}
