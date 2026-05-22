import { AspectRatio, Badge, Box, Card, Group, Stack, Text } from '@mantine/core';
import { TemplatePreview } from '../TemplatePreview/TemplatePreview';
import type { CreativeTemplate } from '../../types';

interface TemplateCardProps {
  template: CreativeTemplate;
  onUse: (template: CreativeTemplate) => void;
}

export function TemplateCard({ template, onUse }: TemplateCardProps) {
  return (
    <Card
      withBorder
      padding={0}
      style={{ cursor: 'pointer', overflow: 'hidden' }}
      onClick={() => onUse(template)}
    >
      <AspectRatio ratio={1}>
        <Box pos="relative" style={{ background: '#0a0a0a' }}>
          <TemplatePreview embedUrl={template.embedUrl} title={template.name} />
        </Box>
      </AspectRatio>
      <Stack gap={6} p="md">
        <Text fw={600} size="sm" lineClamp={1}>
          {template.name}
        </Text>
        <Group gap={6}>
          {template.badges.map((b) => (
            <Badge key={b} variant="light" size="sm">
              {b}
            </Badge>
          ))}
        </Group>
      </Stack>
    </Card>
  );
}
