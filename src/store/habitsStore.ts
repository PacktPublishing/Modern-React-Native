import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import habitsData from "../data/habits";
import { type Habit } from "../types";

type HabitsState = {
  habits: Habit[];
  hasHydrated: boolean;
};

type HabitsActions = {
  addHabit: (payload: { name: string; emoji: string }) => boolean;
  setHasHydrated: (value: boolean) => void;
};

type HabitsStore = HabitsState & HabitsActions;

function getNextHabitId(habits: Habit[]) {
  return (
    habits.reduce((maxId, habit) => {
      const numericId = Number.parseInt(habit.id, 10);
      return Number.isNaN(numericId) ? maxId : Math.max(maxId, numericId);
    }, 0) + 1
  );
}

export const useHabitsStore = create<HabitsStore>()(
  persist(
    (set) => ({
      habits: habitsData,
      addHabit: ({ name, emoji }) => {
        const nextName = name.trim();

        if (!nextName) return false;

        set((state) => {
          const nextHabitId = getNextHabitId(state.habits);

          return {
            habits: [
              ...state.habits,
              {
                id: String(nextHabitId),
                name: nextName,
                emoji: emoji.trim() || "✅",
              },
            ],
          };
        });

        return true;
      },
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "habits-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        habits: state.habits,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error("Failed to rehydrate habits store", error);
        }

        state?.setHasHydrated(true);
      },
    },
  ),
);
