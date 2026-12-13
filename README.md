# TechMeet API — Pre-entrega 1: Refactor arquitectónico inicial

API backend para una **plataforma de meetups de tecnología**: personas organizadoras publican meetups, charlas y workshops, y las personas usuarias se inscriben. Proyecto del curso Programación Backend II (Coderhouse).

## Temática

Meetups de tecnología. Los roles del sistema son:

- **admin**: gestiona usuarios, eventos e inscripciones.
- **organizer**: comunidad o persona que crea y administra sus meetups.
- **user**: asistente que consulta meetups y se inscribe.

## Tecnologías

- Node.js (ESM)
- Express
- MongoDB Atlas + Mongoose
- dotenv

## Instalación

```bash
git clone <url-de-este-repo>
cd <carpeta-del-repo>
npm install
```

## Variables de entorno

Copiá `.env.example` como `.env` y completá los valores. El archivo `.env` no se sube al repositorio.

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 8080) |
| `NODE_ENV` | `development` o `production` (en producción la cookie se marca `secure`) |
| `MONGO_URL` | Cadena de conexión de MongoDB Atlas |
| `JWT_SECRET` | Clave para firmar los JWT (se usa a partir de la Pre-entrega 3) |

## Cómo ejecutar

```bash
npm start      # modo normal
npm run dev    # se reinicia solo al guardar cambios
```

El servidor queda en `http://localhost:8080` (o el puerto configurado).

## Estructura de carpetas

Cada capa tiene una sola responsabilidad: **ruta → controller → service → repository → DAO → modelo**.

```
src/
├── app.js                 # configura Express y monta las rutas
├── server.js              # conecta a MongoDB y levanta el servidor
├── config/                # env.js (variables de entorno), db.js (conexión)
├── routes/                # health, events, sessions
├── controllers/           # reciben la request y responden
├── services/              # lógica de negocio
├── repositories/          # intermediario entre services y DAO
├── dao/                   # acceso a datos con Mongoose
├── models/                # User y Event
├── middlewares/           # manejo de errores y 404
└── utils/                 # helpers reutilizables
```

## Rutas disponibles

| Método | Ruta | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/health` | Estado del servidor | Pública |
| GET | `/api/events` | Lista los eventos publicados | Pública |
| GET | `/api/sessions` | Estructura inicial del módulo de sesiones (sin autenticación todavía) | Pública |

## Ejemplos de request y response

**GET /api/health** → `200`
```json
{ "status": "ok", "message": "Servidor activo", "timestamp": "2026-12-11T16:00:00.000Z" }
```

**GET /api/events** → `200`
```json
{ "status": "success", "payload": [] }
```

## Casos probados

- `GET /api/health` responde 200
- `GET /api/events` responde 200 con lista vacía
