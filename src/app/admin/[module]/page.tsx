import { Suspense } from "react";
import { adminSeed } from "@/src/data/seeds/admin/admin.seed";
import { AdminModuleView } from "@/src/views/admin/moduleView";

interface AdminModulePageProps {
  params: Promise<{ module: string }>;
}

export function generateStaticParams() {
  return Object.keys(adminSeed.modules).map((module) => ({
    module,
  }));
}

async function AdminModuleContent({ params }: AdminModulePageProps) {
  const { module } = await params;
  return <AdminModuleView slug={module} />;
}

export default function AdminModulePage({ params }: AdminModulePageProps) {
  return (
    <Suspense fallback={null}>
      <AdminModuleContent params={params} />
    </Suspense>
  );
}
