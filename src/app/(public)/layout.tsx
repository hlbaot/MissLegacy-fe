import type { ReactNode } from "react";
import { Suspense } from "react";
import { BackToTop } from "@/src/components/common";
import { Footer } from "@/src/components/footer";
import { Header } from "@/src/components/header";
import { AnnouncementBar } from "@/src/components/home/announcementBar";
import { layoutSeed } from "@/src/data/seeds/layout.seed";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <AnnouncementBar config={layoutSeed.announcement} />
      <Suspense fallback={<div className="ml-header" aria-hidden="true" />}>
        <Header config={layoutSeed.header} />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer config={layoutSeed.footer} logo={layoutSeed.header.logo} />
      <BackToTop />
    </>
  );
}
