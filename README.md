# nuxt-profile-class

A two-page personal profile site for Clyde Heinrich M. Lontoc (sui), BSIT student at the College of Computing and Information Sciences, Caraga State University.

Built with Nuxt 4, Tailwind CSS v4, and TypeScript.

## Pages

- `/` (`app/pages/index.vue`): name, short intro, dithered avatar, navigation, and a welcome message
- `/profile` (`app/pages/profile.vue`): personal info, education, skills and interests, and hobbies

## Structure

```
app/
  layouts/default.vue   shared nav and footer
  pages/                index.vue, profile.vue
  components/           SiteNav, SiteFooter, IndexMarker, DocSection, InfoRow, DitherAvatar
public/                 avatar.svg, favicon.svg, robots.txt
```

## Run locally

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```
