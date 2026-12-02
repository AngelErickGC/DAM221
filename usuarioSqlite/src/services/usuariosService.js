import * as repo from '../repositories/usuariosRepository';

export const crearUsuarioService = async (nombre, email, telefono) => {
  if (!nombre || !email) {
    throw new Error('El nombre y el email son obligatorios');
  }
  if (!email.includes('@')) {
    throw new Error('El email no tiene un formato válido');
  }
  return await repo.insertarUsuario(nombre, email, telefono);
};

export const listarUsuariosService = async () => {
  return await repo.obtenerUsuarios();
};

export const actualizarUsuarioService = async (id, nombre, email, telefono) => {
  if (!id) throw new Error('ID no válido');
  if (!nombre || !email) throw new Error('Nombre y email obligatorios');
  return await repo.actualizarUsuario(id, nombre, email, telefono);
};

export const borrarUsuarioService = async (id) => {
  if (!id) throw new Error('ID no válido');
  return await repo.eliminarUsuario(id);
};