import { Box, Group, Text } from '@mantine/core';

interface LogoProps {
  /** Altura do logo em px. Default 32. */
  size?: number;
  /** Mostrar o wordmark ao lado do símbolo. Default true. */
  withWordmark?: boolean;
  /** Tamanho do wordmark — default deriva do `size`. */
  wordmarkSize?: number;
}

/**
 * Logo Vitrine Labs.
 * Usa `/images/logo-light.png` (símbolo + wordmark já no asset).
 * Em telas pequenas, prefira `withWordmark={false}` pra mostrar só o símbolo.
 */
export function Logo({ size = 32, withWordmark = true, wordmarkSize }: LogoProps) {
  if (!withWordmark) {
    return (
      <Box
        style={{
          width: size,
          height: size,
          backgroundImage: 'url("/images/logo-light.png")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'left center',
        }}
      />
    );
  }

  // `logo-light.png` já inclui símbolo + wordmark — usamos como bloco único e
  // mantemos aspect ratio.
  const aspectRatio = 1376 / 768;
  return (
    <Group gap={0} align="center">
      <Box
        style={{
          height: size,
          width: size * aspectRatio,
          backgroundImage: 'url("/images/logo-light.png")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'left center',
        }}
        aria-label="Vitrine Labs"
        role="img"
      />
      {wordmarkSize !== undefined && (
        <Text fz={wordmarkSize} fw={700} ml={4} style={{ letterSpacing: '-0.01em' }}>
          Vitrine Labs
        </Text>
      )}
    </Group>
  );
}
