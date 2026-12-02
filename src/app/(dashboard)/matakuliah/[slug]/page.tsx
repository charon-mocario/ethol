'use client';

import { Suspense, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { Building2, CalendarDays, ChevronLeft, ChevronRight, Video } from 'lucide-react';
import { AttendanceRulesModal } from '@/components/matakuliah/AttendanceRulesModal';
import { Card } from '@/components/ui/Card';
import {
  ATTENDANCE_HISTORY,
  COURSE_PARTICIPANTS,
  COURSES,
  MATAKULIAH_COURSES,
} from '@/constants/mockData';

const HISTORY_PAGE_SIZE = 5;

function MatakuliahDetailContent() {
  const params = useParams<{ slug: string }>();
  const [historyPage, setHistoryPage] = useState(1);
  const [participantQuery, setParticipantQuery] = useState('');
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  const course = useMemo(
    () =>
      COURSES.find((c) => c.slug === params.slug) ??
      MATAKULIAH_COURSES.find((c) => c.slug === params.slug) ??
      COURSES[0],
    [params.slug],
  );

  const totalHistory = ATTENDANCE_HISTORY.length;
  const totalHistoryPages = Math.max(1, Math.ceil(totalHistory / HISTORY_PAGE_SIZE));
  const historyStart = (historyPage - 1) * HISTORY_PAGE_SIZE;
  const historyEnd = Math.min(historyStart + HISTORY_PAGE_SIZE, totalHistory);
  const pagedHistory = ATTENDANCE_HISTORY.slice(historyStart, historyEnd);

  const maleCount = useMemo(
    () => COURSE_PARTICIPANTS.filter((p) => p.gender === 'Laki-laki').length,
    [],
  );
  const femaleCount = COURSE_PARTICIPANTS.length - maleCount;

  const filteredParticipants = useMemo(() => {
    const query = participantQuery.trim().toLowerCase();
    if (!query) return COURSE_PARTICIPANTS;
    return COURSE_PARTICIPANTS.filter(
      (p) => p.nrp.toLowerCase().includes(query) || p.name.toLowerCase().includes(query),
    );
  }, [participantQuery]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-400">Mahasiswa &gt; Matakuliah &gt;</span>
        <span className="text-[#153E75] font-semibold">Detail</span>
      </nav>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 bg-gradient-to-br from-[#13386B] to-[#1E4E8C] text-white rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-blue-200">MATA KULIAH</p>
            <h1 className="text-xl font-bold mt-1">{course.title}</h1>

            <div className="mt-4 space-y-1.5 text-xs text-blue-100">
              <p>NIP : {course.nip}</p>
              <p>Nama Dosen : {course.lecturer}</p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Jadwal :</span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                  {course.schedule}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  {course.room}
                </span>
              </p>
              <p>Presensi Terakhir Dosen : {course.lastLecturerPresence}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-6">
            <button
              type="button"
              disabled
              className="bg-white/15 text-blue-200/70 rounded-lg py-2 text-xs font-medium cursor-not-allowed"
            >
              Presensi
            </button>
            <button
              type="button"
              disabled
              className="bg-white/15 text-blue-200/70 rounded-lg py-2 text-xs font-medium cursor-not-allowed"
            >
              Conference ETHOL
            </button>
            <button
              type="button"
              onClick={() => setIsRulesModalOpen(true)}
              className="bg-[#F59E0B] hover:bg-amber-500 text-white rounded-lg py-2 text-xs font-semibold transition cursor-pointer"
            >
              Aturan Presensi
            </button>
            <button
              type="button"
              className="border border-white/30 hover:bg-white/10 text-blue-100 rounded-lg py-2 text-xs font-medium flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Video className="w-3.5 h-3.5 shrink-0" />
              <span>Conference Lainnya</span>
            </button>
          </div>
        </div>

        <Card className="lg:col-span-6 p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-800 mb-3">History Presensi Saya</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2 pr-4">ID</th>
                    <th className="py-2">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pagedHistory.map((row) => (
                    <tr key={row.id} className="text-xs text-slate-700">
                      <td className="py-2.5 pr-4 font-medium tabular-nums">{row.id}</td>
                      <td className="py-2.5">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 pt-3 mt-2 border-t border-slate-100 text-xs text-slate-500">
            <span>Baris per halaman: {HISTORY_PAGE_SIZE}</span>
            <span>
              {historyStart + 1}-{historyEnd} dari {totalHistory}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Halaman sebelumnya"
                disabled={historyPage <= 1}
                onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                className="p-1 rounded hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Halaman berikutnya"
                disabled={historyPage >= totalHistoryPages}
                onClick={() => setHistoryPage((p) => Math.min(totalHistoryPages, p + 1))}
                className="p-1 rounded hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Card>
      </section>

      <Card as="section" className="p-5 mt-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Peserta Kuliah</h2>
            <input
              type="text"
              value={participantQuery}
              onChange={(e) => setParticipantQuery(e.target.value)}
              placeholder="Cari ..."
              aria-label="Cari peserta kuliah"
              className="mt-2 border border-slate-200 rounded-lg px-3 py-1.5 text-xs w-64 text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/40"
            />
          </div>

          <div className="text-xs text-slate-600 sm:text-right space-y-0.5">
            <p>Laki - Laki : {maleCount}</p>
            <p>Perempuan : {femaleCount}</p>
            <p className="font-semibold text-slate-700">Total : {COURSE_PARTICIPANTS.length}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-semibold text-xs">
                <th className="py-2.5 px-3">NRP</th>
                <th className="py-2.5 px-3">Nama</th>
                <th className="py-2.5 px-3">Jenis Kelamin</th>
              </tr>
            </thead>
            <tbody>
              {filteredParticipants.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-6 text-center text-xs text-slate-400">
                    Peserta tidak ditemukan.
                  </td>
                </tr>
              ) : (
                filteredParticipants.map((participant) => (
                  <tr
                    key={participant.nrp}
                    className="text-xs text-slate-700 border-b border-slate-100"
                  >
                    <td className="py-3 px-3 tabular-nums">{participant.nrp}</td>
                    <td className="py-3 px-3">{participant.name}</td>
                    <td className="py-3 px-3">{participant.gender}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <AttendanceRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />
    </>
  );
}

export default function MatakuliahDetailPage() {
  return (
    <Suspense fallback={null}>
      <MatakuliahDetailContent />
    </Suspense>
  );
}
