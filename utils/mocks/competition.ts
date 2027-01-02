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
  SchoolGrade,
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
    start_grade_level: 4,
    end_grade_level: 6,
    max_per_institution: 2,
    max_teams: 20,
    team_size: 2,
  },
  {
    id: "2",
    name: "การแข่งขันจัดสวนถาด (แบบแห้ง)",
    description: `เสกโลกใบจิ๋ว... ในจินตนาการของคุณ!  ขอเชิญร่วมประชัน ไอเดียใน "การแข่งขันจัดสวนถาด" เปลี่ยนมุมเล็กๆ ให้มีชีวิต`,
    location: "ใต้อาคาร 123 ปีฯ",
    start_grade_level: 4,
    end_grade_level: 9,
    max_per_institution: 2,
    max_teams: 20,
    team_size: 2,
    },
  ];

const mockTeamMembersRaw: TeamMember[] = [
  {
    team_id: "team_9f8e7d6c-5b4a-4321-8765-fedcba098765",
    person_id: "person_001",
    person: {
      id: "person_001",
      created_at: "2026-12-29T08:30:00.000Z",
      prefix: Prefix.Master,
      firstname: "Poom",
      lastname: "Srisai",
      birthdate: "2014-05-12",
      gender: Gender.Male,
      tel: "0812345678",
      relationship_to_child: undefined,
      child: {
        nickname: "Poom",
        school: "Suankularb Wittayalai School",
        expected_graduation_year: 2032,
        next_grade: SchoolGrade.M1,
      },
    },
  },
  {
    team_id: "team_9f8e7d6c-5b4a-4321-8765-fedcba098765",
    person_id: "person_002",
    person: {
      id: "person_002",
      created_at: "2026-12-29T08:31:00.000Z",
      prefix: Prefix.Miss,
      firstname: "Nicha",
      lastname: "Wongsawan",
      birthdate: "2011-11-03",
      gender: Gender.Female,
      relationship_to_child: undefined,
      child: {
        nickname: "Nicha",
        school: "Triam Udom Suksa School",
        expected_graduation_year: 2029,
        next_grade: SchoolGrade.M4,
      },
    },
  },
];

const mockTeamMembers: TeamMember[] = JSON.parse(
  JSON.stringify(mockTeamMembersRaw),
);

export const mockTeam: teams = {
  id: "team_9f8e7d6c-5b4a-4321-8765-fedcba098765",
  created_at: "2026-12-29T08:30:00.000Z",
  name: "ทีมจัดสวนถาด",
  status: SubmissionStatus.pending,
  award: TeamAward.participation,
  competition_id: "1",
  external_participant_id: "1",
  external_teacher: mockTeacher,
  reserved: false,
  team_members: mockTeamMembers,
};
