from rest_framework.routers import DefaultRouter

from criativos.api.views import CreativeViewSet

router = DefaultRouter()
router.register(r"creatives", CreativeViewSet, basename="creative")

urlpatterns = router.urls
