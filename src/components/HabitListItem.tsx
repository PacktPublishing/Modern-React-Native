import { View, Text, StyleSheet } from "react-native";
import { type Habit } from "../types";
import { useCallback, useEffect, useState } from "react";
import IconButton from "./IconButton";

type HabitListItemProps = {
  habit: Habit;
  checked: boolean;
  onToggle?: (habitId: string, nextChecked: boolean) => void | Promise<void>;
};

export default function HabitListItem({
  habit,
  checked,
  onToggle,
}: HabitListItemProps) {
  const [isChecked, setIsChecked] = useState(checked);

  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);

  const handleToggle = useCallback(() => {
    setIsChecked((currentChecked) => {
      const nextChecked = !currentChecked;
      onToggle?.(habit.id, nextChecked);
      return nextChecked;
    });
  }, [habit.id, onToggle]);

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{habit.emoji}</Text>

      <Text style={styles.name}>{habit.name}</Text>

      <IconButton
        iconName={isChecked ? "checkbox" : "square-outline"}
        iconSize={30}
        iconColor="#6B4FFE"
        onPress={handleToggle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
  },
  emoji: {
    fontSize: 24,
    backgroundColor: "#EEE9FF",
    padding: 10,
    borderRadius: 100,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
});
