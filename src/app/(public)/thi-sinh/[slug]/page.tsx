import type { Metadata } from "next";
import { Suspense } from "react";
import { ChiTietThiSinh } from "@/src/views/chiTietThiSinh";

export const metadata: Metadata = {
  title: "Hồ sơ thí sinh",
  description: "Thông tin chi tiết hồ sơ thí sinh Miss Legacy.",
};

interface ThiSinhDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function ThiSinhDetailContent({ params }: ThiSinhDetailPageProps) {
  const { slug } = await params;
  return <ChiTietThiSinh slug={slug} />;
}

export default function ThiSinhDetailPage({
  params,
}: ThiSinhDetailPageProps) {
  return (
    <Suspense fallback={null}>
      <ThiSinhDetailContent params={params} />
    </Suspense>
  );
}
