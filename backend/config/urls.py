"""Top-level URL routing.

Apps de domínio expõem suas próprias rotas via `include(...)`. Este arquivo
só monta:
- /admin/
- /api/v1/health/         (core healthcheck simples — AllowAny)
- /api/v1/token/          (JWT obtain)
- /api/v1/token/refresh/  (JWT refresh)
- /api/v1/healthcheck/    (app `healthcheck` exemplo — remover com o app)
"""
import contextlib

from django.contrib import admin
from django.urls import include, path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from core.api.views import health_view

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/health/", health_view, name="core-health"),
    path("api/v1/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/v1/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
]

# Apps de domínio podem ainda não existir durante bootstrap. Inclui se disponíveis.
with contextlib.suppress(ImportError):
    urlpatterns.append(path("api/v1/healthcheck/", include("healthcheck.api.urls")))

with contextlib.suppress(ImportError):
    urlpatterns.append(path("api/v1/criativos/", include("criativos.api.urls")))
