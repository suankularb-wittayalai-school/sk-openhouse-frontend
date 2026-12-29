import SchoolMap from "@/components/me/SchoolMap";
import getStaticTranslations from "@/utils/helpers/getStaticTranslations";
import { GetServerSideProps } from "next";
import Text from "@/components/common/Text";
import Button from "@/components/common/Button";
import { useTranslations } from "next-intl";
import { FC, useState } from "react";
import CompetitionCard from "@/components/competition/CompetitionCard";
import CompetitionRegistrationDialog from "@/components/competition/CompetitionRegistrationDialog";
import {
  Competition,
  SubmissionStatus,
  TeamAward,
  TeamMember,
} from "@/utils/types/competition";
import { ExternalTeacherPerson } from "@/utils/types/person";
import {
  mockCompetitions,
  mockTeacher,
  mockTeamMembers,
} from "@/utils/mocks/competition";
import Link from "next/link";

const CompetitionPage: FC<{
  teacher: ExternalTeacherPerson;
  CompetitionItems: Competition[] | null;
  teamMembers: TeamMember[];
}> = ({ teacher, CompetitionItems, teamMembers }) => {
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);
  const t = useTranslations("competition");
  const tx = useTranslations("common");

  return (
    <div className="mt-5.5 flex flex-col gap-6 p-3 pt-0">
      {/* Title */}
      <div className="flex flex-col gap-2">
        <Text type="headline" className="text-2xl">
          {t("greeting", { name: teacher.firstname })}
        </Text>

        <Text type="title" className="text-tertiary">
          {t("label.schoolRegistration")}{" "}
          <span className="font-bold">{teacher.school}</span>
          <span>{t("label.editInformation")}</span>
        </Text>
      </div>

      {/* Competition List */}
      <div className="flex flex-col gap-2">
        <Text type="body">{t("section.registeredCompetitions")}</Text>
        <Link href="/competition/register">
          <Button icon="add" className="w-full" variant="primary">
            {t("action.addCompetition")}
          </Button>
        </Link>
        {CompetitionItems ? (
          CompetitionItems.map((CompetitionItem) => (
            <CompetitionCard
              key={CompetitionItem.id}
              type="registrationDetails"
              competition={CompetitionItem}
              onOpenDetail={() => setSelectedCompetition(CompetitionItem)}
            />
          ))
        ) : (
          <div
            data-theme="orange"
            className="border-primary-border text-primary flex flex-col gap-0.5
              rounded-lg! border bg-white p-2"
          >
            <p className="text-sm">{tx("error.generic")}</p>
            <p className="text-xs opacity-50">
              {tx("error.unreachable")}
            </p>
          </div>
        )}
      </div>

      {/* School Map  */}
      <SchoolMap />

      {selectedCompetition && (
        <CompetitionRegistrationDialog
          competition={selectedCompetition}

          //PlaceHolder
          teamMembers={teamMembers}
          status={SubmissionStatus.pending}
          award={TeamAward.participation}
          onClose={() => setSelectedCompetition(null)}
        />
      )}
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  const messages = await getStaticTranslations(
    "common",
    "landing",
    "person",
    "competition",
  );

  return {
    props: {
      messages,
      teacher: mockTeacher,
      CompetitionItems: mockCompetitions,
      teamMembers: mockTeamMembers,
    },
  };
};

export default CompetitionPage;
