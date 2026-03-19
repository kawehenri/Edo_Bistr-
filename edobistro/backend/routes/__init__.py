"""
Registro de rotas da API.
"""
from flask import Blueprint
from controllers.auth_controller import auth_controller
from controllers.item_controller import item_controller

api = Blueprint('api', __name__, url_prefix='/api')

# Auth
api.add_url_rule('/register', view_func=auth_controller['register'], methods=['POST'])
api.add_url_rule('/login', view_func=auth_controller['login'], methods=['POST'])
api.add_url_rule('/me', view_func=auth_controller['me'], methods=['GET'])

# Items (CRUD)
api.add_url_rule('/items', view_func=item_controller['list_items'], methods=['GET'])
api.add_url_rule('/items', view_func=item_controller['create_item'], methods=['POST'])
api.add_url_rule('/items/<int:item_id>', view_func=item_controller['get_item'], methods=['GET'])
api.add_url_rule('/items/<int:item_id>', view_func=item_controller['update_item'], methods=['PUT'])
api.add_url_rule('/items/<int:item_id>', view_func=item_controller['delete_item'], methods=['DELETE'])
