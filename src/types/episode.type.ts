import type { ContentProvenance } from "@/src/types/layout.type";

export interface EpisodeDetailSection {
  label: string;
  content: string;
}

export interface EpisodeRecord {
  id: string;
  episodeNumber: string;
  title: string;
  theme?: string;
  themeMeaning?: string;
  synopsis: string;
  details: EpisodeDetailSection[];
  airDateLabel: string;
  normalizedAirDate: string;
  thumbnailUrl: string | null;
  thumbnailAlt: string;
  status: "upcoming" | "aired";
  statusLabel: string;
  videoUrl: string | null;
  sourcePage: number;
  provenance: ContentProvenance;
}
