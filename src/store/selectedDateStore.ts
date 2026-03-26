import { create } from "zustand";
import { addDays, startOfDay } from "../utils/date";

type SelectedDateStore = {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  goToPreviousDate: () => void;
  goToNextDate: () => void;
};

function getTodayStart() {
  return startOfDay(new Date());
}

export const useSelectedDateStore = create<SelectedDateStore>()((set) => ({
  selectedDate: getTodayStart(),
  setSelectedDate: (date) => set({ selectedDate: startOfDay(date) }),
  goToPreviousDate: () =>
    set((state) => ({ selectedDate: addDays(state.selectedDate, -1) })),
  goToNextDate: () =>
    set((state) => {
      const nextDate = addDays(state.selectedDate, 1);
      const todayStart = getTodayStart();

      return {
        selectedDate:
          nextDate.getTime() > todayStart.getTime() ? state.selectedDate : nextDate,
      };
    }),
}));
