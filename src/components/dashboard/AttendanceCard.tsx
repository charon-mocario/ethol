'use client';

import { useState } from 'react';
import { BarChart3, ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CURRENT_SESSION, DEFAULT_ATTENDANCE_COURSE, NEXT_SESSION_LABEL } from '@/constants/mockData';
import type { Attendance } from '@/types/dashboard';

interface AttendanceCardProps {
  attendanceMap: Record<string, Attendance>;
  defaultCourse?: string;
  currentSession?: number;
  nextSessionLabel?: string;
}

/**
 * Interactive attendance tracker allowing students to switch courses and inspect session records.
 */
export function AttendanceCard({
  attendanceMap,
  defaultCourse = DEFAULT_ATTENDANCE_COURSE,
  currentSession = CURRENT_SESSION,
  nextSessionLabel = NEXT_SESSION_LABEL,
}: AttendanceCardProps) {
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse);
  const attendance = attendanceMap[selectedCourse] ?? attendanceMap[defaultCourse];

  return (
    <Card className="p-5">
      <SectionHeader icon={<BarChart3 className="w-[18px] h-[18px]" />} title="Kehadiran Saya" />

      <div className="relative">
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-9 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
        >
          {Object.keys(attendanceMap).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
      </div>

      <div className="flex items-center gap-4 mt-3 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#153E75]" /> Hadir
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-slate-200" /> Tidak Hadir
        </span>
      </div>

      <div className="flex gap-1 mt-3">
        {attendance.present.map((hadir, i) => {
          const n = i + 1;
          const isCurrent = n === currentSession;
          return (
            <div
              key={n}
              className={`flex-1 h-12 rounded-md flex items-center justify-center text-[11px] font-semibold ${
                hadir ? 'bg-[#153E75] text-white' : 'bg-slate-100 text-slate-400'
              } ${isCurrent ? 'border-2 border-[#F59E0B]' : 'border border-transparent'}`}
            >
              {n}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between mt-3 text-xs">
        <span className="font-semibold text-slate-700">Kehadiran: {attendance.percent}%</span>
        <span className="text-slate-500">{nextSessionLabel}</span>
      </div>
    </Card>
  );
}
