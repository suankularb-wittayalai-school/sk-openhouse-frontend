import { FC } from "react";
import Card from "@/components/common/Card";
import Text from "@/components/common/Text";
import { SubmissionStatus } from "@/utils/types/competition";
import { useTranslations } from "next-intl";

const CompetitionStatusCard: FC<{ status: SubmissionStatus }> = ({
  status,
}) => {
  const t = useTranslations("competition");
  return (
    <Card className="flex w-full flex-row items-center justify-between p-2!">
      <Text type="title" className="text-tertiary opacity-50">
        {t("field.status")}
      </Text>
      <Text type="title">{t(`status.${status}`)}</Text>
    </Card>
  );
};

export default CompetitionStatusCard;
