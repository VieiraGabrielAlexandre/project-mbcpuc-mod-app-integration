# Guia de estudo — aula por aula

A sequência abaixo segue as quatro unidades do ambiente virtual. Aulas em vídeo e respectivas notas são agrupadas quando tratam do mesmo assunto. As explicações são sínteses dos materiais escritos, não transcrições dos vídeos.

## Unidade 1 — Aplicações Cloud Native

| Aula | O que acontece e por quê |
|---|---|
| 1. Aplicações nativas em nuvem | Introdução ao desenvolvimento orientado à nuvem: aplicações projetadas para aproveitar automação, elasticidade e infraestrutura dinâmica, em vez de apenas migrar software existente. |
| 2. Pilares | Discute os fundamentos arquiteturais e operacionais que sustentam aplicações cloud native; separação de responsabilidades e automação ajudam a reduzir acoplamento. |
| 3. Twelve Factors-App | Apresenta uma metodologia para aplicações entregues como serviço, reduzindo diferenças entre ambientes e facilitando implantação. |
| 4. Fatores, partes 1 e 2 | Apresenta os doze fatores e seus efeitos sobre desenvolvimento, configuração, execução e operação. |
| Prática: ambiente, repositório e IDE | Cria o repositório cloudnativeapp, instala Node e VS Code, clona, inicializa o projeto e versiona o código. |

## Unidade 2 — Frontend, base de código e dependências

| Aula | O que acontece e implementação |
|---|---|
| 1. Base de código | Um repositório versionado representa a aplicação; diferentes implantações derivam da mesma base. |
| Projeto NodeJS | npm init e instalação de dependências estabelecem package.json e lockfile. |
| ESLint, Prettier, Husky | Verificação estática, formatação e hooks automatizam qualidade antes do commit. |
| JSON Server | db.json simula /products na porta 3001, permitindo desenvolver a interface antes da API real. |
| 2. Dependências | Declaração explícita e isolamento das bibliotecas em manifests; não depender de instalações globais implícitas. |
| Apresentação Cloud Native App | Define o fluxo Pages → Components → Middleware → App → Router → Controller → Model → DB. |
| Projeto frontend | Next.js organiza páginas React; frontend tem seu próprio package.json. |
| Testes | Jest e Testing Library verificam comportamento de componentes. |
| Componentes UI | Material UI fornece tema, cabeçalho, layout e componentes reutilizáveis. |
| Página lista produtos | Interface tabular exibe os atributos do produto. |
| Ações da lista | Navegação para criação/edição e exclusão de registros. |
| Página edição | Carrega o registro selecionado e oferece uma interface para alterá-lo. |
| Formulário edição | React Hook Form registra campos, coleta valores e controla validação. |
| Middleware serviço | Axios encapsula requisições HTTP; a interface deixa de conhecer detalhes de transporte. |

## Unidade 3 — Backend e configurações

| Aula | O que acontece e implementação |
|---|---|
| 1. Configurações | Separa parâmetros variáveis do código; usa variáveis de ambiente. |
| Apresentação backend | Node, Express e Sequelize; introduz TDD (teste falha, implementação, refatoração). |
| Servidor Express | app.js configura a aplicação; server.js abre a porta. Essa separação permite testar sem abrir servidor de rede manualmente. |
| Routers | Despacha requisições por método e caminho; /products representa a coleção. |
| Controllers | Separa a lógica de manipulação de produtos da definição de rotas. |
| Models Sequelize | Define Product e migration para criar tabela SQLite. |
| Integração Model e Controller | Substitui respostas simuladas por operações reais do ORM; testes verificam o contrato REST. |
| Ferramenta de configuração | Dotenv carrega parâmetros externos; porta e armazenamento são configuráveis. |

## Unidade 4 — Serviços de apoio, logging e construir–lançar–executar

| Aula | O que acontece e implementação |
|---|---|
| 1. Serviços de apoio | Trata banco e outros serviços como recursos conectados por configuração. |
| Integração frontend/backend | Configura CORS, migra o banco, inicia API e frontend e troca o mock pela API Express. |
| 2. Logging | Trata logs como fluxo de eventos; a aplicação emite registros para coleta externa. |
| Prática Winston e Morgan | Winston formata eventos; Morgan registra requisições HTTP; o roteiro também apresenta transporte para arquivo. |
| 3. Construir–lançar–executar | Distingue build de código, release com configuração e execução do artefato. |
| Pipeline e jobs | GitHub Actions automatiza checkout, Node, instalação, build e armazenamento de artefatos. O projeto acrescenta lint e testes. |

## Os doze fatores e sua relação com o projeto

| Fator | Aplicação e limites |
|---|---|
| I. Base de código | Um repositório para frontend e backend. |
| II. Dependências | Manifests npm; lockfiles a gerar. |
| III. Configuração | Dotenv e variáveis externas. |
| IV. Serviços de apoio | SQLite via ORM; substituição por banco remoto exigiria driver e configuração adicionais. |
| V. Build, release, run | Build separado da execução; release formal não automatizada. |
| VI. Processos | API sem sessão em memória; SQLite local limita réplicas. |
| VII. Vínculo de porta | Express expõe porta configurável. |
| VIII. Concorrência | Separação de processos frontend/backend; sem escalonamento automático. |
| IX. Descartabilidade | Encerramento por sinais no backend; sem garantia de startup rápido. |
| X. Paridade dev/prod | Mesma estrutura de código; testes em memória e produção não validada. |
| XI. Logs | JSON em stdout, arquivo opcional. |
| XII. Processos administrativos | Migration executada como comando separado. |
