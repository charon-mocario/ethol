import { Suspense } from 'react';
import { CourseEmptySection } from '@/components/matakuliah/CourseEmptySection';

async function MateriContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <CourseEmptySection
      slug={slug}
      title="Materi"
      subtitlePrefix="Daftar materi perkuliahan"
      emptyText="Belum ada materi yang tersedia"
      iconName="materi"
    />
  );
}

export default function MateriPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <MateriContent params={params} />
    </Suspense>
  );
}
