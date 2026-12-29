import { FC } from "react";
import Text from "@/components/common/Text";
import { useTranslations } from "next-intl";

const CompetitionRemarksSection: FC<{}> = () => {
  const t = useTranslations("competition");
  return (
    <div
      className="inline-flex flex-col items-start justify-start gap-1
        self-stretch"
    >
      <Text type="body">{t("section.remarks")}</Text>
      <Text type="title">TBC</Text>
    </div>
  );
};

export default CompetitionRemarksSection;
