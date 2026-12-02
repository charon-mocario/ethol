'use client';

import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { COURSES_PER_PAGE } from '@/constants/mockData';
import type { Course } from '@/types/dashboard';

interface CoursesSectionProps {
  courses: Course[];
  perPage?: number;
}

/**
 * Paginated course grid section rendering CourseCard items with dot navigation.
 */
export function CoursesSection({ courses, perPage = COURSES_PER_PAGE }: CoursesSectionProps) {
  const [page, setPage] = useState(0);

  const pageCount = Math.ceil(courses.length / perPage);
  const visibleCourses = courses.slice(page * perPage, page * perPage + perPage);

  return (
    <section>
      <SectionHeader icon={<BookOpen className="w-[18px] h-[18px]" />} title="Matakuliah" link="Lihat semua" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleCourses.map((course) => (
          <CourseCard key={course.name} course={course} />
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: pageCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            aria-label={`Halaman ${i + 1}`}
            aria-current={i === page}
            className={`h-2 rounded-full transition-all ${
              i === page ? 'w-5 bg-[#153E75]' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
