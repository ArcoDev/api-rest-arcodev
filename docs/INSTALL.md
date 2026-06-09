# 📦 Instalación

## 📋 Requisitos

* Node.js 20+
* NPM
* MySQL
* PM2 (Opcional)
* Git

---

## 📥 Clonar Repositorio

```bash
git clone <repository-url>
```

Entrar al proyecto:

```bash
cd api-rest
```

---

## 📦 Instalar Dependencias

```bash
npm install
```

---

## ⚙️ Configurar Variables de Entorno

Crear archivo:

```txt
.env
```

Ejemplo:

```env
APP_HOST=127.0.0.1
APP_PORT=3005

CLIENT_URL=http://localhost

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password

JWT_SECRET_KEY=your-secret-key
```

---

## 🚀 Ejecutar Proyecto

### Desarrollo

```bash
node index.js
```

---

### PM2

Instalar PM2:

```bash
npm install -g pm2
```

Iniciar servicio:

```bash
pm2 start index.js --name api-rest --watch
```

---

## 🔍 Comandos PM2

Ver servicios:

```bash
pm2 list
```

Ver logs:

```bash
pm2 logs api-rest
```

Reiniciar:

```bash
pm2 restart api-rest
```

Detener:

```bash
pm2 stop api-rest
```

Eliminar:

```bash
pm2 delete api-rest
```

Guardar configuración:

```bash
pm2 save
```

---

## 🏥 Verificar Servicio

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
