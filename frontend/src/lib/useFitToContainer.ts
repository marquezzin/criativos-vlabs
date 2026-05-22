import { useEffect, useState, type RefObject } from 'react';

/**
 * Observa o tamanho do container e devolve o scale CSS necessário pra que um
 * conteúdo de tamanho intrínseco `intrinsicSize` (default 1080) caiba 100%
 * dentro dele, mantendo aspect ratio quadrado.
 *
 * Aplique como CSS variable no container: `--scale: ${scale}`.
 */
export function useFitToContainer(
  containerRef: RefObject<HTMLElement | null>,
  intrinsicSize = 1080,
): number {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      const side = Math.min(width, height);
      if (side > 0) setScale(side / intrinsicSize);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef, intrinsicSize]);

  return scale;
}
