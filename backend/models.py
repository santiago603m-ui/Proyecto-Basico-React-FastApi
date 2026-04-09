from sqlalchemy import Column, Integer, String
from .database import Base

class TareaDB(Base):
    __tablename__ = "tareas"

    id = Column(Integer, primary_key=True, index=True)
    texto = Column(String)