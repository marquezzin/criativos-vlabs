from django.contrib import admin

from criativos.models import Creative


@admin.register(Creative)
class CreativeAdmin(admin.ModelAdmin):
    list_display = ("name", "template_id", "owner", "created_at")
    list_filter = ("template_id",)
    search_fields = ("name", "owner__username", "owner__email")
    readonly_fields = ("id", "created_at", "updated_at")
