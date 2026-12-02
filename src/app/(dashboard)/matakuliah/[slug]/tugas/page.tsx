'use client';

import { Suspense, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { ChevronDown, ClipboardEdit, Search } from 'lucide-react';
import { AssignmentCard } from '@/components/tugas/AssignmentCard';
import { COURSES, MATAKULIAH_COURSES, ONLINE_ASSIGNMENTS } from '@/constants/mockData';

type StatusFilter =
  | 'Semua Status'
  | 'Pengumpulan Dibuka'
  | 'Pengumpulan Ditutup'
  | 'Sudah Dikumpulkan'
  | 'Terlambat'
  | 'Belum Dikumpulkan';

type SortOrder = 'Tugas Terbaru' | 'Tugas Terlama';

const STATUS_OPTIONS: StatusFilter[] = [
  'Semua Status',
  'Pengumpulan Dibuka',
  'Pengumpulan Ditutup',
  'Sudah Dikumpulkan',
  'Terlambat',
  'Belum Dikumpulkan',
];

const SORT_OPTIONS: SortOrder[] = ['Tugas Terbaru', 'Tugas Terlama'];

function CourseTugasContent() {
  const params = useParams<{ slug: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua Status');
  const [sortOrder, setSortOrder] = useState<SortOrder>('Tugas Terbaru');

  const course = useMemo(
    () =>
      COURSES.find((c) => c.slug === params.slug) ??
      MATAKULIAH_COURSES.find((c) => c.slug === params.slug) ??
      COURSES[0],
    [params.slug],
  );

  const filteredAssignments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ONLINE_ASSIGNMENTS.filter((item) => {
      if (item.courseTitle !== course.title) return false;
      if (query && !item.title.toLowerCase().includes(query)) return false;

      if (statusFilter === 'Pengumpulan Dibuka') return item.submissionOpen;
      if (statusFilter === 'Pengumpulan Ditutup') return !item.submissionOpen;
      if (statusFilter !== 'Semua Status') return item.status === statusFilter;

      return true;
    }).sort((a, b) =>
      sortOrder === 'Tugas Terbaru' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp,
    );
  }, [course.title, searchQuery, statusFilter, sortOrder]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt; Matakuliah &gt; {course.title} &gt;</span>
        <span className="text-[#153E75] font-semibold">Tugas</span>
      </nav>

      <header className="flex items-start gap-2.5">
        <ClipboardEdit className="w-5 h-5 text-[#153E75] mt-0.5 shrink-0" />
        <div>
          <h1 className="text-lg font-bold text-slate-800 leading-tight">
            Tugas - {course.title}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Daftar tugas untuk matakuliah {course.title}
          </p>
        </div>
      </header>

      <section aria-label="Filter Tugas" className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 px-3 py-2 text-xs w-full sm:w-64 focus-within:ring-2 focus-within:ring-[#1E4E8C]/40">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul tugas..."
            aria-label="Cari judul tugas"
            className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <div className="relative">
          <select
            aria-label="Filter status tugas"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        </div>

        <div className="relative">
          <select
            aria-label="Urutkan tugas"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2 pr-8 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
          >
            {SORT_OPTIONS.map((order) => (
              <option key={order} value={order}>
                {order}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        </div>
      </section>

      <section aria-label="Daftar Tugas" className="space-y-4">
        {filteredAssignments.length === 0 ? (
          <p className="text-xs text-slate-400 py-10 text-center bg-white rounded-xl border border-slate-200/80">
            Belum ada tugas untuk matakuliah ini
          </p>
        ) : (
          filteredAssignments.map((assignment) => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))
        )}
      </section>
    </>
  );
}

export default function CourseTugasPage() {
  return (
    <Suspense fallback={null}>
      <CourseTugasContent />
    </Suspense>
  );
}
