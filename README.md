# W-TECH - Proyecto Integrador

API `W-Tech_API_GeDavDev` y frontend de un e-commerce desarrollado con React, Node.js, Express, TypeScript y MongoDB.
El repositorio contiene el frontend en la raíz y la API REST dentro de `backend/`.

## Tecnologías

- Frontend: React, Vite, Redux y styled-components.
- Backend: Node.js, Express, TypeScript y Mongoose.
- Seguridad: bcrypt, JWT, CORS y express-validator.
- Base de datos: MongoDB.
- Pruebas y documentación: Postman.

## Funcionalidades

- Registro, login, verificación de email y perfil de usuario.
- Roles `user` y `admin`.
- CRUD de productos y categorías.
- Carrito local para visitantes y sincronizado con MongoDB para usuarios autenticados.
- Creación y consulta de órdenes.
- Confirmación de órdenes sin bloquear la respuesta si el correo tarda o falla.
- Administración de usuarios y órdenes.
- Contacto e incidencias con validaciones.
- Envío de correos mediante Gmail.

Al iniciar, el frontend consulta productos y categorías en la API. Si la API no está disponible, conserva el catálogo local como respaldo.

## Estructura

```text
.
├── backend/
│   ├── api/index.ts
│   ├── vercel.json
│   ├── src/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── helpers/
│   │   ├── mailer/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── validators/
│   │   └── app.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── src/
├── postman/
├── POSTMAN.md
├── package.json
└── vercel.json
```

## Variables de entorno

No subir archivos `.env` a GitHub. Copiar `backend/.env.example` como `backend/.env` y completar los valores:

```env
PORT=5006
MONGO_URI=tu_conexion_de_mongodb
ADMIN_EMAIL=admin@example.com
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
EMAIL_SERVICE=gmail
EMAIL_USER=tu_email
EMAIL_PASS=tu_app_password
EMAIL_FROM="W-Tech <tu_email>"
CONTACT_EMAIL=tu_email
```

`ADMIN_EMAIL` es configurable. En el entorno de revisión puede establecerse con el correo administrador correspondiente.

## Instalación y ejecución

### Frontend

```bash
npm install
npm run dev
```

Crear `.env` en la raíz:

```env
VITE_BASE_URL=http://localhost:5006/api
```

### Backend

```bash
cd backend
npm install
npm run dev
```

La API queda disponible en `http://localhost:5006`.
El endpoint de salud es `GET http://localhost:5006/health`.

Para sincronizar automáticamente las siete categorías y los 20 productos del frontend con MongoDB, ejecutar desde `backend/`:

```bash
npm run seed:catalog
```

El comando puede repetirse: actualiza productos por su `id`, crea categorías faltantes y no elimina otros datos.

Para compilar y ejecutar:

```bash
npm run build
npm start
```

## Endpoints principales

Todas las rutas de negocio comienzan con `/api`.

### Autenticación

- `POST /api/auth/register`
- `POST /api/auth/login`
- `PATCH /api/auth/verify`
- `GET /api/auth/profile`

### Usuarios

- `GET /api/users/admin/overview` - requiere admin.
- `GET /api/users` - requiere admin.
- `GET /api/users/:id` - requiere admin.
- `PUT /api/users/:id` - permite editar el propio perfil.
- `DELETE /api/users/:id` - requiere admin.

### Productos y categorías

- `GET|POST /api/products`
- `GET|PUT|DELETE /api/products/:id`
- `GET|POST /api/categories`
- `GET|PUT|DELETE /api/categories/:id`

Los productos son compatibles con el formato del frontend: `id` numérico, `category` por slug (`calzado`, `vision`, `fitness`, `accesorios`, `entretenimiento`, `vestimenta` o `salud`), `price` en `eTH`, `currency`, `image`, `description` y `gradient`. La categoría debe existir previamente en MongoDB.

### Carrito

- `GET /api/cart`
- `POST /api/cart/add`
- `PUT /api/cart/update`
- `DELETE /api/cart/remove/:productId`

### Órdenes

- `POST /api/orders` - requiere usuario autenticado y verificado.
- `GET /api/orders` - órdenes del usuario autenticado.
- `GET /api/orders/:id` - orden accesible para el usuario.
- `GET /api/orders/admin` - todas las órdenes; requiere admin.
- `PATCH /api/orders/:id/status` - cambia el estado; requiere admin.

Estados válidos: `pending`, `paid`, `processing`, `shipped`, `delivered` y `cancelled`.

### Contacto e incidencias

- `POST /api/contact` - público y validado.
- `POST /api/issues` - requiere token y rol admin.

Los detalles de cuerpos, headers, respuestas y pruebas están en [POSTMAN.md](POSTMAN.md).

## Deploy en Vercel

Se crean dos proyectos Vercel desde el mismo repositorio:

### Frontend

- `Root Directory`: raíz del repositorio.
- `Build Command`: `npm run build`.
- `Output Directory`: `dist`.
- Variable: `VITE_BASE_URL=https://TU-API.vercel.app/api`.

### API

- `Root Directory`: `backend`.
- Vercel detecta `backend/vercel.json` y usa `api/index.ts` como función serverless.
- Agregar las variables de `backend/.env.example` en Vercel.
- Configurar `CLIENT_URL` con la URL pública del frontend.

Probar la API con `https://TU-API.vercel.app/health` y luego cambiar `baseUrl` en el entorno de Postman por esa URL.

No subir archivos `.env` ni credenciales al repositorio.

W-Tech es una marca y un proyecto original con identidad propia.
