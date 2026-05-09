# ¿Cómo funciona JWT en Vuelos Aéreos? 🛫

JWT (JSON Web Token) es el estándar que usamos para saber **quién** está haciendo una petición y **qué permisos** tiene. 

Aquí te explico de forma sencilla, paso a paso, cómo funciona en nuestro proyecto.

---

## 1. El Flujo de Inicio de Sesión (Login)

Cuando un usuario quiere entrar al sistema, va a la ruta `POST /api/auth/login`.

1. **Recibe Credenciales:** El servidor recibe el `email_usuario` y `password`.
2. **Busca y Compara:** Busca el email en la tabla `USUARIO` y usa `bcrypt` para comparar la contraseña (que está encriptada).
3. **Firma el JWT:** Si todo es correcto, el servidor **crea un Token**. Es como imprimir una "pulsera de entrada" digital. Dentro de esa pulsera guarda el `ID_Usuario`. 
4. **Guarda en Cookie:** En lugar de darle el Token en la mano al cliente (que podría perderlo o podrían robárselo fácilmente con JavaScript), el servidor lo guarda en una **Cookie `httpOnly`**. 
   * *`httpOnly` significa que ni siquiera el propio frontend puede leer el token, pero el navegador lo enviará automáticamente en cada futura petición al servidor.*

---

## 2. Los Guardias de Seguridad (Middlewares)

Ahora el usuario ya tiene su cookie, y quiere hacer algo en la API, por ejemplo: Crear un Vuelo (`POST /api/vuelos`).

Aquí entran los **Middlewares** (los guardias en la puerta), que se configuran en `Middlewares/auth.middleware.js`.

### Guardia 1: `verifyToken`
Este guardia se asegura de que tengas la "pulsera" (el token) y que sea original.

```javascript
// Así se ve en la ruta:
router.post('/', verifyToken, create);
```

* **Qué hace:** Revisa las cookies del navegador. Si encuentra la cookie `token`, intenta descifrarla usando la contraseña secreta (`JWT_SECRET` en el `.env`).
* **Si es falsa o expiró:** Te rechaza con un error `401 Acceso denegado`.
* **Si es real:** Extrae tu `ID_Usuario` de la pulsera, lo anota en `req.userId` (para que los siguientes sepan quién eres), y te deja pasar al siguiente paso.

### Guardia 2: `checkRole`
Este guardia revisa si, además de tener pulsera, estás en la **lista VIP**.

```javascript
// Así se ve en la ruta (1 = Administrador):
router.post('/', verifyToken, checkRole([1]), create);
```

* **Qué hace:** Toma tu `ID_Usuario` (que le pasó el guardia 1) y va a la base de datos a la tabla `USUARIO_ROL`. 
* Pregunta: *"¿Este ID tiene asignado el Rol número 1?"*
* **Si NO lo tiene:** Te rechaza con un error `403 No tienes permisos`.
* **Si SÍ lo tiene:** Te abre la puerta final y permite que se ejecute la función `create` en el controlador.

---

## 3. ¿Cómo quedó protegido cada módulo?

Aplicamos diferentes niveles de seguridad dependiendo del modelo:

| Módulo | Público (Sin login) | Usuarios Registrados (Solo verifyToken) | Administradores (verifyToken + checkRole) |
| :--- | :--- | :--- | :--- |
| **Aerolíneas** | Ver todas o una | - | Crear, Editar, Eliminar |
| **Aeropuertos**| Ver todos o uno | - | Crear, Editar, Eliminar |
| **Aviones** | Ver todos o uno | - | Crear, Editar, Eliminar |
| **Asientos** | Ver todos o uno | - | Crear, Editar, Eliminar |
| **Vuelos** | Buscar y ver vuelos | - | Crear, Editar, Eliminar |
| **Roles** | - | - | **TODO** el módulo |
| **Usuario_Rol**| - | - | **TODO** el módulo |
| **Usuarios** | - | Ver y editar su perfil* | Ver todos, Crear o Eliminar usuarios |
| **Reservas** | - | **TODO** (Hacer, ver, cancelar) | - |
| **Pasajes** | - | **TODO** (Comprar, ver) | - |
| **Equipajes** | - | **TODO** (Registrar, ver) | - |
| **Pagos** | - | **TODO** (Pagar, ver recibos)| - |

*(Nota: La lógica de que un usuario solo pueda editar su propio perfil iría dentro del `UsuarioController`, verificando que `req.userId == req.params.id`)*.

---

## 💡 Resumen Visual

```mermaid
sequenceDiagram
    participant Frontend
    participant verifyToken
    participant checkRole
    participant Controlador

    Frontend->>verifyToken: Petición con Cookie JWT
    
    alt Token Inválido/No existe
        verifyToken-->>Frontend: Error 401: No autorizado
    else Token Válido
        verifyToken->>checkRole: Pasa req.userId
        
        alt No es Admin
            checkRole-->>Frontend: Error 403: Sin permisos
        else Es Admin
            checkRole->>Controlador: Permite el acceso
            Controlador-->>Frontend: Respuesta exitosa (200/201)
        end
    end
```
