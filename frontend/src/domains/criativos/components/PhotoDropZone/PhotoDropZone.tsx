import { useRef } from 'react';
import { Box, Group, Stack, Text } from '@mantine/core';
import type { ChangeEvent } from 'react';

interface PhotoDropZoneProps {
  label: string;
  preview: string | null;
  onPick: (dataUrl: string) => void;
}

export function PhotoDropZone({ label, preview, onPick }: PhotoDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (ev: ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') onPick(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <Box
      onClick={() => inputRef.current?.click()}
      style={{
        cursor: 'pointer',
        border: '1px dashed var(--mantine-color-gray-4)',
        borderRadius: 8,
        padding: 12,
        background: 'var(--mantine-color-body)',
      }}
    >
      <Group wrap="nowrap" gap="md">
        <Box
          style={{
            width: 48,
            height: 48,
            borderRadius: 6,
            overflow: 'hidden',
            background: 'var(--mantine-color-gray-1)',
            backgroundImage: preview ? `url("${preview}")` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            flexShrink: 0,
          }}
        />
        <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
          <Text size="sm" fw={500} truncate>
            {label}
          </Text>
          <Text size="xs" c="dimmed">
            {preview ? 'Clique para trocar' : 'Arraste ou clique para enviar'}
          </Text>
        </Stack>
      </Group>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFile}
      />
    </Box>
  );
}
