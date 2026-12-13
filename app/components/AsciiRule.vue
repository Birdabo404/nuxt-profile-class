<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <div aria-hidden="true" class="flex select-none whitespace-pre font-mono text-[12px] leading-none text-faint">
    <span>+--</span>
    <span v-if="label" class="uppercase tracking-[0.08em]">[ {{ label }} ]</span>
    <span class="min-w-0 flex-1 overflow-hidden">{{ '-'.repeat(200) }}</span>
    <span>+</span>
  </div>
</template>
