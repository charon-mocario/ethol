import { BarChart3, BookOpen, CheckCircle2, FileText } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { SemesterSummaryData } from '@/types/dashboard';

interface SemesterSummaryProps {
  summary: SemesterSummaryData;
}

/**
 * Semester overview grid combining key metric counters and the active semester card.
 */
export function SemesterSummary({ summary }: SemesterSummaryProps) {
  const stats = [
    {
      value: String(summary.totalCourses),
      label: 'Matakuliah',
      subtitle: 'Semester ini',
      iconBoxClass: 'bg-blue-100 text-[#1E4E8C]',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      value: `${summary.averageAttendance}%`,
      label: 'Rata-rata Kehadiran',
      subtitle: 'Semua matakuliah',
      footnote: 'Dihitung berdasarkan presensi ETHOL',
      iconBoxClass: 'bg-emerald-100 text-[#10B981]',
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      value: String(summary.pendingTasksCount),
      label: 'Tugas Belum Dikumpulkan',
      iconBoxClass: 'bg-amber-100 text-[#F59E0B]',
      icon: <FileText className="w-5 h-5" />,
    },
  ];

  return (
    <section>
      <SectionHeader icon={<BarChart3 className="w-[18px] h-[18px]" />} title="Ringkasan Semester" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 sm:divide-x divide-y sm:divide-y-0 divide-slate-200/80">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 p-5">
              <div className={`w-11 h-11 rounded-lg ${stat.iconBoxClass} flex items-center justify-center`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-[#153E75] leading-none">{stat.value}</p>
                <p className="text-xs font-semibold text-slate-700 mt-1">{stat.label}</p>
                {stat.subtitle && <p className="text-[11px] text-slate-500">{stat.subtitle}</p>}
                {stat.footnote && <p className="text-[10px] text-slate-400">{stat.footnote}</p>}
              </div>
            </div>
          ))}
        </Card>

        <Card variant="navy" className="lg:col-span-3 p-5 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-blue-200">Semester Aktif</p>
            <p className="text-xl font-bold mt-1">{summary.activeSemester}</p>
          </div>
          <p className="flex items-start gap-1.5 text-[11px] text-blue-200">
            <CheckCircle2 className="w-3.5 h-3.5 mt-px shrink-0" />
            {summary.openSessionsCount} sesi presensi ETHOL dibuka semester ini
          </p>
        </Card>
      </div>
    </section>
  );
}
