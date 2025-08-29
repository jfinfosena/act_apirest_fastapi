# Tutorial Completo de FastAPI - Sistema de Inventario

¡Bienvenido al tutorial completo de FastAPI! Este tutorial te guiará paso a paso en la construcción de una API REST completa para un sistema de inventario y préstamos.

## 📚 Tabla de Contenidos

### 🚀 Fundamentos

1. **[Introducción a FastAPI](01-introduccion-fastapi.md)**
   - ¿Qué es FastAPI?
   - Características principales
   - Comparación con otros frameworks
   - Conceptos clave
   - Ventajas y cuándo usarlo

2. **[Instalación y Configuración](02-instalacion-configuracion.md)**
   - Prerrequisitos
   - Configuración del entorno
   - Instalación de dependencias
   - Primera aplicación
   - Configuración avanzada

3. **[Estructura del Proyecto](03-estructura-proyecto.md)**
   - Organización de directorios
   - Separación de responsabilidades
   - Mejores prácticas
   - Principios de arquitectura

### 🗄️ Base de Datos y Modelos

4. **[Base de Datos con SQLAlchemy](04-base-datos-sqlalchemy.md)**
   - Introducción a SQLAlchemy
   - Configuración de la conexión
   - Definición de modelos
   - Relaciones entre tablas
   - Migraciones

5. **[Esquemas con Pydantic](05-esquemas-pydantic.md)**
   - Validación de datos
   - Serialización y deserialización
   - Esquemas de entrada y salida
   - Validadores personalizados
   - Mejores prácticas

### 🔧 Lógica de Negocio

6. **[Operaciones CRUD](06-operaciones-crud.md)**
   - Patrón CRUD
   - Implementación genérica
   - Operaciones específicas
   - Validaciones y lógica de negocio
   - Optimización de consultas

7. **[Endpoints y Routers](07-endpoints-routers.md)**
   - Creación de endpoints
   - Organización con routers
   - Parámetros y validaciones
   - Códigos de estado HTTP
   - Documentación automática

### 🔐 Seguridad y Middleware

8. **[Middleware y Autenticación](08-middleware-autenticacion.md)**
   - Middleware personalizado
   - Autenticación JWT
   - Autorización y permisos
   - Seguridad de endpoints
   - Mejores prácticas de seguridad

### 🧪 Testing y Calidad

9. **[Testing y Pruebas](09-testing-pruebas.md)**
   - Configuración de testing
   - Pruebas unitarias
   - Pruebas de integración
   - Fixtures y mocks
   - Cobertura de código
   - CI/CD

### 🚀 Producción

10. **[Deployment y Producción](10-deployment-produccion.md)**
    - Configuración para producción
    - Docker y contenedores
    - Deployment en diferentes plataformas
    - Monitoreo y logging
    - Optimización de rendimiento
    - Seguridad en producción

## 🎯 Proyecto de Referencia

Este tutorial utiliza como referencia un **Sistema de Inventario y Préstamos** que incluye:

### Funcionalidades Principales
- 👥 **Gestión de Usuarios**: Registro, autenticación y perfiles
- 📦 **Gestión de Artículos**: CRUD completo de items del inventario
- 🏷️ **Categorías**: Organización y clasificación de artículos
- 📋 **Préstamos**: Sistema completo de préstamos con estados
- 🔍 **Búsqueda y Filtros**: Funcionalidades avanzadas de consulta
- 📊 **Reportes**: Estadísticas y métricas del sistema

### Modelos de Datos
- **User**: Usuarios del sistema
- **Category**: Categorías de artículos
- **Item**: Artículos del inventario
- **Loan**: Préstamos realizados

### Tecnologías Utilizadas
- **FastAPI**: Framework web moderno y rápido
- **SQLAlchemy**: ORM para Python
- **Pydantic**: Validación de datos
- **PostgreSQL/SQLite**: Base de datos
- **JWT**: Autenticación
- **Pytest**: Testing
- **Docker**: Contenedores
- **Uvicorn/Gunicorn**: Servidores ASGI

## 🎓 Objetivos de Aprendizaje

Al completar este tutorial, serás capaz de:

✅ **Crear APIs REST** completas con FastAPI  
✅ **Diseñar modelos** de base de datos con SQLAlchemy  
✅ **Implementar autenticación** y autorización  
✅ **Escribir tests** comprehensivos  
✅ **Desplegar aplicaciones** en producción  
✅ **Aplicar mejores prácticas** de desarrollo  
✅ **Optimizar rendimiento** y seguridad  
✅ **Monitorear aplicaciones** en producción  

## 📋 Prerrequisitos

### Conocimientos Básicos
- **Python 3.8+**: Sintaxis básica y conceptos OOP
- **HTTP**: Métodos, códigos de estado, headers
- **JSON**: Formato de intercambio de datos
- **SQL**: Consultas básicas (SELECT, INSERT, UPDATE, DELETE)
- **Git**: Control de versiones básico

### Herramientas Necesarias
- **Python 3.8+** instalado
- **Editor de código** (VS Code recomendado)
- **Terminal/Línea de comandos**
- **Git** para control de versiones
- **Postman/Insomnia** para testing de APIs (opcional)

## 🚀 Cómo Usar Este Tutorial

### 1. **Lectura Secuencial**
Sigue los temas en orden, ya que cada uno construye sobre el anterior.

### 2. **Práctica Activa**
Ejecuta todos los ejemplos de código en tu entorno local.

### 3. **Experimentación**
Modifica los ejemplos y prueba variaciones para profundizar tu comprensión.

### 4. **Proyecto Completo**
Al final tendrás una API completa que puedes usar como base para tus proyectos.

## 📁 Estructura del Proyecto Final

```
inventory-api/
├── app/
│   ├── __init__.py
│   ├── main.py                 # Aplicación principal
│   ├── config.py              # Configuración
│   ├── database/
│   │   ├── __init__.py
│   │   ├── base.py            # Modelo base
│   │   ├── connection.py      # Conexión DB
│   │   └── database.py        # Sesión DB
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py           # Modelo Usuario
│   │   ├── category.py       # Modelo Categoría
│   │   ├── item.py           # Modelo Artículo
│   │   └── loan.py           # Modelo Préstamo
│   ├── schemas/
│   │   ├── __init__.py
│   │   ├── user.py           # Esquemas Usuario
│   │   ├── category.py       # Esquemas Categoría
│   │   ├── item.py           # Esquemas Artículo
│   │   └── loan.py           # Esquemas Préstamo
│   ├── crud/
│   │   ├── __init__.py
│   │   ├── base.py           # CRUD base
│   │   ├── user.py           # CRUD Usuario
│   │   ├── category.py       # CRUD Categoría
│   │   ├── item.py           # CRUD Artículo
│   │   └── loan.py           # CRUD Préstamo
│   ├── routers/
│   │   ├── __init__.py
│   │   ├── auth.py           # Autenticación
│   │   ├── users.py          # Endpoints Usuario
│   │   ├── categories.py     # Endpoints Categoría
│   │   ├── items.py          # Endpoints Artículo
│   │   └── loans.py          # Endpoints Préstamo
│   ├── core/
│   │   ├── __init__.py
│   │   ├── auth.py           # Lógica autenticación
│   │   ├── security.py       # Utilidades seguridad
│   │   └── config.py         # Configuración core
│   └── utils/
│       ├── __init__.py
│       ├── dependencies.py   # Dependencias
│       └── exceptions.py     # Excepciones
├── tests/
│   ├── __init__.py
│   ├── conftest.py          # Configuración pytest
│   ├── test_auth.py         # Tests autenticación
│   ├── test_users.py        # Tests usuarios
│   ├── test_categories.py   # Tests categorías
│   ├── test_items.py        # Tests artículos
│   └── test_loans.py        # Tests préstamos
├── docs/                    # Este tutorial
├── .env                     # Variables entorno
├── .gitignore              # Archivos ignorados
├── requirements.txt        # Dependencias
├── Dockerfile             # Imagen Docker
├── docker-compose.yml     # Orquestación
└── README.md              # Documentación
```

## 🤝 Contribuciones

Este tutorial es un recurso educativo. Si encuentras errores o tienes sugerencias de mejora:

1. **Reporta issues** con descripciones detalladas
2. **Sugiere mejoras** en la documentación
3. **Comparte feedback** sobre la claridad de las explicaciones

## 📞 Soporte

Si tienes preguntas durante el tutorial:

1. **Revisa la documentación** oficial de FastAPI
2. **Consulta los ejemplos** de código en cada tema
3. **Experimenta** con variaciones del código
4. **Busca en la comunidad** de FastAPI

## 🎉 ¡Comencemos!

¿Listo para crear APIs increíbles con FastAPI? 

👉 **[Empezar con la Introducción a FastAPI →](01-introduccion-fastapi.md)**

---

**💡 Consejo**: Mantén este archivo abierto como referencia mientras avanzas en el tutorial. ¡Te ayudará a navegar entre los diferentes temas!

**🚀 ¡Feliz aprendizaje!**