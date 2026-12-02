'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, GraduationCap, Search } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { EXAM_ITEMS } from '@/constants/mockData';
import type { ExamType } from '@/types/dashboard';

interface ExamPageViewProps {
  examType: ExamType;
}

/**
 * Reusable view for UTS and UAS online exam schedules with real-time course search.
 */
export function ExamPageView({ examType }: ExamPageViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EXAM_ITEMS.filter((item) => {
      if (item.type !== examType) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.lecturer.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query)
      );
    });
  }, [examType, searchQuery]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt; Ujian Online &gt;</span>
        <span className="text-[#153E75] font-semibold">{examType}</span>
      </nav>

      <header className="flex items-start gap-2.5">
        <GraduationCap className="w-5 h-5 text-[#153E75] mt-0.5 shrink-0" />
        <div>
          <h1 className="text-lg font-bold text-slate-800 leading-tight">{examType} Online</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            2026/2027 • Ganjil • {filtered.length} matakuliah
          </p>
        </div>
      </header>

      <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 px-3.5 py-2 text-xs w-full sm:w-72 focus-within:ring-2 focus-within:ring-[#1E4E8C]/40">
        <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari matakuliah..."
          aria-label="Cari matakuliah"
          className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <Card className="mt-5 p-8 text-center text-xs text-slate-400">
          Tidak ada jadwal ujian yang sesuai dengan pencarian.
        </Card>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {filtered.map((item) => (
            <Card key={item.id} as="article" className="p-5 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex justify-between items-start gap-3">
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-slate-800">{item.title}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{item.lecturer}</p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-lg text-white font-bold text-xs flex items-center justify-center shrink-0 ${item.badgeColor}`}
                  >
                    {item.code}
                  </div>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>
                      <span className="font-semibold text-slate-700">Mulai:</span> {item.startTime}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>
                      <span className="font-semibold text-slate-700">Selesai:</span> {item.endTime}
                    </span>
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 mt-4 flex justify-end">
                <Link href="#" className="text-xs font-semibold text-[#153E75] hover:underline">
                  Lihat Ujian &gt;
                </Link>
              </div>
            </Card>
          ))}
        </section>
      )}
    </>
  );
}
