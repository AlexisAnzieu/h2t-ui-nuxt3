<script setup lang="ts">
import type { DuotoneTone } from "~/components/ui/UiDuotone.vue";

useSeoMeta({
  title: "Sortir",
  ogTitle: "H2T.sortir",
  description: "Quoi faire à Montréal et ailleurs au Québec",
});

interface Destination {
  title: string;
  site: string;
  description: string;
  href: string;
  image: string;
  tone: DuotoneTone;
}

const destinations: Destination[] = [
  {
    title: "À Montréal",
    site: "sortir.h2t.club",
    description: "Les événements de la ville, quartier par quartier.",
    href: "https://sortir.h2t.club/fr",
    image: "/images/nav/calendar.jpg",
    tone: "violet",
  },
  {
    title: "Au Québec",
    site: "acti.quebec",
    description: "Des activités pour s'évader sans prendre l'avion.",
    href: "https://www.acti.quebec/fr",
    image: "/images/nav/initiative.jpg",
    tone: "red",
  },
];
</script>

<template>
  <div>
    <UiPageHeader egg="sortir" :lines="['On sort', 'où ?']" :accent="1">
      En ville ou plus loin : choisis ta destination.
    </UiPageHeader>

    <div class="grid gap-5 md:grid-cols-2 md:gap-6">
      <NuxtLink
        v-for="item in destinations"
        :key="item.href"
        :to="item.href"
        target="_blank"
        class="group relative block min-h-[22rem] border-2 border-ink shadow-hard-lg transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_#170D24] md:min-h-[28rem]"
      >
        <UiDuotone :src="item.image" :tone="item.tone" reveal />
        <div
          class="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent"
          aria-hidden="true"
        />
        <span
          class="absolute left-3 top-3 border-2 border-ink bg-paper-50 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
        >
          {{ item.site }}
        </span>
        <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white md:p-5">
          <div class="min-w-0">
            <h2
              class="font-display text-[clamp(2.75rem,4.8vw,5.5rem)] font-black uppercase leading-[0.9] font-condensed"
            >
              {{ item.title }}
            </h2>
            <p class="mt-3 text-lg font-medium leading-snug">
              {{ item.description }}
            </p>
          </div>
          <span
            class="grid h-11 w-11 shrink-0 place-items-center border-2 border-ink bg-sun text-ink transition-transform duration-300 group-hover:-rotate-12"
          >
            <UiIcon name="arrow-up-right" :size="20" />
          </span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
