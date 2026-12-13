<script setup lang="ts">
const props = withDefaults(defineProps<{ src: string, alt: string, cells?: number }>(), {
  cells: 120,
})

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
const INK = [22, 24, 22]
const PAPER = [244, 245, 242]

const canvas = ref<HTMLCanvasElement | null>(null)
const resolved = ref(false)

function dither(image: HTMLImageElement) {
  const el = canvas.value
  const ctx = el?.getContext('2d', { willReadFrequently: true })
  if (!el || !ctx) return

  const n = props.cells
  el.width = n
  el.height = n
  ctx.drawImage(image, 0, 0, n, n)

  const frame = ctx.getImageData(0, 0, n, n)
  const px = frame.data
  for (let i = 0; i < px.length; i += 4) {
    const x = (i / 4) % n
    const y = Math.floor(i / 4 / n)
    const luminance = (0.2126 * px[i]! + 0.7152 * px[i + 1]! + 0.0722 * px[i + 2]!) / 255
    const threshold = (BAYER_8[(y % 8) * 8 + (x % 8)]! + 0.5) / 64
    const tone = luminance > threshold ? PAPER : INK
    px.set([tone[0]!, tone[1]!, tone[2]!, 255], i)
  }
  ctx.putImageData(frame, 0, 0)
}

onMounted(() => {
  const image = new Image()
  image.onload = () => dither(image)
  image.src = props.src
})
</script>

<template>
  <figure>
    <button
      type="button"
      class="group relative block aspect-square w-full cursor-crosshair overflow-hidden border border-line bg-surface"
      :aria-pressed="resolved"
      @click="resolved = !resolved"
    >
      <img :src="src" :alt="alt" width="480" height="480" class="absolute inset-0 size-full">
      <span class="sr-only">(toggle dither effect)</span>
      <canvas
        ref="canvas"
        aria-hidden="true"
        class="absolute inset-0 size-full [image-rendering:pixelated] transition-opacity duration-500 ease-out group-hover:opacity-0 motion-reduce:transition-none"
        :class="{ 'opacity-0': resolved }"
      />
    </button>
    <figcaption v-if="$slots.default" class="mt-3 meta text-muted">
      <slot />
    </figcaption>
  </figure>
</template>
