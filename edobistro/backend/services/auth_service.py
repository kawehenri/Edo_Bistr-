"""
Serviço de autenticação: registro, login, geração de tokens JWT.
"""
import bcrypt
from flask_jwt_extended import create_access_token, create_refresh_token
from database import db
from models import User
from utils.validators import validate_email, validate_password


class AuthService:
    """Registro e login de usuários com JWT."""

    @staticmethod
    def hash_password(senha: str) -> str:
        """Gera hash bcrypt da senha."""
        return bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    @staticmethod
    def check_password(senha: str, hashed: str) -> bool:
        """Verifica se a senha corresponde ao hash."""
        return bcrypt.checkpw(senha.encode('utf-8'), hashed.encode('utf-8'))

    @staticmethod
    def register(nome: str, email: str, senha: str) -> tuple[dict | None, str | None]:
        """
        Cadastra novo usuário.
        Retorna (user_dict, None) em sucesso ou (None, mensagem_erro).
        """
        if not nome or not nome.strip():
            return None, 'Nome é obrigatório'
        if not validate_email(email):
            return None, 'Email inválido'
        ok, msg = validate_password(senha)
        if not ok:
            return None, msg
        if User.query.filter_by(email=email.strip().lower()).first():
            return None, 'Email já cadastrado'
        user = User(
            nome=nome.strip(),
            email=email.strip().lower(),
            senha=AuthService.hash_password(senha)
        )
        db.session.add(user)
        db.session.commit()
        return user.to_dict(), None

    @staticmethod
    def login(email: str, senha: str) -> tuple[dict | None, str | None]:
        """
        Autentica usuário e retorna dados + tokens.
        Retorna (dict com user + access_token + refresh_token, None) ou (None, mensagem_erro).
        """
        if not email or not senha:
            return None, 'Email e senha são obrigatórios'
        user = User.query.filter_by(email=email.strip().lower()).first()
        if not user or not AuthService.check_password(senha, user.senha):
            return None, 'Email ou senha inválidos'
        # Identity como string (exigência do JWT/PyJWT para o claim "sub")
        access_token = create_access_token(identity=str(user.id))
        refresh_token = create_refresh_token(identity=str(user.id))
        return {
            'user': user.to_dict(),
            'access_token': access_token,
            'refresh_token': refresh_token
        }, None
