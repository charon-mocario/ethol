export type CourseTone = 'light' | 'dark';

export interface Course {
  id: string;
  slug: string;
  title: string;
  name: string;
  lecturer: string;
  nip: string;
  lastLecturerPresence: string;
  code: string;
  badgeColor: string;
  schedule: string;
  room: string;
  academicYear: string;
  semester: string;
  tone?: CourseTone;
}

export type DayOfWeek = 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';

export interface WeeklyScheduleItem {
  id: string;
  day: DayOfWeek;
  title: string;
  className: string;
  lecturer: string;
  time: string;
  room: string;
}

export interface Schedule {
  slug: string;
  code: string;
  name: string;
  lecturer: string;
  room: string;
  time: string;
}

export interface Attendance {
  present: boolean[];
  percent: number;
}

export interface Task {
  title: string;
  deadline: string;
  status: string;
  href: string;
}

export type AssignmentStatus = 'Sudah Dikumpulkan' | 'Terlambat' | 'Belum Dikumpulkan';

export interface OnlineAssignment {
  id: string;
  courseTitle: string;
  title: string;
  description: string;
  deadline: string;
  timestamp: number;
  submissionOpen: boolean;
  status: AssignmentStatus;
}

export type ExamType = 'UTS' | 'UAS';

export interface ExamItem {
  id: string;
  type: ExamType;
  title: string;
  lecturer: string;
  code: string;
  badgeColor: string;
  startTime: string;
  endTime: string;
}

export interface AttendanceHistoryItem {
  id: string;
  date: string;
}

export interface CourseParticipant {
  nrp: string;
  name: string;
  gender: 'Laki-laki' | 'Perempuan';
}

export type NavIconKey =
  | 'home'
  | 'book-open'
  | 'calendar-days'
  | 'clipboard-list'
  | 'file-text'
  | 'accessibility'
  | 'log-out'
  | 'monitor-play'
  | 'message-square'
  | 'video'
  | 'help-circle'
  | 'megaphone';

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  icon: NavIconKey;
  href: string;
  chevron?: boolean;
  subItems?: NavSubItem[];
}

export interface NavSection {
  group: string;
  items: NavItem[];
}

export interface UserProfile {
  name: string;
  role: string;
  initial: string;
}

export interface Announcement {
  badge: string;
  message: string;
  href: string;
}

export interface SemesterSummaryData {
  totalCourses: number;
  averageAttendance: number;
  pendingTasksCount: number;
  activeSemester: string;
  openSessionsCount: number;
}
