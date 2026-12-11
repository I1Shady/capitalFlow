import { Image, Text, View } from "react-native";

export default function MonthlyBudget() {
  return (
    <View className="relative mt-4 min-h-[175px] overflow-hidden rounded-[28px] border border-white/60 bg-[#F8EEE5] p-5">

      <View className="max-w-[72%]">
        <Text className="text-[19px] font-extrabold text-[#242321]">
          Monthly Budget
        </Text>

        <View className="mt-3 flex-row items-baseline gap-2">
          <Text className="text-[39px] font-black text-[#242321]">
            — —
          </Text>

          <Text className="text-lg font-semibold text-[#827A74]">
            Used
          </Text>
        </View>

        {/* Progress */}
        <View className="mt-1 h-3 overflow-hidden rounded-full bg-[#D9CEC4]">
          <View className="h-full w-0 rounded-full bg-[#E83E70]" />
        </View>

        <Text className="mt-3 text-[13px] font-medium text-[#242321]">
          Set a budget to track your spending
        </Text>
      </View>

      {/* Budget Note */}
      <Image
  source={require("../../../assets/Note.png")}
  resizeMode="contain"
  style={{
    position: "absolute",
    width: 145,
    height: 165,
    right: 0,
    bottom: 0,
    transform: [{ rotate: "3deg" }],
  }}/>
    </View>
  );
}