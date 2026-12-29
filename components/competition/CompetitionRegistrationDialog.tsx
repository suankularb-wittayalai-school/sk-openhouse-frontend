import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import CardContainer from "@/components/common/CardContainer";
import Dialog from "@/components/common/Dialog";
import MaterialIcon from "@/components/common/MaterialIcon";
import Text from "@/components/common/Text";
import CompetitionCoordinatorSection from "@/components/competition/CompetitionCoordinatorSection";
import CompetitionRemarksSection from "@/components/competition/CompetitionRemarksSection";
import CompetitionStatusCard from "@/components/competition/CompetitionStatusCard";
import { StylableFC } from "@/utils/types/common";
import {
  Competition,
  SubmissionStatus,
  TeamAward,
  TeamMember,
} from "@/utils/types/competition";
import { ExternalTeacherPerson } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import Link from "next/link";

const CompetitionRegistrationDialog: StylableFC<{
  competition: Competition;
  teamMembers: TeamMember[];
  status: SubmissionStatus;
  award: TeamAward;
  teacher?: ExternalTeacherPerson;
  onClose: () => void;
}> = ({ competition, teamMembers, status, award, teacher, onClose }) => {
  const t = useTranslations("competition");
  const tx = useTranslations("person.prefix");
  const coordinatorName = teacher
    ? `${tx(teacher.prefix)} ${teacher.firstname} ${teacher.lastname}`
    : "";
  // Rough aproximation for the event end time; have to confirm again
  const CERTIFICATE_RELEASE_TIME = new Date("2027-01-24T18:00:00");
  return (
    <Dialog onClickOutside={onClose}>
      <div
        className="inline-flex flex-col items-start justify-start self-stretch"
      >
        <Text type="body">{t("title.registrationDialog")}</Text>
        <Text type="headline">{competition.name}</Text>
      </div>
      <div
        className="inline-flex flex-col items-start justify-start gap-2
          self-stretch"
      >
        <CompetitionStatusCard status={status} />
        {status === SubmissionStatus.approved && (
          <Button variant="primarySurface">{t("action.printTicket")}</Button>
        )}
        <div className="flex w-full flex-col gap-1">
          <Text type="body">{t("section.participants")}</Text>
          <CardContainer>
            {teamMembers.map((member) => (
              <Card
                className="w-full flex-row items-center justify-between gap-2 p-2!"
                key={member.id}
              >
                <div className="flex flex-row items-center gap-2">
                  <MaterialIcon icon="face" className="text-primary" />
                  <Text type="title">
                  {`${tx(member.person.prefix)} ${member.person.firstname} ${member.person.lastname}`}
                  </Text>
                </div>
                {new Date() > CERTIFICATE_RELEASE_TIME && (
                  <Link href="">
                    <Text type="title" className="underline">
                      {t("title.certificate")}
                    </Text>
                  </Link>
                )}
              </Card>
            ))}
          </CardContainer>
        </div>
        <CompetitionCoordinatorSection
          name={coordinatorName}
          tel={teacher?.tel ?? ""}
          email={teacher?.email ?? ""}
        />
        <CompetitionRemarksSection />
      </div>
      <Button onClick={onClose} variant="primary">
        {t("action.close")}
      </Button>
    </Dialog>
  );
};

export default CompetitionRegistrationDialog;
