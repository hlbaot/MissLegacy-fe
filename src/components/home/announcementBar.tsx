import Link from "next/link";
import { Container } from "@/src/components/common";
import type { AnnouncementConfig } from "@/src/types/layout.type";
import "@/src/css/home/announcementBar.css";

interface AnnouncementBarProps {
  config: AnnouncementConfig;
}

/**
 * Top-of-page announcement bar controlled via layout seed configuration.
 */
export function AnnouncementBar({ config }: AnnouncementBarProps) {
  if (!config.enabled || !config.message.trim()) {
    return null;
  }

  return (
    <aside aria-label="Thông báo chung" className="ml-announcement">
      <Container size="large">
        <div className="ml-announcement__inner">
          <p className="ml-announcement__text">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              className="ml-announcement__icon"
              aria-hidden="true"
            >
              <path
                d="M3 11V13C3 14.1 3.9 15 5 15H6L9 20H11L9 15H13L19 18V6L13 9H5C3.9 9 3 9.9 3 11Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M21 9.5C21.6 10.2 22 11.1 22 12C22 12.9 21.6 13.8 21 14.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            {config.prefix ? (
              <strong className="ml-announcement__prefix">
                {config.prefix}
              </strong>
            ) : null}{" "}
            <span>{config.message}</span>
          </p>

          {config.ctaLabel && config.ctaHref ? (
            <>
              <span className="ml-announcement__sep" aria-hidden="true" />
              <Link href={config.ctaHref} className="ml-announcement__cta">
                <span>{config.ctaLabel}</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
            </>
          ) : null}
        </div>
      </Container>
    </aside>
  );
}
