import { useEffect, useRef, useState } from 'react';
import { useFitToContainer } from '@/lib/useFitToContainer';
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Center,
  Divider,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
  rem,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useNavigate, useParams } from 'react-router-dom';
import { useTemplate } from '../../hooks/useTemplates';
import { useCreateCreative } from '../../hooks/useCreatives';
import { PhotoDropZone } from '../../components/PhotoDropZone/PhotoDropZone';

interface IframeWindow extends Window {
  renderToCanvas?: (scale?: number) => Promise<HTMLCanvasElement>;
}

const SLOT_KEY_PREFIX = 'slot:';

export function EditorPage() {
  const { templateId } = useParams<{ templateId: string }>();
  // `key` forces a remount when navigating between templates, so per-template
  // state (name, photos, iframe) resets cleanly without effect-driven setState.
  return <EditorPageInner key={templateId ?? ''} />;
}

function EditorPageInner() {
  const { templateId } = useParams<{ templateId: string }>();
  const template = useTemplate(templateId);
  const navigate = useNavigate();
  const createMutation = useCreateCreative();

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const canvasFrameRef = useRef<HTMLDivElement>(null);
  const canvasScale = useFitToContainer(canvasFrameRef, 1080);
  const [name, setName] = useState(template?.name ?? 'Novo criativo');
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [iframeReady, setIframeReady] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Re-send all photos to the iframe whenever it (re)loads, so a route change
  // or reload doesn't lose the user's uploads.
  useEffect(() => {
    if (!iframeReady) return;
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    for (const [slotId, dataUrl] of Object.entries(photos)) {
      target.postMessage({ type: 'set-photo', target: slotId, dataUrl }, '*');
    }
  }, [iframeReady, photos]);

  if (!template) {
    return (
      <Center mih="60vh">
        <Stack align="center" gap="sm">
          <Text>Template não encontrado.</Text>
          <Button variant="light" onClick={() => navigate('/criativos/biblioteca')}>
            Voltar para a biblioteca
          </Button>
        </Stack>
      </Center>
    );
  }

  const handlePickPhoto = (slotId: string, dataUrl: string) => {
    setPhotos((prev) => ({ ...prev, [SLOT_KEY_PREFIX + slotId]: dataUrl }));
    const target = iframeRef.current?.contentWindow;
    target?.postMessage({ type: 'set-photo', target: slotId, dataUrl }, '*');
  };

  const renderCanvas = async (scale: number): Promise<HTMLCanvasElement> => {
    const win = iframeRef.current?.contentWindow as IframeWindow | null;
    if (!win?.renderToCanvas) {
      throw new Error('Template ainda carregando — tente novamente em um segundo.');
    }
    return win.renderToCanvas(scale);
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // scale 2 → PNG 2160×2160. Maior que o spec de mídia social (1080), mas
      // necessário pra preservar nitidez das fotos internas (cada slot fica
      // em ~840px, em vez de 420px se exportássemos em 1080). Quando a rede
      // social reescalona, parte do detalhe sobrevive.
      const canvas = await renderCanvas(2);
      const link = document.createElement('a');
      link.download = `${name.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      notifications.show({
        color: 'red',
        title: 'Erro ao gerar PNG',
        message: err instanceof Error ? err.message : 'Falha desconhecida',
      });
    } finally {
      setDownloading(false);
    }
  };

  const handleSaveToGallery = async () => {
    try {
      const canvas = await renderCanvas(0.5);
      const thumbnail = canvas.toDataURL('image/jpeg', 0.85);
      createMutation.mutate({
        template_id: template.id,
        name,
        thumbnail,
        photos,
      });
    } catch (err) {
      notifications.show({
        color: 'red',
        title: 'Erro ao gerar thumbnail',
        message: err instanceof Error ? err.message : 'Falha desconhecida',
      });
    }
  };

  return (
    <Stack gap={0} h="calc(100vh - 56px - 32px)">
      {/* Editor topbar */}
      <Paper radius={0} p="sm" withBorder style={{ borderTop: 0, borderLeft: 0, borderRight: 0 }}>
        <Group justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
            <ActionIcon
              variant="subtle"
              onClick={() => navigate('/criativos/biblioteca')}
              aria-label="Voltar"
            >
              ←
            </ActionIcon>
            <TextInput
              value={name}
              onChange={(e) => setName(e.currentTarget.value)}
              variant="unstyled"
              size="md"
              styles={{ input: { fontWeight: 600, fontSize: rem(16) } }}
              style={{ flex: 1, maxWidth: 480 }}
            />
            <Badge variant="light">Rascunho</Badge>
          </Group>
        </Group>
      </Paper>

      <Group gap={0} align="stretch" style={{ flex: 1, minHeight: 0 }} wrap="nowrap">
        {/* Left panel — uploads */}
        <Paper
          radius={0}
          withBorder
          style={{
            width: 320,
            borderTop: 0,
            borderBottom: 0,
            borderLeft: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <ScrollArea style={{ flex: 1 }} p="md">
            <Stack gap="md">
              <Text fw={600} size="sm" tt="uppercase" c="dimmed">
                Imagens
              </Text>
              {template.photoSlots.map((slot) => (
                <PhotoDropZone
                  key={slot.id}
                  label={slot.label}
                  preview={photos[SLOT_KEY_PREFIX + slot.id] ?? null}
                  onPick={(dataUrl) => handlePickPhoto(slot.id, dataUrl)}
                />
              ))}
            </Stack>
          </ScrollArea>
        </Paper>

        {/* Center — iframe canvas */}
        <Box
          style={{
            flex: 1,
            background: 'var(--mantine-color-gray-1)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Center h="100%" p="md">
            <Box
              ref={canvasFrameRef}
              style={{
                position: 'relative',
                width: 'min(100%, 720px)',
                maxHeight: '100%',
                aspectRatio: '1 / 1',
                background: '#0a0a0a',
                borderRadius: 12,
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
              }}
            >
              <Box
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 1080,
                  height: 1080,
                  transform: `translate(-50%, -50%) scale(${canvasScale})`,
                  transformOrigin: 'center center',
                }}
              >
                <iframe
                  ref={iframeRef}
                  src={template.embedUrl}
                  title={template.name}
                  scrolling="no"
                  onLoad={() => setIframeReady(true)}
                  style={{ width: 1080, height: 1080, border: 0, display: 'block' }}
                />
              </Box>
              {!iframeReady && (
                <Center pos="absolute" inset={0}>
                  <Loader />
                </Center>
              )}
            </Box>
          </Center>
        </Box>

        {/* Right panel — actions */}
        <Paper
          radius={0}
          withBorder
          style={{
            width: 280,
            borderTop: 0,
            borderBottom: 0,
            borderRight: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Stack gap="md" p="md">
            <Button
              fullWidth
              loading={downloading}
              disabled={!iframeReady}
              onClick={handleDownload}
            >
              Baixar PNG
            </Button>
            <Button
              fullWidth
              variant="light"
              loading={createMutation.isPending}
              disabled={!iframeReady}
              onClick={handleSaveToGallery}
            >
              Adicionar à galeria
            </Button>
            <Divider />
            <Stack gap={4}>
              <Title order={6}>Dicas</Title>
              <Text size="xs" c="dimmed">
                Use fotos em ambientes claros e bem iluminadas. O contraste entre antes
                e depois é o que faz o post converter.
              </Text>
            </Stack>
          </Stack>
        </Paper>
      </Group>
    </Stack>
  );
}
