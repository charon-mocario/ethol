import { Suspense } from 'react';
import { CourseEmptySection } from '@/components/matakuliah/CourseEmptySection';

async function KuisContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <CourseEmptySection
      slug={slug}
      title="Kuis"
      subtitlePrefix="Daftar kuis perkuliahan"
      emptyText="Belum ada kuis yang tersedia"
      iconName="kuis"
    />
  );
}

export default function KuisPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <KuisContent params={params} />
    </Suspense>
  );
}
