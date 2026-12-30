import Chip from "@/components/common/Chip";
import DropdownCard from "@/components/common/DropdownCard";
import Text from "@/components/common/Text";
import CompetitionCoordinatorSection from "@/components/competition/CompetitionCoordinatorSection";
import CompetitionTeamMembersSection from "@/components/competition/CompetitionTeamMembersSection";
import { StylableFC } from "@/utils/types/common";
import { TeamMember } from "@/utils/types/competition";
import { useTranslations } from "next-intl";

const CompetitionDashboardCard: StylableFC<{
  teamMembers: TeamMember[];
}> = ({ teamMembers }) => {
  const t = useTranslations("competition");
  return (
    <DropdownCard
      header={<Text type="headline">1. Mock Title [Placeholder]</Text>}
      body={
        <div className="flex flex-col gap-2">
          <div className="flex flex-col">
            <Text type="body">{t("section.school")}</Text>
            <Text type="title">Suankularb Wittayalai School [Placeholder]</Text>
          </div>
          <div className="flex w-full gap-2">
            <div className="flex flex-1 flex-col gap-1">
              <Text type="body">{t("section.status")}</Text>
              <Chip
                apperance="square"
                variant="surface"
                className="h-8! w-full items-center justify-center"
              >
                {t("value.waitingForConfirmation")}
              </Chip>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <Text type="body">{t("section.competitionResult")}</Text>
              <Chip
                apperance="square"
                variant="surface"
                className="h-8! w-full items-center justify-center"
              >
                {t("value.waitingForConfirmation")}
              </Chip>
            </div>
          </div>
          <CompetitionCoordinatorSection
            name={"Placeholder"}
            tel={"Placeholder"}
            email={"Placeholder"}
          />
          <CompetitionTeamMembersSection
            teamMembers={teamMembers}
            showCertificate={true}
          />
        </div>
      }
    />
  );
};

export default CompetitionDashboardCard;
