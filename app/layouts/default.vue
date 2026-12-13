<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="label sr-only z-20 bg-ink px-3 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
    <SiteNav />
    <main
      id="main"
      class="mx-auto w-full max-w-6xl flex-1 border-line lg:border-x"
    >
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
