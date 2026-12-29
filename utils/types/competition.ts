import { Person } from "@/utils/types/person";

export type Competition = {
  id?: string;
  created_at?: string;
  name: string;
  description: string;
  location: string;
  grade_level: string;
  max_per_institution: number;
  max_teams: number;
  team_size: number;
};

export const MockCompetition: Competition = {
  name: "Mock Competition",
  description: "This is a mock competition",
  location: "Mock Location",
  grade_level: "Mock Grade",
  max_per_institution: 5,
  max_teams: 10,
  team_size: 3,
};

export enum SubmissionStatus {
  approved = "Approved",
  rejected = "Rejected",
  pending = "Pending",
}

export enum TeamAward {
  first = "First",
  second = "Second",
  third = "Third",
  participation = "Participation",
}

export type teams = {
  id?: string;
  created_at?: string;
  name: string;
  status: SubmissionStatus | SubmissionStatus.pending;
  award: TeamAward | TeamAward.participation;
  competition_id: string;
  external_participant_id: string;
  reserved: boolean;
  team_members?: TeamMember[];
};

// The person type does not have all the field needed yet. Waiting to talk to
// backend. Might have to add ExternalChildPerson type.
export type TeamMember = {
  id?: string;
  created_at?: string;
  team_id: string;
  person_id: string;
  person: Person;
};
