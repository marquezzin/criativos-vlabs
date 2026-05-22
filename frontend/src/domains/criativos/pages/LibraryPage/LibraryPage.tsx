import { SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { useTemplates } from '../../hooks/useTemplates';
import { TemplateCard } from '../../components/TemplateCard/TemplateCard';
import type { CreativeTemplate } from '../../types';

export function LibraryPage() {
  const templates = useTemplates();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const filtered = templates.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase()),
  );

  const handleUse = (template: CreativeTemplate) => {
    navigate(`/criativos/editor/${template.id}`);
  };

  return (
    <Stack gap="lg">
      <Stack gap={4}>
        <Title order={2}>Biblioteca</Title>
        <Text c="dimmed">
          Templates prontos, projetados pela Vitrine Labs. Escolha um e personalize
          em segundos.
        </Text>
      </Stack>

      <TextInput
        placeholder="Buscar templates..."
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        maw={360}
      />

      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing="lg"
        style={{ '--tpl-scale': '0.25' } as CSSProperties}
      >
        {filtered.map((t) => (
          <TemplateCard key={t.id} template={t} onUse={handleUse} />
        ))}
      </SimpleGrid>
    </Stack>
  );
}
