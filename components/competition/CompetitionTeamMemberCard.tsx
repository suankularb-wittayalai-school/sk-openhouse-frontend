import Card from "@/components/common/Card";
import MaterialIcon from "@/components/common/MaterialIcon";
import Text from "@/components/common/Text";
import { StylableFC } from "@/utils/types/common";
import { TeamMember } from "@/utils/types/competition";
import { useTranslations } from "next-intl";
import Link from "next/link";

const CompetitionTeamMemberCard: StylableFC<{
  member: TeamMember;
  showCertificate: boolean;
}> = ({ showCertificate, member }) => {
  const t = useTranslations("competition");
  const tx = useTranslations("person.prefix");
  return (
    <Card
      className="w-full flex-row items-center justify-between gap-2 p-2!"
      key={member.id}
    >
      <div className="flex flex-row items-center gap-2">
        <MaterialIcon icon="face" className="text-primary" />
        <Text type="title">
          {member.info
            ? `${tx(member.info.prefix)} ${member.info.firstname} ${member.info.lastname}`
            : ""}
        </Text>
      </div>
      {showCertificate && (
        <Link href="">
          <Text type="title" className="underline">
            {t("field.certificate")}
          </Text>
        </Link>
      )}
    </Card>
  );
};

export default CompetitionTeamMemberCard;
