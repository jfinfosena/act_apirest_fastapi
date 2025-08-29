# Importar desde la nueva estructura
from .connection import engine, SessionLocal, Base, get_db

# Mantener compatibilidad con imports existentes
__all__ = ["engine", "SessionLocal", "Base", "get_db"]
