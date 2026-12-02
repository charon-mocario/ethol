import { Suspense } from 'react';
import { CourseEmptySection } from '@/components/matakuliah/CourseEmptySection';

async function PengumumanContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <CourseEmptySection
      slug={slug}
      title="Pengumuman"
      subtitlePrefix="Daftar pengumuman perkuliahan"
      emptyText="Belum ada pengumuman yang tersedia"
      iconName="pengumuman"
    />
  );
}

export default function PengumumanPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <PengumumanContent params={params} />
    </Suspense>
  );
}
