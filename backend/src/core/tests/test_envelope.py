"""Smoke tests do envelope canônico — health endpoint + RequestID middleware."""
import pytest


@pytest.mark.django_db
def test_health_endpoint_returns_envelope_ok(api_client):
    response = api_client.get("/api/v1/health/")
    assert response.status_code == 200

    body = response.json()
    assert body["success"] is True
    assert body["data"] == {"status": "ok"}
    assert body["meta"]["timestamp"]
    assert isinstance(body["meta"]["request_id"], str)
    assert body["pagination"] is None
    assert body["errors"] is None


@pytest.mark.django_db
def test_envelope_includes_request_id_header(api_client):
    response = api_client.get("/api/v1/health/")
    assert response.status_code == 200
    body = response.json()

    header_id = response["X-Request-ID"]
    assert header_id
    assert header_id == body["meta"]["request_id"]


def test_envelope_204_returns_empty_body():
    pytest.skip("nenhum endpoint 204 disponível no template ainda")
