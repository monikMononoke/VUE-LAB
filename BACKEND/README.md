# Meals API Backend

Backend API para la aplicación de comidas Vue.

## 🚀 Instalación

```bash
npm install
```

## 🏃 Ejecutar el servidor

```bash
# Modo normal
npm start

# Modo desarrollo (con auto-reload)
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

## 📡 Endpoints disponibles

### Obtener todas las comidas

```
GET http://localhost:3000/api/meals
```

### Obtener solo favoritas

```
GET http://localhost:3000/api/meals/favorites
```

### Obtener una comida específica

```
GET http://localhost:3000/api/meals/:id
```

### Crear nueva comida

```
POST http://localhost:3000/api/meals
Content-Type: application/json

{
  "id": 1,
  "dayName": "Friday",
  "breakfast": "Toast",
  "lunch": "Pasta",
  "dinner": "Pizza",
  "isFavorite": false
}
```

### Actualizar comida

```
PUT http://localhost:3000/api/meals/:id
Content-Type: application/json

{
  "id": 1,
  "dayName": "Friday",
  "breakfast": "New breakfast",
  "lunch": "New lunch",
  "dinner": "New dinner",
  "isFavorite": true
}
```

### Toggle favorito

```
PATCH http://localhost:3000/api/meals/:id/favorite
```

### Eliminar comida

```
DELETE http://localhost:3000/api/meals/:id
```

## 🔧 Configuración

- **Puerto:** 3000 (puedes cambiarlo en `server.js`)
- **CORS:** Habilitado para todas las peticiones

## 📦 Dependencias

- `express`: Framework web
- `cors`: Middleware para habilitar CORS
