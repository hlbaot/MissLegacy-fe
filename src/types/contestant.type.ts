import type { ContentProvenance } from "@/src/types/layout.type";
import type { CompetitionRoundFilter } from "@/src/types/pages.type";

export interface ContestantProfile {
  id: string;
  slug?: string;
  round?: CompetitionRoundFilter;
  sbd: string;
  fullName: string;
  bio: string;
  imageUrl: string | null;
  profileHref: string | null;
  isPreviewPlaceholder: boolean;
  provenance: ContentProvenance;
}

export interface FeaturedContestantsData {
  eyebrow: string;
  heading: string;
  description: string;
  isPreviewMode: boolean;
  previewNotice: string;
  contestants: ContestantProfile[];
}
