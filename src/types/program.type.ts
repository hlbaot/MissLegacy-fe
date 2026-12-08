import type { PublicationStatus } from "@/src/types/person.type";

export interface ProgramGeneralInfo {
  programName: string;
  duration: string;
  location: string;
  organizer: string;
  recruitmentMethod: string;
  sourcePage: number;
}

export interface PostProgramValueItem {
  id: string;
  title: string;
  description: string;
  sourcePage: number;
}

export interface AboutSeedData {
  contextHeading: string;
  contextParagraphs: string[];
  contextSourcePage: number;
  positioningQuote: string;
  generalInfo: ProgramGeneralInfo;
  beyondHeading: string;
  beyondIntro: string;
  beyondItems: PostProgramValueItem[];
  beyondSourcePage: number;
}

export interface LegacyWomenAwardsData {
  title: string;
  englishName: string;
  slogan: string;
  intro: string;
  targetGroups: string[];
  ceremonyNote: string;
  sourcePage: number;
}

export interface JourneyTrainingStep {
  step: number;
  description: string;
  sourcePage: number;
}

export interface AcademyModuleItem {
  step: number;
  title: string;
  description: string;
  sourcePage: number;
}

export interface EcosystemDetailData {
  legacyWomenAwards: LegacyWomenAwardsData;
  trainingIntro: string[];
  trainingSteps: JourneyTrainingStep[];
  academyHeading: string;
  academyTitle: string;
  academyIntro: string;
  academyModules: AcademyModuleItem[];
}

export interface MediaPlanPillar {
  order: number;
  title: string;
  description: string;
}

export interface MediaPlanPhase {
  order: number;
  phaseLabel: string;
  bullets: string[];
}

export interface MediaPlanData {
  frameworkHeading: string;
  frameworkIntro: string;
  frameworkPillars: MediaPlanPillar[];
  frameworkSourcePage: number;
  phasesHeading: string;
  phasesIntro: string;
  phases: MediaPlanPhase[];
  phasesSourcePage: number;
  publicationStatus: PublicationStatus;
}

export interface ContactSeedData {
  organization: string;
  address: string;
  hotlineDisplay: string;
  hotlineHref: string;
  email: string;
  emailHref: string;
  sourcePage: number;
}
