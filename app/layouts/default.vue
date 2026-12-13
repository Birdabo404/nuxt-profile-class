<template>
  <div class="mx-auto flex min-h-dvh max-w-5xl flex-col border-line sm:border-x">
    <a
      href="#main"
      class="sr-only meta focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:bg-surface focus:px-3 focus:py-2"
    >Skip to content</a>
    <SiteNav />
    <main id="main" class="flex-1 px-5 sm:px-10">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
