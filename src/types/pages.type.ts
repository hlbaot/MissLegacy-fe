import type { ContentProvenance } from "@/src/types/layout.type";

export interface PageHeroData {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CompetitionPolicyBlock {
  id: string;
  title: string;
  statusLabel: string;
  description: string;
  provenance: ContentProvenance;
}

export interface CuocThiPageData {
  hero: PageHeroData;
  regulationsNotice: string;
  policyBlocks: CompetitionPolicyBlock[];
}

export interface GioiThieuPageData {
  hero: PageHeroData;
}

export interface HanhTrinhPageData {
  hero: PageHeroData;
}

export type CompetitionRoundFilter =
  | "all"
  | "north-audition"
  | "south-audition"
  | "finale";

export interface ThiSinhPageData {
  hero: PageHeroData;
  searchPlaceholder: string;
  roundOptions: Array<{
    value: CompetitionRoundFilter;
    label: string;
  }>;
  emptyStateTitle: string;
  emptyStateDescription: string;
}

export interface TinTucPageData {
  hero: PageHeroData;
}

export interface DoiTacPageData {
  hero: PageHeroData;
  partnershipNoteTitle: string;
  partnershipNoteDescription: string;
}

export interface LienHePageData {
  hero: PageHeroData;
  officeHoursNote: string;
  channelNotice: string;
}
