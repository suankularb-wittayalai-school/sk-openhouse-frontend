import Card from "@/components/common/Card";
import DatePicker from "@/components/common/DatePicker";
import Select from "@/components/common/Select";
import TextField from "@/components/common/TextField";
import { CompetitionRegistration } from "@/utils/types/competition";
import { Gender, Prefix } from "@/utils/types/person";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

const CompetitionTeacherForm = () => {
  const t = useTranslations("competition.registration.field");
  const tx = useTranslations("person");

  const {
    register,
    formState: { errors },
  } = useFormContext<CompetitionRegistration>();
  const teacherErrors = errors.teacher;

  return (
    <Card className="flex-col">
      <div className="flex gap-1.5">
        <Select
          label={t("prefix")}
          {...register("teacher.prefix", { required: true })}
          className="max-w-20"
          error={!!teacherErrors?.prefix}
          disabled
        >
          <option value={Prefix.Mr}>{tx("prefix.mr")}</option>
          <option value={Prefix.Mrs}>{tx("prefix.mrs")}</option>
          <option value={Prefix.Ms}>{tx("prefix.ms")}</option>
        </Select>
        <TextField
          label={t("firstname")}
          {...register("teacher.firstname", {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!teacherErrors?.firstname}
          disabled
        />
        <TextField
          label={t("lastname")}
          {...register("teacher.lastname", {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!teacherErrors?.lastname}
          disabled
        />
      </div>
      <div className="flex gap-1.5">
        <Select
          label={t("gender")}
          {...register("teacher.gender", { required: true })}
          error={!!teacherErrors?.gender}
          disabled
        >
          <option value={Gender.Male}>{tx("gender.male")}</option>
          <option value={Gender.Female}>{tx("gender.female")}</option>
          <option value={Gender.Other}>{tx("gender.other")}</option>
        </Select>
        <DatePicker
          label={t("birthdate")}
          {...register("teacher.birthdate", { required: true })}
          error={!!teacherErrors?.birthdate}
          disabled
        />
      </div>
      <TextField
        label={t("tel")}
        {...register("teacher.tel", { required: true })}
        error={!!teacherErrors?.tel}
        disabled
      />
      <TextField
        label={t("email")}
        {...register("teacher.email", { required: true })}
        error={!!teacherErrors?.email}
        disabled
      />
    </Card>
  );
};

export default CompetitionTeacherForm;
