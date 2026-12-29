import { FC } from "react";
import Card from "@/components/common/Card";
import Chip from "@/components/common/Chip";
import Link from "next/link";
import Text from "@/components/common/Text";
import MaterialIcon from "@/components/common/MaterialIcon";
import { useTranslations } from "next-intl";

const CompetitionCoordinatorSection: FC<{
  name: string;
  tel: string;
  email: string;
}> = ({ name, tel, email }) => {
  const t = useTranslations("competition");
  return (
    <div
      className="inline-flex flex-col items-start justify-start gap-1
        self-stretch"
    >
      <Text type="body">{t("section.coordinator")}</Text>
      <Card className="w-full flex-col px-2">
        <div className="flex gap-1">
          <MaterialIcon icon="face" size={24} className="text-primary" />
          <Text type="title">{name}</Text>
        </div>
        <div className="inline-flex justify-between self-stretch">
          <div className="flex items-center gap-1">
            <Chip variant="outline" apperance="rounded">
              {t("contact.tel")}
            </Chip>
            <Text type="title" className="text-tertiary">
              {tel}
            </Text>
          </div>
          <Link href={`tel:${tel}`}>
            <Text type="title" className="underline">
              {t("action.call")}
            </Text>
          </Link>
        </div>
        <div className="inline-flex justify-between self-stretch">
          <div className="flex items-center gap-1">
            <Chip variant="outline" apperance="rounded">
              {t("contact.email")}
            </Chip>
            <Text type="title" className="text-tertiary">
              {email}
            </Text>
          </div>
          <Link href={`mailto:${email}`}>
            <Text type="title" className="underline">
              {t("action.message")}
            </Text>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default CompetitionCoordinatorSection;
