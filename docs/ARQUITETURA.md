# Arquitetura e decisões

## Fluxo de uma criação
1. Usuário preenche formulário React Hook Form.
2. Axios envia POST /products com JSON.
3. Express interpreta JSON, aplica CORS e registra a requisição.
4. Router seleciona controller; controller filtra atributos permitidos.
5. Sequelize valida e persiste na tabela Product.
6. API retorna 201; interface navega de volta à lista.

## Adaptações em relação às aulas
- Next.js Pages Router preserva a abordagem das aulas; versões mais recentes de Node e bibliotecas foram escolhidas para a reconstrução.
- Corrigida a montagem ambígua de HOST com protocolo no roteiro de integração: usa-se uma URL completa NEXT_PUBLIC_API_URL.
- Tipos numéricos explícitos FLOAT/INTEGER substituem NUMBER genérico.
- CORS restrito por configuração, em vez de origem universal.
- SQLite instalado como dependência de execução; migrations separadas do startup.
- Logs JSON no console por padrão; arquivo opcional. SQL logging desativado por padrão para evitar ruído.
- Interface de login mencionada no desenho original não implementada: o foco é CRUD e integração, não autenticação.
- Validação básica, tratamento de erros, health check e shutdown são complementos da reconstrução.

## Evolução para nuvem
Como extensão futura, não como requisito original: PostgreSQL gerenciado, armazenamento externo, imagens de contêiner, secrets manager, coleta centralizada de logs, readiness e deploy automatizado. SQLite local não é apropriado para múltiplas réplicas independentes com escrita compartilhada.
