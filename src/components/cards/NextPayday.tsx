
import {
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

type NextPaydayProps = {
  daysLeft?: number;
  paydayDate?: string;
  onViewPlan?: () => void;
  scale?: number;
};

export default function NextPayday({
  daysLeft,
  paydayDate,
  onViewPlan,
  scale = 1,
}: NextPaydayProps) {
  return (
    <View
      className="relative flex-row items-center overflow-hidden rounded-[22px] bg-[#242321] px-3"
      style={{
        height: 76 * scale,
      }}
    >
      {/* City */}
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

      {/* Dark Overlay */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(25,22,23,0.55)",
        }}
      />

      {/* Calendar */}
      <View
        className="mr-3 items-center justify-center rounded-xl"
        style={{
          width: 45 * scale,
          height: 45 * scale,
          backgroundColor: "#E83D7033",
        }}
      >
        <Ionicons
          name="calendar"
          size={30 * scale}
          color="#E83D70"
        />
      </View>

      {/* Information */}
      <View className="flex-1">
        <Text
          style={{ fontSize: 12 * scale }}
          className="font-semibold text-[#D8C9BE]"
        >
          Next Payday
        </Text>

        <Text
          style={{ fontSize: 19 * scale }}
          className="mt-0.5 font-extrabold text-[#F4E9DE]"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {daysLeft == null
            ? "Not set yet"
            : daysLeft === 0
              ? "Today!"
              : `in ${daysLeft} days`}
        </Text>

        <Text
          style={{ fontSize: 10 * scale }}
          className="text-[#D8C9BE]"
          numberOfLines={1}
        >
          {paydayDate ?? "Add your next payday"}
        </Text>
      </View>

      {/* View Plan */}
      <Pressable
        onPress={onViewPlan}
        disabled={!onViewPlan}
        className="ml-1 rounded-full bg-[#E83D70] px-3 py-2"
      >
        <Text
          style={{ fontSize: 10 * scale }}
          className="font-bold text-[#211D1B]"
        >
          View Plan →
        </Text>
      </Pressable>
    </View>
  );
}
