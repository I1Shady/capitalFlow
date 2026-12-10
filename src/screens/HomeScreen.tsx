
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
      <View className="flex-1 items-center">

        <View className="relative w-full max-w-[430px] flex-1 overflow-hidden">

          {/* Decorative background */}
          <View className="absolute -left-20 top-[500px] h-48 w-48 rounded-full bg-[#E83E70]/10" />

          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 8,
              paddingBottom: 125,
            }}
          >
            <HomeHeader />

            <HeroSection username="Younes" />

            <BalanceCard />

            <MonthlySummary />

            <MonthlyBudget />

            <NextPayday />

            <QuickActions
              onActionPress={(action: string) => {
                console.log("Selected:", action);
              }}
            />

          </ScrollView>

          <BottomNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

        </View>
      </View>
    </SafeAreaView>
  );
}
