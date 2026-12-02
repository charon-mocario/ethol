import Link from 'next/link';
import { CalendarDays, LogIn } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Schedule } from '@/types/dashboard';

interface TodayScheduleProps {
  schedules: Schedule[];
  date: string;
}

/**
 * Navy card listing today's scheduled classes with room, time, and entry action.
 */
export function TodaySchedule({ schedules, date }: TodayScheduleProps) {
  return (
    <Card variant="navy" className="lg:col-span-7 p-5">
      <SectionHeader
        variant="inverted"
        icon={<CalendarDays className="w-[18px] h-[18px]" />}
        title="Jadwal Hari Ini"
        rightAction={<span className="text-xs text-blue-200">{date}</span>}
        className="mb-4"
      />

      <div className="space-y-3">
        {schedules.map((s) => (
          <div
            key={s.code}
            className="bg-[#1E4E8C]/80 border border-blue-400/20 rounded-lg p-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Badge variant="schedule">{s.code}</Badge>
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">{s.name}</p>
                <p className="text-[11px] text-blue-200 truncate">{s.lecturer}</p>
                <p className="text-[11px] text-blue-200">Ruang {s.room}</p>
              </div>
            </div>
            <div className="shrink-0 flex flex-col items-end gap-1.5">
              <span className="text-xs font-semibold">{s.time}</span>
              <Link
                href={`/matakuliah/${s.slug}`}
                className="inline-flex items-center gap-1 bg-white text-[#153E75] text-[11px] font-semibold rounded-md px-2.5 py-1 hover:bg-blue-50"
              >
                <LogIn className="w-3 h-3" />
                Masuk
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
