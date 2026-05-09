# 🔗 Cómo se conecta el Frontend con el Backend

## Visión General

```
[React Component]
       ↓ llama a
[Service (ej: vueloService.js)]
       ↓ usa
[api.js  ←  Axios]
       ↓ HTTP Request
[Express Backend :3000]
       ↓ pasa por
[Middleware: verifyToken + checkRole]
       ↓ llega al
[Controller (ej: VueloController.js)]
       ↓ consulta
[Sequelize ORM]
       ↓ ejecuta SQL en
[MySQL — AeropuertoProyecto]
       ↑ responde JSON
```

---

## Paso 1 — `api.js`: La conexión base

Este archivo es el **punto único de configuración**. Todo el resto del frontend lo importa.

```js
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // ← URL del backend Express
  withCredentials: true,               // ← CRÍTICO: envía la cookie JWT
  headers: { 'Content-Type': 'application/json' },
});
```

### ¿Por qué `withCredentials: true`?

El backend guarda el JWT en una **cookie httpOnly**.  
Sin `withCredentials: true`, el navegador **bloquea** el envío de cookies entre dominios (o puertos distintos, como `5173` → `3000`).

```
Sin withCredentials:  GET /api/vuelos  →  401 Unauthorized (no hay token)
Con withCredentials:  GET /api/vuelos  →  200 OK ✅
```

---

## Paso 2 — El Interceptor de `api.js`

```js
api.interceptors.response.use(
  (response) => response,      // Si todo va bien, deja pasar la respuesta
  (error) => {
    if (error.response?.status === 401) {
      window.location.href = '/login'; // Token expirado → redirige al login
    }
    return Promise.reject(error);
  }
);
```

El interceptor **captura todos los errores globalmente**. Sin él, tendrías que escribir en cada componente:

```js
// ❌ Sin interceptor — repetitivo y propenso a errores
if (error.response.status === 401) navigate('/login');
```

```js
// ✅ Con interceptor — ocurre automáticamente en cualquier petición
// No tienes que escribir nada extra en los componentes
```

---

## Paso 3 — Los Services: Capa intermedia

Cada service es un **objeto con métodos** que encapsula las llamadas HTTP.

```js
// src/services/vueloService.js
import api from './api';          // Importa la instancia configurada

const VueloService = {
  getAll: async () => {
    const { data } = await api.get('/vuelos'); // GET http://localhost:3000/api/vuelos
    return data;                               // Retorna solo el JSON de la respuesta
  },
};
```

> **¿Por qué no llamar a `axios.get()` directamente desde el componente?**
> Porque si mañana cambia la URL del backend, cambias **un solo archivo** (`api.js`)
> en lugar de buscar en 50 componentes.

---

## Paso 4 — El Componente React usa el Service

```jsx
// src/pages/Vuelos.jsx
import { useEffect, useState } from 'react';
import VueloService from '../services/vueloService';

function Vuelos() {
  const [vuelos, setVuelos] = useState([]);

  useEffect(() => {
    // El componente llama al service, no a Axios directamente
    VueloService.getAll()
      .then(data => setVuelos(data))
      .catch(err => console.error(err));
  }, []);

  return <ul>{vuelos.map(v => <li key={v.ID_Vuelo}>{v.fecha_vuelo}</li>)}</ul>;
}
```

---

## Paso 5 — El Backend recibe la petición

Cuando el frontend hace `GET /api/vuelos`, Express ejecuta:

```
1. app.js          → recibe la petición en el puerto 3000
2. CORS Middleware  → valida que el origen (localhost:5173) está permitido
3. cookieParser()  → lee la cookie "token" de la petición
4. Routes/index.js → determina que /api/vuelos va a vuelo.routes.js
5. verifyToken     → extrae y valida el JWT de la cookie
6. checkRole       → verifica si el rol tiene permiso
7. VueloController → ejecuta findAll() con Sequelize
8. MySQL           → ejecuta SELECT * FROM VUELO
9. JSON Response   → responde con array de vuelos
```

---

## Paso 6 — Flujo completo de autenticación (Login)

```
┌─────────────────────────────────────────────────────────────────────┐
│ 1. Usuario llena el form y hace submit                              │
│                                                                     │
│    AuthService.login({ email_usuario, password })                  │
│            ↓                                                        │
│    POST http://localhost:3000/api/auth/login                        │
│            ↓                                                        │
│    Backend valida email + compara password con bcrypt hash          │
│            ↓                                                        │
│    Backend crea JWT con { id: usuario.ID_Usuario }                  │
│            ↓                                                        │
│    Backend responde:                                                │
│      - Cookie httpOnly "token" = JWT  ← guardada por el navegador  │
│      - Body JSON: { message, token, user: {...} }                   │
│            ↓                                                        │
│ 2. Todas las peticiones siguientes llevan la cookie automáticamente │
│    gracias a withCredentials: true en api.js                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Configuración CORS (por qué funciona)

El backend tiene CORS configurado en `app.js` para aceptar peticiones del frontend:

```js
// Backend: app.js
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true, // ← Permite cookies entre dominios distintos
}));
```

> [!IMPORTANT]
> `credentials: true` en el backend y `withCredentials: true` en el frontend
> deben activarse **juntos**. Si falta uno de los dos, las cookies no viajan.

---

## Resumen de Archivos y su Rol

| Archivo | Rol |
| :--- | :--- |
| `src/services/api.js` | Instancia Axios con URL, cookies e interceptor |
| `src/services/*Service.js` | Un archivo por módulo, abstrae cada endpoint |
| `Backend/app.js` | Servidor Express — CORS, middlewares, rutas |
| `Backend/Middlewares/auth.middleware.js` | `verifyToken` + `checkRole` |
| `Backend/Controllers/*.js` | Lógica de negocio + consultas Sequelize |
| `Backend/Models/*.js` | Definición de tablas y relaciones |

---

## Puertos

| Servicio | Puerto | URL |
| :--- | :--- | :--- |
| Frontend (Vite + React) | `5173` | `http://localhost:5173` |
| Backend (Express) | `3000` | `http://localhost:3000` |
| Swagger UI | `3000` | `http://localhost:3000/docs` |
| MySQL | `3306` | — |
