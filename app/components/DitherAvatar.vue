<script setup lang="ts">
const props = withDefaults(
  defineProps<{ src: string, alt: string, resolution?: number }>(),
  { resolution: 150 },
)

const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
]
const INK = [22, 24, 22] as const
const PAPER = [244, 245, 242] as const

const canvas = ref<HTMLCanvasElement | null>(null)

function dither(ctx: CanvasRenderingContext2D, img: HTMLImageElement, n: number) {
  ctx.drawImage(img, 0, 0, n, n)
  const frame = ctx.getImageData(0, 0, n, n)
  const px = frame.data
  for (let i = 0; i < px.length; i += 4) {
    const p = i / 4
    const x = p % n
    const y = (p - x) / n
    const luma = (0.2126 * px[i]! + 0.7152 * px[i + 1]! + 0.0722 * px[i + 2]!) / 255
    const threshold = (BAYER_8[(y % 8) * 8 + (x % 8)]! + 0.5) / 64
    const [r, g, b] = luma > threshold ? PAPER : INK
    px[i] = r
    px[i + 1] = g
    px[i + 2] = b
    px[i + 3] = 255
  }
  ctx.putImageData(frame, 0, 0)
}

onMounted(() => {
  const el = canvas.value
  const ctx = el?.getContext('2d', { willReadFrequently: true })
  if (!el || !ctx) return
  el.width = el.height = props.resolution
  const img = new Image()
  img.onload = () => dither(ctx, img, props.resolution)
  img.src = props.src
})
</script>

<template>
  <figure class="group">
    <div class="relative aspect-square overflow-hidden border border-line bg-surface">
      <img
        :src="src"
        :alt="alt"
        width="480"
        height="480"
        class="absolute inset-0 size-full object-cover"
      >
      <canvas
        ref="canvas"
        aria-hidden="true"
        class="absolute inset-0 size-full [image-rendering:pixelated] transition-opacity duration-500 ease-out group-hover:opacity-0 motion-reduce:transition-none"
      />
    </div>
    <figcaption
      v-if="$slots.default"
      class="label mt-3 flex items-center justify-between gap-4 text-muted"
    >
      <slot />
    </figcaption>
  </figure>
</template>
