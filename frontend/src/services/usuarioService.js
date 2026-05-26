import { USUARIOS_MOCK } from './mockData.js';

let usuarios = [...USUARIOS_MOCK];

const toUiUsuario = (u) => {
  const { contrasea, ...resto } = u;
  return {
    ...resto,
    email: u.email || u.correo,
    correo: u.correo || u.email,
  };
};

const fromUiUsuario = (data, existing = {}) => ({
  ...existing,
  nombre: data.nombre,
  usuario: data.usuario,
  correo: data.correo || data.email || existing.correo,
  cedula: data.cedula || existing.cedula || '',
  numeroTelefono: data.numeroTelefono || existing.numeroTelefono || '',
  rol: data.rol || existing.rol || 'Usuario',
  estado: data.estado ?? existing.estado ?? 1,
  contrasea: data.contrasea || existing.contrasea || '1234',
});

// TODO: BACKEND → GET /api/usuarios
export const getUsuarios = () => {
  const activos = usuarios.filter((u) => u.estado === 1).map(toUiUsuario);
  return Promise.resolve(activos);
};

// TODO: BACKEND → POST /api/usuarios
export const createUsuario = (data) => {
  const nextId = usuarios.reduce((max, u) => Math.max(max, u.idUsuario), 0) + 1;
  const nuevo = {
    ...fromUiUsuario(data),
    idUsuario: nextId,
    estado: 1,
  };
  usuarios.push(nuevo);
  return Promise.resolve({ success: true, usuario: toUiUsuario(nuevo) });
};

// TODO: BACKEND → PUT /api/usuarios/:id
export const updateUsuario = (id, data) => {
  const index = usuarios.findIndex((u) => u.idUsuario === Number(id));
  if (index === -1) {
    return Promise.reject(new Error('Usuario no encontrado'));
  }
  usuarios[index] = fromUiUsuario(data, usuarios[index]);
  return Promise.resolve({ success: true, usuario: toUiUsuario(usuarios[index]) });
};

// TODO: BACKEND → DELETE /api/usuarios/:id
export const deleteUsuario = (id) => {
  const index = usuarios.findIndex((u) => u.idUsuario === Number(id));
  if (index === -1) {
    return Promise.reject(new Error('Usuario no encontrado'));
  }
  usuarios[index] = { ...usuarios[index], estado: 0 };
  return Promise.resolve({ success: true, idUsuario: Number(id) });
};
