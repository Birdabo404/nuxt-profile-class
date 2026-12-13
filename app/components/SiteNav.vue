<script setup lang="ts">
const links = [
  { to: '/', index: '01', label: 'Index' },
  { to: '/profile', index: '02', label: 'Profile' },
]
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-paper">
    <div class="flex h-14 items-center justify-between px-5 sm:px-10">
      <NuxtLink to="/" class="flex items-center gap-2.5 font-mono text-[13px]" aria-label="sui, home">
        <span class="grid size-6 place-items-center bg-ink text-[11px] font-medium text-paper">CL</span>
        <span>sui</span>
      </NuxtLink>
      <nav aria-label="Primary">
        <ul class="flex items-center gap-1">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="group meta flex items-center gap-2 border border-transparent px-2.5 py-1.5 text-muted transition-colors hover:text-ink aria-[current=page]:border-line aria-[current=page]:bg-surface aria-[current=page]:text-ink"
            >
              <span class="text-faint group-aria-[current=page]:text-pine">{{ link.index }}</span>
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
