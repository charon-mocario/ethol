import { Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import type { Announcement } from '@/types/dashboard';

interface AnnouncementBarProps {
  announcement: Announcement;
}

/**
 * Compact announcement bar with status badge, truncated message, and view-all link.
 */
export function AnnouncementBar({ announcement }: AnnouncementBarProps) {
  return (
    <section className="bg-white rounded-lg border border-slate-200 px-4 py-2.5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        <Megaphone className="w-4 h-4 text-[#153E75] shrink-0" />
        <span className="text-sm font-bold text-slate-800 shrink-0">Pengumuman</span>
        <Badge variant="info">{announcement.badge}</Badge>
        <p className="truncate text-xs text-slate-600">{announcement.message}</p>
      </div>
      <a href={announcement.href} className="shrink-0 text-xs font-medium text-[#1E4E8C] hover:underline">
        Lihat semua &gt;
      </a>
    </section>
  );
}
