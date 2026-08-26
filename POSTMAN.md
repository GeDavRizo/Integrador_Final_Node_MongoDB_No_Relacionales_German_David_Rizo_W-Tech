# Pruebas de la API con Postman

La colección y el entorno se encuentran en `postman/`:

- `W-Tech_API_GeDavDev.postman_collection.json`
- `W-Tech_API_GeDavDev.postman_environment.json`

## Preparación

1. Importar ambos archivos en Postman.
2. Seleccionar el entorno `W-Tech_API_GeDavDev - Local`.
3. Confirmar que `baseUrl` sea `http://localhost:5006`.
4. Completar `userEmail` y `userPassword` con una cuenta de prueba.

La variable `apiUrl` se construye como `{{baseUrl}}/api`. En producción, reemplazar `baseUrl` por la URL pública de la API.

## Ejecución local

Desde la raíz del proyecto:

```bash
cd backend
npm run dev
```

Probar primero:

```http
GET {{baseUrl}}/health
```

Debe responder con HTTP `200` y `ok: true`.

## Flujo recomendado

1. `POST {{apiUrl}}/auth/register`
2. `PATCH {{apiUrl}}/auth/verify`
3. `POST {{apiUrl}}/auth/login`
4. `GET {{apiUrl}}/auth/profile`
5. Probar productos, categorías, carrito y órdenes.

Después de verificar o iniciar sesión, la colección guarda automáticamente `token` y `userId` cuando sus tests están disponibles.

Para rutas protegidas usar:

```http
Authorization: Bearer {{token}}
```

La cuenta cuyo email coincide con `ADMIN_EMAIL` debe tener rol `admin` para probar las rutas administrativas.

## Rutas administrativas

Con un token de administrador:

```http
GET {{apiUrl}}/users/admin/overview
GET {{apiUrl}}/users
GET {{apiUrl}}/orders/admin
DELETE {{apiUrl}}/users/{{userId}}
PATCH {{apiUrl}}/orders/{{orderId}}/status
```

Body para actualizar el estado:

```json
{
  "status": "processing"
}
```

Estados válidos: `pending`, `paid`, `processing`, `shipped`, `delivered` y `cancelled`.

## Respuestas esperadas

- `200`: consulta, actualización o eliminación correcta.
- `201`: recurso creado correctamente.
- `202`: login aceptado por el backend actual.
- `400`: datos inválidos.
- `401`: token o credenciales inválidas.
- `403`: usuario no verificado o sin permisos.
- `404`: recurso inexistente.
- `500`: error de configuración, MongoDB o correo.

## Pruebas negativas

- Login con contraseña incorrecta: `401`.
- Login de usuario sin verificar: `403`.
- Request protegida sin token: `401`.
- Token inválido: `401`.
- Usuario normal en una ruta admin: `403`.
- Body inválido: `400`.
- ID inexistente: `404`.
- API sin conexión a MongoDB: error `500`.

La creación de una orden responde cuando se guarda en MongoDB. El envío de correos se procesa aparte y no bloquea la respuesta de la API.

## Seguridad

No compartir ni subir `.env`, contraseñas, `MONGO_URI`, `JWT_SECRET` o `EMAIL_PASS`. Para el deploy, configurar las variables en el servicio elegido y usar la URL HTTPS pública como `baseUrl`.
