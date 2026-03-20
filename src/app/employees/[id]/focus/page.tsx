"use client";

import { focusAreas } from "@/data/skills";
import { employees } from "@/data/employees";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ArrowRight, Target, Edit2, X, Save } from "lucide-react";
import { notFound } from "next/navigation";
import { use, useState } from "react";
import { usePersistentState } from "@/hooks/usePersistentState";

interface FocusArea {
    skill: string;
    current: string;
    target: string;
    q1: string;
    q2: string;
    q3: string;
    q4: string;
    evidence: string;
}

export default function FocusPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const employee = employees.find(e => e.id === id);

    // Local state for focus areas with persistence
    const [areas, setAreas] = usePersistentState<FocusArea[]>(`focus-areas-${id}`, focusAreas);
    const [editingArea, setEditingArea] = useState<{ index: number; data: FocusArea } | null>(null);

    if (!employee) {
        notFound();
    }

    const handleEditClick = (index: number, area: FocusArea) => {
        setEditingArea({ index, data: { ...area } });
    };

    const handleSave = () => {
        if (!editingArea) return;

        const newAreas = [...areas];
        newAreas[editingArea.index] = editingArea.data;
        setAreas(newAreas);
        setEditingArea(null);
    };

    const handleClose = () => {
        setEditingArea(null);
    };

    return (
        <div className="flex flex-col gap-6 animate-slide-in max-w-5xl mx-auto w-full relative">
            <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center font-bold text-xs">
                        {employee.name[0]}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Skill Focus Plan (2025)</h1>
                        <p className="text-sm text-[var(--foreground-muted)]">{employee.name} — {employee.role}</p>
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                {areas.map((area, idx) => (
                    <div
                        key={idx}
                        className="card overflow-hidden border border-[var(--border)] shadow-sm group"
                    >
                        <div className="border-b border-[var(--border)] bg-[var(--background-secondary)] px-6 py-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded-md bg-[var(--foreground)] flex items-center justify-center text-[var(--background)] border border-[var(--foreground)]">
                                    <Target className="h-4 w-4" />
                                </div>
                                <h3 className="font-bold text-lg text-[var(--foreground)] tracking-tight">{area.skill}</h3>
                                <button
                                    onClick={() => handleEditClick(idx, area)}
                                    className="p-1.5 rounded-lg hover:bg-[var(--background-tertiary)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-all"
                                >
                                    <Edit2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                            <div className="flex items-center gap-2">
                                <LevelBadge level={area.current} />
                                <ArrowRight className="h-4 w-4 text-[var(--foreground-muted)]" />
                                <LevelBadge level={area.target} />
                            </div>
                        </div>

                        <div className="p-6 grid gap-6 md:grid-cols-4">
                            <FocusCard title="Q1 Focus" content={area.q1} quarter="1" />
                            <FocusCard title="Q2 Focus" content={area.q2} quarter="2" />
                            <FocusCard title="Q3 Focus" content={area.q3} quarter="3" />
                            <FocusCard title="Q4 Focus" content={area.q4} quarter="4" />
                        </div>

                        <div className="bg-[var(--background-secondary)] px-6 py-3 border-t border-[var(--border)] flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--foreground)]">REQUIRED EVIDENCE:</span>
                            <span className="text-xs text-[var(--foreground-muted)]">{area.evidence}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingArea && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-[var(--background)] rounded-2xl shadow-2xl w-full max-w-2xl animate-in fade-in zoom-in-95 duration-200 border border-[var(--border)] overflow-hidden">
                        <div className="flex items-center justify-between p-6 border-b border-[var(--border)] bg-[var(--background-secondary)]/50">
                            <div>
                                <h3 className="font-bold text-lg text-[var(--foreground)]">Edit Focus Plan</h3>
                                <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{editingArea.data.skill}</p>
                            </div>
                            <button onClick={handleClose} className="p-2 rounded-full hover:bg-[var(--background-tertiary)] text-[var(--foreground-muted)] transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col gap-6 max-h-[75vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Current Level</label>
                                    <select
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                        value={editingArea.data.current}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, current: e.target.value }
                                        })}
                                    >
                                        {['L1', 'L2', 'L3', 'L4'].map(l => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Target Level</label>
                                    <select
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                        value={editingArea.data.target}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, target: e.target.value }
                                        })}
                                    >
                                        {['L1', 'L2', 'L3', 'L4'].map(l => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block font-mono">Quarter 1 Focus</label>
                                    <textarea
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all"
                                        value={editingArea.data.q1}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, q1: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block font-mono">Quarter 2 Focus</label>
                                    <textarea
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all"
                                        value={editingArea.data.q2}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, q2: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block font-mono">Quarter 3 Focus</label>
                                    <textarea
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all"
                                        value={editingArea.data.q3}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, q3: e.target.value }
                                        })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block font-mono">Quarter 4 Focus</label>
                                    <textarea
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all"
                                        value={editingArea.data.q4}
                                        onChange={(e) => setEditingArea({
                                            ...editingArea,
                                            data: { ...editingArea.data, q4: e.target.value }
                                        })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Required Evidence</label>
                                <input
                                    type="text"
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={editingArea.data.evidence}
                                    onChange={(e) => setEditingArea({
                                        ...editingArea,
                                        data: { ...editingArea.data, evidence: e.target.value }
                                    })}
                                />
                            </div>
                        </div>
                        <div className="p-6 border-t border-[var(--border)] flex justify-end gap-3 bg-[var(--background-secondary)]/30">
                            <button
                                onClick={handleClose}
                                className="px-4 py-2 text-sm font-bold text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-6 py-2 text-sm font-bold bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:opacity-90 shadow-lg active:scale-95 transition-all flex items-center gap-2"
                            >
                                <Save className="h-4 w-4" />
                                Update Focus Plan
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function FocusCard({ title, content, quarter }: { title: string; content: string; quarter: string }) {
    return (
        <div className="space-y-2 p-4 rounded-lg border border-[var(--border)] hover:border-[var(--foreground)] transition-colors">
            <div className="inline-flex items-center justify-center w-6 h-6 rounded bg-[var(--foreground)] text-[var(--background)] text-xs font-bold">
                Q{quarter}
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--foreground-muted)]">{title}</h4>
            <p className="text-sm font-medium text-[var(--foreground)] leading-relaxed">{content}</p>
        </div>
    );
}
