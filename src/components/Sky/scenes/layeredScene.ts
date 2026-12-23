import type { CanvasScene } from '@/hooks/useAnimatedCanvas'

/**
 * Runs several scenes on one canvas, back to front. One full-screen canvas is
 * far cheaper to clear, draw and composite than one canvas per layer.
 */
export function createLayeredScene(factories: (() => CanvasScene)[]): () => CanvasScene {
  return () => {
    const layers = factories.map((create) => create())
    return {
      resize(width, height) {
        layers.forEach((layer) => layer.resize?.(width, height))
      },
      draw(frame) {
        for (const layer of layers) {
          frame.ctx.save()
          layer.draw(frame)
          frame.ctx.restore()
        }
      },
    }
  }
}
