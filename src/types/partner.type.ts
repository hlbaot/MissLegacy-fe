import type { PublicationStatus } from "@/src/types/person.type";

export interface SponsorshipBenefitItem {
  id: string;
  title: string;
  description: string;
  sourcePage: number;
}

export interface MediaPatronItem {
  id: string;
  name: string;
  subtitle: string;
  logo: string | null;
  logoAlt: string;
  sourcePage: number;
  publicationStatus: PublicationStatus;
}

export interface BroadcastChannelItem {
  id: string;
  name: string;
  group: "primary" | "parallel";
  sourcePage: number;
}

export interface QtmOrganizationInfo {
  name: string;
  membership: string;
  paragraphs: string[];
  sourcePage: number;
}

export interface PartnersSeedData {
  mediaPatronsHeading: string;
  mediaPatrons: MediaPatronItem[];
  sponsorshipBenefitsHeading: string;
  sponsorshipBenefitsIntro: string;
  sponsorshipBenefits: SponsorshipBenefitItem[];
  sponsorshipBenefitsStatus: PublicationStatus;
  qtmProfile: QtmOrganizationInfo;
}
