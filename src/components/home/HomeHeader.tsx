
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeHeader() {
  return (
    <View className="flex-row items-center justify-between">
      <Pressable
        className="h-11 w-11 items-center justify-center"
        onPress={() => console.log("Open menu")}
      >
        <Ionicons name="menu" size={34} color="#242321" />
      </Pressable>

      <Pressable
        className="relative h-11 w-11 items-center justify-center"
        onPress={() => console.log("Open notifications")}
      >
        <Ionicons name="notifications-outline" size={27} color="#242321" />
        <View className="absolute right-2 top-1 h-2.5 w-2.5 rounded-full bg-[#E83E70]" />
      </Pressable>
    </View>
  );
}
