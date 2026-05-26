import { useState, useEffect } from 'react';

import { useLocation } from 'react-router-dom';

import { getProductos, createProducto, updateProducto, deleteProducto } from '../services/productoService.js';

import { CATEGORIAS_PRODUCTO } from '../services/mockData.js';

import { useAuth } from '../context/useAuth.js';

import Sidebar from '../components/Sidebar';

import ModalPortal from '../components/ModalPortal.jsx';

import ConfirmDialog from '../components/ConfirmDialog.jsx';

import './Producto.css';



const PRODUCTO_VACIO = {

  idProducto: null,

  nombre: '',

  referencia: '',

  descripcion: '',

  precio: '',

  cantidadStock: '',

  nivelMinimoStock: 10,

  tipoProducto: CATEGORIAS_PRODUCTO[0],

};



export default function Producto() {

  const { user } = useAuth();

  const location = useLocation();

  const esSoloLectura =

    user?.rol === 'Usuario' || location.pathname.startsWith('/user/');



  const [productos, setProductos] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  const [showModal, setShowModal] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [currentProducto, setCurrentProducto] = useState(PRODUCTO_VACIO);

  const [confirmDelete, setConfirmDelete] = useState(null);



  useEffect(() => {

    fetchProductos();

  }, []);



  const fetchProductos = async () => {

    setLoading(true);

    setError('');



    try {

      const lista = await getProductos();

      setProductos(lista);

    } catch (error) {

      setError('Error al cargar los productos');

      console.error('Error:', error);

    } finally {

      setLoading(false);

    }

  };



  const handleCreate = async () => {

    try {

      const response = await createProducto(currentProducto);

      console.log('Producto creado:', response);

      fetchProductos();

      closeModal();

      alert('Producto creado exitosamente');

    } catch (error) {

      console.error('Error al crear:', error);

      alert('Error al crear el producto');

    }

  };



  const handleUpdate = async () => {

    try {

      const response = await updateProducto(currentProducto.idProducto, currentProducto);

      console.log('Producto actualizado:', response);

      fetchProductos();

      closeModal();

      alert('Producto actualizado exitosamente');

    } catch (error) {

      console.error('Error al actualizar:', error);

      alert('Error al actualizar el producto');

    }

  };



  const ejecutarEliminacion = async () => {

    if (!confirmDelete) return;

    const { id, nombre } = confirmDelete;

    setConfirmDelete(null);



    try {

      const response = await deleteProducto(id);

      console.log('Producto eliminado:', response);

      fetchProductos();

      alert(`El producto "${nombre}" fue eliminado correctamente.`);

    } catch (error) {

      console.error('Error al eliminar:', error);

      alert('Error al eliminar el producto');

    }

  };



  const solicitarEliminacion = (id, nombre) => {

    setConfirmDelete({ id, nombre });

  };



  const openCreateModal = () => {

    if (esSoloLectura) return;

    setIsEditing(false);

    setCurrentProducto(PRODUCTO_VACIO);

    setShowModal(true);

  };



  const openEditModal = (producto) => {

    if (esSoloLectura) return;

    setIsEditing(true);

    setCurrentProducto({

      idProducto: producto.idProducto,

      nombre: producto.nombre,

      referencia: producto.referencia,

      descripcion: producto.descripcion || '',

      precio: producto.precio,

      cantidadStock: producto.cantidadStock,

      nivelMinimoStock: producto.nivelMinimoStock,

      tipoProducto: producto.tipoProducto || producto.categoria || CATEGORIAS_PRODUCTO[0],

    });

    setShowModal(true);

  };



  const closeModal = () => {

    setShowModal(false);

    setCurrentProducto(PRODUCTO_VACIO);

  };



  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setCurrentProducto({

      ...currentProducto,

      [name]: value,

    });

  };



  const handleSubmit = (e) => {

    e.preventDefault();



    if (!currentProducto.nombre || !currentProducto.referencia || !currentProducto.precio) {

      alert('Por favor completa los campos requeridos');

      return;

    }



    if (!currentProducto.cantidadStock && currentProducto.cantidadStock !== 0) {

      alert('Por favor indica el stock del producto');

      return;

    }



    if (isEditing) {

      handleUpdate();

    } else {

      handleCreate();

    }

  };



  const formatPrice = (price) =>

    new Intl.NumberFormat('es-CO', {

      style: 'currency',

      currency: 'COP',

      minimumFractionDigits: 0,

    }).format(price);



  const formatDate = (dateString) =>

    new Date(dateString).toLocaleDateString('es-CO', {

      year: 'numeric',

      month: 'short',

      day: 'numeric',

    });



  return (

    <div style={{ display: 'flex' }}>

      <Sidebar />

      <div className="app-main-content">

        <div className="producto-container">

          <div className="glass-card-producto">

            <div className="producto-header">

              <h1>📦 {esSoloLectura ? 'Consulta de Productos' : 'Gestión de Productos'}</h1>

              <p className="subtitle">

                Casa de Modas A.G —{' '}

                {esSoloLectura ? 'Vista de solo lectura del inventario' : 'Administra tu inventario'}

              </p>

            </div>



            {esSoloLectura && (

              <div className="producto-readonly-banner" role="note">

                Modo consulta: no puedes crear, editar ni eliminar productos.

              </div>

            )}



            {!esSoloLectura && (

              <div className="producto-actions">

                <button className="btn-primary-producto" onClick={openCreateModal}>

                  ➕ Crear Nuevo Producto

                </button>

              </div>

            )}



            {error && <div className="glass-alert error">{error}</div>}



            {loading ? (

              <div className="loading-container">Cargando productos...</div>

            ) : productos.length === 0 ? (

              <div className="glass-alert">

                <p>No hay productos registrados</p>

                {!esSoloLectura && <p>Haz clic en &quot;Crear Nuevo Producto&quot; para comenzar</p>}

              </div>

            ) : (

              <div className="table-container">

                <table className="table-glass">

                  <thead>

                    <tr>

                      <th>ID</th>

                      <th>Nombre</th>

                      <th>Referencia</th>

                      <th>Precio</th>

                      <th>Stock</th>

                      <th>Tipo</th>

                      <th>Fecha</th>

                      {!esSoloLectura && <th>Acciones</th>}

                    </tr>

                  </thead>

                  <tbody>

                    {productos.map((prod) => (

                      <tr key={prod.idProducto}>

                        <td>{prod.idProducto}</td>

                        <td>{prod.nombre}</td>

                        <td>{prod.referencia}</td>

                        <td>{formatPrice(prod.precio)}</td>

                        <td>{prod.cantidadStock}</td>

                        <td>{prod.tipoProducto}</td>

                        <td>{formatDate(prod.fechaRegistro)}</td>

                        {!esSoloLectura && (

                          <td className="acciones-cell">

                            <button className="btn-sm btn-edit action-btn" onClick={() => openEditModal(prod)}>

                              ✏️

                            </button>

                            <button

                              className="btn-sm btn-delete action-btn"

                              onClick={() => solicitarEliminacion(prod.idProducto, prod.nombre)}

                            >

                              🗑️

                            </button>

                          </td>

                        )}

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}



            {showModal && !esSoloLectura && (

              <ModalPortal>

                <div className="modal-overlay" onClick={closeModal}>

                  <div className="modal-content-producto" onClick={(e) => e.stopPropagation()}>

                    <div className="modal-header-producto">

                      <h3>{isEditing ? 'Editar Producto' : 'Crear Nuevo Producto'}</h3>

                      <button type="button" className="btn-close-modal" onClick={closeModal}>

                        ✕

                      </button>

                    </div>



                    <div className="modal-body-producto">

                      <form onSubmit={handleSubmit} className="modal-form">

                        <div className="form-row">

                          <div className="form-group-modal">

                            <label htmlFor="nombre" className="label-required">

                              Nombre

                            </label>

                            <input

                              type="text"

                              id="nombre"

                              name="nombre"

                              value={currentProducto.nombre}

                              onChange={handleInputChange}

                              required

                            />

                          </div>



                          <div className="form-group-modal">

                            <label htmlFor="referencia" className="label-required">

                              Referencia

                            </label>

                            <input

                              type="text"

                              id="referencia"

                              name="referencia"

                              value={currentProducto.referencia}

                              onChange={handleInputChange}

                              required

                            />

                          </div>

                        </div>



                        <div className="form-group-modal">

                          <label htmlFor="descripcion">Descripción</label>

                          <textarea

                            id="descripcion"

                            name="descripcion"

                            value={currentProducto.descripcion}

                            onChange={handleInputChange}

                            rows="3"

                          ></textarea>

                        </div>



                        <div className="form-group-modal">

                          <label htmlFor="precio" className="label-required">

                            Precio

                          </label>

                          <input

                            type="number"

                            id="precio"

                            name="precio"

                            value={currentProducto.precio}

                            onChange={handleInputChange}

                            required

                          />

                        </div>



                        <div className="form-row">

                          <div className="form-group-modal">

                            <label htmlFor="cantidadStock" className="label-required">

                              Stock

                            </label>

                            <input

                              type="number"

                              id="cantidadStock"

                              name="cantidadStock"

                              value={currentProducto.cantidadStock}

                              onChange={handleInputChange}

                              required

                            />

                          </div>



                          <div className="form-group-modal">

                            <label htmlFor="nivelMinimoStock">Stock Mínimo</label>

                            <input

                              type="number"

                              id="nivelMinimoStock"

                              name="nivelMinimoStock"

                              value={currentProducto.nivelMinimoStock}

                              onChange={handleInputChange}

                            />

                          </div>

                        </div>



                        <div className="form-group-modal">

                          <label htmlFor="tipoProducto" className="label-required">

                            Tipo / Categoría

                          </label>

                          <select

                            id="tipoProducto"

                            name="tipoProducto"

                            value={currentProducto.tipoProducto}

                            onChange={handleInputChange}

                            required

                          >

                            {CATEGORIAS_PRODUCTO.map((cat) => (

                              <option key={cat} value={cat}>

                                {cat}

                              </option>

                            ))}

                          </select>

                        </div>



                        <div className="modal-buttons">

                          <button type="button" className="btn-cancel" onClick={closeModal}>

                            Cancelar

                          </button>

                          <button type="submit" className="btn-save">

                            {isEditing ? 'Actualizar' : 'Crear'} Producto

                          </button>

                        </div>

                      </form>

                    </div>

                  </div>

                </div>

              </ModalPortal>

            )}



            <ConfirmDialog

              open={Boolean(confirmDelete)}

              title="Eliminar producto"

              message={

                confirmDelete

                  ? `¿Deseas eliminar "${confirmDelete.nombre}"? Esta acción no se puede deshacer.`

                  : ''

              }

              confirmLabel="Sí, eliminar"

              cancelLabel="Cancelar"

              variant="danger"

              onConfirm={ejecutarEliminacion}

              onCancel={() => setConfirmDelete(null)}

            />

          </div>

        </div>

      </div>

    </div>

  );

}

