import type { ContentProvenance } from "@/src/types/layout.type";

export type EpisodeStatus = "upcoming" | "aired";

export interface RealityEpisode {
  id: string;
  episodeNumber: string;
  title: string;
  synopsis: string;
  airDateLabel: string;
  thumbnailUrl: string | null;
  thumbnailAlt: string;
  status: EpisodeStatus;
  statusLabel: string;
  videoUrl: string | null;
  provenance: ContentProvenance;
}

export interface RealityShowData {
  eyebrow: string;
  heading: string;
  description: string;
  episodes: RealityEpisode[];
}

export type GalleryMediaType = "image" | "video";

export interface GalleryAlbumItem {
  id: string;
  categoryLabel: string;
  title: string;
  mediaType: GalleryMediaType;
  aspectRatio: "16/9" | "4/3" | "3/4";
  placeholderLabel: string;
  statusLabel: string;
  provenance: ContentProvenance;
}

export interface GalleryData {
  eyebrow: string;
  heading: string;
  description: string;
  albums: GalleryAlbumItem[];
}
