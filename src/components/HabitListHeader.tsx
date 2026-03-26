import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { startOfDay } from "../utils/date";
import { useSelectedDateStore } from "../store/selectedDateStore";

export default function HabitListHeader() {
  const selectedDate = useSelectedDateStore((state) => state.selectedDate);
  const goToPreviousDate = useSelectedDateStore((state) => state.goToPreviousDate);
  const goToNextDate = useSelectedDateStore((state) => state.goToNextDate);

  const isToday =
    startOfDay(new Date()).toDateString() === selectedDate.toDateString();
  const handlePrevDate = () => {
    goToPreviousDate();
  };

  const handleNextDate = () => {
    goToNextDate();
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handlePrevDate} hitSlop={8}>
        <Ionicons name="chevron-back" size={24} color="gray" />
      </Pressable>
      <Text style={styles.date}>{selectedDate.toDateString()}</Text>
      <Pressable onPress={handleNextDate} disabled={isToday} hitSlop={8}>
        <Ionicons
          name="chevron-forward"
          size={24}
          color={isToday ? "gainsboro" : "gray"}
          disabled={isToday}
        />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  date: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
