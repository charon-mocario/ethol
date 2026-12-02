import { Check, FileText, Lock, LockOpen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { AssignmentStatus, OnlineAssignment } from '@/types/dashboard';

interface AssignmentCardProps {
  assignment: OnlineAssignment;
}

const STATUS_BADGE_CLASSES: Record<AssignmentStatus, string> = {
  'Sudah Dikumpulkan': 'bg-emerald-50 text-emerald-600',
  Terlambat: 'bg-red-50 text-red-500',
  'Belum Dikumpulkan': 'bg-amber-50 text-amber-600',
};

/**
 * Reusable card displaying an online assignment's submission window, deadline, and completion status.
 */
export function AssignmentCard({ assignment }: AssignmentCardProps) {
  const isSubmissionOpen = assignment.submissionOpen;

  return (
    <Card as="article" className="p-5 flex flex-col md:flex-row justify-between gap-4">
      <div className="flex items-start gap-4 min-w-0 flex-1">
        <div className="w-10 h-10 rounded-lg bg-[#153E75] text-white flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold text-slate-800">{assignment.title}</h2>

          <div className="mt-1">
            <span
              className={`border text-[11px] font-medium px-2 py-0.5 rounded inline-flex items-center gap-1 ${
                isSubmissionOpen
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-200/60'
                  : 'bg-slate-100 text-slate-600 border-slate-200/60'
              }`}
            >
              {isSubmissionOpen ? (
                <LockOpen className="w-3 h-3 shrink-0" />
              ) : (
                <Lock className="w-3 h-3 shrink-0" />
              )}
              <span>{isSubmissionOpen ? 'Pengumpulan Dibuka' : 'Pengumpulan Ditutup'}</span>
            </span>
          </div>

          <p className="text-xs text-slate-500 mt-2 line-clamp-1">{assignment.description}</p>

          <p className="text-xs text-slate-500 mt-1.5">
            Deadline : <span className="font-semibold text-slate-700">{assignment.deadline}</span>
          </p>

          <div className="mt-3">
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded inline-flex items-center gap-1 ${STATUS_BADGE_CLASSES[assignment.status]}`}
            >
              {assignment.status === 'Sudah Dikumpulkan' && (
                <Check className="w-3 h-3 stroke-[2.5] shrink-0" />
              )}
              <span>{assignment.status}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-end shrink-0">
        <button
          type="button"
          className="border border-[#153E75] text-[#153E75] hover:bg-[#153E75] hover:text-white transition text-xs font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer"
        >
          Detail Tugas →
        </button>
      </div>
    </Card>
  );
}
