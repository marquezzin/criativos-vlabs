# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## What is this?

**Criativos** — produto Synapta clonado a partir do `synapta-template`. Stack: Django 6 + DRF + Celery + PostgreSQL 18 (backend) e Vite + React 19 + Mantine v9 (frontend).

> ⚠️ **TODO produto:** substituir este parágrafo com 1 parágrafo descrevendo **o que é o Criativos** (problema, usuário, valor entregue) antes de criar o 1º domínio real.

## Healthcheck app — exemplo vivo

O app [`backend/src/healthcheck/`](backend/src/healthcheck/) + domain [`frontend/src/domains/healthcheck/`](frontend/src/domains/healthcheck/) é referência viva ponta-a-ponta (model → selector → use case → view → tests + frontend api → hooks → page). **Use como template** ao criar o 1º domínio real do Criativos, e **remova depois** que o padrão estiver internalizado:

```bash
rm -rf backend/src/healthcheck frontend/src/domains/healthcheck .claude/agents/healthcheck-monitoring.md
# remover também de:
#   backend/config/settings/base.py  (LOCAL_APPS)
#   backend/config/urls.py           (rota /api/v1/healthcheck/)
#   backend/pyproject.toml           (known-first-party)
#   frontend/src/router.tsx          (rota healthcheck)
```

## CLAUDE.md hierarchy

Cada nível tem o seu CLAUDE.md. Comece pelo mais próximo do `cwd`:

```
CLAUDE.md                                  ← você está aqui (overview + navegação)
├── backend/CLAUDE.md                      ← stack, comandos make, convenções Django-wide
│   └── src/core/CLAUDE.md                 ← BaseModel, auth, envelope, errors
│   └── src/healthcheck/CLAUDE.md          ← app exemplo (apagar quando não precisar)
└── frontend/CLAUDE.md                     ← Vite + React, atomic design, domains, Mantine
    └── src/domains/auth/CLAUDE.md         ← login, JWT, apiClient base
    └── src/domains/healthcheck/CLAUDE.md  ← domain exemplo
```

## Backend ↔ Frontend domain mapping

Frontend domains são modelados por **intenção do usuário**, não 1:1 com Django app.

| Django app | Frontend domain | O que o usuário vê |
|---|---|---|
| `core` | `auth` | login, JWT, refresh |
| `healthcheck` (⭐ exemplo, remover) | `healthcheck` (⭐ exemplo, remover) | lista de service checks + disparar run manual |

Adicionar linhas conforme apps novos do Criativos forem criados.

## Subagentes especialistas

`.claude/agents/` tem 7 subagentes:

- **`django-core`** — `backend/config/`, `backend/src/core/` (BaseModel, errors, envelope, JWT, middleware)
- **`celery-orchestration`** — `tasks.py` de qualquer app, `config/celery_app.py`, beat schedule
- **`devops-deploy`** — `Makefile`, `docker/`, `.env.example`, CI/CD
- **`qa-validation`** — tests, factories, fixtures, gate `make test-fast`
- **`integrations-platform`** — `backend/src/integrations/` (clients externos)
- **`healthcheck-monitoring`** — `backend/src/healthcheck/` (⭐ app exemplo, remover junto com o app)
- **`frontend-core`** — `frontend/src/` inteiro (atomic design + domains + Mantine)

Regra: **trabalho que cai claramente num agente, delegar.** Orquestrador (você) consolida.

## Authoritative context

Antes de mudar arquitetura ou scaffoldar módulo novo, leia:

- [`docs/decisions/0001-stack-padrao.md`](docs/decisions/0001-stack-padrao.md) — ADR da stack padrão Synapta.
- `backend/CLAUDE.md` — todas as convenções Django/DRF/Celery.
- `frontend/CLAUDE.md` — todas as convenções React/Mantine/TanStack.

## Celery worker reminder

Mudou Celery task ou código que o worker roda? `make restart-celery`. `runserver` reload **não** atualiza worker.

## Comandos rápidos

| Comando | O que faz |
|---|---|
| `make up` / `make down` | sobe/derruba serviços |
| `make migrate` | roda migrations |
| `make test-fast` | gate de teste (paralelo, `--reuse-db`) |
| `make lint` / `make fmt` | ruff |
| `make superuser` | cria admin Django |

Lista completa: ver `Makefile` ou README.md.
