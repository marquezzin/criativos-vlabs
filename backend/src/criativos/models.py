"""Modelo `Creative` — criativo salvo na galeria do usuário.

Cada criativo é uma instância de um template estático (`template_id` referencia
o catálogo em `frontend/src/domains/criativos/api/templates.ts`). O backend não
valida o `template_id` contra o catálogo — frontend é a fonte de verdade dos
templates disponíveis.

`thumbnail` guarda um JPEG data URL gerado pelo template via
`window.renderToCanvas(0.5).toDataURL('image/jpeg', 0.85)` (~30–80 KB cada).
"""
from django.conf import settings
from django.db import models

from core.models.base import BaseModel


class Creative(BaseModel):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="creatives",
    )
    template_id = models.CharField(max_length=64)
    name = models.CharField(max_length=200)
    thumbnail = models.TextField(blank=True, default="")
    # `photos`: mapping slot_id → data URL. Opcional; permite re-edit no futuro.
    photos = models.JSONField(default=dict, blank=True)

    class Meta:
        ordering = ["-id"]

    def __str__(self) -> str:
        return f"{self.name} ({self.template_id})"
