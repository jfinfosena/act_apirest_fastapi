# Sistema de Inventario con FastAPI

Un sistema completo de gestión de inventario construido con FastAPI, SQLAlchemy y Next.js.

## 📋 Características

- **Backend API REST** con FastAPI 0.104.1+
- **Base de datos** SQLite con SQLAlchemy 2.0+ ORM
- **Frontend** con Next.js 15.5.2 y React 19.1.0
- **Gestión completa de usuarios, categorías, artículos y préstamos**
- **Relaciones entre modelos** con integridad referencial
- **Validación automática de datos** con Pydantic 2.5+
- **Documentación interactiva** con Swagger UI y ReDoc
- **Estados de préstamos** (activo, devuelto, vencido)
- **Operaciones CRUD completas** para todas las entidades
- **Middleware CORS** configurado para desarrollo
- **Paginación** en endpoints de listado

## 🚀 Instalación y Configuración

### Prerrequisitos

- Python 3.8 o superior
- Node.js 16 o superior
- npm o yarn

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd pifastapi
```

### 2. Configurar el Backend (FastAPI)

#### Crear entorno virtual

```bash
# Crear entorno virtual
python -m venv .venv

# Activar entorno virtual
# En Windows:
.venv\Scripts\activate
# En macOS/Linux:
source .venv/bin/activate
```

#### Instalar dependencias

```bash
pip install -r requirements.txt
```

#### Ejecutar el servidor backend

```bash
# Desde la raíz del proyecto
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

# O alternativamente:
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

El backend estará disponible en:
- **API**: http://localhost:8000
- **Documentación Swagger**: http://localhost:8000/docs
- **Documentación ReDoc**: http://localhost:8000/redoc

### 3. Configurar el Frontend (Next.js)

#### Instalar dependencias

```bash
cd frontend
npm install
```

#### Ejecutar el servidor frontend

```bash
npm run dev
```

El frontend estará disponible en:
- **Aplicación web**: http://localhost:3000

## 📁 Estructura del Proyecto

```
piv2/
├── app/                    # Backend FastAPI
│   ├── crud/              # Operaciones CRUD
│   │   ├── users.py       # CRUD de usuarios
│   │   ├── categories.py  # CRUD de categorías
│   │   ├── items.py       # CRUD de artículos
│   │   └── loans.py       # CRUD de préstamos
│   ├── database/          # Configuración de base de datos
│   │   ├── base.py        # Modelo base con timestamps
│   │   ├── connection.py  # Configuración de conexión
│   │   └── database.py    # Sesión de base de datos
│   ├── models/            # Modelos SQLAlchemy
│   │   ├── user.py        # Modelo de usuario
│   │   ├── category.py    # Modelo de categoría
│   │   ├── item.py        # Modelo de artículo
│   │   └── loan.py        # Modelo de préstamo
│   ├── routers/           # Rutas de la API
│   │   ├── users.py       # Endpoints de usuarios
│   │   ├── categories.py  # Endpoints de categorías
│   │   ├── items.py       # Endpoints de artículos
│   │   └── loans.py       # Endpoints de préstamos
│   ├── schemas/           # Esquemas Pydantic
│   │   ├── user.py        # Esquemas de usuario
│   │   ├── category.py    # Esquemas de categoría
│   │   ├── item.py        # Esquemas de artículo
│   │   └── loan.py        # Esquemas de préstamo
│   ├── utils/             # Utilidades
│   │   ├── dependencies.py # Dependencias comunes
│   │   └── exceptions.py  # Excepciones personalizadas
│   ├── config.py          # Configuración de la aplicación
│   ├── main.py            # Aplicación principal
│   └── inventory.db       # Base de datos SQLite
├── frontend/              # Frontend Next.js
│   ├── src/
│   │   ├── app/           # Páginas de la aplicación
│   │   └── components/    # Componentes React
│   └── package.json
├── doc/                   # Documentación del tutorial
├── .venv/                 # Entorno virtual Python
├── requirements.txt       # Dependencias Python
└── README.md             # Este archivo
```

## 🔧 Uso de la API

### Endpoints Principales

#### Usuarios (`/api/v1/users`)
- `GET /api/v1/users/` - Listar usuarios (con paginación: skip, limit)
- `POST /api/v1/users/` - Crear usuario
- `GET /api/v1/users/{user_id}` - Obtener usuario específico

**Campos del modelo User:**
- `username` (único, requerido)
- `email` (único, requerido)
- `full_name` (opcional)
- `phone` (opcional)
- `address` (opcional)
- `is_active` (boolean, default: true)

#### Categorías (`/api/v1/categories`)
- `GET /api/v1/categories/` - Listar categorías (con paginación)
- `POST /api/v1/categories/` - Crear categoría

**Campos del modelo Category:**
- `name` (único, requerido)
- `description` (opcional)

#### Artículos (`/api/v1/items`)
- `GET /api/v1/items/` - Listar artículos (con paginación)
- `POST /api/v1/items/` - Crear artículo
- `GET /api/v1/items/{item_id}` - Obtener artículo específico
- `PUT /api/v1/items/{item_id}` - Actualizar artículo
- `DELETE /api/v1/items/{item_id}` - Eliminar artículo

**Campos del modelo Item:**
- `name` (requerido)
- `description` (opcional)
- `serial_number` (opcional)
- `brand` (opcional)
- `model` (opcional)
- `purchase_price` (decimal, opcional)
- `is_available` (boolean, default: true)
- `category_id` (FK a Category, opcional)

#### Préstamos (`/api/v1/loans`)
- `GET /api/v1/loans/` - Listar préstamos (con paginación)
- `POST /api/v1/loans/` - Crear préstamo
- `GET /api/v1/loans/{loan_id}` - Obtener préstamo específico
- `PUT /api/v1/loans/{loan_id}` - Actualizar préstamo
- `DELETE /api/v1/loans/{loan_id}` - Eliminar préstamo

**Campos del modelo Loan:**
- `loan_date` (datetime, auto-generado)
- `due_date` (datetime, requerido)
- `return_date` (datetime, opcional)
- `status` (enum: ACTIVE, RETURNED, OVERDUE)
- `notes` (opcional)
- `user_id` (FK a User, requerido)
- `item_id` (FK a Item, requerido)

### Ejemplos de Uso

#### Crear un usuario

```bash
curl -X POST "http://localhost:8000/api/v1/users/" \
     -H "Content-Type: application/json" \
     -d '{
       "username": "juan_perez",
       "email": "juan@email.com",
       "full_name": "Juan Pérez",
       "phone": "+57 300 123 4567",
       "address": "Calle 123 #45-67",
       "is_active": true
     }'
```

#### Crear una categoría

```bash
curl -X POST "http://localhost:8000/api/v1/categories/" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Electrónicos",
       "description": "Dispositivos electrónicos y tecnológicos"
     }'
```

#### Crear un artículo

```bash
curl -X POST "http://localhost:8000/api/v1/items/" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Laptop Dell Inspiron",
       "description": "Laptop para desarrollo",
       "serial_number": "DL123456789",
       "brand": "Dell",
       "model": "Inspiron 15 3000",
       "purchase_price": 2500000.00,
       "is_available": true,
       "category_id": 1
     }'
```

#### Crear un préstamo

```bash
curl -X POST "http://localhost:8000/api/v1/loans/" \
     -H "Content-Type: application/json" \
     -d '{
       "user_id": 1,
       "item_id": 1,
       "due_date": "2024-12-31T23:59:59",
       "notes": "Préstamo para proyecto de desarrollo"
     }'
```

#### Listar usuarios con paginación

```bash
curl "http://localhost:8000/api/v1/users/?skip=0&limit=10"
```

#### Obtener un usuario específico

```bash
curl "http://localhost:8000/api/v1/users/1"
```

#### Actualizar un artículo

```bash
curl -X PUT "http://localhost:8000/api/v1/items/1" \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Laptop Dell Inspiron (Actualizada)",
       "is_available": false
     }'
```

## 🗄️ Base de Datos

El proyecto utiliza SQLite como base de datos por defecto. La base de datos se crea automáticamente al ejecutar la aplicación por primera vez.

### Modelos de Datos

#### **User** (Usuarios del sistema)
- `id` (PK, auto-incremental)
- `username` (único, índice)
- `email` (único, índice)
- `full_name`, `phone`, `address` (opcionales)
- `is_active` (boolean)
- `created_at`, `updated_at` (timestamps automáticos)

#### **Category** (Categorías de artículos)
- `id` (PK, auto-incremental)
- `name` (único, índice)
- `description` (opcional)
- `created_at`, `updated_at` (timestamps automáticos)

#### **Item** (Artículos del inventario)
- `id` (PK, auto-incremental)
- `name` (índice)
- `description`, `serial_number`, `brand`, `model` (opcionales)
- `purchase_price` (decimal)
- `is_available` (boolean)
- `category_id` (FK a Category)
- `created_at`, `updated_at` (timestamps automáticos)

#### **Loan** (Préstamos de artículos)
- `id` (PK, auto-incremental)
- `loan_date` (auto-generado)
- `due_date` (requerido)
- `return_date` (opcional)
- `status` (enum: ACTIVE, RETURNED, OVERDUE)
- `notes` (opcional)
- `user_id` (FK a User)
- `item_id` (FK a Item)
- `created_at`, `updated_at` (timestamps automáticos)

### Relaciones

- **User ↔ Loan**: Un usuario puede tener múltiples préstamos (`user.loans`)
- **Item ↔ Loan**: Un artículo puede tener múltiples préstamos históricos (`item.loans`)
- **Category ↔ Item**: Una categoría puede tener múltiples artículos (`category.items`)
- **Loan**: Pertenece a un usuario y un artículo específico

### Estados de Préstamos

- **ACTIVE**: Préstamo activo
- **RETURNED**: Préstamo devuelto
- **OVERDUE**: Préstamo vencido

## 🧪 Testing

### Probar la API

1. **Documentación interactiva**: Visita http://localhost:8000/docs
2. **Herramientas de línea de comandos**: Usa `curl` o `httpie`
3. **Clientes REST**: Postman, Insomnia, etc.

### Datos de Prueba

Puedes crear datos de prueba usando los endpoints de la API o directamente desde la documentación Swagger.

## 📚 Documentación y Tutorial

Este proyecto incluye un **tutorial completo de FastAPI** en la carpeta `doc/` que te guiará paso a paso en la construcción de una API REST desde cero:

### 🎓 Tutorial Completo de FastAPI

**👉 [Comenzar Tutorial - Índice Completo](doc/README.md)**

#### 🚀 Fundamentos
1. **[Introducción a FastAPI](doc/01-introduccion-fastapi.md)** - Conceptos básicos y características
2. **[Instalación y Configuración](doc/02-instalacion-configuracion.md)** - Setup del entorno de desarrollo
3. **[Estructura del Proyecto](doc/03-estructura-proyecto.md)** - Organización y arquitectura

#### 🗄️ Base de Datos y Modelos
4. **[Base de Datos con SQLAlchemy](doc/04-base-datos-sqlalchemy.md)** - ORM y modelos de datos
5. **[Esquemas con Pydantic](doc/05-esquemas-pydantic.md)** - Validación y serialización

#### 🔧 Lógica de Negocio
6. **[Operaciones CRUD](doc/06-operaciones-crud.md)** - Implementación de operaciones básicas
7. **[Endpoints y Routers](doc/07-endpoints-routers.md)** - Creación de rutas y endpoints

#### 🔐 Seguridad y Testing
8. **[Middleware y Autenticación](doc/08-middleware-autenticacion.md)** - Seguridad y JWT
9. **[Testing y Pruebas](doc/09-testing-pruebas.md)** - Testing completo con pytest

#### 🚀 Producción
10. **[Deployment y Producción](doc/10-deployment-produccion.md)** - Despliegue y configuración

### 🎯 ¿Por qué usar este tutorial?

- **📖 Extremadamente didáctico**: Explicaciones detalladas con ejemplos prácticos
- **💻 Basado en proyecto real**: Usa este sistema de inventario como referencia
- **🔗 Progresivo**: Construye conocimiento paso a paso
- **🛠️ Completo**: Desde instalación hasta deployment en producción
- **✅ Funcional**: Código que puedes ejecutar inmediatamente

## 🛠️ Tecnologías Utilizadas

### Backend
- **FastAPI 0.104.1+** - Framework web moderno y rápido
- **SQLAlchemy 2.0.23+** - ORM para Python con soporte async
- **Pydantic 2.5.0+** - Validación y serialización de datos
- **SQLite** - Base de datos (con soporte para aiosqlite)
- **Uvicorn** - Servidor ASGI de alto rendimiento
- **Python-dotenv** - Gestión de variables de entorno
- **Python-multipart** - Soporte para formularios multipart

### Frontend
- **Next.js 15.5.2** - Framework de React con App Router
- **React 19.1.0** - Biblioteca de UI
- **TypeScript 5+** - Tipado estático
- **Tailwind CSS 4** - Framework de CSS utility-first
- **ESLint** - Linting de código

### Herramientas de Desarrollo
- **Python 3.8+** - Lenguaje de programación
- **Node.js 16+** - Runtime de JavaScript
- **Git** - Control de versiones

## 🚨 Solución de Problemas

### Error: Puerto en uso

Si el puerto 8000 o 3000 están en uso:

```bash
# Backend en otro puerto
python -m uvicorn main:app --reload --port 8001

# Frontend en otro puerto
npm run dev -- --port 3001
```

### Error: Módulo no encontrado

Asegúrate de que el entorno virtual esté activado y las dependencias instaladas:

```bash
# Activar entorno virtual
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # macOS/Linux

# Reinstalar dependencias
pip install -r requirements.txt
```

### Error: Base de datos

Si hay problemas con la base de datos, elimina el archivo `inventory.db` y reinicia la aplicación:

```bash
rm app/inventory.db
# Reiniciar el servidor
```

## 🎓 Aprendizaje

Este proyecto sirve como:

- **📚 Tutorial práctico** de FastAPI para estudiantes
- **🔧 Plantilla base** para proyectos similares
- **📖 Referencia** de mejores prácticas
- **💡 Ejemplo completo** de arquitectura FastAPI

### 🚀 Próximos Pasos

1. **Explora la API**: Visita http://localhost:8000/docs
2. **Sigue el tutorial**: Comienza con [doc/README.md](doc/README.md)
3. **Experimenta**: Modifica el código y prueba nuevas funcionalidades
4. **Construye**: Usa este proyecto como base para tus propias APIs

## 👥 Autor

- **Jhon Fredy Valencia Góez**

## 📄 Licencia

Este proyecto está disponible bajo la licencia MIT. Siéntete libre de usarlo para aprender y construir tus propios proyectos.

---

**¡Disfruta construyendo APIs increíbles con FastAPI! 🚀**

*¿Tienes preguntas? Revisa el [tutorial completo](doc/README.md) o explora la [documentación interactiva](http://localhost:8000/docs) de la API.*