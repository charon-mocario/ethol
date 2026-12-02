import { Suspense } from 'react';
import { CourseEmptySection } from '@/components/matakuliah/CourseEmptySection';

async function VideoContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <CourseEmptySection
      slug={slug}
      title="Video"
      subtitlePrefix="Daftar video pembelajaran"
      emptyText="Belum ada video yang tersedia"
      iconName="video"
    />
  );
}

export default function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <VideoContent params={params} />
    </Suspense>
  );
}
