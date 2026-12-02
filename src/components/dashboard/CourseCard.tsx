import Link from 'next/link';
import { Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import type { Course } from '@/types/dashboard';

interface CourseCardProps {
  course: Course;
}

/**
 * Reusable card displaying a single enrolled course with schedule, room, and access link.
 */
export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card as="article" className="flex flex-col">
      <div className="p-4 flex items-start justify-between gap-3 flex-1">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-800">{course.name}</h3>
          <p className="text-xs text-slate-500 mt-1">{course.lecturer}</p>
        </div>
        <Badge variant={course.tone === 'dark' ? 'course-dark' : 'course-light'}>{course.code}</Badge>
      </div>
      <div className="border-t border-slate-200/80 px-4 py-3 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {course.schedule}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" />
          {course.room}
        </span>
        <Link
          href={`/matakuliah/${course.slug}`}
          className="font-semibold text-[#1E4E8C] hover:underline whitespace-nowrap"
        >
          Akses Kuliah &gt;
        </Link>
      </div>
    </Card>
  );
}
