import { Building2, Clock, User, Users } from 'lucide-react';
import type { DayOfWeek, WeeklyScheduleItem } from '@/types/dashboard';

interface DayScheduleCardProps {
  day: DayOfWeek;
  items: WeeklyScheduleItem[];
}

/**
 * Reusable day schedule card displaying classes for a single day or an empty state.
 */
export function DayScheduleCard({ day, items }: DayScheduleCardProps) {
  return (
    <section>
      <div className="bg-[#153E75] text-white font-semibold text-sm px-4 py-2.5 rounded-t-xl">
        {day}
      </div>

      <div className="bg-white border border-t-0 border-slate-200/80 rounded-b-xl divide-y divide-slate-100">
        {items.length === 0 ? (
          <p className="py-10 text-center text-xs text-slate-400">Tidak Ada Jadwal</p>
        ) : (
          items.map((item) => {
            const infoRows = [
              { icon: <Users className="w-3.5 h-3.5 shrink-0" />, text: item.className },
              { icon: <User className="w-3.5 h-3.5 shrink-0" />, text: item.lecturer },
              { icon: <Clock className="w-3.5 h-3.5 shrink-0" />, text: item.time },
              { icon: <Building2 className="w-3.5 h-3.5 shrink-0" />, text: item.room },
            ];

            return (
              <div key={item.id} className="p-4">
                <h2 className="text-sm font-bold text-slate-800 mb-2">{item.title}</h2>
                <div className="text-xs text-slate-500 space-y-1">
                  {infoRows.map((row, index) => (
                    <p key={index} className="flex items-center gap-2">
                      {row.icon}
                      <span>{row.text}</span>
                    </p>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
