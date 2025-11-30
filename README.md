# Taller APIs REST - Edgar Rocha

## Descripción del Proyecto

Este proyecto implementa una API REST completa utilizando Node.js y Express.js. La API permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre un recurso de usuarios, almacenados en memoria mediante un array.

## Estructura del Proyecto

```
apis-rest/
│
├── index.js              # Archivo principal con la configuración del servidor y rutas
├── package.json          # Configuración del proyecto y dependencias
├── package-lock.json     # Versiones exactas de dependencias
└── node_modules/         # Dependencias instaladas
```

## Requisitos Técnicos Implementados

### Endpoints REST
El proyecto implementa los siguientes endpoints siguiendo las convenciones REST:

- **GET /**: Endpoint raíz que retorna un mensaje de bienvenida
- **GET /saludo**: Retorna un objeto JSON con información del autor
- **GET /user**: Obtiene la lista completa de usuarios
- **POST /user**: Crea un nuevo usuario
- **PUT /user/:id**: Actualiza un usuario existente por ID
- **DELETE /user/:id**: Elimina un usuario por ID

### Middlewares
- **express.json()**: Middleware para parsear el cuerpo de las peticiones en formato JSON

### Manejo de Errores
- Validación de usuarios no encontrados (código 404)
- Validación de datos requeridos en las peticiones
- Mensajes de error descriptivos

## Instalación y Configuración

### Requisitos Previos
- Node.js (versión 14 o superior)
- npm (viene incluido con Node.js)

### Pasos de Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/Ragde199/TallerApis-Rest-Edgar_Rocha_a2233336176.git
cd TallerApis-Rest-Edgar_Rocha_a2233336176
```

2. Instalar las dependencias:
```bash
npm install
```

3. Iniciar el servidor en modo desarrollo:
```bash
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

## Dependencias Utilizadas

- **express**: ^5.1.0 - Framework web para Node.js
- **nodemon**: ^3.1.11 - Herramienta para reiniciar automáticamente el servidor durante el desarrollo

## Uso de la API

### 1. Obtener todos los usuarios
```http
GET http://localhost:3000/user
```

**Respuesta:**
```json
{
  "usuarios": [
    { "id": 1, "nombre": "Juan", "edad": 28 },
    { "id": 2, "nombre": "Maria", "edad": 35 },
    { "id": 3, "nombre": "Pedro", "edad": 45 }
  ]
}
```

### 2. Crear un nuevo usuario
```http
POST http://localhost:3000/user
Content-Type: application/json

{
  "nombre": "Edgar",
  "edad": 21
}
```

**Respuesta:**
```json
{
  "mensaje": "Usuario agregado exitosamente",
  "nuevo_usuario": {
    "id": 4,
    "nombre": "Edgar",
    "edad": 21
  },
  "usuarios_actualizados": [...]
}
```

### 3. Actualizar un usuario
```http
PUT http://localhost:3000/user/1
Content-Type: application/json

{
  "nombre": "Juan Carlos",
  "edad": 29
}
```

**Respuesta:**
```json
{
  "mensaje": "Usuario actualizado exitosamente",
  "usuario_actualizado": {
    "id": 1,
    "nombre": "Juan Carlos",
    "edad": 29
  },
  "usuarios_actualizados": [...]
}
```

### 4. Eliminar un usuario
```http
DELETE http://localhost:3000/user/1
```

**Respuesta:**
```json
{
  "mensaje": "Usuario eliminado exitosamente",
  "usuario_eliminado": {
    "id": 1,
    "nombre": "Juan",
    "edad": 28
  },
  "usuarios_actualizados": [...]
}
```

## Pruebas con Thunder Client

Para probar los endpoints puedes usar Thunder Client (extensión de VS Code) o cualquier cliente HTTP como Postman:

1. Instala la extensión Thunder Client en VS Code
2. Crea una nueva petición
3. Configura el método HTTP (GET, POST, PUT, DELETE)
4. Ingresa la URL del endpoint
5. Para POST y PUT, ve a la pestaña "Body", selecciona "JSON" y agrega el contenido
6. Click en "Send"

## Estructura del Código

### Configuración Inicial
```javascript
const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;
```

### Datos Mock
Los usuarios se almacenan en un array en memoria:
```javascript
const usuarios = [
    { id: 1, nombre: 'Juan', edad: 28 },
    { id: 2, nombre: 'Maria', edad: 35 },
    { id: 3, nombre: 'Pedro', edad: 45 }
];
```

## Características Destacadas

- ✅ Implementación completa de CRUD
- ✅ Validación de datos
- ✅ Manejo de errores HTTP
- ✅ Middleware de análisis JSON
- ✅ Código comentado y documentado
- ✅ Uso de módulos de Node.js y Express
- ✅ Respuestas JSON estructuradas

## Autor

**Edgar Rocha**  
Código: a2233336176

## Licencia

ISC
