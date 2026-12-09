export type PublicationStatus =
  | "confirmed_public"
  | "proposal_pending_confirmation"
  | "internal_only";

export type PersonGroup =
  | "organizers"
  | "advisors"
  | "main_mentors"
  | "guest_mentors"
  | "judges"
  | "directors";

export interface PersonRecord {
  id: string;
  name: string;
  role: string;
  title: string;
  description?: string;
  image: string | null;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  sourcePage: number;
  displayOrder: number;
  publicationStatus: PublicationStatus;
}

export interface DirectorRecord extends PersonRecord {
  careerHighlights: string[];
  filmAndTvProjects: string[];
  gameAndRealityProjects: string[];
}

export interface PeopleGroupSeed {
  group: PersonGroup;
  heading: string;
  intro?: string;
  sourcePage: number;
  publicationStatus: PublicationStatus;
  members: PersonRecord[];
}
