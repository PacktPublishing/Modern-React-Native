import { View, Button, Text } from "react-native";
import CustomTextInput from "./CustomTextInput";
import { useCallback, useState } from "react";
import { useHabitsStore } from "../store/habitsStore";

export default function NewHabitForm({ onSubmit }: { onSubmit: () => void }) {
  const addHabit = useHabitsStore((state) => state.addHabit);

  const [name, setName] = useState("");

  const [emoji, setEmoji] = useState("");
  const handleCreateHabit = useCallback(() => {
    const isCreated = addHabit({ name, emoji });

    if (!isCreated) {
      return;
    }

    setName("");

    setEmoji("");

    onSubmit();
  }, [addHabit, emoji, name, onSubmit]);

  return (
    <View style={{ flex: 1, padding: 12, gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", textAlign: "center" }}>
        Create a new habit
      </Text>
      <CustomTextInput
        label="Habit name"
        placeholder="e.g. Drink water"
        value={name}
        onChangeText={setName}
      />
      <CustomTextInput
        label="Habit emoji"
        placeholder="e.g. 💧"
        maxLength={2}
        value={emoji}
        onChangeText={setEmoji}
      />
      <Button title="Create habit" onPress={handleCreateHabit} />
    </View>
  );
}
