"""
Serviço de usuários: busca por ID.
"""
from database import db
from models import User


class UserService:
    """Operações relacionadas a usuários."""

    @staticmethod
    def get_by_id(user_id: int) -> User | None:
        """Retorna usuário por ID ou None."""
        return db.session.get(User, user_id)
