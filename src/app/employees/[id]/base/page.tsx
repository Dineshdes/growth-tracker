"use client";

import { baseSkills, Skill, skillDefinitions, roles } from "@/data/skills";
import { employees } from "@/data/employees";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ShieldAlert, X, Info, Edit2, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { use, useState, useMemo } from "react";
import { usePersistentState } from "@/hooks/usePersistentState";

export default function BaseSkillsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const employee = employees.find(e => e.id === id);

    // Calculate initial skills based on role
    const initialSkills = useMemo(() => {
        if (!employee) return baseSkills;
        const roleData = roles[employee.role as keyof typeof roles];
        return baseSkills.map(s => ({
            ...s,
            expectedLevel: (roleData?.base as any)?.[s.id] || s.expectedLevel
        }));
    }, [employee]);

    // Local state for skills to support editing with persistence
    const [skills, setSkills] = usePersistentState<Skill[]>(`skills-base-${id}`, initialSkills);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
    const [isAddingSkill, setIsAddingSkill] = useState(false);

    // Form state for editing/adding
    const [formData, setFormData] = useState<Partial<Skill>>({});
    const [newSkillData, setNewSkillData] = useState<Partial<Skill>>({
        name: "",
        businessImpact: "",
        expectedLevel: "L3",
        category: "Base"
    });

    if (!employee) {
        notFound();
    }

    const handleEditClick = (skill: Skill) => {
        setEditingSkill(skill);
        setFormData({
            expectedLevel: skill.expectedLevel,
            currentLevel: skill.currentLevel || "L1",
            riskFlag: skill.riskFlag || false,
        });
    };

    const getLevelDescription = (skillId: string, level: string) => {
        if (!level) return "";
        const levelKey = level.toLowerCase() as "l1" | "l2" | "l3" | "l4";
        const def = skillDefinitions.find(d => d.id === skillId);
        return (def as any)?.[levelKey] || "Description not available.";
    };

    const handleSave = () => {
        if (!editingSkill) return;

        setSkills(skills.map(s =>
            s.id === editingSkill.id
                ? { ...s, ...formData }
                : s
        ));
        setEditingSkill(null);
    };

    const handleAddSkill = () => {
        if (!newSkillData.name) return;
        const newSkill: Skill = {
            id: `custom-base-${Date.now()}`,
            name: newSkillData.name,
            businessImpact: newSkillData.businessImpact || "",
            expectedLevel: newSkillData.expectedLevel || "L3",
            category: "Base",
            currentLevel: "L1",
            riskFlag: false
        };
        setSkills([...skills, newSkill]);
        setIsAddingSkill(false);
        setNewSkillData({ name: "", businessImpact: "", expectedLevel: "L3", category: "Base" });
    };

    const handleClose = () => {
        setEditingSkill(null);
        setIsAddingSkill(false);
    };

    return (
        <div className="flex flex-col gap-6 animate-slide-in max-w-5xl mx-auto w-full relative">
            <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center font-bold text-xs">
                            {employee.name[0]}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Base Skills Assessment</h1>
                            <p className="text-sm text-[var(--foreground-muted)]">{employee.name} — {employee.role}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Diagnostic Rule Alert */}
            <div className="p-4 rounded-lg border border-[var(--border-dark)] bg-[var(--background-secondary)]">
                <div className="flex gap-3">
                    <div className="h-5 w-5 rounded-full bg-[var(--foreground)] flex items-center justify-center shrink-0">
                        <ShieldAlert className="h-3 w-3 text-[var(--background)]" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-sm text-[var(--foreground)]">Diagnostic Rule</h3>
                        <p className="text-sm mt-1 text-[var(--foreground-muted)] leading-relaxed">
                            If any Risk Flag is set to Yes, core skill growth may stall until addressed.
                        </p>
                    </div>
                </div>
            </div>

            <div className="card overflow-hidden border border-[var(--border)] shadow-sm">
                <div className="bg-[var(--background-secondary)] px-6 py-4 border-b border-[var(--border)]">
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">Skills Matrix</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-[var(--background-tertiary)] border-b-2 border-[var(--foreground)]">
                            <tr>
                                <th className="px-6 py-3 text-left font-bold text-[var(--foreground)] uppercase tracking-wider text-xs border-r border-[var(--border-light)] w-1/4">Skill</th>
                                <th className="px-6 py-3 text-center font-bold text-[var(--foreground)] uppercase tracking-wider text-xs">Target</th>
                                <th className="px-6 py-3 text-center font-bold text-[var(--foreground)] uppercase tracking-wider text-xs">Current</th>
                                <th className="px-6 py-3 text-center font-bold text-[var(--foreground)] uppercase tracking-wider text-xs">Risk</th>
                                <th className="px-6 py-3 text-left font-bold text-[var(--foreground)] uppercase tracking-wider text-xs w-1/3">Impact</th>
                                <th className="px-6 py-3 text-center font-bold text-[var(--foreground)] uppercase tracking-wider text-xs">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                            {skills.map((skill, idx) => (
                                <tr
                                    key={skill.id}
                                    className="hover:bg-[var(--background-secondary)] transition-colors group"
                                >
                                    <td className="px-6 py-4 font-bold text-[var(--foreground)] border-r border-[var(--border-light)] group-hover:border-[var(--border)] transition-colors">
                                        {skill.name}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <LevelBadge level={skill.expectedLevel} className="opacity-70" />
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {skill.currentLevel ? (
                                            <LevelBadge level={skill.currentLevel} />
                                        ) : (
                                            <span className="text-[var(--foreground-light)] italic text-xs">Pending</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold border transition-colors ${skill.riskFlag
                                            ? "border-red-200 bg-red-50 text-red-700"
                                            : "bg-[var(--background-secondary)] text-[var(--foreground)] border-[var(--border-dark)]"
                                            }`}>
                                            {skill.riskFlag ? "Yes" : "No"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--foreground-muted)] leading-relaxed text-xs">
                                        {skill.businessImpact}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleEditClick(skill)}
                                            className="p-2 rounded-lg hover:bg-[var(--background-tertiary)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-all"
                                            title="Edit Assessment"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {editingSkill && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-[var(--background)] rounded-2xl shadow-2xl w-full max-w-lg animate-in fade-in zoom-in-95 duration-200 border border-[var(--border)] overflow-hidden">
                        <div className="flex items-center justify-between p-6 border-b border-[var(--border)] bg-[var(--background-secondary)]/50">
                            <div>
                                <h3 className="font-bold text-lg text-[var(--foreground)]">Assess Base Skill</h3>
                                <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{editingSkill.name}</p>
                            </div>
                            <button onClick={handleClose} className="p-2 rounded-full hover:bg-[var(--background-tertiary)] text-[var(--foreground-muted)] transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col gap-6 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Expected Level</label>
                                    <select
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                        value={formData.expectedLevel}
                                        onChange={(e) => setFormData({ ...formData, expectedLevel: e.target.value })}
                                    >
                                        {['L1', 'L2', 'L3', 'L4'].map(l => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                    <div className="p-3 bg-[var(--background-tertiary)]/30 rounded-lg border border-[var(--border-light)] min-h-[60px]">
                                        <div className="flex items-start gap-2">
                                            <Info className="h-3.5 w-3.5 text-[var(--foreground-muted)] mt-0.5" />
                                            <p className="text-xs text-[var(--foreground-muted)] leading-relaxed italic">
                                                {getLevelDescription(editingSkill.id, formData.expectedLevel!)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Current Level</label>
                                    <select
                                        className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                        value={formData.currentLevel}
                                        onChange={(e) => setFormData({ ...formData, currentLevel: e.target.value })}
                                    >
                                        {['L1', 'L2', 'L3', 'L4'].map(l => (
                                            <option key={l} value={l}>{l}</option>
                                        ))}
                                    </select>
                                    <div className="p-3 bg-[var(--background-tertiary)]/30 rounded-lg border border-[var(--border-light)] min-h-[60px]">
                                        <div className="flex items-start gap-2">
                                            <Info className="h-3.5 w-3.5 text-[var(--foreground-muted)] mt-0.5" />
                                            <p className="text-xs text-[var(--foreground-muted)] leading-relaxed italic">
                                                {getLevelDescription(editingSkill.id, formData.currentLevel!)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Risk Flag</label>
                                <div className="flex items-center gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="radio"
                                            className="w-4 h-4 accent-[var(--foreground)]"
                                            checked={formData.riskFlag === true}
                                            onChange={() => setFormData({ ...formData, riskFlag: true })}
                                        />
                                        <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--foreground-muted)] transition-colors">Yes (High Risk)</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="radio"
                                            className="w-4 h-4 accent-[var(--foreground)]"
                                            checked={formData.riskFlag === false}
                                            onChange={() => setFormData({ ...formData, riskFlag: false })}
                                        />
                                        <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--foreground-muted)] transition-colors">No</span>
                                    </label>
                                </div>
                                <p className="text-[10px] text-red-600 font-bold uppercase tracking-tight">
                                    Setting this to Yes indicates foundational issues blocking growth.
                                </p>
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
                                className="px-6 py-2 text-sm font-bold bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:opacity-90 shadow-lg active:scale-95 transition-all text-xs"
                            >
                                Save Base Assessment
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Edit Modal content unchanged ... */}

            {/* Add Skill Modal */}
            {isAddingSkill && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                    <div className="bg-[var(--background)] rounded-2xl shadow-2xl w-full max-w-lg animate-in fade-in zoom-in-95 duration-200 border border-[var(--border)] overflow-hidden">
                        <div className="flex items-center justify-between p-6 border-b border-[var(--border)] bg-[var(--background-secondary)]/50">
                            <div>
                                <h3 className="font-bold text-lg text-[var(--foreground)]">Add Custom Base Skill</h3>
                                <p className="text-xs text-[var(--foreground-muted)] mt-0.5">Define a new foundational skill</p>
                            </div>
                            <button onClick={handleClose} className="p-2 rounded-full hover:bg-[var(--background-tertiary)] text-[var(--foreground-muted)] transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="p-6 flex flex-col gap-6">
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Skill Name</label>
                                <input
                                    type="text"
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={newSkillData.name}
                                    onChange={(e) => setNewSkillData({ ...newSkillData, name: e.target.value })}
                                    placeholder="e.g., Public Speaking"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Business Impact</label>
                                <textarea
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={newSkillData.businessImpact}
                                    onChange={(e) => setNewSkillData({ ...newSkillData, businessImpact: e.target.value })}
                                    placeholder="Why this foundational skill matters..."
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Target Level</label>
                                <select
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={newSkillData.expectedLevel}
                                    onChange={(e) => setNewSkillData({ ...newSkillData, expectedLevel: e.target.value })}
                                >
                                    {['L1', 'L2', 'L3', 'L4'].map(l => (
                                        <option key={l} value={l}>{l}</option>
                                    ))}
                                </select>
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
                                onClick={handleAddSkill}
                                className="px-6 py-2 text-sm font-bold bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:opacity-90 shadow-lg active:scale-95 transition-all text-xs"
                            >
                                Add to Matrix
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
