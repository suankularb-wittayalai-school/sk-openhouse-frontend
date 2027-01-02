import { StylableFC } from "@/utils/types/common";
import cn from "@/utils/helpers/cn";
import Text from "@/components/common/Text";
import { InputHTMLAttributes } from "react";
import MaterialIcon from "@/components/common/MaterialIcon";

type DatePickerProps = StylableFC<
  { label: string; error?: boolean } & InputHTMLAttributes<HTMLInputElement>
>;

const DatePicker: DatePickerProps = ({ label, error, ...props }) => (
  <div className="flex w-full flex-1 flex-col items-start gap-0.5 text-right">
    <Text type="body" className={cn(error && "text-error! opacity-100!")}>
      {label}
    </Text>
    <div
      className={cn(
        `text-tertiary relative flex h-8 w-full items-center rounded-sm border
        text-sm leading-[120%] font-normal`,
        error ? "border-error" : "border-primary-border",
        props.disabled && "pointer-events-none cursor-not-allowed opacity-50",
      )}
    >
      <input
        type="date"
        aria-invalid={error}
        {...props}
        onClick={(e) => {
          props.onClick?.(e);
          try {
            e.currentTarget.showPicker?.();
          } catch {}
        }}
        className="absolute inset-0 h-full w-full cursor-pointer rounded-sm
          bg-transparent pr-8 pl-2 text-sm leading-[120%] font-normal"
      />
      <div
        className="text-primary pointer-events-none absolute top-1/2 right-0.75
          flex -translate-y-1/2 flex-col items-center"
      >
        <MaterialIcon icon="calendar_month" size={24} />
      </div>
    </div>
  </div>
);

export default DatePicker;
