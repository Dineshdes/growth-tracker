"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    User,
    Target,
    ClipboardCheck,
    BookOpen,
    TrendingUp,
    ArrowLeft
} from "lucide-react";
import { clsx } from "clsx";
import { useMemo } from "react";

export function Sidebar() {
    const pathname = usePathname();

    // Extract employee ID from pathname if we're in an employee context
    const employeeId = useMemo(() => {
        const match = pathname.match(/^\/employees\/([^\/]+)/);
        return match ? match[1] : null;
    }, [pathname]);

    // Generate navigation based on context
    const navigation = useMemo(() => {
        if (employeeId) {
            // Employee-specific navigation
            return [
                { name: "Overview", href: `/employees/${employeeId}`, icon: User },
                { name: "Core Skills", href: `/employees/${employeeId}/core`, icon: Target },
                { name: "Base Skills", href: `/employees/${employeeId}/base`, icon: BookOpen },
                { name: "Focus Plan", href: `/employees/${employeeId}/focus`, icon: TrendingUp },
                { name: "Evidence", href: `/employees/${employeeId}/evidence`, icon: ClipboardCheck },
            ];
        } else {
            // Team dashboard navigation
            return [
                { name: "Team Dashboard", href: "/", icon: User },
                { name: "Skills Matrix", href: "/matrix", icon: Target },
                { name: "Roles Matrix", href: "/roles", icon: ClipboardCheck },
            ];
        }
    }, [employeeId]);

    return (
        <div className="flex h-screen w-64 flex-col bg-[var(--background-sidebar)]">
            <div className="flex h-20 items-center px-8">
                <Link href="/" className="flex items-center gap-3 font-bold text-xl text-[var(--foreground)] tracking-tight">
                    Growth Tracker
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-4">
                <p className="px-4 text-xs font-bold text-[var(--foreground-muted)] mb-4 uppercase tracking-wider">Account</p>
                <nav className="space-y-1">
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={clsx(
                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "text-[var(--foreground)] font-bold"
                                        : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                                )}
                            >
                                <item.icon className={clsx("h-5 w-5", isActive ? "text-[var(--foreground)]" : "text-[var(--foreground-muted)]")} />
                                <span>{item.name}</span>
                                {isActive && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--primary)]"></span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {employeeId && (
                <div className="px-6 py-6 mt-auto">
                    <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors">
                        <ArrowLeft className="h-4 w-4" /> Back to Team
                    </Link>
                </div>
            )}
        </div>
    );
}
