import Button from "@/components/common/Button";
import Text from "@/components/common/Text";
import TextField from "@/components/common/TextField";
import CompetitionStudentForm from "@/components/competition/subcomponents/CompetitionStudentForm";
import CompetitionTeacherForm from "@/components/competition/subcomponents/CompetitionTeacherForm";
import { Competition, CompetitionRegistration } from "@/utils/types/competition";
import { ExternalTeacherPerson, Prefix } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";
import { type FC } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";

const CompetitionRegistrationForm: FC<{
  competition: Competition;
  teacher: ExternalTeacherPerson;
}> = ({ competition, teacher }) => {
  const t = useTranslations("competition.registration");
  const router = useRouter();
  const isSolo = competition.team_size === 1;

  const formMethods = useForm<CompetitionRegistration>({
    defaultValues: {
      name: isSolo ? null : "",
      teacher: {
        prefix: teacher.prefix,
        firstname: teacher.firstname,
        lastname: teacher.lastname,
        gender: teacher.gender,
        birthdate: teacher.birthdate,
        tel: teacher.tel,
        email: teacher.email,
      },
      students: Array.from({ length: competition.team_size }, () => ({
        prefix: Prefix.Master,
        firstname: "",
        lastname: "",
        grade_level: "",
        birthdate: "",
      })),
    },
  });

  const gradeEnd = competition.grade_end ?? competition.grade_start;
  const gradeLevels = Array.from(
    { length: gradeEnd - competition.grade_start + 1 },
    (_, i) => {
      const level = competition.grade_start + i;
      return level <= 6 ? `ป.${level}` : `ม.${level - 6}`;
    },
  );

  const { fields: studentFields } = useFieldArray({
    control: formMethods.control,
    name: "students",
  });

  const { errors } = formMethods.formState;

  //TODO: Wait for api
  const onSubmit = (data: CompetitionRegistration) => {
    const payload = { ...data, name: isSolo ? null : data.name };
    console.log("Competition registration:", payload);
    router.push("/competition/register/success");
  };

  return (
    <FormProvider {...formMethods}>
      <form className="flex flex-col gap-3" onSubmit={formMethods.handleSubmit(onSubmit)}>
        {!isSolo && (
          <TextField
            label={t("field.teamName")}
            {...formMethods.register("name", { required: true })}
            error={!!errors.name}
          />
        )}

        <div className="flex flex-col gap-1">
          <Text type="body">{t("section.teacher")}</Text>
          <CompetitionTeacherForm />
        </div>

        <div className="flex flex-col gap-1">
          <Text type="body">{t("section.students")}</Text>
          <div className="flex flex-col gap-1.5">
            {studentFields.map((field, idx) => (
              <CompetitionStudentForm
                count={idx + 1}
                gradeLevels={gradeLevels}
                key={field.id}
              />
            ))}
          </div>
        </div>

        <Button variant="primary">{t("action.continue")}</Button>
      </form>
    </FormProvider>
  );
};

export default CompetitionRegistrationForm;
