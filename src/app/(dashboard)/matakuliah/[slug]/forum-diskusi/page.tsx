import { Suspense } from 'react';
import { CourseEmptySection } from '@/components/matakuliah/CourseEmptySection';

async function ForumDiskusiContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <CourseEmptySection
      slug={slug}
      title="Forum Diskusi"
      subtitlePrefix="Daftar forum diskusi perkuliahan"
      emptyText="Belum ada forum diskusi yang tersedia"
      iconName="forum"
    />
  );
}

export default function ForumDiskusiPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <ForumDiskusiContent params={params} />
    </Suspense>
  );
}
