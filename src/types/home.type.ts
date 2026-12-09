import type { ContentProvenance } from "@/src/types/layout.type";

export interface HeroCtaItem {
  id: string;
  label: string;
  href: string | null;
  variant: "primary" | "secondary" | "tertiary";
  enabled: boolean;
  isAvailable: boolean;
  statusNote?: string;
}

export interface HeroBannerData {
  eyebrow: string;
  title: string;
  sloganVi: string;
  sloganEn: string;
  description: string;
  keyVisualLabel: string;
  ctas: HeroCtaItem[];
  provenance: ContentProvenance;
}

export interface IntroductionData {
  eyebrow: string;
  heading: string;
  lead: string;
  body: string;
  highlights: string[];
  imageLabel: string;
  provenance: ContentProvenance;
}

export type PillarIconName =
  | "heritage"
  | "academy"
  | "contemporary"
  | "global"
  | "sustainability";

export interface MissionPillarItem {
  id: string;
  order: string;
  title: string;
  description: string;
  icon: PillarIconName;
  provenance: ContentProvenance;
}

export interface MissionData {
  summary: string;
  eyebrow: string;
  heading: string;
  description: string;
  pillars: MissionPillarItem[];
}

export interface EcosystemMainComponent {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  provenance: ContentProvenance;
}

export interface EcosystemActivityItem {
  id: string;
  title: string;
  description: string;
  provenance: ContentProvenance;
}

export interface EcosystemData {
  eyebrow: string;
  heading: string;
  description: string;
  mainComponentsTitle: string;
  mainComponents: EcosystemMainComponent[];
  activitiesTitle: string;
  activitiesNote: string;
  activities: EcosystemActivityItem[];
}

export interface HomeSeedData {
  hero: HeroBannerData;
  introduction: IntroductionData;
  mission: MissionData;
  ecosystem: EcosystemData;
}
