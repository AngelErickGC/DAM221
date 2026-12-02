import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseAsync('usuarios.db');

export const getDB = async () => {
  return await db;
};

export const initDatabase = async () => {
  const database = await getDB();
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      telefono TEXT
    );
  `);
};