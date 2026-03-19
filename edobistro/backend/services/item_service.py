"""
Serviço CRUD genérico para Items.
Suporta paginação e filtros de busca.
"""
from database import db
from models import Item


class ItemService:
    """CRUD de items com paginação e busca."""

    @staticmethod
    def create(user_id: int, nome: str, descricao: str = None) -> Item:
        """Cria um novo item para o usuário."""
        item = Item(nome=nome, descricao=descricao, user_id=user_id)
        db.session.add(item)
        db.session.commit()
        return item

    @staticmethod
    def get_by_id(item_id: int, user_id: int = None) -> Item | None:
        """Busca item por ID. Se user_id for passado, garante que pertence ao usuário."""
        q = Item.query.filter_by(id=item_id)
        if user_id is not None:
            q = q.filter_by(user_id=user_id)
        return q.first()

    @staticmethod
    def list_by_user(user_id: int, page: int = 1, per_page: int = 10, search: str = None):
        """
        Lista items do usuário com paginação.
        search: filtro opcional por nome ou descrição.
        Retorna (query.paginate, total).
        """
        q = Item.query.filter_by(user_id=user_id).order_by(Item.data_criacao.desc())
        if search and search.strip():
            term = f'%{search.strip()}%'
            q = q.filter(db.or_(Item.nome.like(term), Item.descricao.like(term)))
        pagination = q.paginate(page=page, per_page=per_page, error_out=False)
        return pagination

    @staticmethod
    def update(item: Item, nome: str = None, descricao: str = None) -> Item:
        """Atualiza nome e/ou descrição do item."""
        if nome is not None:
            item.nome = nome
        if descricao is not None:
            item.descricao = descricao
        db.session.commit()
        return item

    @staticmethod
    def delete(item: Item) -> None:
        """Remove o item."""
        db.session.delete(item)
        db.session.commit()
