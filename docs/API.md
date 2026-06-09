# 🌐 API Reference

## 🔐 Autenticación

La API utiliza JWT.

El token puede enviarse mediante:

* Cookie HTTPOnly
* Header Authorization

Ejemplo:

```http
Authorization: Bearer <token>
```

---

# 📥 POST

## Crear Recurso

```http
POST /api/users
```

Body:

```json
{
  "name": "John Doe",
  "email": "john@company.com"
}
```

Respuesta:

```json
{
  "success": true,
  "message": "Record created successfully"
}
```

---

# 📤 GET

## Obtener Registros

```http
GET /api/users
```

Respuesta:

```json
{
  "success": true,
  "response": []
}
```

---

## Obtener Registro por ID

```http
GET /api/users/1
```

Respuesta:

```json
{
  "success": true,
  "response": {}
}
```

---

# ✏️ PUT

## Actualizar Registro

```http
PUT /api/users/1
```

Body:

```json
{
  "name": "John Doe Updated"
}
```

Respuesta:

```json
{
  "success": true,
  "message": "Record updated successfully"
}
```

---

# 🗑️ DELETE

## Eliminar Registro

```http
DELETE /api/users/1
```

Respuesta:

```json
{
  "success": true,
  "message": "Record deleted successfully"
}
```

---

# 🗑️ Eliminación Masiva

```http
POST /api/users/bulk-delete
```

Body:

```json
{
  "ids": [1, 2, 3, 4]
}
```

Respuesta:

```json
{
  "success": true,
  "message": "Records deleted successfully"
}
```

---

# 📄 Formato de Respuesta

## Éxito

```json
{
  "success": true,
  "response": []
}
```

## Error

```json
{
  "success": false,
  "message": "Error description"
}
```

---

# ❌ Códigos HTTP

| Código | Descripción           |
| ------ | --------------------- |
| 200    | Success               |
| 201    | Resource Created      |
| 204    | No Content            |
| 400    | Bad Request           |
| 401    | Unauthorized          |
| 403    | Forbidden             |
| 404    | Resource Not Found    |
| 409    | Conflict              |
| 422    | Validation Error      |
| 500    | Internal Server Error |

---

# 🏥 Health Check

```http
GET /api/health
```

Respuesta:

```json
{
  "success": true,
  "message": "API is running"
}
```
