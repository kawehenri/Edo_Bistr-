"""
Configurações da aplicação Flask.
Suporta ambientes: development, testing, production.
"""
import os
from datetime import timedelta


class Config:
    """Configuração base."""
    # Chave secreta para sessões e JWT
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    
    # Desativa redirecionamento automático em APIs
    JSON_SORT_KEYS = False
    
    # JWT
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY') or SECRET_KEY
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=7)


class DevelopmentConfig(Config):
    """Configuração para desenvolvimento."""
    DEBUG = True
    # MySQL (gerenciado via phpMyAdmin) - banco: edo, sem senha
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or \
        'mysql+pymysql://root@127.0.0.1:3306/edo'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ECHO = False  # True para ver SQL no console
    # Token no header (Authorization: Bearer); desativa CSRF para cookies
    JWT_COOKIE_CSRF_PROTECT = False


class TestingConfig(Config):
    """Configuração para testes."""
    TESTING = True
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(minutes=5)
    # Token só no header nos testes; desativa CSRF em cookies
    JWT_COOKIE_CSRF_PROTECT = False


class ProductionConfig(Config):
    """Configuração para produção."""
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL')
    SQLALCHEMY_TRACK_MODIFICATIONS = False


config = {
    'development': DevelopmentConfig,
    'testing': TestingConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}
