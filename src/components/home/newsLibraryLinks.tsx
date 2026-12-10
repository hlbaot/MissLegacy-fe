import Link from "next/link";
import { Container } from "@/src/components/common";
import "@/src/css/home/newsLibraryLinks.css";

/**
 * Compact 2-card quick navigation section for News and Media Library
 * placed below Media Patronage on the homepage.
 */
export function NewsLibraryLinks() {
  return (
    <section
      id="tin-tuc-thu-vien"
      aria-label="Tin tức và Thư viện"
      className="ml-nl"
    >
      <Container size="default">
        <div className="ml-nl__grid">
          <Link href="/tin-tuc" className="ml-nl__card">
            <span className="ml-nl__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect
                  x="4"
                  y="3"
                  width="16"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M8 8H16M8 12H16M8 16H13"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="ml-nl__label">Tin tức</span>
          </Link>

          <Link href="/hanh-trinh" className="ml-nl__card">
            <span className="ml-nl__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <circle cx="8.5" cy="10" r="1.5" fill="currentColor" />
                <path
                  d="M5.5 16.5L10.5 12L14 15L16.5 12.8L19 16.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="ml-nl__label">Thư viện</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
