<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
    <dt class="label pt-0.5 text-muted">
      {{ label }}
    </dt>
    <dd class="text-[15px]">
      <slot />
    </dd>
  </div>
</template>
