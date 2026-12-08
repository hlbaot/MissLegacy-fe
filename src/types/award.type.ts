import type { ContentProvenance } from "@/src/types/layout.type";

export interface AwardTier {
  id: string;
  rank: "grand" | "first-runner-up" | "runner-up";
  title: string;
  englishSubtitle?: string;
  crownValue: string;
  cashValue: string;
  benefits: string[];
  imageLabel?: string;
  sourcePage?: number;
  provenance: ContentProvenance;
}

export interface SpecialAwardTitle {
  id: string;
  order: string;
  title: string;
  provenance: ContentProvenance;
}

export interface AwardsData {
  eyebrow: string;
  heading: string;
  description: string;
  grandAward: AwardTier;
  runnerUpAwards: AwardTier[];
  specialTitlesHeading: string;
  specialTitles: SpecialAwardTitle[];
  awardVisualLabel: string;
}
