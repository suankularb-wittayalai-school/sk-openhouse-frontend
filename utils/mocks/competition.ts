import {
  Competition,
  SubmissionStatus,
  TeamAward,
  TeamMember,
  teams,
} from "@/utils/types/competition";
import {
  ExternalTeacherPerson,
  Gender,
  Prefix,
} from "@/utils/types/person";

export const mockTeacher: ExternalTeacherPerson = {
  id: "1",
  firstname: "อติพล",
  lastname: "สุกฤษฎานนท์",
  created_at: "",
  prefix: Prefix.Mr,
  birthdate: "1992-05-12",
  gender: Gender.Male,
  tel: "0812345678",
  email: "atiphol@bcc.ac.th",
  school: "กรุงเทพคริสเตียนวิทยาลัย (แผนกประถม)",
};

export const mockCompetitions: Competition[] = [
  {
    id: "1",
    name: "การแข่งขันจัดสวนถาด (แบบแห้ง)",
    description: `เสกโลกใบจิ๋ว... ในจินตนาการของคุณ!  ขอเชิญร่วมประชัน ไอเดียใน "การแข่งขันจัดสวนถาด" เปลี่ยนมุมเล็กๆ ให้มีชีวิต`,
    location: "ใต้อาคาร 123 ปีฯ",
    grade_start: 4,
    grade_end: 6,
    max_per_institution: 2,
    max_teams: 20,
    team_size: 2,
    created_at: "2026-12-29T08:30:00.000Z",
    team_count: 5,
    is_available: true,
    approved_or_reserved_count: 5,
    registration_count: 8,
    staffs: [
      {
        competition_id: "1",
        role: "coordinator",
        staff_id: "1",
        created_at: "2026-12-29T08:30:00.000Z",
        contact: {
          email: "atiphol@sk.ac.th",
          tel: "0812345678",
        },
      },
    ],
  },
  {
    id: "2",
    name: "การแข่งขันจัดสวนถาด (แบบแห้ง)",
    description: `เสกโลกใบจิ๋ว... ในจินตนาการของคุณ!  ขอเชิญร่วมประชัน ไอเดียใน "การแข่งขันจัดสวนถาด" เปลี่ยนมุมเล็กๆ ให้มีชีวิต`,
    location: "ใต้อาคาร 123 ปีฯ",
    grade_start: 4,
    grade_end: 9,
    max_per_institution: 2,
    max_teams: 20,
    team_size: 2,
    created_at: "2026-12-29T08:30:00.000Z",
    team_count: 5,
    is_available: true,
    approved_or_reserved_count: 5,
    registration_count: 8,
  },
];

const mockTeamMembers: TeamMember[] = [
  {
    id: "team_member_001",
    grade_level: 6,
    person_id: "person_001",
    created_at: "2026-12-29T08:30:00.000Z",
    info: {
      prefix: Prefix.Master,
      firstname: "Poom",
      lastname: "Srisai",
      birthdate: "2014-05-12",
      gender: Gender.Male,
    },
  },
  {
    id: "team_member_002",
    grade_level: 6,
    person_id: "person_002",
    created_at: "2026-12-29T08:31:00.000Z",
    info: {
      prefix: Prefix.Miss,
      firstname: "Nicha",
      lastname: "Wongsawan",
      birthdate: "2011-11-03",
      gender: Gender.Female,
    },
  },
];

export const mockTeam: teams = {
  id: "team_9f8e7d6c-5b4a-4321-8765-fedcba098765",
  created_at: "2026-12-29T08:30:00.000Z",
  updated_at: "2026-12-29T08:30:00.000Z",
  name: "ทีมจัดสวนถาด",
  status: SubmissionStatus.pending,
  award: TeamAward.participation,
  competition_id: "1",
  external_participant_id: "1",
  reserve: false,
  member_count: 2,
  members: mockTeamMembers,
  external_teacher: mockTeacher,
};
