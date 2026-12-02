import { CalendarDays } from 'lucide-react';
import { DayScheduleCard } from '@/components/jadwal/DayScheduleCard';
import { DAYS_OF_WEEK, SEMESTER_SUMMARY, WEEKLY_SCHEDULES } from '@/constants/mockData';

export default function JadwalOnlinePage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt;</span>
        <span className="text-[#153E75] font-semibold">Jadwal Online</span>
      </nav>

      <header className="flex items-start gap-2.5">
        <CalendarDays className="w-5 h-5 text-[#153E75] mt-0.5 shrink-0" />
        <div>
          <h1 className="text-lg font-bold text-slate-800 leading-tight">Jadwal Online</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Semester {SEMESTER_SUMMARY.activeSemester} • {WEEKLY_SCHEDULES.length} jadwal
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
        {DAYS_OF_WEEK.map((day) => (
          <DayScheduleCard
            key={day}
            day={day}
            items={WEEKLY_SCHEDULES.filter((item) => item.day === day)}
          />
        ))}
      </div>
    </>
  );
}
