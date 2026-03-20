"use client";

import { Target, BookOpen, TrendingUp, ChevronRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { coreSkills, baseSkills, focusAreas } from "@/data/skills";
import { employees } from "@/data/employees";
import { notFound } from "next/navigation";
import { use } from "react";

export default function EmployeeDashboard({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const employee = employees.find(e => e.id === id);

  if (!employee) {
    notFound();
  }

  // Mock calculation - In a real app this would filter by employeeId
  const coreProgress = coreSkills.filter(s => s.currentLevel === s.expectedLevel).length;
  const baseProgress = 6;

  return (
    <div className="flex flex-col gap-8">
      {/* Back Link */}
      <div>
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Team Overview
        </Link>
      </div>

      {/* Profile Header Card */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-2xl font-bold">
              {employee.name[0]}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{employee.name}</h1>
              <div className="flex items-center gap-2 text-gray-500 mt-1">
                <span>{employee.role}</span>
                <span>•</span>
                <span>{employee.function}</span>
              </div>
            </div>
          </div>
          <div className="text-right text-sm text-gray-500">
            <p>Cycle: <span className="font-medium text-gray-900">{employee.appraisalCycle}</span></p>
            <p>Next: <span className="font-medium text-indigo-600">{new Date(employee.nextAssessmentDate).toLocaleDateString()}</span></p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t">
          <Stat label="Client Responsibility" value={employee.clientResponsibility ? "Yes" : "No"} />
          <Stat label="Team Responsibility" value={employee.teamResponsibility.toString()} />
          <Stat label="Scope" value={employee.scope} className="col-span-2" />
        </div>
      </div>

      {/* Progress Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <ProgressCard
          title="Core Skills"
          metric={`${coreProgress}/${coreSkills.length}`}
          sub="at Level 4"
          icon={Target}
          href={`/employees/${id}/core`}
          color="text-indigo-600"
          bg="bg-indigo-50"
        />
        <ProgressCard
          title="Base Skills"
          metric={`${baseProgress}/${baseSkills.length}`}
          sub="Completed"
          icon={BookOpen}
          href={`/employees/${id}/base`}
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <ProgressCard
          title="Active Focus"
          metric={focusAreas.length.toString()}
          sub="Areas for 2025"
          icon={TrendingUp}
          href={`/employees/${id}/focus`}
          color="text-amber-600"
          bg="bg-amber-50"
        />
      </div>

      {/* Quick Links / Recent Focus */}
      <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b bg-gray-50/50 flex items-center justify-between">
          <h3 className="font-semibold">Active Focus Areas</h3>
          <Link href={`/employees/${id}/focus`} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View Plan</Link>
        </div>
        <div className="divide-y divide-gray-100">
          {focusAreas.map((area, i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors group">
              <div>
                <h4 className="font-medium text-gray-900">{area.skill}</h4>
                <div className="flex gap-2 text-sm text-gray-500 mt-0.5">
                  <span>Q1 Focus: {area.q1}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 font-mono">Current: {area.current}</span>
                <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-gray-500 transition-colors" />
                <span className="text-xs px-2 py-1 rounded bg-indigo-100 text-indigo-700 font-mono font-bold">Target: {area.target}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="font-medium text-gray-900 mt-1">{value}</p>
    </div>
  )
}

interface ProgressCardProps {
  title: string;
  metric: string;
  sub: string;
  icon: React.ElementType;
  href: string;
  color: string;
  bg: string;
}

function ProgressCard({ title, metric, sub, icon: Icon, href, color, bg }: ProgressCardProps) {
  return (
    <Link href={href} className="flex flex-col p-6 rounded-xl border bg-white shadow-sm hover:shadow-md transition-all group">
      <div className={`h-10 w-10 rounded-lg ${bg} ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-gray-500 font-medium text-sm">{title}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <span className="text-3xl font-bold text-gray-900 tracking-tight">{metric}</span>
        <span className="text-sm text-gray-400">{sub}</span>
      </div>
    </Link>
  )
}
