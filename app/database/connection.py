from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.config import settings

# Crear motor de base de datos
engine = create_engine(
    settings.DATABASE_URL,
    # Configuraciones específicas para SQLite
    connect_args={"check_same_thread": False} if "sqlite" in settings.DATABASE_URL else {},
    # Configuraciones generales
    echo=settings.DEBUG,  # Mostrar SQL en consola
    pool_pre_ping=True,   # Verificar conexiones
)

# Crear fábrica de sesiones
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Clase base para modelos
Base = declarative_base()

# Dependencia para obtener sesión de base de datos
def get_db():
    """Dependencia que proporciona una sesión de base de datos"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()