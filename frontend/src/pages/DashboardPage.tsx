import {
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { useTemplates } from '@/domains/criativos';
import { TemplateCard } from '@/domains/criativos/components/TemplateCard/TemplateCard';

const METRICS = [
  { label: 'Criativos este mês', value: '47', trend: '+12 vs. mês passado' },
  { label: 'Templates favoritos', value: '8', trend: '—' },
  { label: 'Stories criados', value: '23', trend: '+6 esta semana' },
  { label: 'Posts criados', value: '24', trend: '+4 esta semana' },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const templates = useTemplates();

  return (
    <Stack gap="xl" style={{ '--tpl-scale': '0.25' } as CSSProperties}>
      <Group justify="space-between" align="flex-end">
        <Stack gap={4}>
          <Title order={2}>Olá, Gabriel 👋</Title>
          <Text c="dimmed">Vamos criar algo bonito hoje?</Text>
        </Stack>
        <Button onClick={() => navigate('/criativos/biblioteca')}>Novo criativo</Button>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
        {METRICS.map((m) => (
          <Card key={m.label} withBorder padding="lg">
            <Stack gap={4}>
              <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                {m.label}
              </Text>
              <Text fz={28} fw={700}>
                {m.value}
              </Text>
              <Text size="xs" c="dimmed">
                {m.trend}
              </Text>
            </Stack>
          </Card>
        ))}
      </SimpleGrid>

      <Stack gap="sm">
        <Group justify="space-between">
          <Title order={4}>Templates em destaque</Title>
          <Button
            variant="subtle"
            size="xs"
            onClick={() => navigate('/criativos/biblioteca')}
          >
            Ver biblioteca →
          </Button>
        </Group>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
          {templates.slice(0, 3).map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              onUse={(tpl) => navigate(`/criativos/editor/${tpl.id}`)}
            />
          ))}
        </SimpleGrid>
      </Stack>

      <Card withBorder padding="xl">
        <Group justify="space-between" wrap="wrap" gap="md">
          <Stack gap={4}>
            <Title order={4}>Pronto para criar o próximo?</Title>
            <Text c="dimmed" size="sm">
              Escolha um template da biblioteca e personalize em segundos.
            </Text>
          </Stack>
          <Group>
            <Button onClick={() => navigate('/criativos/editor/antes-depois-post')}>
              Usar Antes & Depois
            </Button>
            <Button
              variant="light"
              onClick={() => navigate('/criativos/editor/ampulheta-post')}
            >
              Usar Ampulheta
            </Button>
          </Group>
        </Group>
      </Card>

      <Stack gap="sm">
        <Title order={5} c="dimmed">
          Tags populares
        </Title>
        <Group gap="xs">
          {['Transformação', 'Vitrine Labs', 'Post 1:1', 'Story 9:16'].map((tag) => (
            <Badge key={tag} variant="light">
              {tag}
            </Badge>
          ))}
        </Group>
      </Stack>
    </Stack>
  );
}
