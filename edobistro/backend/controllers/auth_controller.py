"""
Controller de autenticação: register e login.
"""
from flask import request
from flask_jwt_extended import get_jwt_identity, jwt_required
from utils.responses import success_response, error_response
from services import AuthService, UserService


def register():
    """POST /register - Cadastro de usuário."""
    data = request.get_json() or {}
    nome = data.get('nome', '').strip()
    email = data.get('email', '').strip()
    senha = data.get('senha', '')
    user, err = AuthService.register(nome, email, senha)
    if err:
        return error_response(err, 400)
    return success_response(user, 'Usuário cadastrado com sucesso', 201)


def login():
    """POST /login - Login com email/senha, retorna JWT."""
    data = request.get_json() or {}
    email = data.get('email', '').strip()
    senha = data.get('senha', '')
    result, err = AuthService.login(email, senha)
    if err:
        return error_response(err, 401)
    return success_response(result, 'Login realizado com sucesso')


@jwt_required()
def me():
    """GET /me - Retorna dados do usuário autenticado."""
    user_id = get_jwt_identity()
    user = UserService.get_by_id(int(user_id)) if user_id else None
    if not user:
        return error_response('Usuário não encontrado', 404)
    return success_response(user.to_dict())


# Blueprint não usado aqui; as funções são registradas nas routes
auth_controller = {
    'register': register,
    'login': login,
    'me': me,
}
