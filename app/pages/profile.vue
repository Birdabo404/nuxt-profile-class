<script setup lang="ts">
useHead({ title: 'Profile' })
useSeoMeta({
  description: 'Personal information, education, skills and hobbies of Clyde Heinrich M. Lontoc (sui).',
})

const skills = [
  { name: 'Full-Stack Web Development', note: 'Building web apps end to end, from the interface to the server and data.' },
  { name: 'Local AI & SLMs', note: 'Running and testing small language models on my own hardware.' },
  { name: 'Context Engineering', note: 'Structuring prompts, data and tools so a model has what it needs.' },
  { name: 'UI/UX Design', note: 'Layout, type and interaction for interfaces that are easy to use.' },
  { name: 'Linux', note: 'Daily use, configuration and the occasional deliberate breakage.' },
]

const interests = ['Local AI', 'Small language models', 'Linux', 'Digital design']

const hobbies = [
  { name: 'Fortnite', note: 'My go-to game for unwinding after class.' },
  { name: 'Tinkering with Linux and local AI', note: 'Trying distros, configs and small models on my own machine.' },
  { name: 'Digital design', note: 'Layouts, type and visuals, mostly for fun.' },
  { name: 'Side projects', note: 'Small builds that start as experiments and sometimes ship.' },
]

const pad = (n: number) => String(n + 1).padStart(2, '0')
</script>

<template>
  <div>
    <header class="grid gap-8 py-12 md:grid-cols-12 md:py-16">
      <div class="md:col-span-8">
        <p class="flex items-center gap-2">
          <IndexMarker index="02" />
          <span class="meta text-muted">Profile</span>
        </p>
        <h1 class="mt-5 text-[34px] leading-[1.05] font-semibold tracking-[-0.025em] sm:text-[44px]">
          Personal profile
        </h1>
        <p class="mt-4 max-w-[52ch] text-muted">
          Who I am, where I study, what I work with and what I do for fun.
        </p>
      </div>
      <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 self-end meta md:col-span-4">
        <dt class="text-muted">
          Subject
        </dt>
        <dd>C. H. M. Lontoc</dd>
        <dt class="text-muted">
          Alias
        </dt>
        <dd>sui</dd>
        <dt class="text-muted">
          Sections
        </dt>
        <dd>04</dd>
      </dl>
    </header>

    <section id="personal" class="grid scroll-mt-16 gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div class="md:col-span-4">
        <SectionHeader index="01" title="Personal information" />
      </div>
      <dl class="divide-y divide-line border border-line bg-surface md:col-span-8">
        <InfoRow label="Full name">
          Clyde Heinrich M. Lontoc
        </InfoRow>
        <InfoRow label="Goes by">
          sui
        </InfoRow>
        <InfoRow label="Status">
          BSIT student
        </InfoRow>
        <InfoRow label="Location">
          Philippines
        </InfoRow>
        <InfoRow label="GitHub">
          <a href="https://github.com/Birdabo404" target="_blank" rel="noopener" class="underline decoration-faint underline-offset-4 hover:text-pine hover:decoration-pine">Birdabo404</a>
        </InfoRow>
        <InfoRow label="X">
          <a href="https://x.com/birdabo" target="_blank" rel="noopener" class="underline decoration-faint underline-offset-4 hover:text-pine hover:decoration-pine">@birdabo</a>
        </InfoRow>
      </dl>
    </section>

    <section id="education" class="grid scroll-mt-16 gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div class="md:col-span-4">
        <SectionHeader index="02" title="Educational background" />
      </div>
      <dl class="divide-y divide-line border border-line bg-surface md:col-span-8">
        <InfoRow label="Degree">
          Bachelor of Science in Information Technology
        </InfoRow>
        <InfoRow label="College">
          College of Computing and Information Sciences (CCIS)
        </InfoRow>
        <InfoRow label="University">
          Caraga State University
        </InfoRow>
        <InfoRow label="Country">
          Philippines
        </InfoRow>
      </dl>
    </section>

    <section id="skills" class="grid scroll-mt-16 gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div class="md:col-span-4">
        <SectionHeader index="03" title="Skills and interests" />
      </div>
      <div class="md:col-span-8">
        <ul class="divide-y divide-line border border-line bg-surface">
          <li v-for="(skill, i) in skills" :key="skill.name" class="grid grid-cols-[2.5rem_1fr] gap-x-3 px-4 py-3.5">
            <span class="meta pt-px text-muted">S.{{ pad(i) }}</span>
            <div>
              <p class="font-medium">
                {{ skill.name }}
              </p>
              <p class="mt-0.5 text-[14px] text-muted">
                {{ skill.note }}
              </p>
            </div>
          </li>
        </ul>
        <p class="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span class="meta text-muted">Interests</span>
          <span>{{ interests.join(' / ') }}</span>
        </p>
      </div>
    </section>

    <section id="hobbies" class="grid scroll-mt-16 gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8">
      <div class="md:col-span-4">
        <SectionHeader index="04" title="Hobbies" />
      </div>
      <ul class="grid gap-px border border-line bg-line sm:grid-cols-2 md:col-span-8">
        <li v-for="(hobby, i) in hobbies" :key="hobby.name" class="bg-surface px-4 py-4">
          <span class="meta text-muted">H.{{ pad(i) }}</span>
          <p class="mt-2 font-medium">
            {{ hobby.name }}
          </p>
          <p class="mt-0.5 text-[14px] text-muted">
            {{ hobby.note }}
          </p>
        </li>
      </ul>
    </section>
  </div>
</template>
