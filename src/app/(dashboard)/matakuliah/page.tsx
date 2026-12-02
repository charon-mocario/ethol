'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { CourseGridCard } from '@/components/dashboard/CourseGridCard';
import { Card } from '@/components/ui/Card';
import { MATAKULIAH_COURSES } from '@/constants/mockData';

export default function MatakuliahPage() {
  const [academicYear, setAcademicYear] = useState('2026/2027');
  const [semester, setSemester] = useState('Ganjil');
  const [searchQuery, setSearchQuery] = useState('');

  const academicYears = useMemo(
    () => Array.from(new Set(MATAKULIAH_COURSES.map((course) => course.academicYear))),
    [],
  );
  const semesters = useMemo(
    () => Array.from(new Set(MATAKULIAH_COURSES.map((course) => course.semester))),
    [],
  );

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MATAKULIAH_COURSES.filter((course) => {
      const matchesYear = course.academicYear === academicYear;
      const matchesSemester = course.semester === semester;
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.lecturer.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query);
      return matchesYear && matchesSemester && matchesQuery;
    });
  }, [academicYear, semester, searchQuery]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt;</span>
        <span className="text-[#153E75] font-semibold">Matakuliah</span>
      </nav>

      <Card className="p-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              aria-label="Tahun Ajaran"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
            >
              {academicYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              aria-label="Semester"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
            >
              {semesters.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari matakuliah..."
              aria-label="Cari matakuliah"
              className="w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-2 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
            />
          </div>
        </div>

        <p className="text-xs text-slate-400">{filteredCourses.length} matakuliah ditemukan</p>
      </Card>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => (
          <CourseGridCard key={course.id} course={course} />
        ))}
      </section>
    </>
  );
}
