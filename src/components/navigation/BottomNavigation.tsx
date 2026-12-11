import {
  Pressable,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useSafeAreaInsets } from "react-native-safe-area-context";

export type TabName =
  | "home"
  | "plan"
  | "transactions"
  | "goals"
  | "analytics";

type BottomNavigationProps = {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
};

const tabs = [
  {
    id: "home",
    label: "Home",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    id: "plan",
    label: "Plan",
    icon: "calendar-outline",
    activeIcon: "calendar",
  },
  {
    id: "transactions",
    label: "Transactions",
    icon: "swap-horizontal-outline",
    activeIcon: "swap-horizontal",
  },
  {
    id: "goals",
    label: "Goals",
    icon: "locate-outline",
    activeIcon: "locate",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: "bar-chart-outline",
    activeIcon: "bar-chart",
  },
] as const;

export default function BottomNavigation({
  activeTab,
  onTabChange,
}: BottomNavigationProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 flex-row items-center justify-around rounded-[26px] border border-white/10 bg-[#242321] px-1 pt-2"
      style={{
        paddingBottom: Math.max(insets.bottom, 10),
      }}
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            className="min-w-0 flex-1 items-center justify-center gap-1 py-1"
          >
            <Ionicons
              name={active ? tab.activeIcon : tab.icon}
              size={25}
              color={active ? "#E83E70" : "#B9B0A8"}
            />

            <Text
              numberOfLines={1}
              className={`text-[10px] ${
                active
                  ? "font-extrabold text-[#E83E70]"
                  : "font-medium text-[#B9B0A8]"
              }`}
            >
              {tab.label}
            </Text>

            {active ? (
              <View className="mt-0.5 h-[3px] w-10 rounded-full bg-[#E83E70]" />
            ) : (
              <View className="mt-0.5 h-[3px] w-10 rounded-full bg-transparent" />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}