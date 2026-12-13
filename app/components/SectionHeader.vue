<script setup lang="ts">
defineProps<{ index: string, title: string }>()
</script>

<template>
  <div>
    <IndexMarker :index="index" />
    <h2 class="mt-2 text-[19px] font-semibold tracking-[-0.01em]">
      {{ title }}
    </h2>
    <p v-if="$slots.default" class="mt-2 max-w-[34ch] text-[14px] text-muted">
      <slot />
    </p>
  </div>
</template>
