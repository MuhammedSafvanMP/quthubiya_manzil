
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("dhikr.db");

export type Dhikr = {
  id: number;
  title: string;
  count: number;
  createdAt: string;
};

// Initialize database
export const initDhikrDatabase = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS dhikr (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL
    );
  `);
};

// CREATE
export const addDhikr = async (title: string, count: number) => {
  return await db.runAsync(
    `INSERT INTO dhikr (title, count, createdAt)
     VALUES (?, ?, ?)`,
    title,
    count,
    new Date().toISOString()
  );
};

// READ
export const getAllDhikr = async (): Promise<Dhikr[]> => {
  return await db.getAllAsync<Dhikr>(
    `SELECT * FROM dhikr ORDER BY id DESC`
  );
};

// UPDATE
export const updateDhikr = async (
  id: number,
  title: string,
  count: number
) => {
  return await db.runAsync(
    `UPDATE dhikr SET title = ?, count = ? WHERE id = ?`,
    title,
    count,
    id
  );
};

// DELETE
export const deleteDhikr = async (id: number) => {
  return await db.runAsync(
    `DELETE FROM dhikr WHERE id = ?`,
    id
  );
};

export default db;
