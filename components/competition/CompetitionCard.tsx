import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Chip from "@/components/common/Chip";
import Text from "@/components/common/Text";
import { Competition } from "@/utils/types/competition";
import { useTranslations } from "next-intl";
import { FC } from "react";

const CompetitionCard: FC<{
  type: "competitionDetails" | "registrationDetails";
  competition: Competition;
  onOpenDetail: () => void;
  registeredTeams?: number;
}> = ({ type, competition, onOpenDetail, registeredTeams }) => {
  const t = useTranslations("competition");
  return (
    <Card className="flex flex-col gap-3!">
      <div className="flex flex-col gap-2">
        <Text type="headline">{competition.name}</Text>
        {registeredTeams && (
          <Chip variant="outline" apperance="rounded">
            {t("value.registeredTeams", {
              registered: registeredTeams,
              max: competition.max_teams,
            })}
          </Chip>
        )}
        <Text type="title" className="text-tertiary">
          {competition.description}
        </Text>
      </div>
      <Button onClick={onOpenDetail} variant="primarySurface">
        {type == "competitionDetails" && t("action.viewCompetitionDetails")}
        {type == "registrationDetails" && t("action.viewRegistrationDetails")}
      </Button>
    </Card>
  );
};

export default CompetitionCard;
