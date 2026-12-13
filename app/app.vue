<script setup lang="ts">
useHead({
  titleTemplate: title => (title ? `${title} · sui` : 'sui'),
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
