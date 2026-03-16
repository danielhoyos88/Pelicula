# API de Películas - Arquitectura Limpia

Proyecto de arquitectura limpia (Clean Architecture) para gestión de películas usando Node.js, Express y MongoDB Atlas.

## 🏗️ Estructura del Proyecto

```
src/
├── application/          # Capa de Aplicación
│   └── usecases/        # Casos de uso
│       ├── CreatePeliculas.js
│       └── GetAllPeliculas.js
├── domain/              # Capa de Dominio
│   ├── entities/        # Entidades del negocio
│   │   └── Pelicula.js
│   └── repositories/    # Interfaces de repositorios
│       └── PeliculaRepository.js
├── infrastructure/      # Capa de Infraestructura
│   ├── config/         # Configuraciones
│   │   ├── app.js
│   │   ├── container.js
│   │   └── database.js
│   ├── controller/     # Controladores HTTP
│   │   └── PeliculaController.js
│   ├── database/       # Modelos de base de datos
│   │   └── models/
│   │       └── PeliculaModel.js
│   ├── repositories/   # Implementaciones de repositorios
│   │   ├── InMemoryPeliculaRepository.js
│   │   └── MongoDBPeliculaRepository.js
│   └── routes/         # Rutas HTTP
│       └── peliculaRoutes.js
├── app.js              # Punto de entrada principal
└── index.js            # Inicializador

```

## 🚀 Instalación

1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd Arquitectura
```

2. Instalar dependencias
```bash
npm install
```

3. Crear archivo `.env` en la raíz del proyecto
```env
PORT=3000
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/peliculas?appName=Pelicula
```

4. Iniciar el servidor
```bash
npm start
```

## 📡 Endpoints

### Crear película
```bash
POST /api/peliculas
Content-Type: application/json

{
  "titulo": "Inception",
  "director": "Christopher Nolan",
  "anio": 2010,
  "genero": "Ciencia Ficción"
}
```

### Obtener todas las películas
```bash
GET /api/peliculas
```

## 🧪 Pruebas

### Crear una película
```bash
curl -X POST http://localhost:3000/api/peliculas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Inception","director":"Christopher Nolan","anio":2010,"genero":"Ciencia Ficción"}'
```

### Obtener todas las películas
```bash
curl http://localhost:3000/api/peliculas
```

## 🛠️ Tecnologías

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- ES6 Modules

## 📚 Arquitectura Limpia

Este proyecto sigue los principios de Clean Architecture:

- **Domain**: Lógica de negocio pura, independiente de frameworks
- **Application**: Casos de uso que orquestan la lógica del dominio
- **Infrastructure**: Detalles técnicos (base de datos, frameworks, APIs)

## 👨‍💻 Autor

Daniel Hoyos
