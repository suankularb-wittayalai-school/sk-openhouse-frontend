import {
  ExternalTeacherPerson,
  NewTeamMember,
  Prefix,
  TeamMemberInfo,
} from "@/utils/types/person";

export type CompetitionRole = "staff" | "coordinator";

export type StaffContact = {
  email: string;
  tel?: string;
};

export type CompetitionStaff = {
  competition_id: string;
  role: CompetitionRole;
  staff_id: string;
  created_at: string;
  contact?: StaffContact;
};

export type Competition = {
  id: string;
  name: string;
  description?: string;
  max_per_institution: number;
  max_teams: number;
  team_size: number;
  location?: string;
  grade_start: number;
  grade_end?: number;
  created_at: string;
  staffs?: CompetitionStaff[];
  team_count: number;
  is_available: boolean;
  approved_or_reserved_count: number;
  registration_count: number;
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

export type CompetitionRegistration = {
  name: string | null;
  teacher: CompetitionTeacherRegistration;
  students: CompetitionStudentRegistration[];
};

export enum SubmissionStatus {
  approved = "approved",
  rejected = "rejected",
  pending = "pending",
}

export enum TeamAward {
  first = "first",
  second = "second",
  third = "third",
  participation = "participation",
}

export type teams = {
  id: string;
  name?: string;
  status: SubmissionStatus;
  award: TeamAward | null;
  competition_id: string;
  external_participant_id: string;
  reviewed_by?: string;
  reserve: boolean;
  created_at: string;
  updated_at: string;
  member_count: number;
  members?: TeamMember[];
  external_teacher?: ExternalTeacherPerson;
};

export type TeamMember = {
  id: string;
  grade_level: number;
  person_id: string;
  created_at: string;
  info?: TeamMemberInfo;
};

export type TeamCreateRequest = {
  name?: string;
  competition_id: string;
  members: NewTeamMember[];
};


