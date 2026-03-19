"""
Model de Item (genérico: produto, tarefa, etc.).
Tabela: items (id, nome, descricao, data_criacao, user_id)
"""
from database import db


class Item(db.Model):
    """Item genérico associado a um usuário."""
    __tablename__ = 'items'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nome = db.Column(db.String(200), nullable=False)
    descricao = db.Column(db.Text, nullable=True)
    data_criacao = db.Column(db.DateTime, server_default=db.func.now())
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)

    def to_dict(self):
        """Serialização para JSON."""
        return {
            'id': self.id,
            'nome': self.nome,
            'descricao': self.descricao,
            'data_criacao': self.data_criacao.isoformat() if self.data_criacao else None,
            'user_id': self.user_id
        }

    def __repr__(self):
        return f'<Item {self.nome}>'
