import type { ContentProvenance } from "@/src/types/layout.type";

export type VotingStatus = "not_open" | "open" | "closed";

export interface VotingRuleMeta {
  id: string;
  label: string;
  value: string | null;
  fallbackText: string;
}

export interface VotingSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  status: VotingStatus;
  statusLabels: Record<VotingStatus, string>;
  freeVotingLabel: string;
  noPublicRankingNote: string;
  ctaLabel: string;
  ctaHref: string | null;
  isUiReady: boolean;
  metaItems: VotingRuleMeta[];
  provenance: ContentProvenance;
}

export interface VotingSystemConfig {
  roundTitle: string;
  status: VotingStatus;
  statusLabels: Record<VotingStatus, string>;
  isFreeVoting: boolean;
  showLeaderboard: boolean;
  showVoteCount: boolean;
  dailyVoteLimit: number | null;
  authMethod: string | null;
  votingWindowLabel: string | null;
  captchaPlaceholderLabel: string;
  previewDisclaimer: string;
}
