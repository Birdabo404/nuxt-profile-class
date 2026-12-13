<script setup lang="ts">
const year = new Date().getFullYear()
const rule = '+----'.repeat(48)
</script>

<template>
  <footer class="border-t border-line">
    <div class="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <p
        aria-hidden="true"
        class="overflow-hidden font-mono text-xs whitespace-nowrap text-ink/25 select-none"
      >
        {{ rule }}
      </p>
      <div class="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="label text-muted">
          © {{ year }} Clyde Heinrich M. Lontoc
        </p>
        <p class="label text-muted">
          Nuxt 4 · Tailwind CSS · Inter &amp; JetBrains Mono
        </p>
      </div>
    </div>
  </footer>
</template>
