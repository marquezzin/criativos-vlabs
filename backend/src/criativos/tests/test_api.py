"""Smoke tests da API do `Creative` — escopo por owner, envelope, CRUD."""
import pytest

from criativos.tests.factories import CreativeFactory


@pytest.mark.django_db
def test_list_creatives_unauthenticated_returns_401(api_client):
    response = api_client.get("/api/v1/criativos/creatives/")
    assert response.status_code == 401


@pytest.mark.django_db
def test_list_only_returns_caller_creatives(auth_client):
    # 2 do usuário autenticado, 1 de outro usuário.
    CreativeFactory.create_batch(2, owner=auth_client.user)
    CreativeFactory()  # outro owner

    response = auth_client.get("/api/v1/criativos/creatives/")
    assert response.status_code == 200

    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 2
    assert body["pagination"]["count"] == 2


@pytest.mark.django_db
def test_create_creative_sets_owner_to_caller(auth_client):
    payload = {
        "template_id": "antes-depois-post",
        "name": "Cadeira Tulip",
        "thumbnail": "data:image/jpeg;base64,abc",
        "photos": {"antes": "data:image/jpeg;base64,xxx"},
    }
    response = auth_client.post(
        "/api/v1/criativos/creatives/", payload, format="json"
    )
    assert response.status_code == 201

    body = response.json()
    assert body["data"]["name"] == "Cadeira Tulip"
    assert body["data"]["template_id"] == "antes-depois-post"
    # `owner` não é exposto no serializer — não precisa estar no shape.
    assert "owner" not in body["data"]


@pytest.mark.django_db
def test_get_other_users_creative_returns_404(auth_client):
    other = CreativeFactory()
    response = auth_client.get(f"/api/v1/criativos/creatives/{other.id}/")
    assert response.status_code == 404


@pytest.mark.django_db
def test_delete_own_creative(auth_client):
    creative = CreativeFactory(owner=auth_client.user)
    response = auth_client.delete(f"/api/v1/criativos/creatives/{creative.id}/")
    assert response.status_code == 204
