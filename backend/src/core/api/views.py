"""Views genéricas do core. Nada de domínio aqui."""
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@permission_classes([AllowAny])
def health_view(request):
    """Healthcheck simples — não toca DB nem cache. AllowAny.

    Para healthcheck profundo (DB, Redis, providers), ver app `healthcheck`.
    """
    return Response({"status": "ok"})
