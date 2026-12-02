import { FileCheck2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Task } from '@/types/dashboard';

interface PendingTasksCardProps {
  tasks: Task[];
}

/**
 * Card highlighting unsubmitted assignments with deadline and status badge.
 */
export function PendingTasksCard({ tasks }: PendingTasksCardProps) {
  return (
    <Card className="p-5">
      <SectionHeader
        icon={<FileCheck2 className="w-[18px] h-[18px]" />}
        title="Tugas Belum Dikumpulkan"
        link="Lihat Semua"
      />

      {tasks.map((task, idx) => (
        <div
          key={task.title}
          className={`flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 p-3${
            idx > 0 ? ' mt-3' : ''
          }`}
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="mt-1.5 w-2 h-2 rounded-full bg-orange-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">{task.title}</p>
              <p className="text-[11px] text-slate-500">{task.deadline}</p>
            </div>
          </div>
          <div className="shrink-0 flex flex-col items-end gap-1.5">
            <Badge variant="warning">{task.status}</Badge>
            <a
              href={task.href}
              className="rounded-md bg-blue-100 text-[#1E4E8C] text-[11px] font-semibold px-2.5 py-1 hover:bg-blue-200"
            >
              Lihat Tugas &gt;
            </a>
          </div>
        </div>
      ))}
    </Card>
  );
}
