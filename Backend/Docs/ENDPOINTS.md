# 📋 Documentación de Endpoints - API Vuelos Aéreos

Esta es la lista completa de rutas disponibles en la API, organizadas por módulo. Todas las rutas (excepto las de Auth) requieren autenticación mediante JWT.

## 🔐 Autenticación (Auth)
Rutas para gestionar el acceso al sistema.

| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registro de nuevo usuario (Rol: Pasajero) | Público |
| `POST` | `/api/auth/login` | Inicio de sesión (Genera Cookie y Token) | Público |
| `POST` | `/api/auth/logout` | Cierre de sesión (Limpia Cookie) | Público |

---

## ✈️ Aerolíneas
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/aerolineas` | Listar todas las aerolíneas | Autenticado |
| `GET` | `/api/aerolineas/:id` | Obtener una aerolínea por ID | Autenticado |
| `POST` | `/api/aerolineas` | Crear una nueva aerolínea | Solo Admin |
| `PUT` | `/api/aerolineas/:id` | Actualizar una aerolínea | Solo Admin |
| `DELETE` | `/api/aerolineas/:id` | Eliminar una aerolínea | Solo Admin |

---

## 🏛️ Aeropuertos
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/aeropuertos` | Listar todos los aeropuertos | Autenticado |
| `GET` | `/api/aeropuertos/:id` | Obtener un aeropuerto por ID | Autenticado |
| `POST` | `/api/aeropuertos` | Crear un nuevo aeropuerto | Solo Admin |
| `PUT` | `/api/aeropuertos/:id` | Actualizar un aeropuerto | Solo Admin |
| `DELETE` | `/api/aeropuertos/:id` | Eliminar un aeropuerto | Solo Admin |

---

## 🚀 Aviones
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/aviones` | Listar todos los aviones | Autenticado |
| `GET` | `/api/aviones/:id` | Obtener un avión por ID | Autenticado |
| `POST` | `/api/aviones` | Registrar un nuevo avión | Solo Admin |
| `PUT` | `/api/aviones/:id` | Actualizar datos de un avión | Solo Admin |
| `DELETE` | `/api/aviones/:id` | Eliminar un avión | Solo Admin |

---

## 💺 Asientos
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/asientos` | Listar todos los asientos | Autenticado |
| `GET` | `/api/asientos/:id` | Obtener un asiento por ID | Autenticado |
| `POST` | `/api/asientos` | Crear un asiento | Solo Admin |
| `PUT` | `/api/asientos/:id` | Actualizar un asiento | Solo Admin |
| `DELETE` | `/api/asientos/:id` | Eliminar un asiento | Solo Admin |

---

## 📅 Vuelos
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/vuelos` | Listar todos los vuelos | Autenticado |
| `GET` | `/api/vuelos/:id` | Obtener detalles de un vuelo | Autenticado |
| `POST` | `/api/vuelos` | Programar un nuevo vuelo | Solo Admin |
| `PUT` | `/api/vuelos/:id` | Actualizar un vuelo | Solo Admin |
| `DELETE` | `/api/vuelos/:id` | Cancelar/Eliminar un vuelo | Solo Admin |

---

## 📑 Reservas
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/reservas` | Listar todas las reservas | Autenticado |
| `GET` | `/api/reservas/:id` | Ver detalles de una reserva | Autenticado |
| `POST` | `/api/reservas` | Crear una nueva reserva | Autenticado |
| `PUT` | `/api/reservas/:id` | Modificar una reserva | Autenticado |
| `DELETE` | `/api/reservas/:id` | Cancelar una reserva | Autenticado |

---

## 🎟️ Pasajes (Tickets)
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/pasajes` | Listar todos los pasajes | Autenticado |
| `GET` | `/api/pasajes/:id` | Ver detalles de un pasaje | Autenticado |
| `POST` | `/api/pasajes` | Emitir un nuevo pasaje | Autenticado |
| `PUT` | `/api/pasajes/:id` | Actualizar un pasaje | Autenticado |
| `DELETE` | `/api/pasajes/:id` | Anular un pasaje | Autenticado |

---

## 🧳 Equipaje
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/equipajes` | Listar todo el equipaje registrado | Autenticado |
| `GET` | `/api/equipajes/:id` | Ver detalles de un equipaje | Autenticado |
| `POST` | `/api/equipajes` | Registrar equipaje | Autenticado |
| `PUT` | `/api/equipajes/:id` | Actualizar info de equipaje | Autenticado |
| `DELETE` | `/api/equipajes/:id` | Eliminar registro de equipaje | Autenticado |

---

## 💳 Pagos
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/pagos` | Listar historial de pagos | Autenticado |
| `GET` | `/api/pagos/:id` | Ver detalles de un pago | Autenticado |
| `POST` | `/api/pagos` | Procesar un nuevo pago | Autenticado |
| `PUT` | `/api/pagos/:id` | Actualizar registro de pago | Autenticado |
| `DELETE` | `/api/pagos/:id` | Eliminar registro de pago | Autenticado |

---

## 👥 Usuarios y Roles
| Método | Endpoint | Descripción | Acceso |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/usuarios` | Listar todos los usuarios | Solo Admin |
| `GET` | `/api/usuarios/:id` | Obtener perfil de usuario | Autenticado |
| `PUT` | `/api/usuarios/:id` | Actualizar perfil de usuario | Autenticado |
| `GET` | `/api/roles` | Listar roles disponibles | Solo Admin |
| `POST` | `/api/usuario-roles` | Asignar un rol a un usuario | Solo Admin |

---

## 📝 Notas
*   **Base URL**: `http://localhost:3000`
*   **Documentación Interactiva**: `http://localhost:3000/docs`
*   **Seguridad**: Todas las rutas protegidas requieren el encabezado `Authorization: Bearer <token>` o la cookie `token`.
