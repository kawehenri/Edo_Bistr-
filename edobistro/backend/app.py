"""
Aplicação Flask - Backend REST com autenticação JWT.
"""
import os
import logging
from dotenv import load_dotenv
load_dotenv()
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from config import config
from database import db
from routes import api


def create_app(config_name=None):
    """Factory da aplicação Flask."""
    app = Flask(__name__)
    env = config_name or os.environ.get('FLASK_ENV', 'development')
    app.config.from_object(config[env])

    # CORS - permitir frontend (HTML/JS) em outra origem
    CORS(app, resources={r'/api/*': {'origins': '*'}}, allow_headers=['Content-Type', 'Authorization'])

    # Banco de dados
    db.init_app(app)
    Migrate(app, db)
    # Importar models para migrations e relacionamentos
    from models import User, Item  # noqa: F401

    # JWT
    jwt = JWTManager(app)

    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({'success': False, 'message': 'Token expirado'}), 401

    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        return jsonify({'success': False, 'message': 'Token inválido'}), 401

    @jwt.unauthorized_loader
    def missing_token_callback(error):
        return jsonify({'success': False, 'message': 'Token não informado'}), 401

    # Rotas
    app.register_blueprint(api)

    @app.route('/')
    def home():
        return jsonify({
            'success': True,
            'message': 'Backend Edo Bistr online',
            'health': '/health',
            'api_base': '/api',
            'auth': ['/api/register', '/api/login', '/api/me'],
            'items': ['/api/items', '/api/items/<id>']
        }), 200

    # Health check
    @app.route('/health')
    def health():
        return jsonify({'status': 'ok'}), 200

    # Tratamento global de exceções
    @app.errorhandler(400)
    def bad_request(e):
        return jsonify({'success': False, 'message': str(e) or 'Requisição inválida'}), 400

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({'success': False, 'message': 'Recurso não encontrado'}), 404

    @app.errorhandler(500)
    def internal_error(e):
        logging.exception('Erro interno')
        return jsonify({'success': False, 'message': 'Erro interno do servidor'}), 500

    return app


app = create_app()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=app.config.get('DEBUG', True))
