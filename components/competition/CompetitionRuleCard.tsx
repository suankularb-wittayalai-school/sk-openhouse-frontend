import type { FC } from "react";
import Card from "@/components/common/Card";
import Text from "@/components/common/Text";

const CompetitionRuleCard: FC<{ name: string; value: string }> = ({
  name,
  value,
}) => {
  return (
    <Card className="flex flex-row items-center justify-between">
      <Text type="title" className="text-tertiary">
        {name}
      </Text>
      <Text type="title">{value}</Text>
    </Card>
  );
};

export default CompetitionRuleCard;
