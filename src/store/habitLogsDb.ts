import { type SQLiteDatabase, useSQLiteContext } from "expo-sqlite";
import { useCallback, useMemo } from "react";

import habitLogsData from "../data/habitLogs";
import { type HabitLog } from "../types";

export async function initHabitLogsDb(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
  `);

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS habit_logs (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id  TEXT    NOT NULL,
      date      TEXT    NOT NULL,
      UNIQUE(habit_id, date)
    );
  `);

  const count = await db.getFirstAsync<{ count: number }>(
    "SELECT COUNT(*) as count FROM habit_logs;",
  );

  if (count?.count === 0) {
    for (const log of habitLogsData) {
      await db.runAsync(
        `
          INSERT INTO habit_logs (habit_id, date)
          VALUES (?, ?)
          ON CONFLICT(habit_id, date) DO NOTHING;
        `,
        log.habit_id,
        log.date,
      );
    }
  }

  await db.execAsync(`
    CREATE INDEX IF NOT EXISTS idx_habit_logs_date ON habit_logs(date);
  `);

}

export function useHabitLogsDb() {
  const db = useSQLiteContext();

  const getHabitLogsByDate = useCallback(async (date: string): Promise<HabitLog[]> => {
    const datePrefix = date.slice(0, 10);
    const rows = await db.getAllAsync<{
      id: number;
      habit_id: string;
      date: string;
    }>("SELECT id, habit_id, date FROM habit_logs WHERE date LIKE ?;", `${datePrefix}%`);

    return rows;
  }, [db]);

  const addHabitLog = useCallback(async (payload: {
    habit_id: string;
    date: string;
  }): Promise<HabitLog> => {
    await db.runAsync(
      `
        INSERT INTO habit_logs (habit_id, date)
        VALUES (?, ?)
        ON CONFLICT(habit_id, date) DO NOTHING;
      `,
      payload.habit_id,
      payload.date,
    );

    const row = await db.getFirstAsync<{
      id: number;
      habit_id: string;
      date: string;
    }>(
      "SELECT id, habit_id, date FROM habit_logs WHERE habit_id = ? AND date = ?;",
      payload.habit_id,
      payload.date,
    );

    if (!row) {
      throw new Error("Failed to add habit log.");
    }

    return {
      id: row.id,
      habit_id: row.habit_id,
      date: row.date,
    };
  }, [db]);

  const deleteHabitLog = useCallback(async (id: number) => {
    await db.runAsync("DELETE FROM habit_logs WHERE id = ?;", id);
  }, [db]);

  return useMemo(
    () => ({ getHabitLogsByDate, addHabitLog, deleteHabitLog }),
    [getHabitLogsByDate, addHabitLog, deleteHabitLog],
  );
}
