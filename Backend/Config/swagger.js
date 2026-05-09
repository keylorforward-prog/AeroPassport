// =====================================================
// Config/swagger.js — Configuración de Swagger UI
// =====================================================
// swagger-jsdoc lee los comentarios @openapi de los
// archivos de rutas y genera la documentación automáticamente.
// La UI interactiva queda disponible en: GET /docs
// El JSON crudo queda en:              GET /docs.json
// =====================================================

const path       = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',

    // ── Información general de la API ──────────────────────────────────────────
    info: {
      title      : '✈️ API de Vuelos Aéreos',
      version    : '1.0.0',
      description: `
Documentación interactiva de la API para el sistema de gestión de vuelos aéreos.

## Autenticación
Esta API usa **JWT (JSON Web Token)** guardado en una **cookie httpOnly** por seguridad.

### Pasos para autenticarte en Swagger UI:
1. Ejecuta \`POST /api/auth/login\` con tu email y contraseña.
2. Copia el token del campo \`token\` de la cookie (o si usas Postman, la cookie se maneja automáticamente).
3. Haz clic en el botón **Authorize 🔒** (arriba a la derecha).
4. Ingresa: \`Bearer <tu_token>\`
5. Todos los endpoints protegidos usarán ese token automáticamente.

## Roles del sistema
| ID | Rol | Descripción |
|----|-----|-------------|
| 1  | **Administrador** | Acceso total: gestiona catálogos, usuarios y roles |
| 2  | **Usuario** | Puede buscar vuelos, hacer reservas y gestionar sus pasajes |

## Niveles de acceso
- 🟢 **Público**: No requiere token
- 🟡 **Login**: Requiere estar autenticado (cualquier rol)
- 🔴 **Admin**: Requiere rol de Administrador (ID_Rol = 1)
      `,
      contact: {
        name : 'Vuelos Aéreos Dev Team',
        email: 'dev@vuelosAereos.com',
      },
    },

    // ── Servidor ───────────────────────────────────────────────────────────────
    servers: [
      {
        url        : 'http://localhost:3000/api',
        description: 'Servidor Local de Desarrollo',
      },
    ],

    // ── Tags (grupos visuales en Swagger UI) ───────────────────────────────────
    tags: [
      { name: 'Auth',         description: '🔐 Autenticación: Login, Registro y Logout' },
      { name: 'Aerolíneas',   description: '🏢 Gestión de aerolíneas' },
      { name: 'Aeropuertos',  description: '🛬 Gestión de aeropuertos' },
      { name: 'Aviones',      description: '🛩️ Gestión de la flota de aviones' },
      { name: 'Asientos',     description: '💺 Gestión de asientos por avión' },
      { name: 'Vuelos',       description: '✈️ Gestión de vuelos programados' },
      { name: 'Reservas',     description: '📋 Gestión de reservas de pasajeros' },
      { name: 'Pasajes',      description: '🎫 Gestión de pasajes emitidos' },
      { name: 'Equipajes',    description: '🧳 Gestión de equipaje por pasaje' },
      { name: 'Pagos',        description: '💳 Gestión de pagos de reservas' },
      { name: 'Usuarios',     description: '👤 Gestión de usuarios del sistema' },
      { name: 'Roles',        description: '🎭 Gestión de roles (solo Admin)' },
      { name: 'Usuario-Roles',description: '🔗 Asignación de roles a usuarios (solo Admin)' },
    ],

    // ── Componentes globales: Schemas + Seguridad ──────────────────────────────
    components: {

      // ── Esquema de seguridad: BearerToken ──────────────────────────────────
      // Aunque en producción usamos cookie httpOnly, Swagger UI necesita
      // Bearer para poder probar los endpoints protegidos manualmente.
      // El middleware verifyToken acepta AMBOS métodos.
      securitySchemes: {
        BearerAuth: {
          type        : 'http',
          scheme      : 'bearer',
          bearerFormat: 'JWT',
          description : 'Ingrese el token JWT con el prefijo Bearer. Ejemplo: "Bearer eyJhbGci..."',
        },
      },

      // ── Schemas reutilizables ──────────────────────────────────────────────
      // Definidos aquí para no repetirlos en cada endpoint.
      // Se referencian con: $ref: '#/components/schemas/NombreSchema'
      schemas: {

        // ── Respuesta de error genérica ──────────────────────────────────────
        ErrorResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Descripción del error' },
            error  : { type: 'string', example: 'Detalle técnico del error' },
          },
        },

        // ── AUTH ─────────────────────────────────────────────────────────────
        LoginInput: {
          type    : 'object',
          required: ['email_usuario', 'password'],
          properties: {
            email_usuario: { type: 'string', format: 'email', example: 'admin@vuelos.com' },
            password     : { type: 'string', format: 'password', example: '123456' },
          },
        },
        RegisterInput: {
          type    : 'object',
          required: ['nombre_usuario', 'apellido_usuario', 'email_usuario', 'password', 'fecha_registro'],
          properties: {
            nombre_usuario  : { type: 'string', example: 'Juan' },
            apellido_usuario: { type: 'string', example: 'Pérez' },
            email_usuario   : { type: 'string', format: 'email', example: 'juan@vuelos.com' },
            password        : { type: 'string', format: 'password', example: '123456' },
            telefono_usuario: { type: 'string', example: '+506 8888-8888' },
            fecha_registro  : { type: 'string', format: 'date', example: '2025-05-07' },
          },
        },

        // ── AEROLINEA ─────────────────────────────────────────────────────────
        AerolineaInput: {
          type    : 'object',
          required: ['Nombre_Aerolinea'],
          properties: {
            Nombre_Aerolinea: { type: 'string', example: 'Copa Airlines' },
            codigo_iata     : { type: 'string', example: 'CM' },
            pais_origen     : { type: 'string', example: 'Panamá' },
          },
        },
        AerolineaResponse: {
          type: 'object',
          properties: {
            ID_Aerolinea    : { type: 'integer', example: 1 },
            Nombre_Aerolinea: { type: 'string',  example: 'Copa Airlines' },
            codigo_iata     : { type: 'string',  example: 'CM' },
            pais_origen     : { type: 'string',  example: 'Panamá' },
            Timestamp       : { type: 'string',  format: 'date-time' },
          },
        },

        // ── AEROPUERTO ────────────────────────────────────────────────────────
        AeropuertoInput: {
          type    : 'object',
          required: ['nombre_aeropuerto','codigo_iata_aeropuerto','ciudad_aeropuerto','pais_aeropuerto','zona_horaria'],
          properties: {
            nombre_aeropuerto      : { type: 'string', example: 'Aeropuerto Internacional Juan Santamaría' },
            codigo_iata_aeropuerto : { type: 'string', example: 'SJO' },
            ciudad_aeropuerto      : { type: 'string', example: 'San José' },
            pais_aeropuerto        : { type: 'string', example: 'Costa Rica' },
            zona_horaria           : { type: 'string', example: 'America/Costa_Rica' },
          },
        },
        AeropuertoResponse: {
          type: 'object',
          properties: {
            ID_Aeropuerto          : { type: 'integer', example: 1 },
            nombre_aeropuerto      : { type: 'string',  example: 'Aeropuerto Internacional Juan Santamaría' },
            codigo_iata_aeropuerto : { type: 'string',  example: 'SJO' },
            ciudad_aeropuerto      : { type: 'string',  example: 'San José' },
            pais_aeropuerto        : { type: 'string',  example: 'Costa Rica' },
            zona_horaria           : { type: 'string',  example: 'America/Costa_Rica' },
            timestamp              : { type: 'string',  format: 'date-time' },
          },
        },

        // ── AVION ─────────────────────────────────────────────────────────────
        AvionInput: {
          type    : 'object',
          required: ['ID_Aerolinea','modelo_avion','capacida_economica','capacidad_primera','estado_avion'],
          properties: {
            ID_Aerolinea       : { type: 'integer', example: 1 },
            modelo_avion       : { type: 'string',  example: 'Boeing 737-800' },
            capacida_economica : { type: 'integer', example: 150 },
            capacidad_primera  : { type: 'integer', example: 20 },
            estado_avion       : { type: 'string',  example: 'Disponible', enum: ['Disponible','Mantenimiento','En Revisión','Atraso'] },
          },
        },
        AvionResponse: {
          type: 'object',
          properties: {
            ID_Avion           : { type: 'integer', example: 1 },
            ID_Aerolinea       : { type: 'integer', example: 1 },
            modelo_avion       : { type: 'string',  example: 'Boeing 737-800' },
            capacida_economica : { type: 'integer', example: 150 },
            capacidad_primera  : { type: 'integer', example: 20 },
            estado_avion       : { type: 'string',  example: 'Disponible' },
            timestamp          : { type: 'string',  format: 'date-time' },
          },
        },

        // ── ASIENTO ───────────────────────────────────────────────────────────
        AsientoInput: {
          type    : 'object',
          required: ['ID_Avion','numero_asiento','clase_asiento'],
          properties: {
            ID_Avion           : { type: 'integer', example: 1 },
            numero_asiento     : { type: 'string',  example: '12A' },
            clase_asiento      : { type: 'string',  example: 'Económica', enum: ['Económica','Primera','Business'] },
            disponible_asiento : { type: 'boolean', example: true },
          },
        },
        AsientoResponse: {
          type: 'object',
          properties: {
            ID_Asiento         : { type: 'integer', example: 1 },
            ID_Avion           : { type: 'integer', example: 1 },
            numero_asiento     : { type: 'string',  example: '12A' },
            clase_asiento      : { type: 'string',  example: 'Económica' },
            disponible_asiento : { type: 'boolean', example: true },
            timestamp          : { type: 'string',  format: 'date-time' },
          },
        },

        // ── VUELO ─────────────────────────────────────────────────────────────
        VueloInput: {
          type    : 'object',
          required: ['ID_Aerolinea','ID_Avion','ID_Aeropuerto_Origen','ID_Aeropuerto_Destino','numero_vuelo','salida_programada','llegada_programada','estado_vuelo','preciobase_vuelo','fecha_vuelo'],
          properties: {
            ID_Aerolinea          : { type: 'integer', example: 1 },
            ID_Avion              : { type: 'integer', example: 1 },
            ID_Aeropuerto_Origen  : { type: 'integer', example: 1 },
            ID_Aeropuerto_Destino : { type: 'integer', example: 2 },
            numero_vuelo          : { type: 'string',  example: 'LR-301' },
            salida_programada     : { type: 'string',  format: 'date-time', example: '2025-06-15T08:00:00Z' },
            llegada_programada    : { type: 'string',  format: 'date-time', example: '2025-06-15T10:30:00Z' },
            estado_vuelo          : { type: 'string',  example: 'Pendiente', enum: ['Pendiente','En Curso','Atrasado','Abordando','Cancelado'] },
            preciobase_vuelo      : { type: 'number',  example: 150.00 },
            fecha_vuelo           : { type: 'string',  format: 'date', example: '2025-06-15' },
          },
        },
        VueloResponse: {
          type: 'object',
          properties: {
            ID_Vuelo              : { type: 'integer', example: 1 },
            ID_Aerolinea          : { type: 'integer', example: 1 },
            ID_Avion              : { type: 'integer', example: 1 },
            ID_Aeropuerto_Origen  : { type: 'integer', example: 1 },
            ID_Aeropuerto_Destino : { type: 'integer', example: 2 },
            numero_vuelo          : { type: 'string',  example: 'LR-301' },
            salida_programada     : { type: 'string',  format: 'date-time' },
            llegada_programada    : { type: 'string',  format: 'date-time' },
            estado_vuelo          : { type: 'string',  example: 'Pendiente' },
            preciobase_vuelo      : { type: 'number',  example: 150.00 },
            fecha_vuelo           : { type: 'string',  format: 'date' },
            Timestamp             : { type: 'string',  format: 'date-time' },
          },
        },

        // ── RESERVA ───────────────────────────────────────────────────────────
        ReservaInput: {
          type    : 'object',
          required: ['ID_Usuario','ID_Vuelo','fecha_reserva','estado_reserva','precio_total_reser','codigo_reserva'],
          properties: {
            ID_Usuario        : { type: 'integer', example: 1 },
            ID_Vuelo          : { type: 'integer', example: 1 },
            fecha_reserva     : { type: 'string',  format: 'date-time', example: '2025-05-07T10:00:00Z' },
            estado_reserva    : { type: 'string',  example: 'Confirmada', enum: ['Confirmada','Pendiente','Cancelada'] },
            precio_total_reser: { type: 'number',  example: 300.00 },
            codigo_reserva    : { type: 'string',  example: 'RES-ABC123' },
          },
        },
        ReservaResponse: {
          type: 'object',
          properties: {
            ID_Reserva        : { type: 'integer', example: 1 },
            ID_Usuario        : { type: 'integer', example: 1 },
            ID_Vuelo          : { type: 'integer', example: 1 },
            fecha_reserva     : { type: 'string',  format: 'date-time' },
            estado_reserva    : { type: 'string',  example: 'Confirmada' },
            precio_total_reser: { type: 'number',  example: 300.00 },
            codigo_reserva    : { type: 'string',  example: 'RES-ABC123' },
            timestamp         : { type: 'string',  format: 'date-time' },
          },
        },

        // ── PASAJE ────────────────────────────────────────────────────────────
        PasajeInput: {
          type    : 'object',
          required: ['ID_Reserva','ID_Asiento','ID_Usuario'],
          properties: {
            ID_Reserva  : { type: 'integer', example: 1 },
            ID_Asiento  : { type: 'integer', example: 5 },
            ID_Usuario  : { type: 'integer', example: 1 },
            clase_pasaje: { type: 'string',  example: 'Económica' },
            precio_pasaje:{ type: 'number',  example: 150.00 },
          },
        },
        PasajeResponse: {
          type: 'object',
          properties: {
            ID_Pasaje   : { type: 'integer', example: 1 },
            ID_Reserva  : { type: 'integer', example: 1 },
            ID_Asiento  : { type: 'integer', example: 5 },
            ID_Usuario  : { type: 'integer', example: 1 },
            clase_pasaje: { type: 'string',  example: 'Económica' },
            precio_pasaje:{ type: 'number',  example: 150.00 },
            timestamp   : { type: 'string',  format: 'date-time' },
          },
        },

        // ── EQUIPAJE ──────────────────────────────────────────────────────────
        EquipajeInput: {
          type    : 'object',
          required: ['ID_Pasaje'],
          properties: {
            ID_Pasaje      : { type: 'integer', example: 1 },
            peso_kg        : { type: 'number',  example: 23.5 },
            tipo_equipaje  : { type: 'string',  example: 'Bodega', enum: ['Mano','Bodega','Especial'] },
            estado_equipaje: { type: 'string',  example: 'Registrado', enum: ['Registrado','En bodega','Entregado'] },
            etiqueta_pasaje: { type: 'string',  example: 'EQ-001XYZ' },
          },
        },
        EquipajeResponse: {
          type: 'object',
          properties: {
            ID_Equipaje    : { type: 'integer', example: 1 },
            ID_Pasaje      : { type: 'integer', example: 1 },
            peso_kg        : { type: 'number',  example: 23.5 },
            tipo_equipaje  : { type: 'string',  example: 'Bodega' },
            estado_equipaje: { type: 'string',  example: 'Registrado' },
            etiqueta_pasaje: { type: 'string',  example: 'EQ-001XYZ' },
            timestamp      : { type: 'string',  format: 'date-time' },
          },
        },

        // ── PAGO ──────────────────────────────────────────────────────────────
        PagoInput: {
          type    : 'object',
          required: ['ID_Reserva','fecha_pago','monto_pago','metodo_pago','estado_pago'],
          properties: {
            ID_Reserva     : { type: 'integer', example: 1 },
            fecha_pago     : { type: 'string',  format: 'date-time', example: '2025-05-07T10:30:00Z' },
            monto_pago     : { type: 'number',  example: 300.00 },
            metodo_pago    : { type: 'string',  example: 'Tarjeta', enum: ['Tarjeta','Transferencia','Efectivo'] },
            estado_pago    : { type: 'string',  example: 'Pagado', enum: ['Pagado','Pendiente','Anulado'] },
            referencia_pago: { type: 'string',  example: 'TXN-98765' },
          },
        },
        PagoResponse: {
          type: 'object',
          properties: {
            ID_Pago        : { type: 'integer', example: 1 },
            ID_Reserva     : { type: 'integer', example: 1 },
            fecha_pago     : { type: 'string',  format: 'date-time' },
            monto_pago     : { type: 'number',  example: 300.00 },
            metodo_pago    : { type: 'string',  example: 'Tarjeta' },
            estado_pago    : { type: 'string',  example: 'Pagado' },
            referencia_pago: { type: 'string',  example: 'TXN-98765' },
            Timestamp      : { type: 'string',  format: 'date-time' },
          },
        },

        // ── USUARIO ───────────────────────────────────────────────────────────
        UsuarioInput: {
          type    : 'object',
          required: ['nombre_usuario','apellido_usuario','email_usuario','password','fecha_registro'],
          properties: {
            nombre_usuario  : { type: 'string', example: 'Juan' },
            apellido_usuario: { type: 'string', example: 'Pérez' },
            email_usuario   : { type: 'string', format: 'email', example: 'juan@vuelos.com' },
            password        : { type: 'string', format: 'password', example: '123456' },
            telefono_usuario: { type: 'string', example: '+506 8888-8888' },
            tipo_usuario    : { type: 'string', example: 'Pasajero' },
            fecha_registro  : { type: 'string', format: 'date', example: '2025-05-07' },
          },
        },
        UsuarioResponse: {
          type: 'object',
          properties: {
            ID_Usuario      : { type: 'integer', example: 1 },
            nombre_usuario  : { type: 'string',  example: 'Juan' },
            apellido_usuario: { type: 'string',  example: 'Pérez' },
            email_usuario   : { type: 'string',  example: 'juan@vuelos.com' },
            telefono_usuario: { type: 'string',  example: '+506 8888-8888' },
            tipo_usuario    : { type: 'string',  example: 'Pasajero' },
            fecha_registro  : { type: 'string',  format: 'date' },
            timestamp       : { type: 'string',  format: 'date-time' },
          },
        },

        // ── ROL ───────────────────────────────────────────────────────────────
        RolInput: {
          type    : 'object',
          required: ['nombre_rol'],
          properties: {
            nombre_rol    : { type: 'string',  example: 'Supervisor' },
            descripcion_rol:{ type: 'string',  example: 'Supervisores de operaciones' },
            activo        : { type: 'boolean', example: true },
          },
        },
        RolResponse: {
          type: 'object',
          properties: {
            ID_Rol        : { type: 'integer', example: 1 },
            nombre_rol    : { type: 'string',  example: 'Administrador' },
            descripcion_rol:{ type: 'string',  example: 'Acceso total al sistema' },
            activo        : { type: 'boolean', example: true },
            timestamp     : { type: 'string',  format: 'date-time' },
          },
        },

        // ── USUARIO_ROL ───────────────────────────────────────────────────────
        UsuarioRolInput: {
          type    : 'object',
          required: ['ID_Usuario','ID_Rol','fecha_asignacion'],
          properties: {
            ID_Usuario      : { type: 'integer', example: 1 },
            ID_Rol          : { type: 'integer', example: 2, description: '1=Admin, 2=Usuario' },
            fecha_asignacion: { type: 'string',  format: 'date', example: '2025-05-07' },
            usuario_activo  : { type: 'boolean', example: true },
          },
        },
        UsuarioRolResponse: {
          type: 'object',
          properties: {
            ID_Usuario_Rol  : { type: 'integer', example: 1 },
            ID_Usuario      : { type: 'integer', example: 1 },
            ID_Rol          : { type: 'integer', example: 2 },
            fecha_asignacion: { type: 'string',  format: 'date' },
            usuario_activo  : { type: 'boolean', example: true },
            timestamp       : { type: 'string',  format: 'date-time' },
          },
        },

      }, // fin schemas
    },   // fin components

    // ── Seguridad global ───────────────────────────────────────────────────────
    // Aplica BearerAuth a todos los endpoints por defecto.
    // Los endpoints públicos sobrescriben con: security: []
    security: [{ BearerAuth: [] }],

  }, // fin definition

  // Archivos donde swagger-jsdoc buscará los comentarios @openapi
  apis: [path.join(__dirname, '../Routes/*.js')],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
