import { notFound } from "next/navigation";
import { AdminModuleClient } from "@/src/components/admin/adminModuleClient";
import { adminSeed } from "@/src/data/seeds/admin/admin.seed";
import type { AdminModuleSlug } from "@/src/types/admin/admin.type";

interface AdminModuleViewProps {
  slug: string;
}

type NonDashboardSlug = Exclude<AdminModuleSlug, "dashboard">;

function isValidModuleSlug(slug: string): slug is NonDashboardSlug {
  return slug in adminSeed.modules;
}

/**
 * Shared Admin CMS module view resolving configuration for any of the 11 operational modules.
 */
export function AdminModuleView({ slug }: AdminModuleViewProps) {
  if (!isValidModuleSlug(slug)) {
    notFound();
  }

  const moduleConfig = adminSeed.modules[slug];

  return (
    <AdminModuleClient
      config={moduleConfig}
      initialSections={
        slug === "noi-dung" ? adminSeed.homepageSections : undefined
      }
      initialBanners={slug === "banner" ? adminSeed.banners : undefined}
    />
  );
}
