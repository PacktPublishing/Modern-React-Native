export type Habit = {
  id: string;
  emoji: string;
  name: string;
};

export type HabitLog = {
  id: number;
  habit_id: string;
  date: string;
};
