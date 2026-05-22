import {
  Box,
  Card,
  Group,
  Image,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';

const PALETTE = [
  { name: 'Teal Primário', hex: '#2C8A7A' },
  { name: 'Teal Accent', hex: '#5EC9B8' },
  { name: 'Preto', hex: '#000000' },
  { name: 'Superfície', hex: '#18191C' },
  { name: 'Branco', hex: '#FFFFFF' },
];

export function BrandKitPage() {
  return (
    <Stack gap="xl">
      <Stack gap={4}>
        <Title order={2}>Brand Kit</Title>
        <Text c="dimmed">
          A identidade da Vitrine Labs em um só lugar. Mantenha tudo consistente em
          cada criativo.
        </Text>
      </Stack>

      <Card withBorder padding="lg">
        <Stack gap="md">
          <Title order={4}>Logo</Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <Box
              p="lg"
              style={{
                background: '#000',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 160,
              }}
            >
              <Image src="/images/logo.jpeg" alt="Logo escuro" h={80} fit="contain" />
            </Box>
            <Box
              p="lg"
              style={{
                background: '#fff',
                border: '1px solid var(--mantine-color-gray-3)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 160,
              }}
            >
              <Image
                src="/images/logo-light.png"
                alt="Logo claro"
                h={80}
                fit="contain"
              />
            </Box>
          </SimpleGrid>
        </Stack>
      </Card>

      <Card withBorder padding="lg">
        <Stack gap="md">
          <Title order={4}>Paleta de cores</Title>
          <SimpleGrid cols={{ base: 2, sm: 3, md: 5 }} spacing="md">
            {PALETTE.map((c) => (
              <Stack key={c.hex} gap={6}>
                <Box
                  h={72}
                  style={{
                    background: c.hex,
                    borderRadius: 8,
                    border: '1px solid var(--mantine-color-gray-3)',
                  }}
                />
                <Stack gap={0}>
                  <Text size="sm" fw={500}>
                    {c.name}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {c.hex}
                  </Text>
                </Stack>
              </Stack>
            ))}
          </SimpleGrid>
        </Stack>
      </Card>

      <Card withBorder padding="lg">
        <Stack gap="md">
          <Title order={4}>Tipografia</Title>
          <Group gap="xl" wrap="wrap">
            <Stack gap={4}>
              <Text size="xs" c="dimmed" tt="uppercase">
                Título
              </Text>
              <Text fw={700} fz={28} style={{ fontFamily: 'Inter, sans-serif' }}>
                Aa Bb Cc 123
              </Text>
              <Text size="xs" c="dimmed">
                Inter — 700
              </Text>
            </Stack>
            <Stack gap={4}>
              <Text size="xs" c="dimmed" tt="uppercase">
                Corpo
              </Text>
              <Text fw={400} fz={16} style={{ fontFamily: 'Inter, sans-serif' }}>
                Aa Bb Cc 123
              </Text>
              <Text size="xs" c="dimmed">
                Inter — 400
              </Text>
            </Stack>
          </Group>
        </Stack>
      </Card>
    </Stack>
  );
}
