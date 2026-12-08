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
    <aside
      aria-label="Thông báo chung"
      className="ml-announcement"
    >
      <Container size="large">
        <p className="ml-announcement__text">{config.message}</p>
      </Container>
    </aside>
  );
}
