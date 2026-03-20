"use client";

import { coreSkills, baseSkills, skillDefinitions, coreSkillDefinitions, SkillLevelDefinition } from "@/data/skills";
import { TrendingUp, Layers, Edit2, Check, X } from "lucide-react";
import { useState } from "react";

export default function SkillsMatrixPage() {
    const [cDefinitions, setCDefinitions] = useState<SkillLevelDefinition[]>(coreSkillDefinitions);
    const [bDefinitions, setBDefinitions] = useState<any[]>(skillDefinitions);
    const [editingCell, setEditingCell] = useState<{ skillId: string, level: string } | null>(null);
    const [tempValue, setTempValue] = useState("");

    const handleEdit = (skillId: string, level: string, currentVal: string) => {
        setEditingCell({ skillId, level });
        setTempValue(currentVal);
    };

    const handleSave = (isCore: boolean) => {
        if (!editingCell) return;

        if (isCore) {
            setCDefinitions(cDefinitions.map(d =>
                d.skillId === editingCell.skillId
                    ? { ...d, [editingCell.level.toLowerCase()]: tempValue }
                    : d
            ));
        } else {
            setBDefinitions(bDefinitions.map(d =>
                d.id === editingCell.skillId
                    ? { ...d, [editingCell.level.toLowerCase()]: tempValue }
                    : d
            ));
        }
        setEditingCell(null);
    };

    const renderCell = (skillId: string, level: string, content: string, isCore: boolean) => {
        const isEditing = editingCell?.skillId === skillId && editingCell?.level === level;

        if (isEditing) {
            return (
                <td className="px-6 py-4 border-r border-[var(--border)] align-top min-w-[200px]">
                    <textarea
                        className="w-full text-xs p-2 rounded border border-[var(--foreground)] bg-[var(--background)] text-[var(--foreground)] min-h-[60px]"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        autoFocus
                    />
                    <div className="flex gap-2 mt-2">
                        <button onClick={() => handleSave(isCore)} className="p-1 rounded bg-[var(--foreground)] text-[var(--background)] hover:opacity-80">
                            <Check className="h-3 w-3" />
                        </button>
                        <button onClick={() => setEditingCell(null)} className="p-1 rounded border border-[var(--border)] text-[var(--foreground-muted)]">
                            <X className="h-3 w-3" />
                        </button>
                    </div>
                </td>
            );
        }

        return (
            <td
                className="px-6 py-4 text-[var(--foreground-muted)] border-r border-[var(--border)] align-top leading-relaxed group relative cursor-pointer hover:bg-[var(--background-secondary)]"
                onClick={() => handleEdit(skillId, level, content)}
            >
                {content || "-"}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Edit2 className="h-3 w-3 text-[var(--foreground-light)]" />
                </div>
            </td>
        );
    };

    return (
        <div className="flex flex-col gap-10 animate-slide-in max-w-7xl mx-auto w-full pb-20 px-4 mt-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Skills Matrix</h1>
                <p className="text-[var(--foreground-muted)]">Detailed capability descriptions. Click any cell to edit descriptions.</p>
            </div>

            {/* Core Skills Section */}
            <section className="flex flex-col gap-4">
                <div className="flex items-center gap-2 px-2">
                    <TrendingUp className="h-5 w-5 text-[var(--foreground)]" />
                    <h2 className="text-xl font-bold text-[var(--foreground)]">Core Skills</h2>
                </div>

                <div className="card overflow-hidden shadow-sm border border-[var(--border)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)] w-[200px]">Skill</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L1</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L2</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L3</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)]">L4</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                                {coreSkills.map(skill => {
                                    const def = cDefinitions.find(d => d.skillId === skill.id);
                                    return (
                                        <tr key={skill.id} className="transition-colors">
                                            <td className="px-6 py-4 font-medium text-[var(--foreground)] border-r border-[var(--border)] bg-[var(--background-tertiary)]/30">
                                                {skill.name}
                                                <p className="text-[10px] text-[var(--foreground-muted)] mt-1 font-normal leading-tight">{skill.businessImpact}</p>
                                            </td>
                                            {renderCell(skill.id, "L1", def?.l1 || "", true)}
                                            {renderCell(skill.id, "L2", def?.l2 || "", true)}
                                            {renderCell(skill.id, "L3", def?.l3 || "", true)}
                                            {renderCell(skill.id, "L4", def?.l4 || "", true)}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Base Skills Section */}
            <section className="flex flex-col gap-4">
                <div className="flex items-center gap-2 px-2">
                    <Layers className="h-5 w-5 text-[var(--foreground)]" />
                    <h2 className="text-xl font-bold text-[var(--foreground)]">Base Skills</h2>
                </div>

                <div className="card overflow-hidden shadow-sm border border-[var(--border)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)] w-[200px]">Skill</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L1</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L2</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)] border-r border-[var(--border)]">L3</th>
                                    <th className="px-6 py-4 text-left font-semibold text-[var(--foreground)]">L4</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                                {baseSkills.map(skill => {
                                    const def = bDefinitions.find(d => d.id === skill.id);
                                    return (
                                        <tr key={skill.id} className="transition-colors">
                                            <td className="px-6 py-4 font-medium text-[var(--foreground)] border-r border-[var(--border)] bg-[var(--background-tertiary)]/30">
                                                {skill.name}
                                                <p className="text-[10px] text-[var(--foreground-muted)] mt-1 font-normal leading-tight">{skill.businessImpact}</p>
                                            </td>
                                            {renderCell(skill.id, "L1", def?.l1 || "", false)}
                                            {renderCell(skill.id, "L2", def?.l2 || "", false)}
                                            {renderCell(skill.id, "L3", def?.l3 || "", false)}
                                            {renderCell(skill.id, "L4", def?.l4 || "", false)}
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}
