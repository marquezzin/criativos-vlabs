# Criativos

Produto Synapta clonado a partir do `synapta-template`. Stack padrão Synapta + um app exemplo (`healthcheck`) que serve como referência viva enquanto o 1º domínio real não é criado.

> ⚠️ **TODO:** substituir este parágrafo com 1 parágrafo descrevendo o que é o Criativos (problema, usuário, valor) antes de criar o 1º domínio real.

## Stack

- **Backend:** Django 6 + DRF + JWT + Celery/Redis + PostgreSQL 18 + MinIO, Python 3.14, `uv`, Ruff.
- **Frontend:** Vite + React 19 + TypeScript strict + Mantine v9 + TanStack Query v5 + React Router v7, pnpm.
- **Orquestração:** Docker Compose v2 + `Makefile` na raiz como interface única.
- **Arquitetura:** use cases + selectors + services no backend; atomic design + domains por intenção do usuário no frontend.
- **Claude-friendly:** `CLAUDE.md` hierárquico + 7 subagentes especialistas em `.claude/agents/`.

Detalhe completo das decisões em [`docs/decisions/0001-stack-padrao.md`](docs/decisions/0001-stack-padrao.md).

## Quickstart

```bash
# 1. Configure env
cp .env.example .env
# (edite secrets em produção)

# 2. Sobe tudo
make build
make up
make migrate
make superuser    # cria admin pra logar

# 3. Acesse
# Backend: http://localhost:8000/api/v1/health/
# Frontend: http://localhost:5173
# Django admin: http://localhost:8000/admin/
# MinIO console: http://localhost:9001
```

## Próximos passos pra "tornar isto Criativos de verdade"

1. **Editar `CLAUDE.md` raiz** com 1 parágrafo do que é o Criativos + mapping `backend ↔ frontend domain` específico do produto.
2. **Criar 1º domínio real** copiando o esqueleto do `healthcheck` (model + selector + use case + view + tests no backend; api + types + hooks + pages no frontend). Cria `CLAUDE.md` do app **antes** do código.
3. **Criar subagente do app** em `.claude/agents/<app>-<verbo>.md` (copiando esqueleto do `healthcheck-monitoring.md`).
4. **Apagar o `healthcheck`** quando o padrão estiver internalizado (instruções na seção final).
5. **Atualizar `docs/decisions/`** com ADRs específicos do Criativos (ex: `0002-domain-X.md`).

## Estrutura do repo

```
.
├── CLAUDE.md                         # entrypoint pra Claude Code
├── Makefile                          # única interface de comandos
├── .claude/agents/                   # 7 subagentes especialistas
├── docker/                           # compose.yml + Dockerfiles
├── docs/                             # architecture, decisions (ADRs), prd, planning
├── backend/
│   ├── CLAUDE.md
│   ├── pyproject.toml
│   ├── conftest.py
│   ├── manage.py
│   ├── config/
│   │   ├── celery_app.py
│   │   ├── urls.py
│   │   └── settings/{base,local,test,production}.py
│   └── src/
│       ├── core/                     # BaseModel, errors, envelope, JWT, middleware
│       ├── integrations/             # clients externos (LLM, S3, etc)
│       └── healthcheck/              # ⭐ APP EXEMPLO — referência viva, remover após 1º domain real
└── frontend/
    ├── CLAUDE.md
    ├── package.json                  # pnpm
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── router.tsx
        ├── components/{atoms,molecules,templates}/
        ├── lib/
        └── domains/
            ├── auth/                 # login + JWT (todo produto tem)
            └── healthcheck/          # ⭐ DOMAIN EXEMPLO — remover após 1º domain real
```

## Comandos principais (Makefile)

| Comando | O que faz |
|---|---|
| `make up` / `make down` | sobe/derruba todos os serviços |
| `make build` | rebuild de imagens (no-cache) |
| `make logs` | tail de todos os logs |
| `make migrate` / `make migrations` | rodar / criar migrations |
| `make shell` | `shell_plus` |
| `make superuser` | cria superuser Django |
| `make test` / `make test-fast` | suite verbose / paralelo (`-n auto --reuse-db`) |
| `make lint` / `make fmt` | ruff check / format |
| `make restart-celery` | restart só do worker |
| `make frontend-lint` / `make frontend-typecheck` | lint / typecheck do frontend |

## Padrão Synapta

Toda decisão arquitetural e de organização deste repo segue o padrão Synapta (ADR [`docs/decisions/0001-stack-padrao.md`](docs/decisions/0001-stack-padrao.md)). Resumo:

- **Backend:** lógica em `use_cases/` (1 classe, 1 método `execute`, ≤30 linhas), queries em `selectors.py` (read-only, kw-only), helpers em `services/` (stateless), tasks Celery thin em `tasks.py`. Views nunca capturam erro — `core.errors.custom_exception_handler` é global. Toda response passa pelo `EnvelopeRenderer`.
- **Frontend:** atomic design (`atoms`/`molecules`/`templates`) + `domains/` por intenção do usuário. Cross-domain import = proibido. `apiClient` único em `domains/auth/api/client.ts`. TanStack Query wrapped em hooks por domain. Mantine v9 com `rem()` e theme tokens.
- **Subagentes:** 1 por área de responsabilidade, com domínio e stop list. Orquestrador delega; subagentes executam.

## Healthcheck app — exemplo vivo (remover após 1º domínio real)

Mostra o caminho completo de uma feature: model → migration → selector → use case → view → serializer → tests + frontend api → types → hooks → page.

`ServiceCheck` model com campos `name, url, expected_status, interval_seconds, is_active, last_checked_at, last_status`. Use case `RunCheck` faz HTTP GET via httpx. Endpoint `POST /api/v1/healthcheck/checks/{id}/run/` dispara manualmente. Frontend lista os checks e dispara via botão.

**Como apagar (depois que o 1º domínio real do Criativos estiver pronto e o padrão internalizado):**
```bash
rm -rf backend/src/healthcheck frontend/src/domains/healthcheck .claude/agents/healthcheck-monitoring.md
# remover também de:
#   backend/config/settings/base.py  (LOCAL_APPS)
#   backend/config/urls.py           (rota /api/v1/healthcheck/)
#   backend/pyproject.toml           (known-first-party)
#   frontend/src/router.tsx          (rota healthcheck)
```
