import { AnnouncementBar } from '@/components/dashboard/AnnouncementBar';
import { AttendanceCard } from '@/components/dashboard/AttendanceCard';
import { CoursesSection } from '@/components/dashboard/CoursesSection';
import { PendingTasksCard } from '@/components/dashboard/PendingTasksCard';
import { SemesterSummary } from '@/components/dashboard/SemesterSummary';
import { TodaySchedule } from '@/components/dashboard/TodaySchedule';
import { WelcomeBanner } from '@/components/dashboard/WelcomeBanner';
import {
  ANNOUNCEMENT_DATA,
  ATTENDANCE_DATA,
  BANNER_DATE,
  COURSES,
  PENDING_TASKS,
  SEMESTER_SUMMARY,
  TODAY_DATE,
  TODAY_SCHEDULE,
  USER_PROFILE,
} from '@/constants/mockData';

export default function DashboardPage() {
  return (
    <>
      <WelcomeBanner user={USER_PROFILE} date={BANNER_DATE} />

      <AnnouncementBar announcement={ANNOUNCEMENT_DATA} />

      <SemesterSummary summary={SEMESTER_SUMMARY} />

      <CoursesSection courses={COURSES} />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <TodaySchedule schedules={TODAY_SCHEDULE} date={TODAY_DATE} />

        <div className="lg:col-span-5 flex flex-col gap-4">
          <AttendanceCard attendanceMap={ATTENDANCE_DATA} />
          <PendingTasksCard tasks={PENDING_TASKS} />
        </div>
      </section>
    </>
  );
}
