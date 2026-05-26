import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import Hamburger from './Hamburger/Hamburger.jsx';
import './Sidebar.css';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Cierra el drawer al cambiar de ruta en móvil
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const menuItems = {
    Administrador: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/admin/usuarios', label: 'Gestión Usuarios', icon: '👥' },
      { path: '/admin/productos', label: 'Productos', icon: '📦' },
      { path: '/admin/ventas', label: '🛒 Ventas', icon: '🛒' },
    ],
    Usuario: [
      { path: '/user/dashboard', label: 'Dashboard', icon: '📊' },
      { path: '/user/productos', label: 'Productos', icon: '📦' },
      { path: '/user/ventas', label: 'Ventas', icon: '🛒' },
    ],
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const items = menuItems[user?.rol] || [];

  return (
    <>
      <Hamburger open={open} onToggle={() => setOpen((prev) => !prev)} />

      {open && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Cerrar menú"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        <div className="sidebar-header">
          <h2>👗 CDMAG</h2>
          <p className="user-role">
            {user?.rol === 'Administrador' ? '🔐 Admin' : '👤 Usuario'}
          </p>
        </div>

        <nav className="sidebar-nav">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item ${
                location.pathname === item.path ? 'active' : ''
              }`}
              onClick={() => setOpen(false)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>👤 {user?.nombre}</p>
          <p className="email">{user?.correo}</p>
          <button type="button" className="logout-btn" onClick={handleLogout}>
            🚪 Cerrar Sesión
          </button>
        </div>
      </aside>
    </>
  );
}
