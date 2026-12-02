import {
  FileText,
  HelpCircle,
  Megaphone,
  MessageSquare,
  PlayCircle,
  type LucideIcon,
} from 'lucide-react';
import { COURSES, MATAKULIAH_COURSES } from '@/constants/mockData';

export type CourseEmptyIconName = 'forum' | 'materi' | 'video' | 'kuis' | 'pengumuman';

interface CourseEmptySectionProps {
  slug: string;
  title: string;
  subtitlePrefix: string;
  emptyText: string;
  iconName: CourseEmptyIconName;
}

const ICON_MAP: Record<CourseEmptyIconName, LucideIcon> = {
  forum: MessageSquare,
  materi: FileText,
  video: PlayCircle,
  kuis: HelpCircle,
  pengumuman: Megaphone,
};

/**
 * Reusable empty-state section for course room pages (Forum Diskusi, Materi, Video, Kuis, Pengumuman).
 */
export function CourseEmptySection({
  slug,
  title,
  subtitlePrefix,
  emptyText,
  iconName,
}: CourseEmptySectionProps) {
  const Icon = ICON_MAP[iconName];
  const courseTitle =
    COURSES.find((c) => c.slug === slug)?.title ??
    MATAKULIAH_COURSES.find((c) => c.slug === slug)?.title ??
    'Matematika - 1';

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt; Matakuliah &gt; Detail &gt;</span>
        <span className="text-[#153E75] font-semibold">{title}</span>
      </nav>

      <header className="mt-3">
        <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <Icon className="w-5 h-5 text-slate-700 shrink-0" />
          <span>{title}</span>
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          {subtitlePrefix} {courseTitle}
        </p>
      </header>

      <div className="flex flex-col items-center justify-center min-h-[360px] text-center">
        <Icon className="w-12 h-12 text-slate-300 stroke-[1.5] mb-3" />
        <p className="text-xs text-slate-400">{emptyText}</p>
      </div>
    </>
  );
}
