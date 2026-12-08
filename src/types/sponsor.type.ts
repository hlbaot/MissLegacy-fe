import type { ContentProvenance } from "@/src/types/layout.type";

export type SponsorStatus = "confirmed" | "pending";

export interface SponsorItem {
  id: string;
  name: string;
  logoUrl: string | null;
  logoAlt: string;
  role: string;
  tier: string | null;
  order: number;
  placement: "home" | "all";
  href: string | null;
  status: SponsorStatus;
  provenance: ContentProvenance;
}

export interface SponsorGroup {
  id: string;
  groupTitle: string;
  groupDescription: string;
  displayTier: "primary" | "secondary";
  items: SponsorItem[];
}

export interface SponsorsSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  pendingNotice: string;
  groups: SponsorGroup[];
}
