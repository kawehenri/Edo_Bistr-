"""
Configuração do pytest e fixtures para testes.
"""
import pytest
from app import create_app
from database import db as _db


@pytest.fixture(scope='session')
def app():
    """Aplicação Flask em modo teste (SQLite em memória)."""
    return create_app('testing')


@pytest.fixture
def client(app):
    """Cliente de teste (function-scoped para cada teste ter estado limpo)."""
    return app.test_client()


@pytest.fixture
def db(app):
    """Banco de dados com contexto de aplicação; cria tabelas a cada teste."""
    with app.app_context():
        _db.create_all()
        yield _db
        _db.drop_all()


@pytest.fixture
def auth_headers(client, db):
    """Registra um usuário, faz login e retorna headers com token JWT."""
    client.post('/api/register', json={
        'nome': 'Teste User',
        'email': 'teste@teste.com',
        'senha': 'senha123'
    })
    r = client.post('/api/login', json={'email': 'teste@teste.com', 'senha': 'senha123'})
    data = r.get_json()
    assert data.get('success') and 'data' in data, data
    token = data['data']['access_token']
    return {'Authorization': f'Bearer {token}'}
