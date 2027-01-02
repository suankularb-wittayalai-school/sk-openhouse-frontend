import Text from "@/components/common/Text";
import CompetitionRegistrationForm from "@/components/competition/CompetitionRegistrationForm";
import getStaticTranslations from "@/utils/helpers/getStaticTranslations";
import { mockCompetitions, mockTeacher } from "@/utils/mocks/competition";
import { Competition } from "@/utils/types/competition";
import { ExternalTeacherPerson } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import { GetServerSideProps } from "next";
import { FC } from "react";

const CompetitionRegistrationPage: FC<{
  competition: Competition;
  teacher: ExternalTeacherPerson;
}> = ({ competition, teacher }) => {
  const t = useTranslations("competition");

  return (
    <div className="mt-5.5 flex flex-col gap-6 p-3 pt-0">
      <div className="flex flex-col gap-2">
        <Text type="headline" className="text-2xl">
          {t("registration.title")}
        </Text>
        <Text type="title">{competition.name}</Text>
      </div>

      <CompetitionRegistrationForm
        competition={competition}
        teacher={teacher}
      />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const messages = await getStaticTranslations(
    "common",
    "landing",
    "competition",
    "person",
  );

  const competition =
    mockCompetitions.find((item) => item.id === context.params?.id) ??
    mockCompetitions[0];

  return {
    props: {
      messages,
      competition,
      teacher: mockTeacher,
    },
  };
};

export default CompetitionRegistrationPage;
