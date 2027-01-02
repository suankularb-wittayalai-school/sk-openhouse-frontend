import getStaticTranslations from "@/utils/helpers/getStaticTranslations";
import { GetServerSideProps } from "next";
import Text from "@/components/common/Text";
import Button from "@/components/common/Button";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { FC, useState } from "react";
import CompetitionCard from "@/components/competition/CompetitionCard";
import CompetitionDetailsDialog from "@/components/competition/CompetitionDetailsDialog";
import { Competition } from "@/utils/types/competition";
import { mockCompetitions } from "@/utils/mocks/competition";
import Link from "next/link";

const CompetitionRegistrationPage: FC<{
  CompetitionItems: Competition[] | null;
}> = ({ CompetitionItems }) => {
  const [selectedCompetition, setSelectedCompetition] =
    useState<Competition | null>(null);
  const t = useTranslations("competition");
  const tx = useTranslations("common");
  const router = useRouter();

  return (
    <div className="mt-5.5 flex flex-col gap-6 p-3 pt-0">
      {/* Title */}
      <div className="flex flex-col gap-2">
        <Text type="headline" className="text-2xl">
          {t("title.register")}
        </Text>
      </div>

      {/* Competition List */}
      <div className="flex flex-col gap-2">
        {CompetitionItems ? (
          CompetitionItems.map((CompetitionItem) => (
            <CompetitionCard
              key={CompetitionItem.id}
              type="competitionDetails"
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

      <Link href="/competition">
        <Button className="w-full" variant="primary">
          {t("action.back")}
        </Button>
      </Link>

      {selectedCompetition && (
        <CompetitionDetailsDialog
          competition={selectedCompetition}

          //PlaceHolder
          registeredTeams={0}
          registeredTeamsfromInstitution={0}

          onRegister={() =>
            router.push(`/competition/register/${selectedCompetition.id}`)
          }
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
    "competition",
  );

  return {
    props: {
      messages,
      CompetitionItems: mockCompetitions,
    },
  };
};

export default CompetitionRegistrationPage;
