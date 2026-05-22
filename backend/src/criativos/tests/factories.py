"""Factory de `Creative`."""
import factory

from core.tests.factories import UserFactory
from criativos.models import Creative


class CreativeFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = Creative

    owner = factory.SubFactory(UserFactory)
    template_id = "antes-depois-post"
    name = factory.Sequence(lambda n: f"Criativo {n}")
    thumbnail = ""
    photos = factory.LazyFunction(dict)
