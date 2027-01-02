import Card from "@/components/common/Card";
import Chip from "@/components/common/Chip";
import DatePicker from "@/components/common/DatePicker";
import MaterialIcon from "@/components/common/MaterialIcon";
import Select from "@/components/common/Select";
import TextField from "@/components/common/TextField";
import getDateEighteenYearsAgo from "@/utils/helpers/register/getDateEighteenYearsAgo";
import {
  type FamilyCreate,
  FamilyUpdate,
  Gender,
  Prefix,
  RelationshipToChild,
} from "@/utils/types/person";
import type { User } from "@/utils/types/user";
import { useTranslations } from "next-intl";
import type { FC } from "react";
import { type FieldPath, useFormContext } from "react-hook-form";

type AdultRegistrationFormProps =
  | AdditionalAdultRegisterationFormProps
  | RegistrantFormProps;

type AdditionalAdultRegisterationFormProps = {
  count: number;
  isRegistrant?: false;
  user?: undefined;
  showEventExpectations?: false;
  onDelete: (idx: number, personId?: string) => void;
};

type RegistrantFormProps = {
  count: 1;
  isRegistrant: true;
  user: User;
  showEventExpectations?: boolean;
  onDelete?: undefined;
};

const AdultRegistrationForm: FC<AdultRegistrationFormProps> = ({
  count,
  isRegistrant,
  user,
  showEventExpectations,
  onDelete,
}) => {
  const t = useTranslations("person");
  const tx = useTranslations("register.family.label");

  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<FamilyCreate | FamilyUpdate>();
  const personErrors = isRegistrant
    ? errors.registrant
    : errors.adults?.[count - 2];
  const fp = (
    s: FieldPath<FamilyCreate["registrant"] | FamilyUpdate["registrant"]>,
  ): FieldPath<FamilyCreate | FamilyUpdate> =>
    ((isRegistrant ? "registrant." : `adults.${count - 2}.`) + s) as FieldPath<
      FamilyCreate | FamilyUpdate
    >;

  return (
    <Card className="flex-col">
      {/* Indicator chips */}
      <div className="grid grid-cols-2">
        <div className="flex flex-row gap-1 flex-wrap">
          <Chip variant="surface" apperance="rounded">
            {t("adult") + " " + count}
          </Chip>
          {isRegistrant && (
            <Chip variant="outline" apperance="rounded">
              {t("registrant")}
            </Chip>
          )}
        </div>
        {!isRegistrant && (
          <div
            className="grid cursor-pointer place-items-center justify-self-end
              rounded-full"
            onClick={() => onDelete(count - 2, getValues(fp("id")) as string)}
          >
            <MaterialIcon icon="close" className="text-2xl!" />
          </div>
        )}
      </div>

      {/* Fields */}
      <div className="flex gap-1.5">
        <Select
          label={tx("prefix")}
          {...register(fp("prefix"), { required: true })}
          className="max-w-20"
          error={!!personErrors?.prefix}
        >
          <option value={Prefix.Mr}>{t("prefix.mr")}</option>
          <option value={Prefix.Ms}>{t("prefix.ms")}</option>
          <option value={Prefix.Mrs}>{t("prefix.mrs")}</option>
        </Select>
        <TextField
          label={tx("firstname")}
          {...register(fp("firstname"), {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!personErrors?.firstname}
        />
        <TextField
          label={tx("lastname")}
          {...register(fp("lastname"), {
            required: true,
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
          className="grow"
          error={!!personErrors?.lastname}
        />
      </div>
      <div className="flex gap-1.5">
        <Select
          label={tx("gender")}
          {...register(fp("gender"), { required: true })}
          error={!!personErrors?.gender}
        >
          <option value={Gender.Male}>{t("gender.male")}</option>
          <option value={Gender.Female}>{t("gender.female")}</option>
          <option value={Gender.Other}>{t("gender.other")}</option>
        </Select>
        <DatePicker
          label={tx("birthdate")}
          {...register(fp("birthdate"), {
            required: true,
            max: getDateEighteenYearsAgo(),
            setValueAs: (v: string) => (v === "" ? undefined : v),
          })}
          error={!!personErrors?.birthdate}
        />
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-1.5">
        <TextField
          label={tx("tel")}
          {...register(fp("tel"), {
            setValueAs: (v: string) => (v.trim() === "" ? undefined : v.trim()),
          })}
        />
        <Select
          label={tx("relationshipToChild")}
          {...register(fp("relationship_to_child"), { required: true })}
          error={!!personErrors?.relationship_to_child}
        >
          <option value={RelationshipToChild.Father}>
            {t("relationshipToChild.father")}
          </option>
          <option value={RelationshipToChild.Mother}>
            {t("relationshipToChild.mother")}
          </option>
          <option value={RelationshipToChild.LegalGuardian}>
            {t("relationshipToChild.legal_guardian")}
          </option>
          <option value={RelationshipToChild.Other}>
            {t("relationshipToChild.other")}
          </option>
        </Select>
      </div>

      {/* Registrant-exclusive fields */}
      {isRegistrant && (
        <>
          <div className="grid grid-cols-1">
            <TextField
              name="email"
              label={tx("email")}
              value={user.email}
              disabled={true}
            />
          </div>
          {showEventExpectations && (
            <div className="grid grid-cols-1">
              <TextField
                label={tx("eventExpectations")}
                value={user.event_expectations}
                {...register(fp("event_expectations"), {
                  setValueAs: (v: string) =>
                    v.trim() === "" ? undefined : v.trim(),
                })}
              />
            </div>
          )}
        </>
      )}
    </Card>
  );
};

export default AdultRegistrationForm;
