# 📋 Plan de Controllers — Vuelos Aereos API

## Panorama general de los modelos

| # | Modelo | Tabla | PK | FK(s) | Campos clave |
|---|--------|-------|----|-------|--------------|
| 1 | **Aerolinea** | `AEROLINEA` | `ID_Aerolinea` | — | `Nombre_Aerolinea`, `codigo_iata`, `pais_origen` |
| 2 | **Aeropuerto** | `AEROPUERTO` | `ID_Aeropuerto` | — | `nombre_aeropuerto`, `codigo_iata_aeropuerto`, `ciudad_aeropuerto`, `pais_aeropuerto`, `zona_horaria` |
| 3 | **Rol** | `ROL` | `ID_Rol` | — | `nombre_rol`, `descripcion_rol`, `activo` |
| 4 | **Usuario** | `USUARIO` | `ID_Usuario` | — | `nombre_usuario`, `apellido_usuario`, `email_usuario`, `telefono_usuario`, `tipo_usuario`, `fecha_registro` |
| 5 | **UsuarioRol** | `USUARIO_ROL` | `ID_Usuario_Rol` | `ID_Usuario`, `ID_Rol` | `fecha_asignacion`, `usuario_activo` |
| 6 | **Avion** | `AVION` | `ID_Avion` | `ID_Aerolinea` | `modelo_avion`, `capacida_economica`, `capacidad_primera`, `estado_avion` |
| 7 | **Asiento** | `ASIENTO` | `ID_Asiento` | `ID_Avion` | `numero_asiento`, `clase_asiento`, `disponible_asiento` |
| 8 | **Vuelo** | `VUELO` | `ID_Vuelo` | `ID_Aerolinea`, `ID_Avion`, `ID_Aeropuerto_Origen`, `ID_Aeropuerto_Destino` | `numero_vuelo`, `salida_programada`, `llegada_programada`, `estado_vuelo`, `preciobase_vuelo`, `fecha_vuelo` |
| 9 | **Reserva** | `RESERVA` | `ID_Reserva` | `ID_Usuario`, `ID_Vuelo` | `fecha_reserva`, `estado_reserva`, `precio_total_reser`, `codigo_reserva` |
| 10 | **Pasaje** | `PASAJE` | `ID_Pasaje` | `ID_Reserva`, `ID_Asiento`, `ID_Usuario` | `clase_pasaje`, `precio_pasaje` |
| 11 | **Equipaje** | `EQUIPAJE` | `ID_Equipaje` | `ID_Pasaje` | `peso_kg`, `tipo_equipaje`, `estado_equipaje`, `etiqueta_pasaje` |
| 12 | **Pago** | `PAGO` | `ID_Pago` | `ID_Reserva` | `fecha_pago`, `monto_pago`, `metodo_pago`, `estado_pago`, `referencia_pago` |

---

## Árbol de relaciones (jerarquía de dependencias)

```
Aerolinea
 ├── Avion (FK: ID_Aerolinea)
 │    ├── Asiento (FK: ID_Avion)
 │    │    └── Pasaje (FK: ID_Asiento)
 │    │         └── Equipaje (FK: ID_Pasaje)
 │    └── Vuelo (FK: ID_Avion + ID_Aerolinea + 2x Aeropuerto)
 │         └── Reserva (FK: ID_Vuelo + ID_Usuario)
 │              ├── Pasaje (FK: ID_Reserva)
 │              └── Pago (FK: ID_Reserva)
Aeropuerto ────── Vuelo (como origen y como destino)
Rol
 └── UsuarioRol (FK: ID_Rol + ID_Usuario)
Usuario
 ├── UsuarioRol
 ├── Reserva
 └── Pasaje
```

---

## Operaciones CRUD por controller

Cada controller implementa exactamente **5 funciones**:

| Función | Verbo HTTP | Ruta | Código éxito |
|---------|-----------|------|--------------|
| `getAll` | `GET` | `/api/<recurso>` | `200` |
| `getById` | `GET` | `/api/<recurso>/:id` | `200` |
| `create` | `POST` | `/api/<recurso>` | `201` |
| `update` | `PUT` | `/api/<recurso>/:id` | `200` |
| `remove` | `DELETE` | `/api/<recurso>/:id` | `200` |

---

## Controllers a crear (12 archivos)

| Archivo | Ruta API | Eager Loading (includes) |
|---------|----------|--------------------------|
| `AerolineaController.js` | `/api/aerolineas` | `aviones`, `vuelos` |
| `AeropuertoController.js` | `/api/aeropuertos` | `vuelosOrigen`, `vuelosDestino` |
| `RolController.js` | `/api/roles` | `usuarioRoles` |
| `UsuarioController.js` | `/api/usuarios` | `usuarioRoles` → `rol`, `reservas`, `pasajes` |
| `UsuarioRolController.js` | `/api/usuario-roles` | `usuario`, `rol` |
| `AvionController.js` | `/api/aviones` | `aerolinea`, `asientos`, `vuelos` |
| `AsientoController.js` | `/api/asientos` | `avion` → `aerolinea` |
| `VueloController.js` | `/api/vuelos` | `aerolinea`, `avion`, `aeropuertoOrigen`, `aeropuertoDestino`, `reservas` |
| `ReservaController.js` | `/api/reservas` | `usuario`, `vuelo`, `pasajes`, `pagos` |
| `PasajeController.js` | `/api/pasajes` | `reserva`, `asiento`, `usuario`, `equipajes` |
| `EquipajeController.js` | `/api/equipajes` | `pasaje` → `reserva` |
| `PagoController.js` | `/api/pagos` | `reserva` → `vuelo` + `usuario` |

---

## Convenciones de código

1. **Patrón MVC** — controllers completamente separados de los models
2. **Imports** desde `../Models/Index.js` (un único punto de verdad)
3. **Manejo de errores** con `try/catch` en cada función
4. **Eager Loading** con `include: [{ model, as }]` para relaciones
5. **Comentarios** JSDoc en cada función + comentarios inline en puntos clave
6. **Códigos HTTP**:
   - `200` → OK (listar, obtener, actualizar, eliminar)
   - `201` → Created (crear)
   - `404` → Not Found
   - `400` → Bad Request
   - `500` → Internal Server Error

---

## Estado de implementación

- [x] Fase 1: Revisar modelos y asociaciones ✅
- [x] Fase 2: Crear plan ✅
- [x] Fase 3: Crear los 12 controllers ✅
- [x] Fase 4: Llenar `Routes/index.js` ✅ — 60 rutas REST activas
