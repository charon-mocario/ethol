import { CalendarDays } from 'lucide-react';
import type { UserProfile } from '@/types/dashboard';

interface WelcomeBannerProps {
  user: UserProfile;
  date: string;
}

/**
 * Hero greeting banner displaying student profile and active date.
 */
export function WelcomeBanner({ user, date }: WelcomeBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-xl p-6 text-white bg-gradient-to-r from-[#13386B] to-[#1E4E8C]">
      <div className="relative z-10">
        <p className="text-blue-200 text-xs">Selamat datang,</p>
        <h2 className="text-2xl font-bold mt-0.5">{user.name}!</h2>
        <p className="text-xs text-blue-100 mt-1">{user.role}</p>
        <span className="inline-flex items-center gap-1.5 mt-3 rounded-full bg-white/10 px-3 py-1 text-xs">
          <CalendarDays className="w-3.5 h-3.5" />
          {date}
        </span>
      </div>

      {/* Siluet gedung kampus */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 160"
        className="absolute right-4 bottom-0 h-full max-h-40 opacity-10 hidden sm:block"
        fill="white"
      >
        <polygon points="160,8 70,48 250,48" />
        <rect x="80" y="50" width="160" height="10" />
        <rect x="90" y="64" width="10" height="70" />
        <rect x="116" y="64" width="10" height="70" />
        <rect x="142" y="64" width="10" height="70" />
        <rect x="168" y="64" width="10" height="70" />
        <rect x="194" y="64" width="10" height="70" />
        <rect x="220" y="64" width="10" height="70" />
        <rect x="72" y="136" width="176" height="8" />
        <rect x="60" y="146" width="200" height="10" />
        <rect x="10" y="90" width="50" height="66" />
        <rect x="260" y="90" width="50" height="66" />
      </svg>
    </section>
  );
}
