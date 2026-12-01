<script setup lang="ts">
/**
 * Les œufs en surimpression : des aplats d'encre riso qui se chevauchent
 * et se mélangent. La photo s'imprime dans l'encre au survol.
 */
import type { NavItem } from "~/data/navigation";

const props = defineProps<{ items: NavItem[] }>();

interface Slot {
  /** Encre de l'aplat + couleur du nom */
  ink: string;
  text: string;
  /** Cadrage de la photo dans l'œuf */
  focus: string;
  /** Position dans le nid (grand format), en % */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Hauteur du nom dans l'œuf, hors des zones de chevauchement */
  nameY: number;
  big?: boolean;
}

const slots: Slot[] = [
  { ink: "bg-brand", text: "text-white", focus: "50% 50%", x: 0, y: 9, w: 36, h: 84, nameY: 52, big: true },
  { ink: "bg-violet-500", text: "text-white", focus: "22% 50%", x: 29, y: 0, w: 27, h: 62, nameY: 33 },
  { ink: "bg-sun", text: "text-ink", focus: "45% 50%", x: 47, y: 34, w: 30, h: 66, nameY: 50 },
  { ink: "bg-riso-blue", text: "text-white", focus: "35% 50%", x: 66, y: 2, w: 25, h: 57, nameY: 34 },
  { ink: "bg-brand-300", text: "text-ink", focus: "30% 50%", x: 75, y: 42, w: 25, h: 57, nameY: 46 },
];

// La composition est placée à la main : au-delà de ses emplacements, on empile.
const isComposed = computed(() => props.items.length === slots.length);

const eggs = computed(() =>
  props.items.map((item, i) => ({ item, slot: slots[i % slots.length] }))
);

const slotStyle = (s: Slot) => ({
  "--x": `${s.x}%`,
  "--y": `${s.y}%`,
  "--w": `${s.w}%`,
  "--h": `${s.h}%`,
  "--name-y": `${s.nameY}%`,
  "--name-size": s.big ? "6.1cqi" : "5.2cqi",
});
</script>

<template>
  <div class="[container-type:inline-size]">
    <div class="nest bg-paper" :class="{ 'nest--composed': isComposed }">
      <NuxtLink
        v-for="{ item, slot } in eggs"
        :key="item.label"
        :to="item.to ?? item.href"
        :target="item.href ? '_blank' : undefined"
        class="egg block"
        :style="slotStyle(slot)"
      >
        <span class="shape absolute inset-0 overflow-hidden mix-blend-multiply" :class="slot.ink" aria-hidden="true">
          <img
            :src="item.image"
            alt=""
            loading="lazy"
            class="absolute inset-0 h-full w-full object-cover opacity-0 contrast-[1.2] grayscale transition-opacity duration-500"
            :style="{ objectPosition: slot.focus }"
          />
          <span class="absolute inset-0 mix-blend-lighten" :class="slot.ink" />
          <span class="dots absolute inset-0" />
        </span>
        <span class="label absolute inset-x-0 z-10 flex flex-col items-center gap-2 text-center">
          <span
            class="name whitespace-nowrap px-3 py-2 font-display font-black uppercase leading-[0.82] transition-colors duration-200 font-condensed"
            :class="slot.text"
            >.{{ item.label }}</span
          >
          <span
            class="whitespace-nowrap border-2 border-ink bg-paper-50 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase leading-snug text-ink"
          >
            N°{{ item.number }} ✺ {{ item.caption }}
          </span>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
/* Petit format : les œufs descendent en zigzag */
.nest {
  isolation: isolate;
  position: relative;
  display: flex;
  flex-direction: column;
}

.egg {
  position: relative;
  width: 76%;
  aspect-ratio: 4 / 5;
}

.egg + .egg {
  margin-top: -20%;
}

.egg:nth-child(even) {
  align-self: flex-end;
}

.label {
  top: 46%;
}

.name {
  font-size: 13cqi;
}

.shape,
.egg {
  border-radius: 50% / 60% 60% 40% 40%;
}

.shape {
  transition: transform 0.5s cubic-bezier(0.2, 0.9, 0.3, 1.15);
}

/* Trame qui s'épaissit vers le bas */
.dots {
  background-image: radial-gradient(rgb(23 13 36 / 0.55) 1.7px, transparent 2.2px);
  background-size: 9px 9px;
  mask-image: linear-gradient(to top, #000, transparent 34%);
}

.egg:hover .shape,
.egg:focus-visible .shape {
  transform: scale(1.05) rotate(-3deg);
}

.egg:hover img,
.egg:focus-visible img {
  /* Laisse un fond d'encre dans les hautes lumières : l'œuf garde son contour */
  opacity: 0.72;
}

.egg:hover .name,
.egg:focus-visible .name {
  @apply bg-ink text-sun;
}

@container (min-width: 30rem) {
  .egg {
    width: 56%;
  }

  .egg + .egg {
    margin-top: -36%;
  }

  .name {
    font-size: 9cqi;
  }
}

/* Grand format : la composition */
@container (min-width: 50rem) {
  .nest--composed {
    display: block;
    aspect-ratio: 1056 / 610;
  }

  .nest--composed .egg {
    position: absolute;
    left: var(--x);
    top: var(--y);
    width: var(--w);
    height: var(--h);
    margin: 0;
    aspect-ratio: auto;
  }

  .nest--composed .label {
    top: var(--name-y);
  }

  .nest--composed .name {
    font-size: var(--name-size);
  }
}
</style>
