# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia**: um clone do [TabNews](https://www.tabnews.com.br) (site de conteúdos para programadores), construído com ajuda de IA.

## Stack

- Next.js com App Router
- React
- JavaScript (sem TypeScript)
- PostgreSQL, acessado com `pg`
- Vitest

## Comandos

```sh
npm install
npm run dev -- --hostname 0.0.0.0 --port 8000   # desenvolvimento em http://localhost:8000
npm run build                                   # build de produção
npm start                                       # servir o build
npm run lint                                    # verificar o código com ESLint
npm run format                                  # formatar os arquivos com Prettier
npm run format:check                            # conferir a formatação sem alterar arquivos
npm test                                        # subir o banco, gerar o build e rodar os testes
npm run services:up                             # subir o Postgres 19.0 local no Docker
npm run services:stop                           # parar o container do Postgres
npm run services:down                           # remover o container do Postgres
```

O banco local é definido em `infra/compose.yaml` e lê as credenciais de `.env.development`.

## Convenções

- Textos da interface e documentação em português.
- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks. O teste fica em `tests/`, no mesmo caminho da rota (ex.: `/api/v1/status` em `tests/api/v1/status.test.js`).
