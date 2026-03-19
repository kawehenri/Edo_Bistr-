"""
Model de usuário.
Tabela: users (id, nome, email, senha)
"""
from database import db


class User(db.Model):
    """Usuário do sistema. Senha armazenada como hash bcrypt."""
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    senha = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    # Relacionamento: um usuário tem vários items
    items = db.relationship('Item', backref='user', lazy='dynamic', cascade='all, delete-orphan')

    def to_dict(self):
        """Serialização para JSON (sem senha)."""
        return {
            'id': self.id,
            'nome': self.nome,
            'email': self.email,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

    def __repr__(self):
        return f'<User {self.email}>'
