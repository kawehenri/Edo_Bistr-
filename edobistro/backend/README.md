# Backend REST - Flask + MySQL + JWT

Backend em Python (Flask) com autenticação JWT, CRUD genérico e integração com frontend via CORS. Pronto para uso com MySQL (phpMyAdmin) e desenvolvimento local.

## Tecnologias

- **Python 3+**
- **Flask** – API REST
- **SQLAlchemy** – ORM
- **MySQL** – Banco de dados (PyMySQL)
- **Flask-Migrate** – Migrations
- **JWT** – Autenticação (Flask-JWT-Extended)
- **bcrypt** – Hash de senhas
- **Flask-CORS** – CORS para frontend

## Estrutura do projeto

```
backend/
├── app.py              # Factory da aplicação Flask
├── config.py           # Configurações (dev/test/prod)
├── requirements.txt
├── .env.example
├── conftest.py         # Fixtures pytest
├── models/             # User, Item
├── routes/             # Registro de rotas (/api/*)
├── controllers/        # Handlers das rotas
├── services/           # Lógica de negócio (auth, user, item)
├── database/           # Instância SQLAlchemy
├── utils/              # Validação, respostas JSON
├── migrations/         # Flask-Migrate (gerado)
└── tests/              # Testes pytest
```

## Instalação

### 1. Ambiente virtual (recomendado)

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate
```

### 2. Dependências

```bash
pip install -r requirements.txt
```

### 3. Banco de dados MySQL (phpMyAdmin)

1. O projeto usa o banco **edo** no MySQL (gerenciado via phpMyAdmin). Crie o banco `edo` no phpMyAdmin se ainda não existir.
2. Copie `.env.example` para `.env` e ajuste:

```env
FLASK_ENV=development
SECRET_KEY=sua-chave-secreta
DATABASE_URL=mysql+pymysql://usuario:senha@localhost:3306/edo
```

Exemplo com usuário `root` e sem senha:

```env
DATABASE_URL=mysql+pymysql://root:@localhost:3306/edo
```

### 4. Migrations

```bash
# Criar pasta migrations (uma vez)
flask db init

# Gerar migração a partir dos models
flask db migrate -m "tabelas users e items"

# Aplicar no banco
flask db upgrade
```

### 5. Rodar o servidor

```bash
flask run
# ou
python app.py
```

A API ficará em **http://localhost:5000**.

## Endpoints da API

Base URL: `http://localhost:5000/api`

### Autenticação

| Método | Rota        | Descrição        | Auth |
|--------|-------------|------------------|------|
| POST   | `/api/register` | Cadastro        | Não  |
| POST   | `/api/login`    | Login (retorna JWT) | Não  |
| GET    | `/api/me`       | Dados do usuário logado | Sim (Bearer) |

### Items (CRUD)

| Método | Rota           | Descrição     | Auth |
|--------|----------------|---------------|------|
| GET    | `/api/items`   | Listar (paginado, busca) | Sim |
| POST   | `/api/items`   | Criar         | Sim  |
| GET    | `/api/items/<id>` | Ver um item | Sim  |
| PUT    | `/api/items/<id>` | Atualizar  | Sim  |
| DELETE | `/api/items/<id>` | Deletar   | Sim  |

**Query params em GET /api/items:** `page`, `per_page` (máx. 50), `search` (filtro por nome/descrição).

### Exemplo de uso no frontend (JavaScript)

```javascript
const API = 'http://localhost:5000/api';

// Cadastro
const resRegister = await fetch(`${API}/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'João', email: 'joao@email.com', senha: 'senha123' })
});

// Login
const resLogin = await fetch(`${API}/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'joao@email.com', senha: 'senha123' })
});
const { data } = await resLogin.json();
const token = data.access_token;

// Requisição autenticada
const resItems = await fetch(`${API}/items`, {
  headers: { 'Authorization': `Bearer ${token}` }
});
```

## Testes

```bash
# Todos os testes
pytest

# Com cobertura
pytest -v

# Apenas auth
pytest tests/test_auth.py -v
```

Os testes usam SQLite em memória (config `testing`); não é necessário MySQL rodando.

## Segurança

- Senhas com **bcrypt**
- **JWT** com expiração (24h access token)
- Validação de email e senha forte no cadastro
- ORM (SQLAlchemy) para evitar SQL Injection
- CORS configurado para o frontend

## Variáveis de ambiente

| Variável       | Descrição                    |
|----------------|------------------------------|
| `FLASK_ENV`    | development, testing, production |
| `SECRET_KEY`   | Chave da aplicação           |
| `JWT_SECRET_KEY` | Chave para JWT (opcional)  |
| `DATABASE_URL` | URL do MySQL                 |

---

Desenvolvido para integração com frontend em HTML, CSS e JavaScript.
