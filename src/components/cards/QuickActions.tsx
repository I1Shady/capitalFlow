
import { Pressable, Text, View } from "react-native";

const actions = [
  {
    id: "income",
    title: "Add Income",
    icon: "+",
    color: "#D5DFC8",
  },
  {
    id: "expense",
    title: "Add Expense",
    icon: "−",
    color: "#F1C3C7",
  },
  {
    id: "transfer",
    title: "Transfer",
    icon: "⇄",
    color: "#E8CBB0",
  },
  {
    id: "reports",
    title: "Reports",
    icon: "▥",
    color: "#D9C9E8",
  },
];

type QuickActionsProps = {
  onActionPress?: (action: string) => void;
};

export default function QuickActions({
  onActionPress,
}: QuickActionsProps) {
  return (
    <View className="mt-7">
      <View className="mb-4 flex-row items-center justify-between">
        <Text className="text-xl font-extrabold text-[#242321]">
          Quick Actions
        </Text>

        <Text className="text-xs font-medium text-[#827A74]">
          Manage your money
        </Text>
      </View>

      <View className="flex-row flex-wrap gap-3">
        {actions.map((action) => (
          <Pressable
            key={action.id}
            onPress={() => onActionPress?.(action.id)}
            className="min-h-[105px] w-[48%] flex-1 items-center justify-center rounded-[24px] border border-white/60 bg-[#F8EEE5] p-4 active:opacity-70"
          >
            <View
              className="mb-3 h-11 w-11 items-center justify-center rounded-full"
              style={{ backgroundColor: action.color }}
            >
              <Text className="text-2xl font-bold text-[#242321]">
                {action.icon}
              </Text>
            </View>

            <Text className="text-sm font-bold text-[#242321]">
              {action.title}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
