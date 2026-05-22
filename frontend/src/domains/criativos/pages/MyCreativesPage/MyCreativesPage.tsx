import {
  ActionIcon,
  Alert,
  AspectRatio,
  Box,
  Button,
  Card,
  Center,
  Group,
  Loader,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { modals } from '@mantine/modals';
import { useNavigate } from 'react-router-dom';
import { useCreatives, useDeleteCreative } from '../../hooks/useCreatives';
import { findTemplate } from '../../api/templates';
import { formatRelative } from '@/lib/formatters';
import type { Creative } from '../../types';

export function MyCreativesPage() {
  const creativesQuery = useCreatives();
  const deleteMutation = useDeleteCreative();
  const navigate = useNavigate();

  const handleDelete = (creative: Creative) => {
    modals.openConfirmModal({
      title: 'Excluir criativo',
      centered: true,
      children: (
        <Text size="sm">
          Confirma excluir <strong>{creative.name}</strong>? Essa ação não pode ser
          desfeita.
        </Text>
      ),
      labels: { confirm: 'Excluir', cancel: 'Cancelar' },
      confirmProps: { color: 'red' },
      onConfirm: () => deleteMutation.mutate(creative),
    });
  };

  const renderBody = () => {
    if (creativesQuery.isLoading) {
      return (
        <Center mih={320}>
          <Loader />
        </Center>
      );
    }

    if (creativesQuery.isError) {
      return (
        <Alert color="red" title="Erro ao carregar criativos">
          {creativesQuery.error.message}
        </Alert>
      );
    }

    const items = creativesQuery.data ?? [];

    if (items.length === 0) {
      return (
        <Center mih={320}>
          <Stack align="center" gap="sm" maw={420} ta="center">
            <Title order={4}>Nenhum criativo salvo ainda</Title>
            <Text c="dimmed" size="sm">
              Abra um template, personalize e clique em{' '}
              <strong>Adicionar à galeria</strong> para guardar aqui.
            </Text>
            <Button mt="sm" onClick={() => navigate('/criativos/biblioteca')}>
              Criar meu primeiro criativo
            </Button>
          </Stack>
        </Center>
      );
    }

    return (
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
        {items.map((item) => {
          const tpl = findTemplate(item.template_id);
          const isDeleting =
            deleteMutation.isPending && deleteMutation.variables?.id === item.id;
          return (
            <Card key={item.id} withBorder padding={0}>
              <AspectRatio ratio={1}>
                <Box
                  style={{
                    backgroundImage: item.thumbnail
                      ? `url("${item.thumbnail}")`
                      : undefined,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    background: '#0a0a0a',
                  }}
                />
              </AspectRatio>
              <Stack gap={4} p="md">
                <Group justify="space-between" wrap="nowrap" align="flex-start">
                  <Text fw={600} size="sm" lineClamp={1}>
                    {item.name}
                  </Text>
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    size="sm"
                    loading={isDeleting}
                    onClick={() => handleDelete(item)}
                    aria-label="Excluir"
                  >
                    ×
                  </ActionIcon>
                </Group>
                <Text size="xs" c="dimmed">
                  {tpl?.name ?? 'Template removido'} ·{' '}
                  {formatRelative(item.created_at)}
                </Text>
              </Stack>
            </Card>
          );
        })}
      </SimpleGrid>
    );
  };

  const items = creativesQuery.data ?? [];

  return (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Title order={2}>Meus Criativos</Title>
          <Text c="dimmed">
            {items.length === 0
              ? 'Seus criativos salvos.'
              : `${items.length} criativo${items.length > 1 ? 's' : ''} salvo${items.length > 1 ? 's' : ''}.`}
          </Text>
        </Stack>
        <Button onClick={() => navigate('/criativos/biblioteca')}>
          Novo criativo
        </Button>
      </Group>
      {renderBody()}
    </Stack>
  );
}
