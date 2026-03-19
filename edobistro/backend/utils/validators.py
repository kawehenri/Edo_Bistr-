"""
Validação de dados (email, senha).
"""
import re


def validate_email(email: str) -> bool:
    """Valida formato de email."""
    if not email or not isinstance(email, str):
        return False
    # Padrão simples mas eficaz para email
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email.strip()))


def validate_password(senha: str) -> tuple[bool, str]:
    """
    Valida senha forte.
    Retorna (True, '') se válida, ou (False, mensagem_erro).
    Requisitos: mínimo 8 caracteres, pelo menos 1 letra e 1 número.
    """
    if not senha or not isinstance(senha, str):
        return False, 'Senha é obrigatória'
    if len(senha) < 8:
        return False, 'Senha deve ter no mínimo 8 caracteres'
    if not re.search(r'[a-zA-Z]', senha):
        return False, 'Senha deve conter pelo menos uma letra'
    if not re.search(r'\d', senha):
        return False, 'Senha deve conter pelo menos um número'
    return True, ''
