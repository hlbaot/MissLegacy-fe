import type { PublicationStatus } from "@/src/types/person.type";

export interface SelectionCriterion {
  id: string;
  weightPercent: number;
  label: string;
  description: string;
}

export interface CompetitionSeedData {
  sourcePage: number;
  publicationStatus: PublicationStatus;
  criteriaHeading: string;
  criteria: SelectionCriterion[];
  eligibilityTarget: string;
  eligibilityAge: string;
  eligibilityRequirements: string;
  priorityHeading: string;
  priorityCriteria: string[];
  recruitmentMethod: string;
}
