"use client";

import { roles, coreSkills, baseSkills } from "@/data/skills";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ShieldCheck, Briefcase } from "lucide-react";
import { useState } from "react";

export default function RolesPage() {
    const roleNames = Object.keys(roles);
    const [selectedRole, setSelectedRole] = useState(roleNames[0]);
    const roleData = (roles as any)[selectedRole];

    return (
        <div className="flex flex-col gap-8 animate-slide-in max-w-5xl mx-auto w-full pb-20">
            <div className="flex flex-col gap-2 pt-2">
                <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Roles & Expectations</h1>
                <p className="text-[var(--foreground-muted)]">Benchmark skill targets for different organizational roles.</p>
            </div>

            <div className="flex gap-2 p-1 bg-[var(--background-secondary)] rounded-xl w-fit">
                {roleNames.map(role => (
                    <button
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${selectedRole === role
                                ? "bg-[var(--background)] text-[var(--foreground)] shadow-sm"
                                : "text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                            }`}
                    >
                        {role}
                    </button>
                ))}
            </div>

            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background-tertiary)]/20">
                <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="h-5 w-5 text-[var(--foreground)]" />
                    <h2 className="text-lg font-bold text-[var(--foreground)]">{selectedRole}</h2>
                </div>
                <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{roleData.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Core Targets */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 px-2">
                        <ShieldCheck className="h-4 w-4 text-[var(--foreground)]" />
                        <h3 className="font-bold text-[var(--foreground)]">Core Skill Targets</h3>
                    </div>
                    <div className="card overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-6 py-3 text-left font-medium text-[var(--foreground-muted)]">Skill</th>
                                    <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Target</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                                {coreSkills.map(skill => (
                                    <tr key={skill.id}>
                                        <td className="px-6 py-3 text-[var(--foreground)] font-medium">{skill.name}</td>
                                        <td className="px-6 py-3 text-center">
                                            <LevelBadge level={roleData.core[skill.id] || "L1"} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Base Targets */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 px-2">
                        <Layers className="h-4 w-4 text-[var(--foreground)]" />
                        <h3 className="font-bold text-[var(--foreground)]">Base Skill Targets</h3>
                    </div>
                    <div className="card overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
                                <tr>
                                    <th className="px-6 py-3 text-left font-medium text-[var(--foreground-muted)]">Skill</th>
                                    <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Target</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                                {baseSkills.map(skill => (
                                    <tr key={skill.id}>
                                        <td className="px-6 py-3 text-[var(--foreground)] font-medium">{skill.name}</td>
                                        <td className="px-6 py-3 text-center">
                                            <LevelBadge level={roleData.base[skill.id] || "L1"} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Layers({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
        </svg>
    );
}
