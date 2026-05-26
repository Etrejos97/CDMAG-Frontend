import { VENTAS_MOCK, USUARIOS_MOCK } from './mockData.js';
import { getInventarioActivos } from './productoService.js';

let ventas = [...VENTAS_MOCK];

const toUiProductoVenta = (p) => ({
  idProducto: p.idProducto,
  nombre: p.nombre,
  referencia: p.referencia || `REF-${String(p.idProducto).padStart(4, '0')}`,
  precio: p.precio,
  cantidadStock: p.stock,
  categoria: p.categoria,
});

const toUiCliente = (u) => ({
  idCliente: u.idUsuario,
  idUsuario: u.idUsuario,
  nombreCliente: u.nombre,
  nombre: u.nombre,
  cedulaCliente: u.cedula,
  cedula: u.cedula,
});

// TODO: BACKEND → GET /api/ventas
export const getVentas = () => Promise.resolve([...ventas]);

// TODO: BACKEND → GET /api/ventas/:id
export const getVentaById = (id) => {
  const venta = ventas.find((v) => v.idVenta === Number(id));
  return Promise.resolve(venta || null);
};

// TODO: BACKEND → POST /api/ventas
export const createVenta = (data) => {
  const nextId = ventas.reduce((max, v) => Math.max(max, v.idVenta), 0) + 1;
  const cliente = USUARIOS_MOCK.find(
    (u) => u.idUsuario === Number(data.idCliente) || u.idUsuario === Number(data.idUsuario)
  );

  const productosVenta = (data.detalles || []).map((d) => {
    const prod = getInventarioActivos().find((p) => p.idProducto === d.idProducto);
    return {
      idProducto: d.idProducto,
      nombre: prod?.nombre || `Producto ${d.idProducto}`,
      cantidad: d.cantidad,
      precioUnitario: d.precioUnitario,
    };
  });

  const nuevaVenta = {
    idVenta: nextId,
    fecha: new Date().toISOString().split('T')[0],
    clienteNombre: cliente?.nombre || data.clienteNombre || 'Cliente general',
    clienteCedula: cliente?.cedula || data.clienteCedula || '',
    productos: productosVenta,
    total: data.total,
    subtotal: data.subtotal,
    iva: data.iva,
    numeroFactura: data.numeroFactura,
    idUsuario: data.idUsuario,
    estado: 'Completada',
  };

  ventas.push(nuevaVenta);
  return Promise.resolve({ success: true, venta: nuevaVenta });
};

// TODO: BACKEND → GET /api/ventas/productos?q=
export const buscarProductoParaVenta = (query) => {
  const term = (query || '').trim().toLowerCase();
  const inventario = getInventarioActivos();

  const resultados = term
    ? inventario.filter(
        (p) =>
          p.nombre.toLowerCase().includes(term) ||
          p.categoria.toLowerCase().includes(term)
      )
    : inventario;

  return Promise.resolve(resultados.map(toUiProductoVenta));
};

// TODO: BACKEND → GET /api/ventas/clientes?cedula=
export const buscarClientePorCedula = (cedula) => {
  const term = (cedula || '').trim();
  if (!term) {
    return Promise.resolve([]);
  }

  const resultados = USUARIOS_MOCK.filter(
    (u) => u.estado === 1 && String(u.cedula).includes(term)
  ).map(toUiCliente);

  return Promise.resolve(resultados);
};
