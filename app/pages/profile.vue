<script setup lang="ts">
useHead({ title: 'Profile' })
useSeoMeta({
  description: 'Personal profile of Clyde Heinrich M. Lontoc (sui): education, skills, interests and hobbies.',
})

const skills = [
  { name: 'Full-Stack Web Development', note: 'Building web apps end to end, from interface to database.' },
  { name: 'Local AI & SLMs', note: 'Running and testing small language models on my own machine.' },
  { name: 'Context Engineering', note: 'Shaping what a model sees so it gives useful answers.' },
  { name: 'UI/UX Design', note: 'Interfaces that are clear, quiet and easy to use.' },
  { name: 'Linux', note: 'Where most of the tinkering happens.' },
]

const interests = ['Local AI', 'Small language models', 'Digital design', 'Linux']

const hobbies = [
  { name: 'Fortnite', note: 'My go-to game for unwinding after class.' },
  { name: 'Tinkering with Linux and local AI', note: 'Setting up machines and running models locally to see what they can do.' },
  { name: 'Digital design', note: 'Layouts, type and small visual experiments.' },
  { name: 'Side projects', note: 'Small apps built to learn something new.' },
]

const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <div>
    <header class="grid gap-10 px-5 py-12 sm:px-10 md:grid-cols-12 md:py-20">
      <div class="md:col-span-7">
        <IndexMarker index="02" label="Profile" />
        <h1 class="mt-6 text-4xl leading-[1.05] font-medium tracking-[-0.025em] sm:text-5xl">
          Personal profile
        </h1>
        <p class="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
          Who I am, where I study, what I work on and what I do for fun.
        </p>
      </div>
      <dl class="self-end border-t border-line md:col-span-5">
        <div class="flex justify-between gap-4 border-b border-line py-2.5">
          <dt class="label text-muted">
            Subject
          </dt>
          <dd class="text-right text-sm">
            Clyde Heinrich M. Lontoc
          </dd>
        </div>
        <div class="flex justify-between gap-4 border-b border-line py-2.5">
          <dt class="label text-muted">
            Program
          </dt>
          <dd class="text-right text-sm">
            BSIT
          </dd>
        </div>
        <div class="flex justify-between gap-4 border-b border-line py-2.5">
          <dt class="label text-muted">
            Sections
          </dt>
          <dd class="text-right font-mono text-sm">
            01–04
          </dd>
        </div>
      </dl>
    </header>

    <DocSection id="personal" index="01" label="Personal" title="Personal information">
      <template #lede>
        The basics, and where to find me online.
      </template>
      <dl class="border-t border-line">
        <InfoRow label="Full name">
          Clyde Heinrich M. Lontoc
        </InfoRow>
        <InfoRow label="Goes by">
          sui
        </InfoRow>
        <InfoRow label="Program">
          BS Information Technology, student
        </InfoRow>
        <InfoRow label="Location">
          Philippines
        </InfoRow>
        <InfoRow label="GitHub">
          <a
            href="https://github.com/Birdabo404"
            target="_blank"
            rel="noopener"
            class="underline decoration-line underline-offset-4 transition-colors hover:text-pine hover:decoration-pine"
          >Birdabo404 <span aria-hidden="true">↗</span></a>
        </InfoRow>
        <InfoRow label="X">
          <a
            href="https://x.com/birdabo"
            target="_blank"
            rel="noopener"
            class="underline decoration-line underline-offset-4 transition-colors hover:text-pine hover:decoration-pine"
          >@birdabo <span aria-hidden="true">↗</span></a>
        </InfoRow>
      </dl>
    </DocSection>

    <DocSection id="education" index="02" label="Education" title="Educational background">
      <article class="border border-line bg-surface">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3">
          <p class="label text-muted">
            Undergraduate
          </p>
          <p class="label flex items-center gap-2 text-pine">
            <span aria-hidden="true" class="size-1.5 bg-pine" />
            Current
          </p>
        </div>
        <div class="px-5 pt-5">
          <h3 class="text-lg font-medium tracking-tight">
            Bachelor of Science in Information Technology
          </h3>
        </div>
        <dl class="px-5 pb-2">
          <InfoRow label="College" class="last:border-b-0">
            College of Computing and Information Sciences (CCIS)
          </InfoRow>
          <InfoRow label="University" class="last:border-b-0">
            Caraga State University
          </InfoRow>
          <InfoRow label="Country" class="last:border-b-0">
            Philippines
          </InfoRow>
        </dl>
      </article>
    </DocSection>

    <DocSection id="skills" index="03" label="Skills" title="Skills and interests">
      <template #lede>
        What I work with, and what keeps pulling me back.
      </template>
      <ol class="border-t border-line">
        <li
          v-for="(skill, i) in skills"
          :key="skill.name"
          class="grid grid-cols-[3rem_1fr] gap-x-3 border-b border-line py-4 sm:grid-cols-[3rem_15rem_1fr]"
        >
          <span class="font-mono text-xs leading-6 text-muted">S-{{ pad(i) }}</span>
          <span class="text-[15px] font-medium">{{ skill.name }}</span>
          <span class="col-start-2 text-sm leading-6 text-muted sm:col-start-3">{{ skill.note }}</span>
        </li>
      </ol>
      <div class="mt-8">
        <h3 class="label text-muted">
          Interests
        </h3>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="interest in interests"
            :key="interest"
            class="rounded-[3px] border border-line bg-surface px-2.5 py-1 text-[13px]"
          >
            {{ interest }}
          </li>
        </ul>
      </div>
    </DocSection>

    <DocSection id="hobbies" index="04" label="Hobbies" title="Hobbies">
      <template #lede>
        What I do when I'm not studying.
      </template>
      <ul class="grid gap-px border border-line bg-line sm:grid-cols-2">
        <li v-for="(hobby, i) in hobbies" :key="hobby.name" class="bg-surface p-5">
          <p class="font-mono text-xs text-muted">
            H-{{ pad(i) }}
          </p>
          <p class="mt-3 text-[15px] font-medium">
            {{ hobby.name }}
          </p>
          <p class="mt-1 text-sm leading-relaxed text-muted">
            {{ hobby.note }}
          </p>
        </li>
      </ul>
    </DocSection>

    <nav
      aria-label="Page"
      class="flex items-center justify-between gap-4 border-t border-line px-5 py-6 sm:px-10"
    >
      <NuxtLink to="/" class="label text-muted transition-colors hover:text-ink">
        <span aria-hidden="true">←</span> Back to index
      </NuxtLink>
      <a href="#main" class="label text-muted transition-colors hover:text-ink">
        Top <span aria-hidden="true">↑</span>
      </a>
    </nav>
  </div>
</template>
