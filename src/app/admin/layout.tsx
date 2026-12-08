import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { AdminShell } from "@/src/components/admin/adminShell";
import "@/src/css/pages.css";
import "@/src/css/portal/portal.css";

export const metadata: Metadata = {
  title: {
    default: "Quản trị CMS | Miss Legacy",
    template: "%s | Quản trị Miss Legacy",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
