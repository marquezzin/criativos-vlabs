# Criativos — Especificação Funcional para Redesign de Identidade Visual

> **Para quem está lendo (designer / Claude Design):**
> Este documento é deliberadamente **agnóstico de visual**. Não há prints, não há referências de cor, tipografia ou layout. O objetivo é descrever **o que cada tela precisa entregar ao usuário** para que você proponha uma identidade visual nova **sem viés do design atual**.
>
> O que você **deve** definir:
> - Sistema de cores (primária, neutras, semânticas), tipografia, escala de espaçamento, raios, sombras, ícones, ilustrações
> - Componentes base (botões, inputs, tabelas, cards, modais, tabs, navegação)
> - Padrões de densidade, hierarquia visual, micro-interações, estados
> - Tom: o produto é uma **ferramenta de trabalho diária** para times operacionais — produtividade > deleite, mas não pode ser hostil
>
> O que você **não deve** assumir:
> - Que o design atual é referência — ele será descartado
> - Que toda tela tem o mesmo peso visual — há uma tela hub (`EventDetail`) que merece tratamento próprio
> - Que precisa se limitar à estética default de qualquer biblioteca de componentes — assuma controle total sobre tokens (cor, tipografia, espaçamento, raio, sombra, motion) e estilo de cada componente. As capacidades técnicas assumidas estão listadas na Seção 4.

---

## 1. Contexto do produto

**Criativos** é um sistema de **gestão integrada de eventos corporativos** (conferências, treinamentos, encontros) que cobre o ciclo: venda → proposta → compras → execução → financeiro → analytics.

É um **back-office operacional**, não um produto voltado ao cliente final. Usuários passam **horas por dia** no sistema. Isso implica:
- Densidade de informação acima da média de SaaS B2C
- Atalhos de teclado e ações em massa importam
- Conteúdo > cromia: cor é sinal (status, alerta), não decoração

---

## 2. Personas e contexto de uso

| Persona | Contexto emocional | Frequência | Volume típico |
|---|---|---|---|
| **Atendimento / Comercial** | Calmo, mas multitarefa — alterna entre 3-5 eventos abertos | Diário, várias horas | 10-50 eventos ativos |
| **Compras** | **Pressionado** — prazo apertado, cotando 20-50 itens | Diário, intenso | 100+ tarefas/semana |
| **CFO / Tesouraria** | Cauteloso, auditor — checa números antes de aprovar | Diário a semanal | Centenas de SPs/mês |
| **Admin** | Esporádico — cadastros, permissões | Semanal | Baixo |

**Implicação de design:** as telas de Compras (tarefas, planilha de custos) precisam **densidade alta + ações em massa**. As telas de Financeiro precisam **clareza de números + auditabilidade visual**. As telas de Atendimento podem ser mais respiradas.

---

## 3. Princípios não-negociáveis

1. **Acessibilidade WCAG AA** em contraste e foco — usuários ficam horas; cansaço visual = erro humano = retrabalho caro.
2. **Responsivo até tablet (≥768px)** como mínimo. Mobile pleno é stretch goal.
3. **Estados sempre desenhados:** loading, vazio, erro, saturado, sem permissão. "Happy path only" não serve.
4. **Cor é semântica, não decorativa.** Status, alertas, progresso usam cor. Conteúdo neutro permanece neutro.
5. **Tipografia tabular para números** — colunas financeiras precisam alinhar.
6. **Latência visível:** ações que demoram (gerar PDF de relatório fotográfico, importar planilha) precisam feedback claro de progresso.

---

## 4. Shell da aplicação e capacidades assumidas (cross-cutting)

**Capacidades técnicas assumidas** (a stack de implementação cobre tudo isso de forma temável):
- AppShell com sidebar colapsável + header fixo
- Modal e drawer com camadas (z-index gerenciado)
- Tabs com overflow horizontal automático
- Tabelas com sticky header, ordenação, seleção, virtualização para listas longas
- Forms com validação inline, máscaras, autocomplete
- Notificações/toasts em fila
- Drag-and-drop nativo
- Date pickers, number inputs com formato BR
- Editor WYSIWYG embedado
- Upload com progresso e preview
- Tooltips, popovers, menus contextuais
- Skeleton loaders
- Charts (linha, barra, pizza, área)

Nada disso restringe a estética — apenas garante que padrões propostos são implementáveis sem reescrever do zero.

---

Toda tela autenticada compartilha:

- **Sidebar de navegação** com módulos (Dashboard, Catálogo, Fornecedores, Contratos, Licitações, Clientes, Operações, Financeiro, SPs, Usuários, Configurações). Precisa: colapsável, indicador de seção ativa, agrupamento visual entre módulos comerciais / operacionais / financeiros / admin.
- **Header** com: identidade do produto, busca global (futuro — reservar espaço), perfil do usuário, troca de senha, logout.
- **Área de conteúdo** com breadcrumb quando há hierarquia (`Operações > Evento X > Aba Tarefas`).
- **Sistema de toast** para feedback de ações (sucesso, erro, info).
- **Sistema de modal** para detalhe rápido (ex: clicar numa parcela de SP abre detalhe sem sair da listagem).

**Padrões recorrentes que precisam ter design canônico:**
- Tabela com paginação + filtros + ordenação
- Form com seções, validação inline, warnings (≠ erros — bloqueiam vs. avisam)
- Cards de KPI (número grande, label, delta opcional, ícone)
- Wizard multi-step (criar contrato, criar planilha de custos)
- Drag-and-drop (reordenação de itens em propostas/contratos)
- Upload com galeria (fotos de evento) + upload simples (anexos NF)
- Editor WYSIWYG (briefing)
- Status badges (DRAFT, PENDING, APPROVED, PAID, etc. — vários domínios usam)
- Tabs internas em página de detalhe (até 7 abas no caso do EventDetail)

---

## 5. Inventário de telas

> Convenção em cada bloco:
> - **Intent:** o que o usuário vem fazer aqui, em 1 frase
> - **Ação primária:** a única coisa que precisa estar imediatamente óbvia
> - **Informação necessária:** o que precisa estar visível sem clicar
> - **Ações secundárias:** o que precisa estar acessível, mas não pode competir com a primária
> - **Estados:** edge cases que mudam o layout
> - **Constraints:** volume, performance, contexto emocional

### 5.1 Autenticação (público, sem shell)

#### `/login` — LoginPage
- **Intent:** entrar no sistema
- **Ação primária:** botão Login
- **Informação:** email, senha, link "esqueci senha"
- **Estados:** erro de credencial, loading, conta inativa
- **Constraints:** primeira impressão da identidade visual — é onde a marca aparece

#### `/forgot-password`, `/reset-password`, `/activate`, `/change-password`
- **Intent:** fluxos de credencial fora do happy path
- **Padrão comum:** form curto, instrução clara, 1 ação primária, link de retorno
- **Estados:** código inválido, expirado, sucesso (com redirect)

---

### 5.2 Dashboard

#### `/dashboard` — DashboardPage
- **Intent:** visão executiva do mês — está tudo bem?
- **Ação primária:** nenhuma (é tela de leitura)
- **Informação:** KPIs (receita, despesas, SPs em aberto, margem média), gráficos de tendência (últimos N meses), top fornecedores, alertas (SPs vencidas, eventos sem proposta)
- **Estados:** sem dados ainda (mês recém-iniciado), filtros aplicados, exportando
- **Constraints:** volume de dados estável, mas precisa **comunicar saúde do negócio em 5 segundos**. Cards e gráficos competem por atenção — hierarquia importa.

---

### 5.3 Catálogo

#### `/catalogo` — CatalogPage
- **Intent:** navegar e gerenciar a árvore de categorias de serviços/produtos
- **Ação primária:** criar nova categoria
- **Informação:** árvore (pode ter 3-4 níveis), busca, contagem de produtos por categoria
- **Ações secundárias:** editar, mover, arquivar categoria
- **Estados:** árvore vazia (onboarding), nó expandido/colapsado, busca sem resultado
- **Constraints:** árvore pode ter centenas de nós — precisa colapsar bem

#### `/catalogo/categoria/:id` — CategoryDetailPage
- **Intent:** ver e gerenciar produtos dentro de uma categoria
- **Ação primária:** criar produto na categoria
- **Informação:** nome da categoria, breadcrumb, lista de produtos (nome, preço base, status), filtros
- **Estados:** categoria sem produtos, muitos produtos (paginação)

#### `/catalogo/produto/:id` — ProductDetailPage
- **Intent:** editar dados de um produto
- **Ação primária:** salvar alterações
- **Informação:** nome, descrição, imagem, preço base, classificação contábil
- **Estados:** novo vs. editar, produto usado em propostas (alteração crítica)

---

### 5.4 Fornecedores

#### `/fornecedores` — SupplierListPage
- **Intent:** encontrar um fornecedor ou criar novo
- **Ação primária:** criar fornecedor
- **Informação:** tabela (nome, contato, status, CNPJ), busca, filtros
- **Ações secundárias:** editar, ativar/desativar, ver histórico
- **Estados:** lista vazia, filtro vazio, fornecedor inativo (visualmente diferenciado)
- **Constraints:** centenas a milhares de linhas — densidade alta, busca eficiente

#### `/fornecedores/novo` e `/fornecedores/:id`
- **Intent:** cadastrar/editar dados completos do fornecedor
- **Ação primária:** salvar
- **Informação:** dados gerais, CNPJ, endereço, dados bancários, contatos múltiplos, lista de produtos fornecidos, histórico de compras
- **Constraints:** form longo — precisa de seções/agrupamento visual claro

---

### 5.5 Contratos padrão

#### `/contratos` — ContractsPage
- **Intent:** ver/manter os "templates" de contrato que serão usados em licitações
- **Ação primária:** criar novo contrato padrão
- **Informação:** tabela (nome, tipo, vigência, # itens), busca

#### `/contratos/novo` — ContractCreatePage
- **Intent:** montar o contrato item a item, em wizard
- **Ação primária:** avançar para próximo passo / finalizar
- **Informação:** progresso do wizard, itens já adicionados, validações por passo
- **Constraints:** wizard pode ter 4-6 passos — progresso e voltar são essenciais

---

### 5.6 Licitações & Clientes (Procurement)

#### `/clientes` — ClientListPage
- **Padrão de lista** (igual a fornecedores)
- **Diferencial:** distinção visual entre cliente PJ e PF, tipo de cliente (público vs. privado)

#### `/clientes/novo` — ClientFormPage
- **Padrão de form** (cadastro com endereço, contatos)

#### `/licitacoes` — TenderListPage
- **Intent:** acompanhar licitações em andamento ou fechadas
- **Ação primária:** criar nova licitação
- **Informação:** tabela (nome, cliente, data limite, status, valor), filtros por status
- **Estados:** licitação **com prazo apertado** precisa destaque visual (alerta temporal)

#### `/licitacoes/novo`, `/licitacoes/:id/editar` — TenderFormPage
- **Padrão de form longo** com itens

#### `/licitacoes/:id` — TenderDetailPage
- **Intent:** ver tudo de uma licitação — itens, propostas, contratos vinculados
- **Layout:** abas internas
- **Estados:** licitação ganha vs. perdida (cor/badge claro)

#### `/licitacoes/:tenderId/contratos/novo` e `/licitacoes/:tenderId/contratos/:id`
- **Intent:** criar/ver contrato de compra derivado da licitação
- **Padrão de form/detalhe**

---

### 5.7 Operações — **MÓDULO CENTRAL**

#### `/operacoes` — EventListPage
- **Intent:** encontrar um evento ou criar novo
- **Ação primária:** criar evento
- **Informação:** tabela (título, cliente, contrato, datas, status, responsável), filtros, **mudança de status inline** (sem abrir o evento)
- **Ações secundárias:** duplicar, arquivar
- **Estados:** evento DRAFT vs. PLANNED vs. EXECUTING vs. CLOSED — cada um com tratamento visual distinto
- **Constraints:** lista frequentemente acessada — precisa carregar rápido com filtros persistentes

#### `/operacoes/novo`, `/operacoes/:id/editar` — EventFormPage
- **Intent:** criar/editar dados gerais do evento
- **Ação primária:** salvar
- **Informação:** título, cliente, contrato, datas, notas, responsáveis
- **Estados especiais:** **warnings ≠ erros** (form aceita salvar mesmo com warning, mas avisa). Designer precisa diferenciar visualmente warning amarelo de erro vermelho.

#### `/operacoes/:id` — EventDetailPage ⭐ **TELA HUB**

> **Esta é a tela mais importante e mais complexa do produto.** Concentra ~70% do trabalho de operações. Merece tratamento próprio — ver Seção 6.

---

### 5.8 Financeiro

#### `/financeiro` — FinancialPage (3 tabs internas)
- **Intent:** auditar e analisar receitas/despesas (inclusive de sistemas legados)
- **Tabs:**
  1. **Dashboard:** KPIs financeiros, gráficos, top fornecedores
  2. **Projetos:** tabela paginada com filtros, exportar XLSX
  3. **Importar:** upload de planilhas com progresso (MCOM, CREA, SEBRAE)
- **Constraints:** tab "Projetos" pode ter milhares de linhas — densidade e performance.

#### `/financeiro/projeto/:orderNumber` — ProjectDetailPage
- **Intent:** auditar 1 projeto legado em detalhe
- **Informação:** receita com **breakdown de impostos** (ISS, IRPJ, COFINS, PIS, CSLL — 5+ linhas), custos, itens contratuais, resumo executivo
- **Constraints:** muito número junto — tipografia tabular obrigatória, agrupamento visual para evitar parede de números.

#### `/solicitacoes-de-pagamento` — SPListPage
- **Intent:** ver todas as parcelas de SPs em aberto/pagas
- **Ação primária:** clicar numa parcela → modal de detalhe
- **Informação:** tabela achatada **1 linha por parcela** com SP#, vencimento, valor, status pagamento, método, evento (PROJECT) ou classificação contábil (OPERATIONAL)
- **Estados visuais críticos:** PENDING vs. PAID vs. OVERDUE — cor semântica essencial. Vencimento próximo precisa destaque.
- **Constraints:** **a tela mais consultada do financeiro** — densidade alta, filtros agressivos, ordenação por vencimento.

#### `/solicitacoes-de-pagamento/operacional/nova` — SPOperationalFormPage
- **Intent:** criar SP avulsa (não vinculada a evento)
- **Ação primária:** salvar
- **Informação:** beneficiário, valor total, **parcelas dinâmicas** (adicionar/remover linhas), classificação contábil (obrigatória)
- **Constraints:** parcelas dinâmicas são UX delicada — adicionar/remover sem perder contexto. A soma das parcelas tem que bater com valor total (validação visível em tempo real).

---

### 5.9 Usuários & Configurações

#### `/users` — UserListPage
- **Padrão de lista** com ações de admin (ativar/desativar, resetar senha, mudar role)
- **Estados:** usuário inativo, pendente de ativação

#### `/configuracoes` — SettingsPage
- **Intent:** ajustar preferências da própria conta
- **Informação:** dados de perfil, preferências de tema/notificação, troca de senha

---

## 6. Tela hub: EventDetailPage

> Esta seção tem mais profundidade porque a tela carrega 7 abas e é onde o usuário operacional passa a maior parte do dia.

### 6.1 Topo da tela (compartilhado entre todas as abas)
- **Identificação do evento:** título, cliente, data, contrato vinculado, status (badge grande)
- **Ações globais:** mudar status, editar dados gerais, arquivar
- **Indicadores rápidos:** margem atual (proposta vs. custo real), # tarefas pendentes, # SPs em aberto
- **Navegação entre abas** (precisa funcionar com 7 abas em telas de tablet — considerar overflow / scroll horizontal vs. dropdown)

### 6.2 Aba Proposta
- **Intent:** montar e versionar a proposta comercial
- **Ação primária:** adicionar item / aprovar versão
- **Informação:** versão atual, lista de itens (drag-and-drop para reordenar), totais, histórico de versões
- **Padrões especiais:** versionamento (precisa indicar visualmente "v1, v2, atual"), aprovação (estado lock após aprovado)
- **Estados:** proposta vazia (onboarding), proposta aprovada (read-only), em adendo

### 6.3 Aba Tarefas (Compras) e Aba Tarefas (Atendimento)
- **Intent:** executar trabalho operacional dia a dia
- **Ação primária:** mudar status de tarefa (DRAFT→PENDING→IN_PROGRESS→DONE)
- **Informação:** lista densa de tarefas, agrupamento por status ou item de proposta
- **Ações em massa:** approve, delete, mudar responsável (compras lida com 30+ tarefas por evento)
- **Por tarefa:** comentários, anexos, checklist interno
- **Estados:** filtros persistentes, tarefa atrasada, tarefa bloqueada
- **Constraints:** **a aba mais usada — densidade extrema, ações de teclado, foco em produtividade**. Considerar visualização tipo kanban opcional.

### 6.4 Aba Planilha de Custos
- **Intent:** registrar custos reais e ver margem em tempo real
- **Ação primária:** adicionar linha de custo (via wizard)
- **Informação:** tabela editável (item, fornecedor, qtd, valor unitário, total, margem), total geral, comparativo proposto vs. real
- **Padrões especiais:** edição inline, wizard para criação em lote, cálculo de margem automático e visível
- **Estados:** sem custos (vazio), margem positiva vs. negativa (cor semântica), custo acima do orçado (alerta)
- **Constraints:** essa é uma planilha — usuário espera comportamento parecido com Excel (tab para próxima célula, enter para próxima linha).

### 6.5 Aba SPs (Solicitações de Pagamento)
- **Intent:** ver SPs vinculadas ao evento e gerar nova
- **Ação primária:** gerar SP a partir de custos
- **Informação:** lista de SPs com status, parcelas, valor total
- **Padrão especial:** modal de geração de SP (selecionar custos → revisar parcelas → confirmar)

### 6.6 Aba Briefing
- **Intent:** documentar o briefing do evento
- **Ação primária:** editar texto / baixar PDF
- **Componente especial:** editor WYSIWYG com formatação básica
- **Constraints:** persistência automática (autosave) é desejável.

### 6.7 Aba Fotos
- **Intent:** subir fotos do evento e gerar relatório
- **Ação primária:** upload em massa / gerar PDF
- **Informação:** galeria de fotos, contagem, status do PDF (assíncrono — pode demorar)
- **Estados:** upload em andamento, PDF sendo gerado (processo longo — precisa feedback claro), galeria vazia

### 6.8 Aba Relatório Pós-Evento
- **Intent:** preencher formulário estruturado pós-evento
- **Ação primária:** salvar
- **Informação:** 6 seções com campos diversos
- **Padrão:** form longo com seções (similar a Aba Briefing mas estruturado)

---

## 7. Componentes que precisam de tratamento canônico

Resumo do que o sistema de design precisa cobrir (todos aparecem em múltiplas telas):

| Componente | Onde aparece | Comentário |
|---|---|---|
| Tabela paginada | Quase toda lista | Densidade variável (operações = densa, dashboard = espaçada) |
| Form com seções | Cadastros, edições | Validação inline, warnings ≠ erros |
| Wizard multi-step | Contratos, planilha de custos, SPs | Progresso visível, voltar/avançar claros |
| Status badge | SPs, eventos, propostas, tarefas | Sistema unificado de cores semânticas |
| KPI card | Dashboards | Número grande, delta opcional |
| Cards de fornecedor / produto | Catálogo, dashboards | Padrão de card de "entidade" |
| Modal de detalhe rápido | SP, fornecedor, tarefa | Padrão de modal (não desviar do contexto) |
| Tabs internas | Event detail (7), Financial (3), Tender detail | Comportamento consistente, overflow |
| Drag-and-drop | Itens de proposta/contrato | Affordance clara |
| Upload | Anexos NF, fotos de evento | Single vs. galeria |
| WYSIWYG | Briefing | Formatação básica |
| Editor inline / célula editável | Planilha de custos | Comportamento de planilha |
| Toast | Toda ação assíncrona | Sucesso, erro, info, warning |
| Empty state | Toda lista | Não pode ser só "lista vazia" |

---

## 8. O que esperar do entregável (handoff de design)

O documento que o designer (Claude Design) deve produzir, em retorno, idealmente contém:

1. **Tokens de design**: paleta (incluindo semânticas), tipografia (família, escala, pesos, tabular), espaçamento, raios, sombras, motion
2. **Biblioteca de componentes** com variantes e estados (button primary/secondary/ghost/danger × default/hover/active/disabled/loading)
3. **Layouts canônicos** para os 6 padrões mais frequentes: shell, lista, form, detalhe-com-tabs, dashboard, wizard
4. **Tela hub (EventDetail)** desenhada por inteiro — header + as 7 abas
5. **Estados desenhados** para os componentes não-triviais (empty, loading, error, saturated)
6. **Princípios visuais escritos** (em 1 página) — para que devs possam estender o sistema sem perder coerência

---

## 9. O que este documento intencionalmente **não** define

- Cor primária, paleta, tipografia, ilustrações, ícones
- Densidade absoluta (paddings, gaps específicos)
- Estilo de gráficos (mas devem ser legíveis com a paleta proposta)
- Tom da copy (será definido em paralelo)

Esses são deliberadamente espaços em branco para o trabalho de design.

---

## Anexo — nota interna (não compartilhar com o designer)

> Stack alvo da implementação: **React 19 + Mantine v9 + TanStack Query v5 + React Router v7**, atomic design + domains (ver `frontend/CLAUDE.md`). As capacidades listadas na Seção 4 mapeiam para componentes Mantine + libs do ecossistema. O designer recebe a versão acima sem este anexo — mencionar Mantine antes de receber a proposta enviesa para a estética default da lib.
