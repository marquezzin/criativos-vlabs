"""ViewSet do `Creative`. Escopa toda query ao `request.user`."""
from rest_framework.viewsets import ModelViewSet

from criativos.api.serializers import CreativeSerializer
from criativos.selectors import list_user_creatives


class CreativeViewSet(ModelViewSet):
    serializer_class = CreativeSerializer
    filterset_fields = ["template_id"]
    search_fields = ["name"]
    ordering_fields = ["name", "created_at"]

    def get_queryset(self):
        return list_user_creatives(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
