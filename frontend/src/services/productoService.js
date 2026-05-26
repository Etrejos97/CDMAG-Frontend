import { PRODUCTOS_MOCK } from './mockData.js';

let productos = [...PRODUCTOS_MOCK];

const toUiProducto = (p) => ({
  idProducto: p.idProducto,
  nombre: p.nombre,
  referencia: p.referencia || `REF-${String(p.idProducto).padStart(4, '0')}`,
  descripcion: p.descripcion || '',
  precio: p.precio,
  cantidadStock: p.cantidadStock ?? p.stock,
  nivelMinimoStock: p.nivelMinimoStock ?? 10,
  tipoProducto: p.tipoProducto ?? p.categoria,
  fechaRegistro: p.fechaRegistro || new Date().toISOString(),
  categoria: p.categoria,
  stock: p.stock,
  estado: p.estado,
});

const fromUiProducto = (data, existing = {}) => ({
  ...existing,
  nombre: data.nombre,
  categoria: data.categoria || data.tipoProducto || existing.categoria,
  descripcion: data.descripcion ?? existing.descripcion ?? '',
  precio: Number(data.precio),
  stock: Number(data.cantidadStock ?? data.stock ?? existing.stock ?? 0),
  estado: data.estado ?? existing.estado ?? 1,
  referencia: data.referencia,
  tipoProducto: data.tipoProducto,
  cantidadStock: data.cantidadStock,
  nivelMinimoStock: data.nivelMinimoStock,
  fechaRegistro: data.fechaRegistro || existing.fechaRegistro,
});

export const getInventarioActivos = () => productos.filter((p) => p.estado === 1);

// TODO: BACKEND → GET /api/productos
export const getProductos = () => {
  const activos = productos.filter((p) => p.estado === 1).map(toUiProducto);
  return Promise.resolve(activos);
};

// TODO: BACKEND → GET /api/productos/:id
export const getProductoById = (id) => {
  const producto = productos.find((p) => p.idProducto === Number(id));
  return Promise.resolve(producto ? toUiProducto(producto) : null);
};

// TODO: BACKEND → POST /api/productos
export const createProducto = (data) => {
  const nextId = productos.reduce((max, p) => Math.max(max, p.idProducto), 0) + 1;
  const nuevo = {
    ...fromUiProducto(data),
    idProducto: nextId,
    estado: 1,
    fechaRegistro: new Date().toISOString(),
  };
  productos.push(nuevo);
  return Promise.resolve(toUiProducto(nuevo));
};

// TODO: BACKEND → PUT /api/productos/:id
export const updateProducto = (id, data) => {
  const index = productos.findIndex((p) => p.idProducto === Number(id));
  if (index === -1) {
    return Promise.reject(new Error('Producto no encontrado'));
  }
  productos[index] = fromUiProducto(data, productos[index]);
  return Promise.resolve(toUiProducto(productos[index]));
};

// TODO: BACKEND → DELETE /api/productos/:id
export const deleteProducto = (id) => {
  const index = productos.findIndex((p) => p.idProducto === Number(id));
  if (index === -1) {
    return Promise.reject(new Error('Producto no encontrado'));
  }
  productos[index] = { ...productos[index], estado: 0 };
  return Promise.resolve({ success: true, idProducto: Number(id) });
};
