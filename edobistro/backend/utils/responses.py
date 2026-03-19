"""
Respostas JSON padronizadas para a API.
"""
from flask import jsonify


def success_response(data=None, message: str = None, status_code: int = 200):
    """Resposta de sucesso em JSON."""
    payload = {'success': True}
    if message:
        payload['message'] = message
    if data is not None:
        payload['data'] = data
    return jsonify(payload), status_code


def error_response(message: str, status_code: int = 400, errors: list = None):
    """Resposta de erro em JSON."""
    payload = {'success': False, 'message': message}
    if errors:
        payload['errors'] = errors
    return jsonify(payload), status_code
