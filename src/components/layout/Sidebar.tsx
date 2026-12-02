'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Accessibility,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  LogOut,
  Megaphone,
  MessageSquare,
  MonitorPlay,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { COURSE_DETAIL_ITEMS, SIDEBAR_NAV } from '@/constants/mockData';
import type { NavIconKey, NavSection } from '@/types/dashboard';

const ICON_MAP: Record<NavIconKey, LucideIcon> = {
  home: Home,
  'book-open': BookOpen,
  'calendar-days': CalendarDays,
  'clipboard-list': ClipboardList,
  'file-text': FileText,
  accessibility: Accessibility,
  'log-out': LogOut,
  'monitor-play': MonitorPlay,
  'message-square': MessageSquare,
  video: Video,
  'help-circle': HelpCircle,
  megaphone: Megaphone,
};

interface SidebarProps {
  navSections?: NavSection[];
  activePath?: string;
  activeMenu?: string;
}

/**
 * Global ETHOL navigation sidebar with pathname-based active state and accordion submenus.
 */
function SidebarContent({ navSections = SIDEBAR_NAV, activePath, activeMenu }: SidebarProps) {
  const pathname = usePathname();
  const currentPath = activePath ?? pathname;
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const isCourseDetail =
    currentPath.startsWith('/matakuliah/') && currentPath.length > '/matakuliah/'.length;
  const courseSlug = isCourseDetail
    ? currentPath.slice('/matakuliah/'.length).split('/')[0]
    : '';

  const isItemActive = (label: string, href: string) => {
    if (activeMenu) return label === activeMenu;
    if (href === '/') return currentPath === '/';
    if (isCourseDetail) return href !== '#' && currentPath === href;
    return href !== '#' && (currentPath === href || currentPath.startsWith(`${href}/`));
  };

  const toggleMenu = (label: string, currentOpen: boolean) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !currentOpen }));
  };

  const courseRoomRouteMap: Record<string, string> = {
    'Kuliah Online': `/matakuliah/${courseSlug}`,
    'Forum Diskusi': `/matakuliah/${courseSlug}/forum-diskusi`,
    Materi: `/matakuliah/${courseSlug}/materi`,
    Video: `/matakuliah/${courseSlug}/video`,
    Tugas: `/matakuliah/${courseSlug}/tugas`,
    Kuis: `/matakuliah/${courseSlug}/kuis`,
    Pengumuman: `/matakuliah/${courseSlug}/pengumuman`,
  };

  const sectionsToRender = isCourseDetail
    ? [
        {
          group: 'UTAMA',
          items: COURSE_DETAIL_ITEMS.map((item) => ({
            ...item,
            href: courseRoomRouteMap[item.label] ?? '#',
          })),
        },
        ...navSections.filter(
          (section) => section.group === 'AKSESIBILITAS' || section.group === 'LAINNYA',
        ),
      ]
    : navSections;

  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col bg-white border-r border-slate-200/80">
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-slate-200/80">
        <div className="w-9 h-9 rounded-lg bg-[#153E75] flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span className="text-2xl font-bold tracking-tight leading-none">
          <span className="text-[#F59E0B]">e</span>
          <span className="text-[#153E75]">thol</span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {isCourseDetail && (
          <Link
            href="/matakuliah"
            className="px-3 text-xs text-slate-600 hover:text-[#153E75] flex items-center gap-1.5 mb-3"
          >
            ← Kembali ke Halaman Matakuliah
          </Link>
        )}

        <div className="space-y-5">
          {sectionsToRender.map((section) => (
          <div key={section.group}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold text-slate-400">{section.group}</p>
            <ul className="space-y-0.5">
              {section.items.map(({ label, icon, href, chevron, subItems }) => {
                const Icon = ICON_MAP[icon];
                const active = isItemActive(label, href);
                const hasSubItems = Boolean(subItems && subItems.length > 0);
                const hasActiveSubItem = Boolean(
                  subItems?.some((sub) => isItemActive(sub.label, sub.href)),
                );
                const isOpen = openMenus[label] ?? hasActiveSubItem;

                if (hasSubItems) {
                  return (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={() => toggleMenu(label, isOpen)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-100 text-left"
                      >
                        <Icon className="w-[18px] h-[18px]" />
                        <span className="flex-1">{label}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        )}
                      </button>

                      {isOpen && subItems && (
                        <ul className="mt-0.5 ml-7 space-y-0.5 border-l border-slate-200 pl-2">
                          {subItems.map((sub) => {
                            const subActive = isItemActive(sub.label, sub.href);
                            return (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  className={`block px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                    subActive
                                      ? 'bg-[#153E75] text-white rounded-lg'
                                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                  }`}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={label}>
                    <Link
                      href={href}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active ? 'bg-[#153E75] text-white rounded-lg' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                      <span className="flex-1">{label}</span>
                      {chevron && (
                        <ChevronRight className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          ))}
        </div>
      </nav>
    </aside>
  );
}

/**
 * Global ETHOL navigation sidebar with pathname-based active state and contextual course room mode.
 */
export function Sidebar(props: SidebarProps) {
  return (
    <Suspense
      fallback={
        <aside className="hidden md:flex w-60 shrink-0 flex-col bg-white border-r border-slate-200/80" />
      }
    >
      <SidebarContent {...props} />
    </Suspense>
  );
}
