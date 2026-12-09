import type { ContentProvenance } from "@/src/types/layout.type";

export type TimelineEventStatus = "upcoming" | "ongoing" | "past";

export interface TimelineMilestone {
  id: string;
  dateLabel: string;
  normalizedDate?: string;
  startDate: string;
  endDate: string;
  title: string;
  phase: "preparation" | "audition" | "broadcast" | "finale";
  isTentative: boolean;
  sourcePage?: number;
  provenance: ContentProvenance;
}

export interface TimelineData {
  eyebrow?: string;
  heading: string;
  description?: string;
  tentativeBadge?: string;
  tentativeNote?: string;
  milestones: TimelineMilestone[];
}
