
import { useState } from "react";
import { ImageBackground, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { COLORS } from "../constants/theme";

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
    <SafeAreaView
      className="flex-1 "
      style={{ backgroundColor: COLORS.background }}
    >
      {/* Full Dashboard Background */}
      <ImageBackground
        source={require("../../assets/Background.png")}
        resizeMode="stretch"
        style={{
          flex: 1,
          width: "100%",
          maxWidth: 430,
          alignSelf: "center",
          overflow: "hidden",
        }}
      >
        <View className="relative flex-5">

          {/* Header Overlay */}
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 12,
              right: 12,
              zIndex: 20,
              elevation: 20,
            }}
          >
            <HomeHeader />
          </View>

          {/* Dashboard Content */}
          <View
            className="flex-1 style={{
    gap: 12,
  }}"
            style={{
              paddingHorizontal: 20,
              paddingTop: 0,
              paddingBottom: 92,
            }}
          >
            <View className="flex-1">

              {/* Hero */}
              <HeroSection username="Younes" />

              {/* Balance Overlapping Hero */}
              <View
                style={{
                  marginTop: -10,
                  zIndex: 10,
                  elevation: 10,
                }}
              >
                <BalanceCard />
              </View>

              {/* Monthly Summary */}
              <MonthlySummary />

              {/* Monthly Budget */}
              <MonthlyBudget />

              {/* Next Payday */}
              <NextPayday />

              {/* Quick Actions */}
              <QuickActions
                onActionPress={(action: string) => {
                  console.log("Selected:", action);
                }}
              />

            </View>
          </View>

          {/* Fixed Bottom Navigation */}
          <BottomNavigation
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
