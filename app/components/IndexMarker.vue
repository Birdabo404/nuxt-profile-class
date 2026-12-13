<script setup lang="ts">
defineProps<{ index: string, label: string }>()
</script>

<template>
  <p class="label flex items-center gap-3 text-muted">
    <span class="text-pine">{{ index }}</span>
    <span aria-hidden="true" class="h-px w-6 bg-line" />
    <span>{{ label }}</span>
  </p>
</template>
