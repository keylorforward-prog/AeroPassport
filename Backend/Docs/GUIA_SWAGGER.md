# 🚀 Guía de Pruebas en Swagger (JWT)

Esta guía explica cómo autenticarse y probar las rutas protegidas del backend de **Vuelos Aéreos** utilizando la interfaz de Swagger.

## 1. Credenciales de Prueba (Seeders)

Utiliza estos usuarios que ya están inyectados en la base de datos:

| Rol | Email | Password |
| :--- | :--- | :--- |
| **Administrador** | `admin@vuelos.com` | `Admin123!` |
| **Usuario/Pasajero** | `juan@vuelos.com` | `Usuario123!` |

---

## 2. Pasos para obtener el Token

1.  Abre tu navegador en: `http://localhost:3000/docs`
2.  Busca la sección **Auth** (Etiqueta roja).
3.  Despliega el endpoint `POST /api/auth/login`.
4.  Haz clic en **"Try it out"**.
5.  En el cuerpo (body), ingresa el email y password de uno de los usuarios arriba.
6.  Haz clic en **"Execute"**.
7.  En la respuesta (Server response), busca el campo `"token"`.
8.  **Copia el valor del token** (sin las comillas).

---

## 3. Pasos para Autorizar Swagger

Una vez que tengas el token copiado:

1.  Sube al inicio de la página de Swagger.
2.  Busca el botón azul que dice **"Authorize"** (tiene un candado).
3.  En el cuadro que aparece, pega el token en el campo **Value**.
4.  Haz clic en el botón **Authorize**.
5.  Haz clic en **Close**.

> [!TIP]
> Ahora verás que los candados de todos los endpoints están cerrados. Esto significa que Swagger enviará el token en el encabezado de cada petición automáticamente.

---

## 4. Probar Rutas Protegidas

Ahora puedes ir a cualquier otro módulo (Aerolíneas, Aviones, Vuelos, etc.):
1.  Despliega un endpoint (ej: `GET /api/aerolineas`).
2.  Haz clic en **"Try it out"**.
3.  Haz clic en **"Execute"**.
4.  ¡Deberías ver los datos en formato JSON!

---

## Notas de Seguridad
*   El backend también envía el token en una cookie `httpOnly`.
*   Swagger está configurado para usar **Bearer Authentication**, por lo que requiere que pegues el token manualmente en el botón "Authorize".
*   Si el token expira (configurado para 8h), deberás hacer login de nuevo.
