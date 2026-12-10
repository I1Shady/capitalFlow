
import { Text, View } from "react-native";

type NextPaydayProps = {
  amount?: number;
  daysLeft?: number;
  paydayDate?: string;
};

export default function NextPayday({
  amount = 1800,
  daysLeft = 12,
  paydayDate = "December 21, 2026",
}: NextPaydayProps) {
  return (
    <View className="mt-4 overflow-hidden rounded-[28px] bg-[#E8B8B8] p-5">

      {/* Header */}
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-lg font-extrabold text-[#242321]">
            Next Payday
          </Text>
          <Text className="mt-1 text-xs text-[#6F5555]">
            Your next income is coming
          </Text>
        </View>

        <View className="h-11 w-11 items-center justify-center rounded-full bg-[#F8EEE5]">
          <Text className="text-xl">◷</Text>
        </View>
      </View>

      {/* Amount */}
      <View className="mt-6 flex-row items-center justify-between">
        <View>
          <Text className="text-xs font-medium text-[#6F5555]">
            Expected Payment
          </Text>

          <Text className="mt-1 text-4xl font-black text-[#242321]">
            ${amount.toLocaleString("en-US")}
          </Text>
        </View>

        <View className="items-center rounded-2xl bg-[#242321] px-4 py-3">
          <Text className="text-3xl font-black text-[#F8EEE5]">
            {daysLeft}
          </Text>
          <Text className="text-[10px] font-semibold text-[#E8B8B8]">
            DAYS LEFT
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View className="my-5 h-px bg-[#B98D8D]" />

      {/* Date */}
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Text className="text-lg">▦</Text>
          <Text className="text-sm font-semibold text-[#4D3939]">
            Payment Date
          </Text>
        </View>

        <Text className="text-sm font-bold text-[#242321]">
          {paydayDate}
        </Text>
      </View>

    </View>
  );
}
