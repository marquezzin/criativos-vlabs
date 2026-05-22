# backend/CLAUDE.md

Convenções do backend Django/DRF/Celery do Criativos (clonado do `synapta-template`,
segue padrão Synapta). **Em conflito com qualquer subagente, este arquivo ganha.**

## Stack

- Python **3.14+**.
- Django **6.0.4+**, DRF **3.17.1+**, simplejwt **5.5+**.
- Celery **5.6.3+** + django-celery-beat **2.7+** (Redis broker).
- PostgreSQL 18 via `psycopg[binary] 3.3+`.
- Pydantic **2.12.5+** (DTOs), httpx **0.28+** (clients externos).
- Settings via `python-decouple 3.8+` (nunca `os.environ` direto).
- Lint/format: ruff **0.15.11+**, line-length 120, rules `E,F,I,UP,B,SIM`.
- Test: pytest **9+**, pytest-django **4.12+**, factory-boy **3.3+**.

## Layout

```
backend/
├── pyproject.toml           # deps + ruff + pytest
├── manage.py                # default settings: config.settings.local
├── conftest.py              # fixtures globais (api_client, auth_client, superuser_client)
├── config/
│   ├── __init__.py          # exporta celery_app
│   ├── asgi.py / wsgi.py
│   ├── celery_app.py        # Celery("config") + autodiscover
│   ├── urls.py              # admin + /api/v1/health/ + /api/v1/token/{,refresh/}
│   └── settings/
│       ├── base.py          # tudo que é comum
│       ├── local.py         # DEBUG, debug_toolbar, django_extensions
│       ├── test.py          # CELERY eager, MD5 hasher
│       └── production.py    # SECURE_*, HSTS
└── src/                     # PYTHONPATH inclui isto
    ├── core/                # infra transversal — django-core
    │   ├── apps.py
    │   ├── models/base.py   # BaseModel (UUID v7 + created_at + updated_at)
    │   ├── errors.py        # ApplicationError + custom_exception_handler
    │   ├── middleware.py    # RequestIDMiddleware
    │   └── api/
    │       ├── pagination.py    # StandardPagination (20/page, max 200)
    │       ├── renderers.py     # EnvelopeRenderer
    │       ├── responses.py     # build_envelope, error_envelope
    │       ├── views.py         # health_view
    │       └── urls.py
    ├── healthcheck/         # app exemplo (quando existir)
    └── integrations/        # clients externos (quando existirem)
```

## Comandos `make`

> Comandos `make` ainda serão criados pelo agente `devops-deploy`.
> Por ora, `uv run python manage.py ...` resolve.

| Comando            | O que faz                                  |
|--------------------|--------------------------------------------|
| `make up`/`down`   | sobe/derruba serviços (postgres, redis…)   |
| `make migrations`  | `makemigrations`                            |
| `make migrate`     | `migrate`                                   |
| `make shell`       | `shell_plus` (django-extensions)            |
| `make test-fast`   | pytest paralelo + `--reuse-db` (gate de PR) |
| `make lint`        | `ruff check`                                |
| `make fmt`         | `ruff format` + `ruff check --fix`          |
| `make superuser`   | cria admin                                  |
| `make restart-celery` | restart worker (pós-mudança em task)     |

## Regras duras

### Models
- Todo modelo de domínio herda de `core.models.BaseModel`. PK é UUID v7.
- **Nunca** index em `created_at` — UUID v7 já é cronologicamente ordenado.
- Migrations sempre **dentro** do app: `<app>/migrations/`.

### Use cases / services / selectors
- **Lógica de negócio mora em `<app>/use_cases/` ou `<app>/services/`.** Nunca
  em views, nunca em `core/`.
- Selectors (queries puras) em `<app>/selectors/`.
- **Nunca** `from rest_framework import ...` dentro de `use_cases/services/selectors`.
  HTTP é responsabilidade exclusiva de `<app>/api/views.py`.
- Erros de domínio: `raise ApplicationError(...)` (ou subclasse). Nunca
  `Response(...)` fora de view.

### API
- Views são finas: validam input via serializer → chamam use case → devolvem
  `Response(payload)`. Sem regra de negócio.
- `Response(data)` plain — **nunca** monte envelope manual; o
  `EnvelopeRenderer` faz.
- 204/DELETE retorna body vazio.
- Auth padrão: `IsAuthenticated`. `AllowAny` só onde for explícito (healthcheck,
  token, signup público).

### Errors
- Use cases lançam `ApplicationError`, `NotFoundError`, `PermissionDeniedError`
  de `core.errors`. O `custom_exception_handler` mapeia pro envelope.
- Para criar tipos novos de erro, herde de `ApplicationError` e defina
  `status_code`.

### Settings
- **Nunca** `os.environ[...]` direto — sempre `decouple.config(...)`.
- Toda nova var: documentar em `.env.example`.
- `base.py` é a fonte; `local/test/production` só ajustam.

### Testing
- Fixtures globais: `api_client`, `auth_client`, `superuser_client` (no
  `conftest.py` raiz).
- Testes do app vivem em `<app>/tests/`. Factories em `<app>/tests/factories.py`.

## Stop list

- Lógica de negócio em `core/` — não. Só infra transversal (BaseModel,
  envelope, errors, middleware).
- `from __future__ import annotations` — proibido (Python 3.14).
- `os.environ[...]` direto — usa `decouple`.
- Construção manual de envelope na view — quebra contrato.
- Index em `created_at` — redundante.
- Mexer em apps de domínio que não são seus (cada app tem dono).

## Setup checklist

Pra subir do zero localmente:

1. `cd backend && uv sync`
2. Copiar `.env.example` → `.env` (ou exportar vars).
3. Subir Postgres + Redis (docker compose, devops-deploy faz).
4. `uv run python manage.py migrate`
5. `uv run python manage.py runserver`
6. `curl http://localhost:8000/api/v1/health/` → `{"success": true, "data": {"status": "ok"}, ...}`

## Subagentes

| Agente                     | Domínio                                                  |
|----------------------------|----------------------------------------------------------|
| `django-core` (este)       | `config/`, `src/core/`                                   |
| `celery-orchestration`     | `tasks.py` de qualquer app, beat schedule                |
| `qa-validation`            | `<app>/tests/`, factories                                |
| `integrations-platform`    | `src/integrations/` (clients httpx)                      |
| `healthcheck-monitoring`   | `src/healthcheck/`                                       |
| `devops-deploy`            | `Makefile`, `docker/`, `.env.example`, CI                |

Trabalho que cai claramente num agente — delegue.
