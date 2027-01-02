import Button from "@/components/common/Button";
import Text from "@/components/common/Text";
import getStaticTranslations from "@/utils/helpers/getStaticTranslations";
import { useTranslations } from "next-intl";
import { GetStaticProps } from "next";
import Link from "next/link";

const CompetitionRegistrationSuccessPage = () => {
  const t = useTranslations("competition.registration");

  return (
    <div
      className="flex min-h-[calc(100dvh-12rem)] flex-col gap-4 p-3 pt-16"
    >
      <div className="flex flex-col gap-2">
        <Text type="headline" className="text-2xl">
          {t("success.title")}
        </Text>
        <Text type="title" className="text-tertiary">
          {t("success.descriptionPrefix")}
          <Link href="/competition" className="underline">
            {t("success.descriptionLink")}
          </Link>
          {t("success.descriptionSuffix")}
        </Text>
      </div>

      <div className="grow" />

      <Link href="/competition">
        <Button variant="primary" className="w-full">
          {t("action.continue")}
        </Button>
      </Link>
    </div>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const messages = await getStaticTranslations("common", "landing", "competition");

  return {
    props: { messages },
  };
};

export default CompetitionRegistrationSuccessPage;
