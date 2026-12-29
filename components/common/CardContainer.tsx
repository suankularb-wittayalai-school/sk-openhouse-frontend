import cn from "@/utils/helpers/cn";
import { StylableFC } from "@/utils/types/common";

const CardContainer: StylableFC<{ children: React.ReactNode }> = ({
  children,
  className,
}) => {
  return (
    <div
      className={cn(
        `border-primary-border overflow-hidden rounded-lg border *:rounded-none
        *:border-0 [&>*:not(:first-child)]:border-t-1`,
        className,
      )}
    >
      {children}
    </div>
  );
};

export default CardContainer;
