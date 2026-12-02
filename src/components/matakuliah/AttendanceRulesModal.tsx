'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

interface AttendanceRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal displaying ETHOL course attendance rules numbered 1 through 8.
 */
export function AttendanceRulesModal({ isOpen, onClose }: AttendanceRulesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="attendance-rules-title"
        className="bg-white rounded-xl max-w-xl w-full p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-3 border-b border-slate-100">
          <h2 id="attendance-rules-title" className="text-sm font-bold text-slate-800">
            Aturan Presensi Kuliah
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ol className="text-xs text-slate-600 space-y-2.5 my-4 leading-relaxed list-decimal pl-4">
          <li>
            Dosen tidak dapat melakukan <span className="text-red-500 font-semibold">RAPEL</span>{' '}
            maupun <span className="text-red-500 font-semibold">DOBEL</span> perkuliahan.
          </li>
          <li>
            Dosen klik tombol{' '}
            <span className="text-[#153E75] font-semibold">BUKA PRESENSI BARU</span> untuk membuka
            presensi dan secara otomatis tombol presensi di mahasiswa akan aktif.
          </li>
          <li>
            Mahasiswa hanya dapat melakukan presensi selama tombol{' '}
            <span className="text-[#153E75] font-semibold">PRESENSI</span> aktif.
          </li>
          <li>
            Jika dosen mengunggah{' '}
            <span className="text-[#153E75] font-semibold">Kontrak Perkuliahan</span>, Anda wajib
            menyetujuinya terlebih dahulu agar tombol{' '}
            <span className="text-[#153E75] font-semibold">PRESENSI</span> dapat digunakan.
          </li>
          <li>
            Tombol <span className="text-[#153E75] font-semibold">Conference ETHOL</span> akan aktif
            setelah Anda melakukan presensi.
          </li>
          <li>
            Anda dapat meminta{' '}
            <span className="text-[#153E75] font-semibold">link video conference ETHOL</span>{' '}
            melalui Dosen pengampu mata kuliah. Saat ini masih dilakukan migrasi teknologi link video
            conference ETHOL.
          </li>
          <li>
            Presensi di <span className="text-[#153E75] font-semibold">Online MIS</span> akan
            terekap sehari setelah presensi dilakukan di ETHOL.
          </li>
          <li>
            Presensi tercatat di <span className="text-[#153E75] font-semibold">Online MIS</span>{' '}
            apabila terdapat data presensi dosen dan mahasiswa pada sesi perkuliahan yang sama.
          </li>
        </ol>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#153E75] hover:bg-[#1E4E8C] text-white text-xs font-semibold px-5 py-2 rounded-lg transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
