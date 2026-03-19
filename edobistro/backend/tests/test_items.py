"""
Testes do CRUD de items.
"""
import pytest


def test_list_items_empty(client, db, auth_headers):
    """Listar items sem nenhum retorna lista vazia."""
    r = client.get('/api/items', headers=auth_headers)
    assert r.status_code == 200
    assert r.get_json()['data']['items'] == []
    assert r.get_json()['data']['total'] == 0


def test_create_item(client, db, auth_headers):
    """Criar item retorna 201 e dados do item."""
    r = client.post('/api/items', headers=auth_headers, json={
        'nome': 'Item 1',
        'descricao': 'Descrição'
    })
    assert r.status_code == 201
    data = r.get_json()['data']
    assert data['nome'] == 'Item 1'
    assert data['descricao'] == 'Descrição'
    assert 'id' in data


def test_create_item_without_name(client, db, auth_headers):
    """Criar item sem nome retorna 400."""
    r = client.post('/api/items', headers=auth_headers, json={'descricao': 'X'})
    assert r.status_code == 400


def test_get_item(client, db, auth_headers):
    """Buscar item por ID retorna o item."""
    cr = client.post('/api/items', headers=auth_headers, json={'nome': 'A', 'descricao': 'B'})
    item_id = cr.get_json()['data']['id']
    r = client.get(f'/api/items/{item_id}', headers=auth_headers)
    assert r.status_code == 200
    assert r.get_json()['data']['nome'] == 'A'


def test_get_item_404(client, db, auth_headers):
    """GET item inexistente retorna 404."""
    r = client.get('/api/items/99999', headers=auth_headers)
    assert r.status_code == 404


def test_update_item(client, db, auth_headers):
    """Atualizar item retorna 200 e dados atualizados."""
    cr = client.post('/api/items', headers=auth_headers, json={'nome': 'Antes'})
    item_id = cr.get_json()['data']['id']
    r = client.put(f'/api/items/{item_id}', headers=auth_headers, json={
        'nome': 'Depois',
        'descricao': 'Nova desc'
    })
    assert r.status_code == 200
    assert r.get_json()['data']['nome'] == 'Depois'
    assert r.get_json()['data']['descricao'] == 'Nova desc'


def test_delete_item(client, db, auth_headers):
    """Deletar item remove e retorna 200."""
    cr = client.post('/api/items', headers=auth_headers, json={'nome': 'Para apagar'})
    item_id = cr.get_json()['data']['id']
    r = client.delete(f'/api/items/{item_id}', headers=auth_headers)
    assert r.status_code == 200
    r2 = client.get(f'/api/items/{item_id}', headers=auth_headers)
    assert r2.status_code == 404


def test_items_require_auth(client, db):
    """GET /items sem token retorna 401."""
    r = client.get('/api/items')
    assert r.status_code == 401
