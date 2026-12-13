<script setup lang="ts">
useHead({ title: 'Index' })
useSeoMeta({
  description: 'Clyde Heinrich M. Lontoc (sui), BSIT student who builds full-stack web apps and tinkers with local AI and small language models.',
})

const header = [
  '+------------------------------------+',
  '| DOC   CL-001 / PERSONAL INDEX      |',
  '| FILE  sui.profile                  |',
  '| LOC   PHILIPPINES                  |',
  '+------------------------------------+',
].join('\n')

const contents = [
  { index: '01', title: 'Personal information', note: 'Name, location and where to find me online.', to: '/profile#personal' },
  { index: '02', title: 'Educational background', note: 'BS Information Technology at Caraga State University.', to: '/profile#education' },
  { index: '03', title: 'Skills and interests', note: 'Web development, local AI, design and Linux.', to: '/profile#skills' },
  { index: '04', title: 'Hobbies', note: 'What I do when I am not studying.', to: '/profile#hobbies' },
]

const current = [
  { label: 'Studying', text: 'BS Information Technology at CCIS, Caraga State University.' },
  { label: 'Building', text: 'Full-stack web apps and small side projects.' },
  { label: 'Tinkering', text: 'Local AI, small language models and Linux.' },
]
</script>

<template>
  <div>
    <section
      aria-labelledby="intro-title"
      class="grid gap-12 px-5 py-12 sm:px-10 md:grid-cols-12 md:gap-10 md:py-20"
    >
      <div class="md:col-span-7">
        <pre
          aria-hidden="true"
          class="font-mono text-xs leading-5 text-muted select-none"
        >{{ header }}</pre>

        <div class="mt-10 md:mt-14">
          <IndexMarker index="00" label="Welcome" />
          <p class="mt-6 text-[15px] text-muted">
            Welcome. Thanks for stopping by, this is the personal index of
          </p>
          <h1
            id="intro-title"
            class="mt-2 text-4xl leading-[1.05] font-medium tracking-[-0.025em] text-balance sm:text-5xl"
          >
            Clyde Heinrich M. Lontoc
          </h1>
          <p class="mt-3 font-mono text-sm text-muted">
            also known as <span class="text-pine">sui</span>
          </p>
          <p class="mt-8 max-w-lg text-[15px] leading-relaxed">
            I'm a BSIT student who builds full-stack web apps and tinkers with
            local AI and small language models. This site is a short record of
            who I am and what I work on.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-2">
            <NuxtLink
              to="/profile"
              class="inline-flex h-9 items-center gap-2 rounded-[3px] bg-pine px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-ink"
            >
              Read profile <span aria-hidden="true">→</span>
            </NuxtLink>
            <a
              href="https://github.com/Birdabo404"
              target="_blank"
              rel="noopener"
              class="inline-flex h-9 items-center gap-2 rounded-[3px] border border-line bg-surface px-3.5 text-[13px] font-medium transition-colors hover:border-ink"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div class="md:col-span-5 md:pt-1">
        <DitherAvatar
          src="/avatar.svg"
          alt="Monogram avatar with the initials CL"
          class="mx-auto max-w-sm md:max-w-none"
        >
          <span>Fig. 01 · Monogram</span>
          <span>Hover to resolve</span>
        </DitherAvatar>
      </div>
    </section>

    <DocSection id="contents" index="01" label="Contents" title="What's on the profile">
      <template #lede>
        Four short sections on the profile page.
      </template>
      <ol class="border-t border-line">
        <li v-for="item in contents" :key="item.index">
          <NuxtLink
            :to="item.to"
            class="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 border-b border-line py-4 transition-colors hover:bg-surface sm:px-3"
          >
            <span class="font-mono text-xs text-muted group-hover:text-pine">{{ item.index }}</span>
            <span>
              <span class="block text-[15px] font-medium">{{ item.title }}</span>
              <span class="mt-0.5 block text-sm text-muted">{{ item.note }}</span>
            </span>
            <span aria-hidden="true" class="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink">→</span>
          </NuxtLink>
        </li>
      </ol>
    </DocSection>

    <DocSection id="current" index="02" label="Currently" title="What I'm up to">
      <ul class="grid gap-px border border-line bg-line sm:grid-cols-3">
        <li v-for="item in current" :key="item.label" class="bg-surface p-5">
          <p class="label text-muted">
            {{ item.label }}
          </p>
          <p class="mt-3 text-sm leading-relaxed">
            {{ item.text }}
          </p>
        </li>
      </ul>
    </DocSection>
  </div>
</template>
