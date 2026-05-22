from rest_framework import serializers

from criativos.models import Creative


class CreativeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Creative
        fields = (
            "id",
            "template_id",
            "name",
            "thumbnail",
            "photos",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")
