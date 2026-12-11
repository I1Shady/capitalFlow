
import { Image, Text, View } from "react-native";
import { COLORS } from "../../constants/theme";

type Props = {
  scale?: number;
};

export default function MonthlyBudget({ scale = 1 }: Props) {
  const usedPercent = 22;

  return (
    <View
      className="relative overflow-hidden rounded-[22px] border border-white/60"
      style={{
        height: 105 * scale,
        backgroundColor: COLORS.background,
        paddingHorizontal: 14 * scale,
        paddingTop: 8 * scale,
      }}
    >
      <View
        style={{
          width: "76%",
          zIndex: 2,
        }}
      >
        <Text
          style={{
            fontSize: 15 * scale,
            color: COLORS.text,
          }}
          className="font-extrabold"
        >
          Monthly Budget
        </Text>

        <View className="mt-0 flex-row items-baseline gap-2">
          <Text
            style={{
              fontSize: 32 * scale,
              color: COLORS.text,
            }}
            className="font-black tracking-[-1px]"
          >
            {usedPercent}%
          </Text>

          <Text
            style={{
              fontSize: 14 * scale,
              color: COLORS.textMuted,
            }}
            className="font-semibold"
          >
            Used
          </Text>
        </View>

        {/* Progress */}
        <View
          className="mt-0.5 w-full overflow-hidden rounded-full bg-[#D9CEC4]"
          style={{ height: 9 * scale }}
        >
          <View
            className="h-full rounded-full bg-[#E83D70]"
            style={{
              width: `${usedPercent}%`,
            }}
          />
        </View>

        {/* Remaining */}
        <Text
          style={{ fontSize: 10 * scale }}
          className="mt-1.5 font-medium text-[#242321]"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          $ 2,450.00 remaining / $ 3,000.00
        </Text>
      </View>

      {/* Note */}
      <Image
        source={require("../../../assets/Note.png")}
        resizeMode="contain"
        style={{
          position: "absolute",
          width: 105 * scale,
          height: 110 * scale,
          right: -2,
          bottom: -3,
          zIndex: 1,
        }}
      />
    </View>
  );
}
