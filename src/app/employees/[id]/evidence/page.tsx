"use client";

import { skillDefinitions } from "@/data/skills";
import { employees } from "@/data/employees";
import { CheckSquare, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { use } from "react";

export default function EvidencePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const employee = employees.find(e => e.id === id);

    if (!employee) {
        notFound();
    }

    return (
        <div className="flex flex-col gap-6 animate-slide-in max-w-5xl mx-auto w-full">
            <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center font-bold text-xs">
                        {employee.name[0]}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Evidence & Definitions</h1>
                        <p className="text-sm text-[var(--foreground-muted)]">{employee.name} — {employee.role}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                {skillDefinitions.map((def, idx) => (
                    <div
                        key={def.id}
                        className="card overflow-hidden border border-[var(--border)] shadow-sm scroll-mt-20"
                        id={def.id}
                    >
                        <div className="border-b border-[var(--border)] bg-[var(--background-secondary)] px-6 py-4 flex items-center gap-3">
                            <div className="h-8 w-8 rounded-md border border-[var(--border-dark)] flex items-center justify-center bg-[var(--background)]">
                                <BookOpen className="h-4 w-4 text-[var(--foreground)]" />
                            </div>
                            <h2 className="text-lg font-bold text-[var(--foreground)]">{def.name}</h2>
                        </div>

                        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
                            <div className="p-6 space-y-5">
                                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--foreground-muted)] flex items-center gap-2">
                                    <span className="h-1 w-6 bg-[var(--foreground)] rounded-full"></span>
                                    Level Progression
                                </h3>
                                <div className="space-y-4">
                                    <LevelRow level="L1" label="Basic" desc={def.l1} />
                                    <LevelRow level="L2" label="Functional" desc={def.l2} />
                                    <LevelRow level="L3" label="Proficient" desc={def.l3} />
                                    <LevelRow level="L4" label="Expert" desc={def.l4} />
                                </div>
                            </div>

                            <div className="p-6 space-y-5 bg-[var(--background-secondary)]">
                                <h3 className="font-bold text-xs uppercase tracking-wider text-[var(--foreground-muted)] flex items-center gap-2">
                                    <span className="h-1 w-6 bg-[var(--foreground)] rounded-full"></span>
                                    Assessment & Evidence
                                </h3>
                                <div className="space-y-3">
                                    <TestBox label="Assessment 1" content={def.test1} />
                                    <TestBox label="Assessment 2" content={def.test2} />
                                    <div className="pt-4 mt-4 border-t border-[var(--border)]">
                                        <h4 className="text-xs font-bold text-[var(--foreground)] mb-2 uppercase tracking-wide">Evidence Notes</h4>
                                        <p className="text-sm text-[var(--foreground-muted)] leading-relaxed italic border-l-2 border-[var(--border-dark)] pl-3">
                                            {def.evidence}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function LevelRow({ level, label, desc }: { level: string; label: string; desc: string }) {
    return (
        <div className="flex gap-3 items-start group">
            <span className="inline-flex flex-col items-center justify-center w-16 px-1 py-1 rounded bg-[var(--background)] border border-[var(--border)] group-hover:border-[var(--foreground)] transition-colors shrink-0">
                <span className="text-xs font-bold text-[var(--foreground)]">{level}</span>
                <span className="text-[10px] uppercase font-semibold text-[var(--foreground-muted)]">{label}</span>
            </span>
            <span className="text-sm text-[var(--foreground-secondary)] leading-relaxed pt-0.5">{desc}</span>
        </div>
    );
}

function TestBox({ label, content }: { label: string; content: string }) {
    return (
        <div className="flex gap-3 items-start p-3 rounded-lg bg-[var(--background)] border border-[var(--border)]">
            <CheckSquare className="h-4 w-4 text-[var(--foreground)] mt-0.5 shrink-0" />
            <div>
                <span className="text-xs font-bold text-[var(--foreground)] block mb-0.5 uppercase tracking-wide">{label}</span>
                <span className="text-sm text-[var(--foreground-muted)] leading-relaxed">{content}</span>
            </div>
        </div>
    );
}
