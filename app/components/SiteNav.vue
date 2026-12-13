<script setup lang="ts">
const links = [
  { to: '/', index: '01', label: 'Index' },
  { to: '/profile', index: '02', label: 'Profile' },
]
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-paper">
    <nav
      aria-label="Primary"
      class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
    >
      <NuxtLink to="/" class="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          class="grid size-6 place-items-center bg-ink font-mono text-[10px] font-medium text-paper"
        >CL</span>
        <span class="text-sm font-medium tracking-tight">sui</span>
        <span class="label hidden text-muted md:inline">/ personal index</span>
      </NuxtLink>

      <ul class="flex items-center gap-1">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="group flex h-8 items-center gap-2 rounded-[3px] border border-transparent px-2.5 text-[13px] text-muted transition-colors hover:text-ink aria-[current=page]:border-line aria-[current=page]:bg-surface aria-[current=page]:text-ink"
          >
            <span class="font-mono text-[11px] group-aria-[current=page]:text-pine">{{ link.index }}</span>
            {{ link.label }}
          </NuxtLink>
        </li>
        <li class="ml-2 hidden border-l border-line pl-3 sm:block">
          <a
            href="https://github.com/Birdabo404"
            target="_blank"
            rel="noopener"
            class="label text-muted transition-colors hover:text-ink"
          >GitHub ↗</a>
        </li>
      </ul>
    </nav>
  </header>
</template>
