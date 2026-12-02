import Link from 'next/link';
import { Building2, CalendarDays } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { Course } from '@/types/dashboard';

interface CourseGridCardProps {
  course: Course;
}

/**
 * Reusable navy course card for the Matakuliah catalog grid.
 */
export function CourseGridCard({ course }: CourseGridCardProps) {
  return (
    <Card
      variant="navy"
      as="article"
      className="!bg-[#163A6C] p-5 flex flex-col justify-between min-h-[168px]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-white leading-snug">{course.title}</h2>
          <p className="text-xs text-blue-200 mt-1">{course.lecturer}</p>
        </div>
        <span
          className={`shrink-0 w-9 h-9 rounded-lg font-bold text-xs text-white flex items-center justify-center ${course.badgeColor}`}
        >
          {course.code}
        </span>
      </div>

      <div className="border-t border-white/10 pt-3 mt-4 flex justify-between items-end gap-3 text-xs text-blue-100">
        <div className="space-y-1 min-w-0">
          <p className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{course.schedule}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{course.room}</span>
          </p>
        </div>
        <Link
          href={`/matakuliah/${course.slug}`}
          className="shrink-0 font-semibold text-white hover:underline whitespace-nowrap"
        >
          Akses Kuliah &gt;
        </Link>
      </div>
    </Card>
  );
}
