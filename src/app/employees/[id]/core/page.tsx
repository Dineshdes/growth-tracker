"use client";

import { coreSkills, Skill, coreSkillDefinitions, skillDefinitions, roles } from "@/data/skills";
import { employees } from "@/data/employees";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { AlertTriangle, CheckCircle2, TrendingUp, X, Info, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { use, useState, useMemo } from "react";
import { usePersistentState } from "@/hooks/usePersistentState";

export default function CoreSkillsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const employee = employees.find(e => e.id === id);

    // Calculate initial skills based on role
    const initialSkills = useMemo(() => {
        if (!employee) return coreSkills;
        const roleData = roles[employee.role as keyof typeof roles];
        return coreSkills.map(s => ({
            ...s,
            expectedLevel: (roleData?.core as any)?.[s.id] || s.expectedLevel
        }));
    }, [employee]);

    // Local state for skills to support editing with persistence
    const [skills, setSkills] = usePersistentState<Skill[]>(`skills-core-${id}`, initialSkills);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
    const [isAddingSkill, setIsAddingSkill] = useState(false);

    // Form state for editing/adding
    const [formData, setFormData] = useState<Partial<Skill>>({});
    const [newSkillData, setNewSkillData] = useState<Partial<Skill>>({
        name: "",
        businessImpact: "",
        expectedLevel: "L3",
        category: "Core"
    });

    if (!employee) {
        notFound();
    }

    const minBarMet = skills.every((skill) => {
        if (!skill.currentLevel) return true;
        const current = parseInt(skill.currentLevel.replace("L", ""));
        const expected = parseInt(skill.expectedLevel.replace("L", ""));
        return current >= expected;
    });

    const handleEditClick = (skill: Skill) => {
        setEditingSkill(skill);
        setFormData({
            expectedLevel: skill.expectedLevel,
            currentLevel: skill.currentLevel || "L1",
            status: skill.status || "Pending",
            feedbackNotes: skill.feedbackNotes || ""
        });
    };

    const getLevelDescription = (skillId: string, level: string) => {
        if (!level) return "";
        const levelKey = level.toLowerCase() as "l1" | "l2" | "l3" | "l4";
        const isCore = skillId.startsWith("core");
        const def = isCore
            ? coreSkillDefinitions.find(d => d.skillId === skillId)
            : skillDefinitions.find(d => d.id === skillId);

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
            id: `custom-${Date.now()}`,
            name: newSkillData.name,
            businessImpact: newSkillData.businessImpact || "",
            expectedLevel: newSkillData.expectedLevel || "L3",
            category: "Core",
            currentLevel: "L1",
            status: "Pending"
        };
        setSkills([...skills, newSkill]);
        setIsAddingSkill(false);
        setNewSkillData({ name: "", businessImpact: "", expectedLevel: "L3", category: "Core" });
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
                            <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Core Skills Assessment</h1>
                            <p className="text-sm text-[var(--foreground-muted)]">{employee.name} — {employee.role}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Minimum Bar Rule Alert */}
            <div className={`p-4 rounded-lg border ${minBarMet ? 'bg-[var(--background-tertiary)] border-[var(--border)]' : 'bg-[var(--background-tertiary)] border-[var(--border-dark)]'}`}>
                <div className="flex gap-3">
                    {minBarMet ? (
                        <div className="h-5 w-5 rounded-full bg-[var(--foreground)] flex items-center justify-center shrink-0">
                            <CheckCircle2 className="h-3 w-3 text-[var(--background)]" />
                        </div>
                    ) : (
                        <div className="h-5 w-5 rounded-full bg-[var(--foreground)] flex items-center justify-center shrink-0">
                            <AlertTriangle className="h-3 w-3 text-[var(--background)]" />
                        </div>
                    )}
                    <div className="flex-1">
                        <h3 className="font-semibold text-sm text-[var(--foreground)] flex items-center gap-2">
                            Minimum Bar Rule
                        </h3>
                        <p className="text-sm mt-1 text-[var(--foreground-muted)] leading-relaxed">
                            If any L4 skill is less than L4, {employee.name} is operating below the Creative Lead bar.
                            <span className="font-medium text-[var(--foreground)] ml-1">
                                {minBarMet ? "Currently meets the bar." : "Currently below the bar."}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="card overflow-hidden">
                <div className="bg-[var(--background-secondary)] px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-[var(--foreground)]" />
                        <h2 className="text-sm font-semibold text-[var(--foreground)]">Assessment Matrix</h2>
                    </div>
                    <button
                        onClick={() => setIsAddingSkill(true)}
                        className="btn-primary py-1.5 px-3 text-xs flex items-center gap-2"
                    >
                        <Plus className="h-3.5 w-3.5" />
                        Add Skill
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-[var(--background)] border-b border-[var(--border)]">
                            <tr>
                                <th className="px-6 py-3 text-left font-medium text-[var(--foreground-muted)] border-r border-[var(--border-light)] w-1/4">Skill</th>
                                <th className="px-6 py-3 text-left font-medium text-[var(--foreground-muted)] w-1/3">Business Impact</th>
                                <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Target</th>
                                <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Current</th>
                                <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Status</th>
                                <th className="px-6 py-3 text-center font-medium text-[var(--foreground-muted)]">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)] bg-[var(--background)]">
                            {skills.map((skill) => {
                                const current = skill.currentLevel ? parseInt(skill.currentLevel.replace("L", "")) : 0;
                                const expected = parseInt(skill.expectedLevel.replace("L", ""));
                                const isGap = skill.currentLevel && current < expected;

                                return (
                                    <tr
                                        key={skill.id}
                                        className="hover:bg-[var(--background-secondary)] transition-colors group"
                                    >
                                        <td className="px-6 py-4 font-medium text-[var(--foreground)] border-r border-[var(--border-light)] group-hover:border-[var(--border)]">
                                            {skill.name}
                                            {skill.feedbackNotes && (
                                                <div className="mt-1 text-xs text-[var(--foreground-muted)] italic truncate max-w-[200px]">
                                                    Note: {skill.feedbackNotes}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-[var(--foreground-muted)] leading-relaxed">{skill.businessImpact}</td>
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
                                            {skill.status ? (
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border ${skill.status === "On Track" ? "border-green-200 bg-green-50 text-green-700" :
                                                    skill.status === "At Risk" ? "border-yellow-200 bg-yellow-50 text-yellow-700" :
                                                        skill.status === "Behind" ? "border-red-200 bg-red-50 text-red-700" :
                                                            "border-[var(--border-dark)] text-[var(--foreground)]"
                                                    }`}>
                                                    {skill.status}
                                                </span>
                                            ) : isGap ? (
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-[var(--border-dark)] text-[var(--foreground)]">
                                                    Gap
                                                </span>
                                            ) : skill.currentLevel ? (
                                                <span className="inline-flex items-center gap-1.5 px-2 text-xs font-medium text-[var(--foreground-muted)]">
                                                    On Track
                                                </span>
                                            ) : (
                                                <span className="text-[var(--foreground-light)]">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <button
                                                onClick={() => handleEditClick(skill)}
                                                className="text-xs font-medium text-[var(--foreground)] hover:underline"
                                            >
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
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
                                <h3 className="font-bold text-lg text-[var(--foreground)]">Assess Skill</h3>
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
                                        {['L1', 'L2', 'L3', 'L4', 'L5'].map(l => (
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
                                        {['L1', 'L2', 'L3', 'L4', 'L5'].map(l => (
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
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Status</label>
                                <select
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="On Track">On Track</option>
                                    <option value="At Risk">At Risk</option>
                                    <option value="Behind">Behind</option>
                                </select>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Feedback Notes</label>
                                <textarea
                                    className="w-full text-sm p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[100px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={formData.feedbackNotes}
                                    onChange={(e) => setFormData({ ...formData, feedbackNotes: e.target.value })}
                                    placeholder="Add notes provided during feedback session..."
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
                                className="px-6 py-2 text-sm font-bold bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:opacity-90 shadow-lg active:scale-95 transition-all"
                            >
                                Save Assessment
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
                                <h3 className="font-bold text-lg text-[var(--foreground)]">Add Custom Core Skill</h3>
                                <p className="text-xs text-[var(--foreground-muted)] mt-0.5">Define a new skill for this assessment</p>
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
                                    placeholder="e.g., Advanced Animation"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Business Impact</label>
                                <textarea
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] min-h-[80px] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={newSkillData.businessImpact}
                                    onChange={(e) => setNewSkillData({ ...newSkillData, businessImpact: e.target.value })}
                                    placeholder="Why this skill matters for the role..."
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-bold text-[var(--foreground-muted)] uppercase tracking-wider block">Target Level</label>
                                <select
                                    className="w-full text-sm p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] focus:ring-2 focus:ring-[var(--foreground)] outline-none transition-all shadow-sm"
                                    value={newSkillData.expectedLevel}
                                    onChange={(e) => setNewSkillData({ ...newSkillData, expectedLevel: e.target.value })}
                                >
                                    {['L1', 'L2', 'L3', 'L4', 'L5'].map(l => (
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
                                className="px-6 py-2 text-sm font-bold bg-[var(--foreground)] text-[var(--background)] rounded-xl hover:opacity-90 shadow-lg active:scale-95 transition-all"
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
