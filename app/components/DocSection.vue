<script setup lang="ts">
defineProps<{ id: string, index: string, label: string, title: string }>()
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="`${id}-title`"
    class="grid gap-8 border-t border-line px-5 py-12 sm:px-10 md:grid-cols-12 md:gap-10 md:py-16"
  >
    <header class="md:col-span-4">
      <IndexMarker :index="index" :label="label" />
      <h2 :id="`${id}-title`" class="mt-4 text-xl font-medium tracking-tight">
        {{ title }}
      </h2>
      <p v-if="$slots.lede" class="mt-2 max-w-xs text-sm leading-relaxed text-muted">
        <slot name="lede" />
      </p>
    </header>
    <div class="md:col-span-8">
      <slot />
    </div>
  </section>
</template>
