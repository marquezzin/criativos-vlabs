import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Box } from '@mantine/core';
import { useFitToContainer } from '@/lib/useFitToContainer';

interface TemplatePreviewProps {
  embedUrl: string;
  title: string;
  /** Render the iframe at full 1080x1080 logical size and CSS-scale it to fit. */
  scaled?: boolean;
}

/**
 * The template HTMLs are authored at 1080x1080 logical pixels with `?embed=1`.
 * For previews/thumbs we keep that intrinsic size and CSS-scale via a wrapper,
 * computing the scale dynamically from the container size (ResizeObserver) so
 * the iframe never gets cropped at smaller widths.
 */
export const TemplatePreview = forwardRef<HTMLIFrameElement, TemplatePreviewProps>(
  function TemplatePreview({ embedUrl, title, scaled = true }, ref) {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const scale = useFitToContainer(wrapRef, 1080);

    useImperativeHandle(ref, () => iframeRef.current as HTMLIFrameElement, []);

    if (!scaled) {
      return (
        <iframe
          ref={iframeRef}
          src={embedUrl}
          title={title}
          scrolling="no"
          style={{ width: 1080, height: 1080, border: 0, display: 'block' }}
        />
      );
    }

    return (
      <Box ref={wrapRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <Box
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 1080,
            height: 1080,
            transform: `translate(-50%, -50%) scale(${scale})`,
            transformOrigin: 'center center',
            pointerEvents: 'none',
          }}
        >
          <iframe
            ref={iframeRef}
            src={embedUrl}
            title={title}
            scrolling="no"
            tabIndex={-1}
            loading="lazy"
            style={{ width: 1080, height: 1080, border: 0, display: 'block' }}
          />
        </Box>
      </Box>
    );
  },
);
