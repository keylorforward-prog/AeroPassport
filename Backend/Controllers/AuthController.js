'use strict';

/**
 * AuthController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controlador para la autenticación de usuarios.
 * Maneja login, registro y cierre de sesión.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Usuario, UsuarioRol, Rol } = require('../Models/Index');

// ── CONSTANTES ────────────────────────────────────────────────────────────────
// Usamos los IDs solicitados
const ROL_ADMIN_ID = 1;
const ROL_USUARIO_ID = 2;

// ── POST /api/auth/register ───────────────────────────────────────────────────
/**
 * register — Registra un nuevo usuario y le asigna el rol por defecto (Usuario).
 */
const register = async (req, res) => {
  try {
    const { nombre_usuario, apellido_usuario, email_usuario, password, telefono_usuario, fecha_registro } = req.body;

    if (!nombre_usuario || !apellido_usuario || !email_usuario || !password || !fecha_registro) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    // Verificar si el correo ya existe
    const existeUser = await Usuario.findOne({ where: { email_usuario } });
    if (existeUser) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    // Hashear la contraseña antes de guardarla (salt = 10 vueltas)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Crear el usuario con la contraseña cifrada
    const nuevoUsuario = await Usuario.create({
      nombre_usuario,
      apellido_usuario,
      email_usuario,
      password_usuario: hashedPassword,
      telefono_usuario,
      tipo_usuario: 'Pasajero', // Por defecto
      fecha_registro
    });

    // Asignar el rol por defecto: 2 = Usuario
    await UsuarioRol.create({
      ID_Usuario: nuevoUsuario.ID_Usuario,
      ID_Rol: ROL_USUARIO_ID,
      fecha_asignacion: new Date(),
      usuario_activo: true
    });

    return res.status(201).json({ message: 'Usuario registrado exitosamente. Ya puedes iniciar sesión.' });

  } catch (error) {
    console.error('[AuthController.register]', error);
    return res.status(500).json({ message: 'Error al registrar usuario', error: error.message });
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────────
/**
 * login — Autentica al usuario, genera JWT y lo guarda en cookie.
 */
const login = async (req, res) => {
  try {
    const { email_usuario, password } = req.body;

    if (!email_usuario || !password) {
      return res.status(400).json({ message: 'Por favor, ingrese email y contraseña' });
    }

    // 1. Buscar al usuario y traer sus roles asociados para incluirlos en la respuesta
    const usuario = await Usuario.findOne({ 
      where: { email_usuario },
      include: [{
        model: UsuarioRol, as: 'usuarioRoles',
        include: [{ model: Rol, as: 'rol' }]
      }]
    });

    if (!usuario) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // 2. Comparar la contraseña (texto plano vs hash en DB)
    const isMatch = await bcrypt.compare(password, usuario.password_usuario);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // 3. Generar el JWT
    const payload = {
      id: usuario.ID_Usuario,
      // Opcional: Podrías meter los roles aquí, pero es más seguro consultarlos
      // en el middleware checkRole para tener siempre la versión más reciente
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d' // Expira en 1 día por defecto
    });

    // 4. Configurar la Cookie HTTP-Only
    const cookieOptions = {
      httpOnly: true, // Javascript en el cliente (frontend) NO puede leerla
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      sameSite: 'lax', // Protección CSRF básica
      maxAge: 24 * 60 * 60 * 1000 // 1 día en milisegundos
    };

    res.cookie('token', token, cookieOptions);

    // 5. Retornar info básica y el token (útil para pruebas en Swagger)
    return res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token, // ← Agregado para que puedas copiarlo a Swagger
      user: {
        id: usuario.ID_Usuario,
        nombre: usuario.nombre_usuario,
        email: usuario.email_usuario,
        roles: usuario.usuarioRoles.map(ur => ({ id: ur.ID_Rol, nombre: ur.rol.nombre_rol }))
      }
    });

  } catch (error) {
    console.error('[AuthController.login]', error);
    return res.status(500).json({ message: 'Error durante el inicio de sesión', error: error.message });
  }
};

// ── POST /api/auth/logout ─────────────────────────────────────────────────────
/**
 * logout — Limpia la cookie del token.
 */
const logout = async (req, res) => {
  try {
    // Sobrescribir la cookie con una que expira inmediatamente
    res.cookie('token', 'none', {
      expires: new Date(Date.now() + 10 * 1000),
      httpOnly: true
    });

    return res.status(200).json({ message: 'Sesión cerrada exitosamente' });
  } catch (error) {
    console.error('[AuthController.logout]', error);
    return res.status(500).json({ message: 'Error al cerrar sesión', error: error.message });
  }
};

module.exports = {
  register,
  login,
  logout
};
