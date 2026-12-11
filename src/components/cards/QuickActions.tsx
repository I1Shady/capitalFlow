
import { Pressable, Text, View } from "react-native";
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
] as const;

type Props = {
  onActionPress?: (action: string) => void;
  scale?: number;
};

export default function QuickActions({
  onActionPress,
  scale = 1,
}: Props) {
  return (
    <View>
      {/* Header */}
      <View className="mb-2 flex-row items-center justify-between">
        <Text
          style={{ fontSize: 18 * scale }}
          className="font-extrabold text-[#242321]"
        >
          Quick Actions
        </Text>

        <Pressable
          onPress={() => onActionPress?.("all")}
          className="flex-row items-center"
          hitSlop={8}
        >
          <Text
            style={{ fontSize: 13 * scale }}
            className="mr-1 font-medium text-[#242321]"
          >
            See All
          </Text>

          <Ionicons
            name="arrow-forward"
            size={17 * scale}
            color="#242321"
          />
        </Pressable>
      </View>

      {/* Action Cards */}
      <View className="flex-row gap-1.5">
        {actions.map((action) => {
          const pink = action.tint === "#E83E70";

          return (
            <Pressable
              key={action.id}
              onPress={() => onActionPress?.(action.id)}
              className="flex-1 items-center justify-center overflow-hidden rounded-[18px] border border-white/80"
              style={{
                height: 76 * scale,
                minWidth: 0,
                backgroundColor: "#F8EEE5",
                paddingHorizontal: 1,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              {/* Icon */}
              <View
                className="mb-1 items-center justify-center rounded-full"
                style={{
                  width: 34 * scale,
                  height: 34 * scale,
                  backgroundColor: pink ? "#F3A0B4" : "transparent",
                }}
              >
                <Ionicons
                  name={action.icon as any}
                  size={25 * scale}
                  color={pink ? "#242321" : action.tint}
                />
              </View>

              {/* Label */}
              <Text
                className="text-center font-semibold text-[#242321]"
                style={{
                  fontSize: 9.5 * scale,
                  lineHeight: 12 * scale,
                }}
                numberOfLines={2}
                adjustsFontSizeToFit
              >
                {action.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
