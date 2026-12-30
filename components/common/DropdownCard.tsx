import Button from "@/components/common/Button";
import MaterialIcon from "@/components/common/MaterialIcon";
import cn from "@/utils/helpers/cn";
import { StylableFC } from "@/utils/types/common";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const DropdownCard: StylableFC<{
  header: React.ReactNode;
  body: React.ReactNode;
}> = ({ header, body, style, className }) => {
  const [open, setOpen] = useState<boolean>(false);
  const handleOpen = () => setOpen(!open);
  return (
    <div
      style={style}
      className={cn(
        "bg-on-background border-primary-border flex flex-col rounded-lg",
        "border",
        className,
      )}
    >
      <div
        className="flex cursor-pointer items-center justify-between p-2 pl-3"
        onClick={handleOpen}
      >
        {header}
        <Button variant="transparent" className="h-6! w-6! *:p-0!">
          <motion.div
            animate={{ rotate: open ? 0 : 180 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-center justify-center"
          >
            <MaterialIcon icon="arrow_drop_down" />
          </motion.div>
        </Button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-primary-border border-t p-2 opacity-100!">
              {body}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DropdownCard;
