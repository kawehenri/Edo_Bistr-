"""
Testes de autenticação: registro e login.
"""
import pytest


def test_register_success(client, db):
    """Cadastro com dados válidos retorna 201 e usuário."""
    r = client.post('/api/register', json={
        'nome': 'João Silva',
        'email': 'joao@email.com',
        'senha': 'senha123'
    })
    assert r.status_code == 201
    data = r.get_json()
    assert data['success'] is True
    assert data['data']['email'] == 'joao@email.com'
    assert data['data']['nome'] == 'João Silva'
    assert 'senha' not in data['data']


def test_register_duplicate_email(client, db):
    """Email duplicado retorna erro."""
    client.post('/api/register', json={
        'nome': 'A', 'email': 'a@a.com', 'senha': 'senha123'
    })
    r = client.post('/api/register', json={
        'nome': 'B', 'email': 'a@a.com', 'senha': 'outrasenha1'
    })
    assert r.status_code == 400
    assert 'cadastrado' in r.get_json()['message'].lower()


def test_register_invalid_email(client, db):
    """Email inválido retorna erro."""
    r = client.post('/api/register', json={
        'nome': 'X', 'email': 'invalido', 'senha': 'senha123'
    })
    assert r.status_code == 400


def test_register_weak_password(client, db):
    """Senha fraca retorna erro."""
    r = client.post('/api/register', json={
        'nome': 'X', 'email': 'x@x.com', 'senha': '123'
    })
    assert r.status_code == 400


def test_login_success(client, db):
    """Login correto retorna token."""
    client.post('/api/register', json={
        'nome': 'U', 'email': 'u@u.com', 'senha': 'senha123'
    })
    r = client.post('/api/login', json={'email': 'u@u.com', 'senha': 'senha123'})
    assert r.status_code == 200
    data = r.get_json()
    assert data['success'] is True
    assert 'access_token' in data['data']
    assert 'user' in data['data']


def test_login_wrong_password(client, db):
    """Senha errada retorna 401."""
    client.post('/api/register', json={
        'nome': 'U', 'email': 'u@u.com', 'senha': 'senha123'
    })
    r = client.post('/api/login', json={'email': 'u@u.com', 'senha': 'errada'})
    assert r.status_code == 401


def test_me_requires_auth(client, db):
    """GET /me sem token retorna 401."""
    r = client.get('/api/me')
    assert r.status_code == 401


def test_me_with_token(client, db, auth_headers):
    """GET /me com token retorna dados do usuário."""
    r = client.get('/api/me', headers=auth_headers)
    assert r.status_code == 200
    assert r.get_json()['data']['email'] == 'teste@teste.com'
