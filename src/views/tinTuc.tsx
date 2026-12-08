import { Container, PageHero } from "@/src/components/common";
import { TinTucDirectory } from "@/src/components/news/tinTucDirectory";
import { newsSeed } from "@/src/data/seeds/news.seed";
import { tinTucSeed } from "@/src/data/seeds/pages.seed";
import "@/src/css/pages.css";

/**
 * News & announcements listing view with official Word category filtering.
 */
export function TinTuc() {
  return (
    <>
      <PageHero data={tinTucSeed.hero} />

      <section
        aria-label="Danh sách tin tức"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <TinTucDirectory data={newsSeed} />
        </Container>
      </section>
    </>
  );
}
