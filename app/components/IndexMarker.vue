<script setup lang="ts">
defineProps<{ index: string }>()
</script>

<template>
  <span class="meta tabular-nums text-pine">{{ index }}<span class="text-faint" aria-hidden="true"> /</span></span>
</template>
