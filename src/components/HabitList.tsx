import { FlatList } from "react-native";
import HabitListItem from "./HabitListItem";
import HabitListHeader from "./HabitListHeader";
import { useCallback, useEffect, useMemo, useState } from "react";
import { isSameDay, startOfDay } from "../utils/date";
import { type Habit, type HabitLog } from "../types";
import { useHabitLogsDb } from "../store/habitLogsDb";
import { useHabitsStore } from "../store/habitsStore";
import { useSelectedDateStore } from "../store/selectedDateStore";

export default function HabitList() {
  const selectedDate = useSelectedDateStore((state) => state.selectedDate);
  const habits = useHabitsStore((state) => state.habits);
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([]);

  const { getHabitLogsByDate, addHabitLog, deleteHabitLog } = useHabitLogsDb();

  const selectedDateIso = useMemo(
    () => startOfDay(selectedDate).toISOString(),
    [selectedDate],
  );

  useEffect(() => {
    getHabitLogsByDate(selectedDateIso).then(setHabitLogs);
  }, [selectedDateIso, getHabitLogsByDate]);

  const checkedByHabitId = useMemo(() => {
    const checkedState: Record<string, boolean> = {};

    for (const log of habitLogs) {
      if (!isSameDay(new Date(log.date), selectedDate)) continue;
      checkedState[log.habit_id] = true;
    }

    return checkedState;
  }, [habitLogs, selectedDate]);

  const handleToggleHabit = useCallback(
    async (habitId: string, nextChecked: boolean) => {
      const existingLog = habitLogs.find(
        (log) =>
          log.habit_id === habitId &&
          isSameDay(new Date(log.date), selectedDate),
      );

      if (nextChecked) {
        const newLog = await addHabitLog({
          habit_id: habitId,
          date: selectedDateIso,
        });
        setHabitLogs((current) => {
          const existingLogIndex = current.findIndex((log) => log.id === newLog.id);
          if (existingLogIndex !== -1) {
            const nextLogs = [...current];
            nextLogs[existingLogIndex] = newLog;
            return nextLogs;
          }

          return [...current, newLog];
        });
      } else if (existingLog) {
        await deleteHabitLog(existingLog.id);
        setHabitLogs((current) => current.filter((log) => log.id !== existingLog.id));
      }
    },
    [habitLogs, selectedDate, selectedDateIso, addHabitLog, deleteHabitLog],
  );

  const renderHabitItem = useCallback(
    ({ item }: { item: Habit }) => (
      <HabitListItem
        habit={item}
        checked={checkedByHabitId[`${item.id}`] ?? false}
        onToggle={handleToggleHabit}
      />
    ),
    [checkedByHabitId, handleToggleHabit],
  );

  return (
    <>
      <HabitListHeader />
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={renderHabitItem}
        extraData={checkedByHabitId}
        contentContainerStyle={{ gap: 10 }}
      />
    </>
  );
}
