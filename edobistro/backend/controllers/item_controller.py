"""
Controller CRUD de Items.
Rotas protegidas por JWT; usuário só acessa seus próprios items.
"""
from flask import request
from flask_jwt_extended import get_jwt_identity, jwt_required
from utils.responses import success_response, error_response
from services import ItemService


def _current_user_id():
    """ID do usuário autenticado (após jwt_required)."""
    identity = get_jwt_identity()
    return int(identity) if identity else None


@jwt_required()
def list_items():
    """GET /items - Lista items do usuário com paginação e busca."""
    user_id = _current_user_id()
    page = request.args.get('page', 1, type=int)
    per_page = min(request.args.get('per_page', 10, type=int), 50)
    search = request.args.get('search', '').strip() or None
    pagination = ItemService.list_by_user(user_id, page=page, per_page=per_page, search=search)
    return success_response({
        'items': [i.to_dict() for i in pagination.items],
        'total': pagination.total,
        'page': page,
        'per_page': per_page,
        'pages': pagination.pages
    })


@jwt_required()
def create_item():
    """POST /items - Cria novo item."""
    user_id = _current_user_id()
    data = request.get_json() or {}
    nome = data.get('nome', '').strip()
    descricao = data.get('descricao', '').strip() or None
    if not nome:
        return error_response('Nome é obrigatório', 400)
    item = ItemService.create(user_id, nome, descricao)
    return success_response(item.to_dict(), 'Item criado', 201)


@jwt_required()
def get_item(item_id: int):
    """GET /items/<id> - Detalhe de um item."""
    user_id = _current_user_id()
    item = ItemService.get_by_id(item_id, user_id=user_id)
    if not item:
        return error_response('Item não encontrado', 404)
    return success_response(item.to_dict())


@jwt_required()
def update_item(item_id: int):
    """PUT /items/<id> - Atualiza item."""
    user_id = _current_user_id()
    item = ItemService.get_by_id(item_id, user_id=user_id)
    if not item:
        return error_response('Item não encontrado', 404)
    data = request.get_json() or {}
    nome = data.get('nome')
    descricao = data.get('descricao')
    if nome is not None:
        nome = str(nome).strip() or None
    if descricao is not None:
        descricao = str(descricao).strip() or None
    if nome is not None and not nome:
        return error_response('Nome não pode ser vazio', 400)
    ItemService.update(item, nome=nome, descricao=descricao)
    return success_response(item.to_dict(), 'Item atualizado')


@jwt_required()
def delete_item(item_id: int):
    """DELETE /items/<id> - Remove item."""
    user_id = _current_user_id()
    item = ItemService.get_by_id(item_id, user_id=user_id)
    if not item:
        return error_response('Item não encontrado', 404)
    ItemService.delete(item)
    return success_response(None, 'Item removido', 200)


item_controller = {
    'list_items': list_items,
    'create_item': create_item,
    'get_item': get_item,
    'update_item': update_item,
    'delete_item': delete_item,
}
