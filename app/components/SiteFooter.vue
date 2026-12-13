<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="px-5 pt-16 pb-10 sm:px-10">
    <AsciiRule label="end of document" />
    <div class="mt-5 flex flex-col gap-1 meta text-muted sm:flex-row sm:justify-between">
      <p>&copy; {{ year }} Clyde Heinrich M. Lontoc</p>
      <p>Nuxt 4 / Tailwind CSS</p>
    </div>
  </footer>
</template>
