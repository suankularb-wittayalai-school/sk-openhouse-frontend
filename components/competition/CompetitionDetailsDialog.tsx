import Button from "@/components/common/Button";
import CardContainer from "@/components/common/CardContainer";
import Dialog from "@/components/common/Dialog";
import Text from "@/components/common/Text";
import CompetitionCoordinatorSection from "@/components/competition/CompetitionCoordinatorSection";
import CompetitionRemarksSection from "@/components/competition/CompetitionRemarksSection";
import CompetitionRuleCard from "@/components/competition/CompetitionRuleCard";
import { StylableFC } from "@/utils/types/common";
import { Competition } from "@/utils/types/competition";
import { useTranslations } from "next-intl";

const CompetitionDetailsDialog: StylableFC<{
  competition: Competition;
  registeredTeams: number;
  registeredTeamsfromInstitution: number;
  onRegister: () => void;
  onClose: () => void;
}> = ({
  competition,
  registeredTeams,
  registeredTeamsfromInstitution,
  onRegister,
  onClose,
}) => {
  const t = useTranslations("competition");
  return (
    <Dialog onClickOutside={onClose}>
      <div
        className="inline-flex flex-col items-start justify-start self-stretch"
      >
        <Text type="body">{t("title.detailsDialog")}</Text>
        <Text type="headline">{competition.name}</Text>
      </div>
      <div
        className="inline-flex flex-col items-start justify-start gap-2
          self-stretch"
      >
        <div
          className="inline-flex flex-col items-start justify-start gap-1
            self-stretch"
        >
          <Text type="body">{t("section.description")}</Text>
          <Text type="title" className="text-tertiary">
            {competition.description}
          </Text>
        </div>
        <div
          className="inline-flex flex-col items-start justify-start gap-1
            self-stretch"
        >
          <Text type="body">{t("section.rules")}</Text>
          <CardContainer className="w-full flex-col">
            <CompetitionRuleCard
              name={t("field.teamSize")}
              value={t("value.teamSize", { size: competition.team_size })}
            />
            <CompetitionRuleCard
              name={t("field.grades")}
              value={competition.grade_level}
            />
            <CompetitionRuleCard
              name={t("field.registrationsPerSchool")}
              value={t("value.maxTeam", {
                max: competition.max_per_institution,
                registered: registeredTeamsfromInstitution,
              })}
            />
            <CompetitionRuleCard
              name={t("field.totalRegistrations")}
              value={t("value.maxTeam", {
                max: competition.max_teams,
                registered: registeredTeams,
              })}
            />
            <CompetitionRuleCard
              name={t("field.registrationDeadline")}
              value={"15 มกราคม พ.ศ.2570"}
            />
            <CompetitionRuleCard
              name={t("field.location")}
              value={competition.location}
            />
          </CardContainer>
        </div>
        <CompetitionCoordinatorSection
          name={"Placeholder"}
          tel={"Placeholder"}
          email={"Placeholder"}
        />
        <CompetitionRemarksSection />
      </div>
      <div className="inline-flex justify-center gap-2 self-stretch">
        <Button
          onClick={onRegister}
          variant="outline"
          className="flex-1"
          disabled={
            registeredTeams == competition.max_teams + 3 ||
            registeredTeamsfromInstitution == competition.max_per_institution
          }
        >
          {t("action.register")}
        </Button>
        <Button onClick={onClose} variant="primary" className="flex-1">
          {t("action.close")}
        </Button>
      </div>
    </Dialog>
  );
};

export default CompetitionDetailsDialog;
