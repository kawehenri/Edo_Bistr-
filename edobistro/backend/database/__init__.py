"""
Inicialização do banco de dados.
Cria a instância db (SQLAlchemy) usada em models e app.
"""
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
