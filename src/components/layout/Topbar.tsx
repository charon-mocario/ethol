import { Bell } from 'lucide-react';
import type { UserProfile } from '@/types/dashboard';

interface TopbarProps {
  user: UserProfile;
  title?: string;
  notificationCount?: number;
}

/**
 * Global top navigation bar displaying application title, notification badge, and user profile.
 */
export function Topbar({
  user,
  title = 'Enterprise Technology Hybrid Online Learning',
  notificationCount = 15,
}: TopbarProps) {
  return (
    <header className="h-16 shrink-0 bg-white border-b border-slate-200/80 flex items-center justify-between px-4 md:px-6">
      <h1 className="text-sm md:text-base font-semibold text-slate-800 truncate">{title}</h1>
      <div className="flex items-center gap-4">
        <button aria-label="Notifikasi" className="relative text-slate-500 hover:text-slate-800">
          <Bell className="w-5 h-5" />
          {notificationCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-none flex items-center justify-center">
              {notificationCount}
            </span>
          )}
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#153E75] text-white flex items-center justify-center text-sm font-semibold">
            {user.initial}
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-xs font-bold text-slate-800">{user.name}</p>
            <p className="text-[11px] text-slate-500">{user.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
