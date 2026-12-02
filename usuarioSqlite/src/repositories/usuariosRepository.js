import { getDB } from '../database/database';

export const insertarUsuario = async (nombre, email, telefono) => {
  const db = await getDB();
  const result = await db.runAsync(
    'INSERT INTO usuarios (nombre, email, telefono) VALUES (?, ?, ?)',
    [nombre, email, telefono]
  );
  return result.lastInsertRowId;
};

export const obtenerUsuarios = async () => {
  const db = await getDB();
  return await db.getAllAsync('SELECT * FROM usuarios');
};

export const obtenerUsuarioPorId = async (id) => {
  const db = await getDB();
  return await db.getFirstAsync('SELECT * FROM usuarios WHERE id = ?', [id]);
};

export const actualizarUsuario = async (id, nombre, email, telefono) => {
  const db = await getDB();
  const result = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, email = ?, telefono = ? WHERE id = ?',
    [nombre, email, telefono, id]
  );
  return result.changes;
};

export const eliminarUsuario = async (id) => {
  const db = await getDB();
  const result = await db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
  return result.changes;
};