
import React, { createContext, useState, useEffect } from 'react';
import { USUARIOS_MOCK } from '../services/mockData.js';
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    console.log('📦 AuthContext - Leyendo localStorage:', { savedToken, savedUser });

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
        console.log('✅ Usuario restaurado:', JSON.parse(savedUser));
      } catch (error) {
        console.error('❌ Error parseando usuario:', error);
      }
    }
    
    setLoading(false);
  }, []);

  // TODO: BACKEND → POST /api/auth/login
  const login = async (usuario, contrasea) => {
    try {
      const encontrado = USUARIOS_MOCK.find(
        (u) => u.usuario === usuario && u.contrasea === contrasea && u.estado === 1
      );

      if (encontrado) {
        const { contrasea: _, ...usuarioSinClave } = encontrado;
        const token = `mock-token-${encontrado.idUsuario}`;

        console.log('✅ Login exitoso. Usuario:', usuarioSinClave);

        setUser(usuarioSinClave);
        setToken(token);
        setIsAuthenticated(true);

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(usuarioSinClave));

        console.log('💾 Guardado en localStorage:', { token, usuario: usuarioSinClave });

        return { success: true, usuario: usuarioSinClave };
      }

      console.warn('⚠️ Login falló: Credenciales inválidas');
      return { success: false, message: 'Credenciales inválidas' };
    } catch (error) {
      console.error('❌ Error en login:', error);
      return { success: false, message: 'Error de conexión' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('🚪 Logout exitoso');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
