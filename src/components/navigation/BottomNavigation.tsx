
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type TabName = "home" | "transactions" | "statistics" | "profile";

type BottomNavigationProps = {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
};

const tabs = [
  { id: "home", label: "Home", icon: "home-outline", activeIcon: "home" },
  {
    id: "transactions",
    label: "Activity",
    icon: "swap-horizontal-outline",
    activeIcon: "swap-horizontal",
  },
  {
    id: "statistics",
    label: "Statistics",
    icon: "stats-chart-outline",
    activeIcon: "stats-chart",
  },
  {
    id: "profile",
    label: "Profile",
    icon: "person-outline",
    activeIcon: "person",
  },
] as const;

export default function BottomNavigation({
  activeTab,
  onTabChange,
}: BottomNavigationProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 flex-row items-center justify-around border-t border-[#E7DCD1] bg-[#F8EEE5] px-2 pt-3"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            className="min-w-[72px] items-center justify-center gap-1"
          >
            <View
              className={`h-10 w-14 items-center justify-center rounded-full ${
                isActive ? "bg-[#E83E70]" : "bg-transparent"
              }`}
            >
              <Ionicons
                name={isActive ? tab.activeIcon : tab.icon}
                size={22}
                color={isActive ? "#FFFFFF" : "#827A74"}
              />
            </View>

            <Text
              className={`text-[11px] ${
                isActive
                  ? "font-extrabold text-[#242321]"
                  : "font-medium text-[#827A74]"
              }`}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
