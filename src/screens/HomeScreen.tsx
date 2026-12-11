
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import HomeHeader from "../components/home/HomeHeader";
import HeroSection from "../components/home/HeroSection";

import BalanceCard from "../components/cards/BalanceCard";
import MonthlySummary from "../components/cards/MonthlySummary";
import MonthlyBudget from "../components/cards/MonthlyBudget";
import NextPayday from "../components/cards/NextPayday";
import QuickActions from "../components/cards/QuickActions";

import BottomNavigation, {
  TabName,
} from "../components/navigation/BottomNavigation";

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<TabName>("home");

  return (
    <SafeAreaView className="flex-1 bg-[#F2E8DD]">
      <View
        className="relative flex-1 self-center"
        style={{
          width: "100%",
          maxWidth: 430,
        }}
      >
        {/* Decorative Background */}
        <View
          pointerEvents="none"
          className="absolute -left-20 top-[500px] h-48 w-48 rounded-full bg-[#E83E70]/10"
        />

        <View
          pointerEvents="none"
          className="absolute -right-24 top-[1150px] h-64 w-64 rounded-full bg-[#E83E70]/10"
        />

        {/* Dashboard Content */}

<ScrollView
  className="flex-1"
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 155,
  }}
>
  <HomeHeader />

  <HeroSection username="Younes" />

<View
  style={{
    marginTop: -22,
    zIndex: 5,
    //elevation: 5,
  }}
>
  <BalanceCard />
</View>

  <MonthlySummary />

  <MonthlyBudget />

  <NextPayday />

  <QuickActions
    onActionPress={(action: string) => {
      console.log("Selected:", action);
    }}
  />
</ScrollView>


        {/* Fixed Bottom Navigation */}
        <BottomNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </View>
    </SafeAreaView>
  );
}
