import Card from "@/components/common/Card";
import MaterialIcon from "@/components/common/MaterialIcon";
import Text from "@/components/common/Text";
import constructName from "@/utils/helpers/constructName";
import { StylableFC } from "@/utils/types/common";
import { TeamMember } from "@/utils/types/competition";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { pick } from "radash";

const CompetitionTeamMemberCard: StylableFC<{
  member: TeamMember;
  showCertificate: boolean;
}> = ({ showCertificate, member }) => {
  const t = useTranslations("competition");
  return (
    <Card
      className="w-full flex-row items-center justify-between gap-2 p-2!"
      key={member.id}
    >
      <div className="flex flex-row items-center gap-2">
        <MaterialIcon icon="face" className="text-primary" />
        <Text type="title">
          {constructName(
            pick(member.person, ["prefix", "firstname", "lastname"]),
          )}
        </Text>
      </div>
      {showCertificate && (
        <Link href="">
          <Text type="title" className="underline">
            {t("title.certificate")}
          </Text>
        </Link>
      )}
    </Card>
  );
};

export default CompetitionTeamMemberCard;
