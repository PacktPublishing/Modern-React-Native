import {
  type ReactNode,
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

import habitsData from "../data/habits";

import { type Habit } from "../types";

type HabitsContextValue = {
  habits: Habit[];

  addHabit: (payload: { name: string; emoji: string }) => boolean;
};

const HabitsContext = createContext<HabitsContextValue | null>(null);
type HabitsProviderProps = {
  children: ReactNode;
};

export function HabitsProvider({ children }: Readonly<HabitsProviderProps>) {
  const [habits, setHabits] = useState(() => habitsData);

  const nextHabitIdRef = useRef(
    habitsData.reduce((maxId, habit) => {
      const numericId = Number.parseInt(habit.id, 10);
      return Number.isNaN(numericId) ? maxId : Math.max(maxId, numericId);
    }, 0) + 1,
  );

  const addHabit = useCallback(
    ({ name, emoji }: { name: string; emoji: string }) => {
      const nextName = name.trim();

      if (!nextName) return false;

      setHabits((current) => [
        ...current,

        {
          id: String(nextHabitIdRef.current++),

          name: nextName,

          emoji: emoji.trim() || "✅",
        },
      ]);

      return true;
    },

    [],
  );

  const value = useMemo(
    () => ({
      habits,

      addHabit,
    }),

    [habits, addHabit],
  );

  return (
    <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>
  );
}

export function useHabitsContext() {
  const context = use(HabitsContext);
  if (!context) {
    throw new Error("useHabitsContext must be wrapped inside HabitsProvider");
  }

  return context;
}
