import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

const actions = [
  {
    id: "transaction",
    title: "Add\nTransaction",
    icon: "add",
    tint: "#E83E70",
  },
  {
    id: "budget",
    title: "Set\nBudget",
    icon: "pie-chart",
    tint: "#242321",
  },
  {
    id: "goal",
    title: "Set\nGoal",
    icon: "locate",
    tint: "#E83E70",
  },
  {
    id: "analytics",
    title: "View\nAnalytics",
    icon: "bar-chart",
    tint: "#242321",
  },
  {
    id: "settings",
    title: "Settings",
    icon: "settings",
    tint: "#242321",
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

      {/* Header */}
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-xl font-extrabold text-[#242321]">
          Quick Actions
        </Text>

        <Pressable
          onPress={() => onActionPress?.("all")}
          className="flex-row items-center"
        >
          <Text className="text-sm font-semibold text-[#242321]">
            See All →
          </Text>
        </Pressable>
      </View>

      {/* Actions */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 10,
          paddingRight: 2,
        }}
      >
        {actions.map((action) => (
          <Pressable
            key={action.id}
            onPress={() => onActionPress?.(action.id)}
            className="h-[112px] w-[92px] items-center justify-center rounded-[23px] border border-white/70 bg-[#F8EEE5] px-2 active:opacity-70"
          >
            <View
              className="mb-2 h-11 w-11 items-center justify-center rounded-full"
              style={{
                backgroundColor:
                  action.tint === "#E83E70"
                    ? "#F3A0B4"
                    : "#E7D9CC",
              }}
            >
              <Ionicons
                name={action.icon as any}
                size={26}
                color={
                  action.tint === "#E83E70"
                    ? "#242321"
                    : action.tint
                }
              />
            </View>

            <Text className="text-center text-[12px] font-semibold leading-[16px] text-[#242321]">
              {action.title}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}