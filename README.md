# OISM Capital Tech - Dashboard Administrativo

Dashboard administrativo web para gestão de saques do sistema OISM Capital Tech.

## Tecnologias

- React 18 com TypeScript
- Vite
- TailwindCSS
- React Router
- Axios

## Pré-requisitos

- Node.js 18+ (recomendado)
- npm ou yarn

## Instalação

1. Clone o repositório
2. Instale as dependências:
```bash
npm install
```

3. Configure a URL da API:
```bash
cp .env.example .env
# Edite .env com a URL do backend
```

## Execução

```bash
npm run dev
```

O dashboard estará disponível em `http://localhost:3001`

## Configuração do Backend

Antes de usar o dashboard, certifique-se de:

1. Executar a migration SQL para adicionar a coluna `role` na tabela `users`:
   - Arquivo: `V2__add_user_role.sql`
   
2. Configurar pelo menos um usuário como ADMIN no banco de dados:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@oism.com';
```

## Funcionalidades

- **Login**: Acesso restrito a usuários com role ADMIN
- **Gestão de Saques**:
  - Listar todos os saques com filtros (status, usuário, período)
  - Aprovar saques (marcar como COMPLETED)
  - Rejeitar saques com motivo (marcar como FAILED e reembolsar)
  - Visualizar detalhes do usuário e da transação

## Endpoints da API

- `POST /api/auth/login` - Login
- `GET /api/v1/admin/withdrawals` - Listar todos os saques (ADMIN)
- `POST /api/v1/withdrawals/{id}/complete` - Aprovar saque (ADMIN)
- `POST /api/v1/withdrawals/{id}/fail` - Rejeitar saque (ADMIN)

## Build para Produção

```bash
npm run build
```

Os arquivos estarão na pasta `dist`
