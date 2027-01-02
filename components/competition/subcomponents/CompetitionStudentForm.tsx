import Card from "@/components/common/Card";
import Chip from "@/components/common/Chip";
import DatePicker from "@/components/common/DatePicker";
import Select from "@/components/common/Select";
import TextField from "@/components/common/TextField";
import { CompetitionRegistration } from "@/utils/types/competition";
import { Prefix } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import type { FC } from "react";
import { type FieldPath, useFormContext } from "react-hook-form";

export const GRADE_LEVELS = [
  "ป.1",
  "ป.2",
  "ป.3",
  "ป.4",
  "ป.5",
  "ป.6",
  "ม.1",
  "ม.2",
  "ม.3",
  "ม.4",
  "ม.5",
  "ม.6",
];

const CompetitionStudentForm: FC<{ count: number }> = ({ count }) => {
  const t = useTranslations("competition.registration.field");
  const tx = useTranslations("person");

  const { register } = useFormContext<CompetitionRegistration>();
  const fp = (
    s: FieldPath<CompetitionRegistration["students"]["0"]>,
  ): FieldPath<CompetitionRegistration> =>
    (`students.${count - 1}.` + s) as FieldPath<CompetitionRegistration>;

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
        />
        <TextField
          label={t("lastname")}
          {...register(fp("lastname"), {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
        />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <Select
          label={t("gradeLevel")}
          {...register(fp("grade_level"), { required: true })}
        >
          {GRADE_LEVELS.map((grade) => (
            <option value={grade} key={grade}>
              {grade}
            </option>
          ))}
        </Select>
        <DatePicker
          label={t("birthdate")}
          {...register(fp("birthdate"), { required: true })}
        />
      </div>
    </Card>
  );
};

export default CompetitionStudentForm;
