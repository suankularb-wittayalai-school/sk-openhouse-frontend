import Card from "@/components/common/Card";
import Chip from "@/components/common/Chip";
import DatePicker from "@/components/common/DatePicker";
import Select from "@/components/common/Select";
import TextField from "@/components/common/TextField";
import { CompetitionRegistration } from "@/utils/types/competition";
import { Prefix } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import type { FC } from "react";
import { type FieldPath, useFormContext, useWatch } from "react-hook-form";

const CompetitionStudentForm: FC<{
  count: number;
  gradeLevels: string[];
}> = ({ count, gradeLevels }) => {
  const t = useTranslations("competition.registration.field");
  const tx = useTranslations("person");

  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<CompetitionRegistration>();
  const fp = (
    s: FieldPath<CompetitionRegistration["students"]["0"]>,
  ): FieldPath<CompetitionRegistration> =>
    (`students.${count - 1}.` + s) as FieldPath<CompetitionRegistration>;
  const gradeLevel = useWatch({ control, name: fp("grade_level") });
  const studentErrors = errors.students?.[count - 1];

  return (
    <Card className="flex-col">
      <Chip variant="surface" apperance="rounded" className="w-fit">
        {t("student", { index: count })}
      </Chip>
      <div className="flex gap-1.5">
        <Select
          label={t("prefix")}
          {...register(fp("prefix"), { required: true })}
          className="max-w-20"
          error={!!studentErrors?.prefix}
        >
          <option value={Prefix.Master}>{tx("prefix.master")}</option>
          <option value={Prefix.Miss}>{tx("prefix.miss")}</option>
        </Select>
        <TextField
          label={t("firstname")}
          {...register(fp("firstname"), {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!studentErrors?.firstname}
        />
        <TextField
          label={t("lastname")}
          {...register(fp("lastname"), {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!studentErrors?.lastname}
        />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <Select
          label={t("gradeLevel")}
          {...register(fp("grade_level"), { required: true })}
          selectClassName={!gradeLevel ? "text-tertiary/50" : undefined}
          error={!!studentErrors?.grade_level}
        >
          <option value="" disabled>
            {t("selectGradeLevel")}
          </option>
          {gradeLevels.map((grade) => (
            <option value={grade} key={grade}>
              {grade}
            </option>
          ))}
        </Select>
        <DatePicker
          label={t("birthdate")}
          {...register(fp("birthdate"), { required: true })}
          error={!!studentErrors?.birthdate}
        />
      </div>
    </Card>
  );
};

export default CompetitionStudentForm;
