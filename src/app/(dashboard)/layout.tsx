import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { SIDEBAR_NAV, USER_PROFILE } from '@/constants/mockData';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-[#F4F7FA] text-slate-800">
      <Sidebar navSections={SIDEBAR_NAV} />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user={USER_PROFILE} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">{children}</main>
      </div>
    </div>
  );
}
