"""Queries puras sobre `Creative`. Sem regra de negócio — só leitura."""
from django.contrib.auth.models import AbstractBaseUser
from django.db.models import QuerySet

from core.errors import NotFoundError
from criativos.models import Creative


def list_user_creatives(*, owner: AbstractBaseUser) -> QuerySet[Creative]:
    return Creative.objects.filter(owner=owner)


def get_user_creative(*, creative_id: str, owner: AbstractBaseUser) -> Creative:
    try:
        return Creative.objects.get(id=creative_id, owner=owner)
    except Creative.DoesNotExist as exc:
        raise NotFoundError(f"Creative {creative_id} not found.") from exc
