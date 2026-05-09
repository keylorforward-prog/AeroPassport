'use strict';

/**
 * Middlewares de Autenticación y Autorización
 * ─────────────────────────────────────────────────────────────────────────────
 * Contiene los middlewares para:
 * 1. Verificar el token JWT (verifyToken)
 * 2. Verificar los roles del usuario (checkRole)
 * ─────────────────────────────────────────────────────────────────────────────
 */

const jwt = require('jsonwebtoken');
const { Usuario, UsuarioRol, Rol } = require('../Models/Index');

/**
 * Middleware para verificar si el usuario tiene un token válido
 * Revisa en las cookies (gracias a cookie-parser) o en el header Authorization.
 */
const verifyToken = async (req, res, next) => {
  try {
    // 1. Obtener el token (priorizar cookie, luego header Authorization)
    let token = req.cookies.token;

    if (!token && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: 'Acceso denegado: No se proporcionó un token.' });
    }

    // 2. Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 3. Guardar info del usuario en request para siguientes funciones
    req.userId = decoded.id; 
    
    next(); // Pasar al siguiente controlador o middleware
  } catch (error) {
    console.error('[verifyToken] Error:', error.message);
    return res.status(401).json({ message: 'Token inválido o expirado.', error: error.message });
  }
};

/**
 * Middleware para verificar si el usuario logueado tiene alguno de los roles requeridos.
 * @param {Array<number>} rolesPermitidos - Array con los ID de los roles permitidos. Ej: [1] (Admin), [1, 2] (Admin o Usuario)
 * NOTA DE ROLES:
 * ID_Rol 1 = Administrador
 * ID_Rol 2 = Usuario
 */
const checkRole = (rolesPermitidos) => {
  return async (req, res, next) => {
    try {
      // req.userId ya existe gracias a verifyToken que siempre se ejecuta antes
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: 'No se ha verificado la identidad del usuario.' });
      }

      // Buscar todos los roles asignados a este usuario
      const asignaciones = await UsuarioRol.findAll({
        where: { ID_Usuario: userId, usuario_activo: true }
      });

      // Extraer solo los IDs de los roles que tiene el usuario
      const rolesDelUsuario = asignaciones.map(a => a.ID_Rol);

      // Verificar si alguno de los roles del usuario está dentro de los permitidos
      const tienePermiso = rolesDelUsuario.some(rolId => rolesPermitidos.includes(rolId));

      if (!tienePermiso) {
        return res.status(403).json({ 
          message: 'Acceso denegado: No tienes los permisos necesarios para realizar esta acción.' 
        });
      }

      // Si pasa la validación, continuar
      next();
    } catch (error) {
      console.error('[checkRole] Error:', error.message);
      return res.status(500).json({ message: 'Error interno al verificar roles', error: error.message });
    }
  };
};

module.exports = {
  verifyToken,
  checkRole
};
