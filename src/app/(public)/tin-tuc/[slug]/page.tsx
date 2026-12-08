import type { Metadata } from "next";
import { Suspense } from "react";
import { ChiTietTinTuc } from "@/src/views/chiTietTinTuc";

export const metadata: Metadata = {
  title: "Chi tiết tin tức",
  description: "Nội dung chi tiết bài viết và thông báo từ Miss Legacy.",
};

interface TinTucDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function TinTucDetailContent({ params }: TinTucDetailPageProps) {
  const { slug } = await params;
  return <ChiTietTinTuc slug={slug} />;
}

export default function TinTucDetailPage({
  params,
}: TinTucDetailPageProps) {
  return (
    <Suspense fallback={null}>
      <TinTucDetailContent params={params} />
    </Suspense>
  );
}
