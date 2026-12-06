# Cloud Native App — PUC Minas

Projeto acadêmico reconstruído a partir do módulo **Integração de Aplicações em Nuvem**, MBA em Cloud Computing, PUC Minas Virtual (24 horas, edição 2025–2026). Material didático de Junilson Pereira Souza. Esta implementação independente não é uma distribuição oficial da universidade.

## Objetivo
Gerenciar produtos (nome, preço, categoria, quantidade em estoque e avaliação), demonstrando integração REST, persistência e práticas Twelve-Factor.

```mermaid
flowchart LR
  U[Usuário] --> F[Next.js / React / MUI]
  F --> A[Axios]
  A --> E[Express]
  E --> R[Router]
  R --> C[Controller]
  C --> M[Sequelize]
  M --> D[(SQLite)]
  E --> L[Winston / Morgan]
```

## Executar localmente
Requisitos: Node.js 22, npm, Git (opcional), acesso ao registro npm. SQLite pode exigir compilador C/C++ e Python caso não exista binário compatível.

```bash
npm install
npm run setup
npm --prefix backend run migrate
npm run dev
```

Abra http://localhost:3000/products. API: http://localhost:3001/products. Cadastre, edite e exclua um produto; reinicie o servidor para verificar a persistência. O banco começa vazio.

## Configuração
Copie `backend/.env.example` para `backend/.env.development` e `frontend/.env.example` para `frontend/.env.local` se desejar alterar os padrões. Variáveis: PORT, CORS_ORIGIN, DB_STORAGE, LOG_LEVEL, LOG_FILE (opcional), NEXT_PUBLIC_API_URL. A URL pública do Next é incorporada no build; reconstrua ao alterá-la. Não coloque segredos em variáveis NEXT_PUBLIC.

## API
| Método | Rota | Resultado |
|---|---|---|
| GET | /health | Estado básico do processo |
| GET | /products | Lista |
| GET | /products/:id | Detalhe |
| POST | /products | Criação (201) |
| PUT | /products/:id | Atualização (200) |
| DELETE | /products/:id | Exclusão (204) |

```bash
curl -X POST http://localhost:3001/products -H 'Content-Type: application/json' -d '{"name":"Mouse","price":50,"category":"TI","count":10,"rating":4.5}'
curl http://localhost:3001/products
```

## Qualidade e build
```bash
npm run lint
npm test
npm run build
```
Para executar o build, inicie `npm --prefix backend start` e, em outro terminal, `npm --prefix frontend start`. Execute a migração antes. O workflow GitHub Actions instala dependências, valida, testa, constrói e armazena o build do frontend; não faz deploy. Para reproduzir a etapa de prototipagem, execute `npm run mock` e `npm --prefix frontend run dev` em terminais separados, sem o backend real.

## Documentação
Veja [guia aula por aula](docs/AULAS.md) e [arquitetura e decisões](docs/ARQUITETURA.md).

## Limitações
Reconstrução dos PDFs e textos exportados, não cópia do repositório original. Vídeos externos não estavam incluídos. Versões de bibliotecas foram adaptadas; não há autenticação, deploy real, banco distribuído ou garantia de escalabilidade horizontal. Dependências não foram instaladas neste ambiente, portanto testes e build não foram executados. Lockfiles serão gerados na instalação; devem ser versionados e a CI migrada para npm ci.
