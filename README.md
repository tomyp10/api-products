# API REST — Clubes de Fútbol con Autenticación JWT + MongoDB

---

## Descripción del proyecto

Este proyecto es una API REST desarrollada con **Node.js**, **Express** y **MongoDB (Atlas)** que implementa autenticación de usuarios mediante **JWT** y manejo de una entidad protegida (Clubes de Fútbol).

La arquitectura utilizada es **MVC (Model - Controller - Routes)** y se aplican buenas prácticas como:

* Autenticación segura con JWT
* Encriptación de contraseñas con bcrypt
* Middleware de protección de rutas
* Asociación de clubes por usuario
* Control de acceso por propietario
* Rate limiting en login

---

## Tecnologías utilizadas

| Tecnología               | Uso                         |
| ------------------------ | --------------------------- |
| **Node.js**              | Runtime de JavaScript       |
| **Express.js**           | Framework web               |
| **MongoDB Atlas**        | Base de datos               |
| **Mongoose**             | ODM para MongoDB            |
| **JSON Web Token (JWT)** | Autenticación               |
| **bcryptjs**             | Encriptación de contraseñas |
| **dotenv**               | Variables de entorno        |

---

## Estructura del proyecto

```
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
│   └── limiterMiddleware.js
│
├── models/
│   ├── UserModel.js
│   └── ClubModel.js
│
├── routes/
│   ├── authRouter.js
│   └── clubRouter.js
│
└── app.js
```

---

## Instalación y ejecución

### 1. Clonar repositorio

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear archivo `.env`:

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

#### Registro de usuario

```
POST /api/auth/register
```

**Body:**

```json
{
  "username": "pepe",
  "email": "pepe@test.com",
  "password": "Pepe_123"
}
```

---

#### Login de usuario

```
POST /api/auth/login
```

**Body:**

```json
{
  "email": "pepe@test.com",
  "password": "Pepe_123"
}
```

**Respuesta:**

```json
{
  "success": true,
  "data": {
    "token": "JWT_TOKEN"
  }
}
```

---

### Clubes (Rutas protegidas)

> Todas requieren header:
>
> ```
> Authorization: Bearer TOKEN
> ```

#### Obtener clubes del usuario

```
GET /api/clubes
```

#### Crear club

```
POST /api/clubes
```

**Body:**

```json
{
  "nombre": "Boca Juniors",
  "fundacion": 1905,
  "pais": "Argentina",
  "localidad": "Buenos Aires",
  "estadio": "La Bombonera"
}
```

#### Actualizar club

```
PATCH /api/clubes/:id
```

**Body (ejemplo):**

```json
{
  "localidad": "Buenos Aires",
  "estadio": "Estadio Monumental"
}
```

#### Eliminar club

```
DELETE /api/clubes/:id
```

---

## Seguridad implementada

* Passwords encriptadas con bcrypt
* JWT para autenticación
* Middleware de protección de rutas
* Control de acceso por usuario (cada usuario solo accede a sus clubes)
* Rate limiting en login

---

## Testing

El proyecto puede probarse con:

* **Bruno** (utilizado en desarrollo)
* **Postman**
* **Thunder Client**

---

> Proyecto realizado como práctica de backend con Node.js + MongoDB + autenticación JWT.
> La base de datos puede ser local o MongoDB Atlas.
