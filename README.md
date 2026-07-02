# API REST — Clubes de Fútbol con Roles, Validación Zod, JWT y MongoDB

---

## Descripción del proyecto

Este proyecto es una API REST desarrollada con **Node.js**, **Express** y **MongoDB Atlas** que implementa autenticación de usuarios mediante **JWT**, manejo de roles (**admin** y **user**) y administración de una entidad protegida (Clubes de Fútbol).

La aplicación sigue una arquitectura **MVC (Model - View - Controller)** y aplica buenas prácticas de desarrollo backend como:

* Autenticación segura mediante JWT.
* Encriptación de contraseñas con bcrypt.
* Validación de datos utilizando Zod.
* Middleware de autenticación y autorización por roles.
* Asociación de clubes con el usuario autenticado.
* Control de acceso según propietario o rol administrador.
* Consultas con paginación, filtrado y ordenamiento mediante Query Params.
* Rate limiting para el endpoint de login.
* Variables de entorno con dotenv.

---

## Tecnologías utilizadas

| Tecnología               | Uso                             |
| ------------------------ | ------------------------------- |
| **Node.js**              | Runtime de JavaScript           |
| **Express.js**           | Framework web                   |
| **MongoDB Atlas**        | Base de datos                   |
| **Mongoose**             | ODM para MongoDB                |
| **JSON Web Token (JWT)** | Autenticación                   |
| **bcryptjs**             | Encriptación de contraseñas     |
| **Zod**                  | Validación de datos             |
| **dotenv**               | Variables de entorno            |
| **express-rate-limit**   | Limitación de intentos de login |

---

## Estructura del proyecto

```text
src/
│
├── config/
│   └── mongoDbConnection.js
│
├── controllers/
│   ├── authController.js
│   └── clubController.js
│
├── middlewares/
│   ├── authMiddleware.js
│   ├── limiterMiddleware.js
│   ├── loggerMiddleware.js
│   ├── roleMiddleware.js
│   └── validateMiddleware.js
│
├── models/
│   ├── UserModel.js
│   └── ClubModel.js
│
├── routes/
│   ├── authRouter.js
│   └── clubRouter.js
│
├── schemas/
│   ├── authSchema.js
│   └── clubSchema.js
│
└── app.js
```

---

## Instalación y ejecución

### 1. Clonar el repositorio

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` con las siguientes variables:

```env
PORT=
URI_DB=
JWT_SECRET=
```

### 4. Ejecutar el servidor

```bash
npm run dev
```

---

## Endpoints de la API

### Autenticación

## Usuario administrador de prueba

Para probar las funcionalidades exclusivas del rol **admin**, utilizar el siguiente usuario:

**Email**

```text
admin@test.com
```

**Contraseña**

```text
Admin.123
```

Una vez iniciado sesión, utilizar el token JWT obtenido en el endpoint de login para acceder a las rutas protegidas de administrador.

Por ejemplo:

```
GET /api/clubes/all
```

Este usuario posee el rol **admin**, por lo que puede visualizar todos los clubes registrados y eliminar cualquier club del sistema.

#### Registrar usuario

```
POST /api/auth/register
```

**Body**

```json
{
  "username": "pepe",
  "email": "pepe@test.com",
  "password": "Pepe_123"
}
```

Devuelve los datos públicos del usuario y un token JWT.

---

#### Login

```
POST /api/auth/login
```

**Body**

```json
{
  "email": "pepe@test.com",
  "password": "Pepe_123"
}
```

Devuelve un token JWT para acceder a las rutas protegidas.

---

## Clubes (usuario autenticado)

Todas las rutas requieren el siguiente encabezado:

```text
Authorization: Bearer TOKEN
```

---

### Obtener clubes del usuario

```
GET /api/clubes
```

#### Query Params disponibles

```text
?page=1&limit=10
?sort=asc
?sort=desc
?filter=pais:Argentina
```

Los parámetros pueden combinarse.

Ejemplo:

```
GET /api/clubes?page=1&limit=5&sort=asc&filter=pais:Argentina
```

---

### Obtener un club por ID

```
GET /api/clubes/:id
```

---

### Crear club

```
POST /api/clubes
```

**Body**

```json
{
  "nombre": "Boca Juniors",
  "fundacion": 1905,
  "pais": "Argentina",
  "localidad": "Buenos Aires",
  "estadio": "La Bombonera"
}
```

Los datos son validados mediante **Zod**.

---

### Actualizar club

```
PATCH /api/clubes/:id
```

**Body (ejemplo)**

```json
{
  "localidad": "Buenos Aires",
  "estadio": "La Bombonera"
}
```

---

### Eliminar club

```
DELETE /api/clubes/:id
```

---

## Funcionalidades para administradores

Los usuarios con rol **admin** disponen de funcionalidades adicionales.

### Obtener todos los clubes registrados

```
GET /api/clubes/all
```

También admite Query Params:

```text
?page=1&limit=10
?sort=asc
?sort=desc
?filter=pais:Argentina
```

### Eliminar cualquier club

Los administradores pueden eliminar cualquier club del sistema, independientemente del propietario.

---

## Seguridad implementada

* Contraseñas encriptadas con bcrypt.
* Autenticación mediante JWT.
* Middleware de autenticación.
* Middleware de autorización por roles (admin y user).
* Validación de datos utilizando Zod.
* Control de acceso por propietario.
* Rate limiting para evitar múltiples intentos de login.
* Logger de solicitudes HTTP.

---

## Testing

El proyecto fue probado utilizando:

* Bruno
* Postman
* Thunder Client

---

## Variables de entorno

El proyecto requiere las siguientes variables:

```env
PORT=3000
URI_DB=mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

> Proyecto desarrollado como práctica final de Backend utilizando **Node.js**, **Express**, **MongoDB Atlas**, **JWT**, **Zod** y arquitectura **MVC**.
