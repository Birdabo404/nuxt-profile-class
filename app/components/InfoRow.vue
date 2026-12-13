<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
    <dt class="meta pt-px text-muted">
      {{ label }}
    </dt>
    <dd class="text-ink">
      <slot />
    </dd>
  </div>
</template>
