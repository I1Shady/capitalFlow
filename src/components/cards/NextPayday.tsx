
import { Image, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type NextPaydayProps = {
  daysLeft?: number;
  paydayDate?: string;
  onViewPlan?: () => void;
};

export default function NextPayday({
  daysLeft,
  paydayDate,
  onViewPlan,
}: NextPaydayProps) {
  return (
    <View className="relative mt-4 min-h-[112px] flex-row items-center overflow-hidden rounded-[26px] bg-[#242321] px-4 py-4">
      {/* City background */}
      <Image
        source={require("../../../assets/City.png")}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
          opacity: 0.72,
        }}
      />

      {/* Dark overlay */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(25, 22, 23, 0.55)",
        }}
      />

      {/* Calendar */}
      <View className="z-10 mr-4 h-14 w-14 items-center justify-center rounded-xl bg-[#E83E70]/20">
        <Ionicons name="calendar" size={38} color="#E83E70" />
      </View>

      {/* Information */}
      <View className="z-10 flex-1">
        <Text className="text-sm font-semibold text-[#D8C9BE]">
          Next Payday
        </Text>

        <Text className="mt-1 text-[23px] font-extrabold text-[#F4E9DE]">
          {daysLeft == null ? "Not set yet" : `in ${daysLeft} days`}
        </Text>

        <Text className="mt-1 text-sm text-[#D8C9BE]">
          {paydayDate ?? "Add your next payday"}
        </Text>
      </View>

      {/* Action */}
      <View className="z-10">
        <Text
          onPress={onViewPlan}
          className="rounded-full bg-[#E83E70] px-4 py-3 text-[13px] font-bold text-[#211D1B]"
        >
          View Plan →
        </Text>
      </View>
    </View>
  );
}
