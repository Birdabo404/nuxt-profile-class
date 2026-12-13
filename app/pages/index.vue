<script setup lang="ts">
useHead({ title: 'Home' })
useSeoMeta({
  description: 'Clyde Heinrich M. Lontoc (sui), BSIT student building full-stack web apps and tinkering with local AI.',
})

const glance = [
  { label: 'Program', value: 'BS Information Technology' },
  { label: 'Focus', value: 'Full-stack web, local AI' },
  { label: 'Based in', value: 'Philippines' },
]

const contents = [
  { index: '01', label: 'Personal information', to: '/profile#personal' },
  { index: '02', label: 'Educational background', to: '/profile#education' },
  { index: '03', label: 'Skills and interests', to: '/profile#skills' },
  { index: '04', label: 'Hobbies', to: '/profile#hobbies' },
]
</script>

<template>
  <div>
    <AsciiRule label="sui / index" class="pt-10" />

    <section class="grid gap-10 py-12 md:grid-cols-12 md:gap-8 md:py-16" aria-labelledby="intro-title">
      <div class="md:col-span-7 lg:col-span-8">
        <p class="flex items-center gap-2">
          <IndexMarker index="01" />
          <span class="meta text-muted">Welcome</span>
        </p>
        <h1 id="intro-title" class="mt-5 text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] sm:text-[44px]">
          Clyde Heinrich M. Lontoc
        </h1>
        <p class="mt-3 font-mono text-[13px] text-muted">
          goes by <span class="text-ink">sui</span> &middot; BSIT student
        </p>
        <p class="mt-8 max-w-[48ch] text-[17px] leading-snug">
          Welcome, and thanks for stopping by.
        </p>
        <p class="mt-3 max-w-[56ch] text-muted">
          I'm a BSIT student who builds full-stack web apps and tinkers with local AI and small
          language models. This site is a short record of who I am and what I work on.
        </p>
        <div class="mt-8 flex flex-wrap gap-2">
          <NuxtLink
            to="/profile"
            class="inline-flex h-9 items-center gap-2 bg-pine px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-ink"
          >
            Read profile <span aria-hidden="true">&rarr;</span>
          </NuxtLink>
          <a
            href="https://github.com/Birdabo404"
            target="_blank"
            rel="noopener"
            class="inline-flex h-9 items-center gap-2 border border-line bg-surface px-3.5 text-[13px] font-medium transition-colors hover:border-ink"
          >
            GitHub <span aria-hidden="true">&nearr;</span>
          </a>
        </div>
      </div>

      <div class="max-w-[320px] md:col-span-5 md:max-w-none lg:col-span-4">
        <DitherAvatar src="/avatar.svg" alt="Monogram avatar with the initials CL">
          Fig. 1 &mdash; Avatar, 8&times;8 ordered dither. Hover or tap to resolve.
        </DitherAvatar>
      </div>
    </section>

    <section class="border-t border-line py-10" aria-label="At a glance">
      <dl class="grid divide-y divide-line border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div v-for="item in glance" :key="item.label" class="px-4 py-4">
          <dt class="meta text-muted">
            {{ item.label }}
          </dt>
          <dd class="mt-1.5 font-medium">
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </section>

    <section class="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div class="md:col-span-4">
        <SectionHeader index="02" title="Contents">
          What you'll find on the profile page.
        </SectionHeader>
      </div>
      <nav class="md:col-span-8" aria-label="Profile contents">
        <ol class="border-t border-line">
          <li v-for="item in contents" :key="item.to" class="border-b border-line">
            <NuxtLink :to="item.to" class="group flex items-baseline gap-3 py-3 transition-colors hover:text-pine">
              <span class="meta text-muted group-hover:text-pine">{{ item.index }}</span>
              <span>{{ item.label }}</span>
              <span class="mx-1 flex-1 translate-y-[-3px] border-b border-dotted border-faint" aria-hidden="true" />
              <span class="meta text-muted group-hover:text-pine">/profile</span>
            </NuxtLink>
          </li>
        </ol>
      </nav>
    </section>
  </div>
</template>
