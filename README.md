# API REST — Productos con Autenticación JWT + MongoDB

---

## Descripción del proyecto

Este proyecto es una API REST desarrollada con **Node.js**, **Express** y **MongoDB (Atlas)** que implementa autenticación de usuarios mediante **JWT** y manejo de una entidad protegida (Productos).

La arquitectura utilizada es **MVC (Model - Controller - Routes)** y se aplican buenas prácticas como:

- Autenticación segura con JWT
- Encriptación de contraseñas con bcrypt
- Middleware de protección de rutas
- Asociación de productos por usuario
- Control de acceso por propietario
- Rate limiting en login

---

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **Node.js** | Runtime de JavaScript |
| **Express.js** | Framework web |
| **MongoDB Atlas** | Base de datos |
| **Mongoose** | ODM para MongoDB |
| **JSON Web Token (JWT)** | Autenticación |
| **bcryptjs** | Encriptación de contraseñas |
| **dotenv** | Variables de entorno |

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
│   └── productController.js
│
├── middlewares/
│   ├── authMiddleware.js
│   └── limiterMiddleware.js
│
├── models/
│   ├── UserModel.js
│   └── ProductModel.js
│
├── routes/
│   ├── authRouter.js
│   └── productRouter.js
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
  "email": "tpepe@test.com",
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

### Productos (Rutas protegidas)

> Todas requieren header:
> ```
> Authorization: Bearer TOKEN
> ```

#### Obtener productos del usuario

```
GET /api/products
```

#### Crear producto

```
POST /api/products
```

**Body:**
```json
{
  "name": "Auriculares",
  "price": 10000,
  "category": "Perifericos",
  "stock": 18
}
```

#### Actualizar producto

```
PATCH /api/products/:id
```

**Body (ejemplo):**
```json
{
  "price": 7500,
  "stock": 5
}
```

#### Eliminar producto

```
DELETE /api/products/:id
```

---

## Seguridad implementada

- Passwords encriptadas con bcrypt
- JWT para autenticación
- Middleware de protección de rutas
- Control de acceso por usuario (cada usuario solo accede a sus productos)
- Rate limiting en login

---

## Testing

El proyecto puede probarse con:

- **Bruno** (utilizado en desarrollo)
- **Postman**
- **Thunder Client**

---

> Proyecto realizado como práctica de backend con Node.js + MongoDB + autenticación JWT.
> La base de datos puede ser local o MongoDB Atlas.