# 🏗️ Arquitectura

## 📂 Estructura del Proyecto

```txt
src/
│
├── config/
│
├── controllers/
│
├── middleware/
│
├── routes/
│   ├── index.js
│   ├── authRoutes.js
│   └── usersRoutes.js
│
├── services/
│
├── utils/
│
└── validators/
```

---

## 🌐 Routes

Definen las URLs disponibles.

Ejemplo:

```js
router.get('/', controller.getAll)
router.get('/:id', controller.getById)
router.post('/', controller.create)
router.put('/:id', controller.update)
router.delete('/:id', controller.remove)
```

---

## 🎮 Controllers

Reciben la petición HTTP y devuelven la respuesta.

Responsabilidades:

* Validar datos.
* Invocar servicios.
* Construir respuestas.

---

## ⚙️ Services

Contienen la lógica de negocio.

Responsabilidades:

* Consultas a base de datos.
* Reglas de negocio.
* Integraciones externas.

---

## 🔐 Middleware

Responsabilidades:

* Autenticación.
* Autorización.
* Logs.
* Validaciones.

---

## 📦 Config

Configuraciones globales:

* Base de datos.
* JWT.
* Variables de entorno.
* Servicios externos.

---

## 🧩 Flujo de Petición

```txt
Cliente
   │
   ▼
Routes
   │
   ▼
Middleware
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Database
```

---

## 📋 Convenciones

### Recursos

Utilizar nombres en plural:

```txt
/users
/products
/customers
/orders
```

### Métodos

```txt
GET      Consultar
POST     Crear
PUT      Actualizar
DELETE   Eliminar
```

### Respuestas

Siempre responder:

```json
{
  "success": true,
  "response": []
}
```

o

```json
{
  "success": false,
  "message": "Error description"
}
```
