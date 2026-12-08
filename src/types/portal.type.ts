import type { ContentProvenance } from "@/src/types/layout.type";

export type ApplicationStatus =
  | "draft"
  | "under_review"
  | "needs_supplement"
  | "approved";

export interface ApplicationPersonalInfo {
  fullName: string;
  dateOfBirth: string;
  hometown: string;
  heightCm: string;
}

export interface ApplicationContactInfo {
  phone: string;
  email: string;
  address: string;
}

export interface ApplicationEligibilityInfo {
  education: string;
  languages: string;
  culturalExperience: string;
}

export interface ApplicationMediaInfo {
  socialOrPortfolioUrl: string;
  mediaNote: string;
}

export interface ApplicationContestEntry {
  personalStory: string;
  ambassadorProject: string;
}

export interface ApplicationTermsInfo {
  confirmedAccuracy: boolean;
  agreedToRules: boolean;
}

/**
 * Private/full contestant application record (never exposed directly on public pages).
 */
export interface Application {
  applicationCode: string;
  status: ApplicationStatus;
  personal: ApplicationPersonalInfo;
  contact: ApplicationContactInfo;
  eligibility: ApplicationEligibilityInfo;
  media: ApplicationMediaInfo;
  entry: ApplicationContestEntry;
  terms: ApplicationTermsInfo;
  updatedAtLabel: string;
  provenance: ContentProvenance;
}

/**
 * Public-safe contestant projection excluding private contact/application fields.
 */
export interface PublicContestant {
  id: string;
  sbd: string;
  fullName: string;
  bio: string;
  imageUrl: string | null;
}

export interface RegistrationStepMeta {
  step: number;
  id: string;
  title: string;
  subtitle: string;
}

export interface PortalStatusMeta {
  status: ApplicationStatus;
  label: string;
  description: string;
}

export interface PortalNotificationItem {
  id: string;
  title: string;
  message: string;
  statusLabel: string;
}

export interface PortalMediaSlot {
  id: string;
  label: string;
  requirement: string;
  stateLabel: string;
}

export interface PortalSeedData {
  registrationSteps: RegistrationStepMeta[];
  statusMeta: Record<ApplicationStatus, PortalStatusMeta>;
  previewApplication: Application;
  mediaSlots: PortalMediaSlot[];
  notifications: PortalNotificationItem[];
}
