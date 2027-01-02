import CardContainer from "@/components/common/CardContainer";
import Text from "@/components/common/Text";
import CompetitionTeamMemberCard from "@/components/competition/CompetitionTeamMemberCard";
import { StylableFC } from "@/utils/types/common";
import { TeamMember } from "@/utils/types/competition";
import { useTranslations } from "next-intl";

const CompetitionTeamMembersSection: StylableFC<{
  teamMembers: TeamMember[];
  showCertificate: boolean;
}> = ({ teamMembers, showCertificate }) => {
  const t = useTranslations("competition");
  return (
    <div className="flex w-full flex-col gap-1">
      <Text type="body">{t("section.participants")}</Text>
      <CardContainer>
        {teamMembers.map((member) => (
          <CompetitionTeamMemberCard
            key={member.id}
            member={member}
            showCertificate={showCertificate}
          />
        ))}
      </CardContainer>
    </div>
  );
};

export default CompetitionTeamMembersSection;
