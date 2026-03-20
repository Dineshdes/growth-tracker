"use client";

import { employees } from "@/data/employees";
import { ChevronRight, Users, Calendar, TrendingUp, CalendarPlus } from "lucide-react";
import Link from "next/link";
import { useMemo } from 'react';
import { generateICSFile, downloadICS } from "@/utils/calendar";

export default function TeamDashboard() {
  const stats = useMemo(() => {
    return {
      total: employees.length,
      upcomingReview: employees.filter(e => {
        const date = new Date(e.nextAssessmentDate);
        const now = new Date();
        const diffTime = date.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 30;
      }).length
    }
  }, []);

  return (
    <div className="flex flex-col gap-8 animate-slide-in max-w-6xl mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col gap-2 pt-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Team Overview</h1>
        <p className="text-[var(--foreground-muted)]">
          Track growth progress and assessment schedules.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          label="Total Team Members"
          value={stats.total.toString()}
          icon={Users}
          trend="+8.0%"
        />
        <StatCard
          label="Upcoming Reviews"
          value={stats.upcomingReview.toString()}
          icon={Calendar}
          highlight={stats.upcomingReview > 0}
        />
        <StatCard
          label="Active Plans"
          value={stats.total.toString()}
          icon={TrendingUp}
        />
      </div>

      {/* Employee Table */}
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-xl text-[var(--foreground)]">Team Members</h2>
          <button className="btn-secondary px-4 py-2 text-sm">View Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-dashed border-[var(--border)]">
              <tr>
                <th className="px-6 py-4 text-left font-bold text-[var(--foreground-muted)] uppercase tracking-wider text-[10px]">Product Name</th>
                <th className="px-6 py-4 text-left font-bold text-[var(--foreground-muted)] uppercase tracking-wider text-[10px]">Role</th>
                <th className="px-6 py-4 text-left font-bold text-[var(--foreground-muted)] uppercase tracking-wider text-[10px]">Function</th>
                <th className="px-6 py-4 text-left font-bold text-[var(--foreground-muted)] uppercase tracking-wider text-[10px]">Next Review</th>
                <th className="px-6 py-4 text-right font-bold text-[var(--foreground-muted)] uppercase tracking-wider text-[10px]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dashed divide-[var(--border)]">
              {employees.map((employee, idx) => (
                <EmployeeRow key={employee.id} employee={employee} index={idx} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, trend, highlight }: { label: string; value: string; icon?: any; trend?: string; highlight?: boolean }) {
  return (
    <div className="card p-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`h-12 w-12 rounded-full flex items-center justify-center ${highlight ? 'bg-amber-100' : 'bg-[var(--primary)]'}`}>
          {Icon && <Icon className="h-6 w-6 text-black" />}
        </div>
        <div>
          <p className="text-xs font-bold text-[var(--foreground-muted)] mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold text-[var(--foreground)]">{value}</p>
            {trend && <span className="text-[10px] font-bold bg-gray-100 px-1.5 py-0.5 rounded text-green-600">{trend}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmployeeRow({ employee, index }: { employee: any; index: number }) {
  const assessmentDate = new Date(employee.nextAssessmentDate);
  const now = new Date();
  const daysUntil = Math.ceil((assessmentDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  const isUpcoming = daysUntil >= 0 && daysUntil <= 30;

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center font-bold text-sm bg-gray-100`}>
            {employee.name.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-[var(--foreground)]">{employee.name}</p>
            <p className="text-xs text-[var(--foreground-muted)]">{employee.email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 font-medium">{employee.role}</td>
      <td className="px-6 py-4">
        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border border-[var(--border)] bg-gray-50">
          {employee.function}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <p className="font-bold text-sm">{assessmentDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          <button
            onClick={() => {
              const ics = generateICSFile(
                `Performance Review: ${employee.name}`,
                `Upcoming performance review for ${employee.name} (${employee.role}).\n\nCycle: ${employee.appraisalCycle}`,
                assessmentDate
              );
              downloadICS(`review-${employee.id}.ics`, ics);
            }}
            className="text-[var(--foreground-muted)] hover:text-black"
            title="Add to Calendar"
          >
            <CalendarPlus className="h-4 w-4" />
          </button>
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        <Link
          href={`/employees/${employee.id}`}
          className="btn-primary inline-flex items-center px-4 py-2 text-xs"
        >
          View Details
        </Link>
      </td>
    </tr>
  );
}
