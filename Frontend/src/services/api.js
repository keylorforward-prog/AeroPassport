// =====================================================
// services/api.js — Instancia base de Axios
// =====================================================
// Este archivo es el ÚNICO punto donde se configura
// la conexión con el backend. Todos los demás services
// importan esta instancia, no Axios directamente.
//
// Por qué withCredentials: true?
//   → El backend usa cookies httpOnly para el JWT.
//     Sin esta opción, el navegador NO enviaría la
//     cookie en cada petición y todas las rutas
//     protegidas devolverían 401.
//
// Por qué no ponemos el token en los headers aquí?
//   → En Swagger se usa Bearer, pero en la app React
//     la autenticación viaja en la cookie automáticamente.
// =====================================================

import axios from 'axios';

// URL base del backend. Cambia esto en producción.
const BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: BASE_URL,

  // Enviar cookies (cookie httpOnly del JWT) en cada petición
  withCredentials: true,

  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Interceptor de respuesta ─────────────────────────
// Capturamos errores globales para no repetir lógica
// en cada service.
api.interceptors.response.use(
  // Si la respuesta es exitosa, la dejamos pasar sin modificar
  (response) => response,

  // Si hay un error...
  (error) => {
    // 401 Unauthorized → el token expiró o no existe.
    // Redirigimos al login sin que cada component lo tenga que manejar.
    if (error.response?.status === 401) {
      // Evitamos redirigir si ya estamos en /login (bucle infinito)
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Rechazamos la promesa para que el .catch() de cada service
    // también pueda manejar el error si lo necesita
    return Promise.reject(error);
  }
);

export default api;
