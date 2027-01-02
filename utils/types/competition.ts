import { ExternalTeacherPerson, Person, Prefix } from "@/utils/types/person";

export type Competition = {
  id?: string;
  created_at?: string;
  name: string;
  description: string;
  location: string;
  start_grade_level: number;
  end_grade_level: number;
  max_per_institution: number;
  max_teams: number;
  team_size: number;
};

export type CompetitionTeacherRegistration = Pick<
  ExternalTeacherPerson,
  "prefix" | "firstname" | "lastname" | "gender" | "birthdate" | "tel" | "email"
>;

export type CompetitionStudentRegistration = {
  prefix: Prefix;
  firstname: string;
  lastname: string;
  grade_level: string;
  birthdate: string;
};

export type CompetitionRegistration = Pick<teams, "name"> & {
  teacher: CompetitionTeacherRegistration;
  students: CompetitionStudentRegistration[];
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
  external_teacher?: ExternalTeacherPerson;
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


