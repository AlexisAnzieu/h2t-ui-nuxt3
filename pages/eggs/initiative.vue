<script setup lang="ts">
useSeoMeta({
  title: "Initiative",
  ogTitle: "H2T.initiative",
  description: "Initiatives solidaires soutenues par la communauté H2T",
});

interface Initiative {
  title: string;
  /** Thématique, qui donne aussi sa couleur au flyer */
  tag: keyof typeof papers;
  description: string;
  link: string;
  linkLabel: string;
}

const initiatives: Initiative[] = [
  {
    title: "Fresque du Climat",
    tag: "Projet H2T",
    description:
      "Nous hébergeons des ateliers de la Fresque du Climat. Depuis fin 2018, l'association œuvre pour embarquer individus et organisations dans la transition, en diffusant une compréhension partagée du défi climatique, en France et dans plus de 40 pays. Le nombre de personnes sensibilisées double tous les 5 mois.",
    link: "https://fresqueduclimat.org/",
    linkLabel: "En savoir plus",
  },
  {
    title: "Killer Party",
    tag: "Projet H2T",
    description:
      "Un jeu de stratégie et de discrétion pour briser la glace en soirée : chacun reçoit une cible secrète, le dernier survivant gagne.",
    link: "https://killer.h2t.club",
    linkLabel: "Lancer une partie",
  },
  {
    title: "Brizglass",
    tag: "Projet H2T",
    description:
      "Un jeu pour apprendre à se connaître : écris trois affirmations sur toi, deux mensonges et une vérité, et laisse les autres deviner.",
    link: "https://brizglass.h2t.club",
    linkLabel: "Lancer une partie",
  },
  {
    title: "D&D craft",
    tag: "Projet H2T",
    description:
      "Une boîte à outils pour les parties de Donjons & Dragons : table virtuelle, création de personnages, bestiaire, ambiance sonore et suivi de campagne.",
    link: "https://dnd.h2t.club",
    linkLabel: "Voir le site",
  },
  {
    title: "Reve.s",
    tag: "Projet H2T",
    description:
      "Des événements musicaux où la fête rencontre l'engagement social : le billet se paie en dollars ou en temps donné à des associations.",
    link: "https://reve-s.net/",
    linkLabel: "Voir le site",
  },
  {
    title: "TiPi Festival",
    tag: "Projet H2T",
    description:
      "Un festival avec une nouvelle histoire à chaque édition, des DJ sets et des activités.",
    link: "https://tipi-festival.com/",
    linkLabel: "Voir le site",
  },
  {
    title: "Partage Club",
    tag: "Projet H2T",
    description:
      "Emprunter et prêter des objets entre voisins plutôt que de les acheter : outils, matériel de camping, électronique et plus encore.",
    link: "https://www.partage.club/",
    linkLabel: "Voir le site",
  },
  {
    title: "Santropol Roulant",
    tag: "Bénévolat",
    description:
      "Un centre alimentaire et une communauté intergénérationnelle : faire pousser, préparer et livrer de la nourriture aux Montréalais·es, pour renforcer la sécurité alimentaire et l'inclusion sociale en ville.",
    link: "https://santropolroulant.org/fr/",
    linkLabel: "Voir le site",
  },
  {
    title: "Les Compagnons Maraîchers·ères",
    tag: "Bénévolat",
    description:
      "Des équipes de volontaires de la ville, organisées et motivées, qui viennent prêter main-forte ponctuellement sur des fermes de proximité.",
    link: "https://compagnonsmaraichers.org/",
    linkLabel: "Voir le site",
  },
  {
    title: "Portrait Sonore",
    tag: "Culture",
    description:
      "Des parcours sonores à écouter en marchant : récits, témoignages, archives et musiques originales pour découvrir l'histoire des lieux, à Montréal et ailleurs.",
    link: "https://www.portraitsonore.ca/",
    linkLabel: "Voir le site",
  },
  {
    title: "Mon Plateau",
    tag: "News locales",
    description:
      "L'actualité du Plateau, du Mile End et de Milton-Parc, par et pour les gens du quartier, avec des infolettres chaque semaine.",
    link: "https://www.monplateau.info/",
    linkLabel: "Voir le site",
  },
];

// Une couleur de papier (et de scotch) par thématique
const papers = {
  "Projet H2T": { card: "bg-brand text-white", tape: "bg-sun/80", button: "secondary" },
  "Bénévolat": { card: "bg-sun text-ink", tape: "bg-paper-50/70", button: "dark" },
  "Culture": { card: "on-dark bg-riso-green text-paper", tape: "bg-sun/80", button: "sun" },
  "News locales": { card: "on-dark bg-violet-900 text-paper", tape: "bg-sun/80", button: "sun" },
} as const;
// Chaque flyer a son angle
const tilts = ["-rotate-[1.5deg]", "rotate-[1.2deg]", "rotate-[-0.8deg]", "rotate-[2deg]", "rotate-[-2deg]", "rotate-[0.8deg]"];
</script>

<template>
  <div>
    <UiPageHeader
      egg="initiative"
      :lines="['Agir local,', 'ensemble.']"
      :accent="1"
    >
      Projets et bénévolat : le tableau d'affichage des initiatives solidaires
      que la communauté porte ou soutient.
    </UiPageHeader>

    <div class="-mt-6 columns-1 gap-10 md:columns-2 xl:columns-3">
      <!-- La marge haute garde le scotch, qui dépasse, dans la même colonne -->
      <div
        v-for="(item, i) in initiatives"
        :key="item.title"
        class="break-inside-avoid pb-8 pt-6"
      >
        <article
          class="relative border-2 border-ink p-6 pt-8 shadow-hard-lg transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.02]"
          :class="[papers[item.tag].card, tilts[i % tilts.length]]"
        >
          <!-- Scotch -->
          <span
            class="absolute -top-4 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 border border-ink/10 backdrop-blur-[1px]"
            :class="papers[item.tag].tape"
            aria-hidden="true"
          />
          <UiBadge>{{ item.tag }}</UiBadge>
          <h2
            class="mt-4 hyphens-auto break-words font-display text-[2.6rem] font-black uppercase leading-[0.95] font-condensed sm:text-5xl md:text-[2.6rem] 2xl:text-5xl"
          >
            {{ item.title }}
          </h2>
          <p class="mt-4 text-[17px] font-medium leading-snug opacity-90">
            {{ item.description }}
          </p>
          <UiButton
            :href="item.link"
            new-tab
            :variant="papers[item.tag].button"
            size="sm"
            icon="arrow-up-right"
            class="mt-6"
          >
            {{ item.linkLabel }}
          </UiButton>
        </article>
      </div>
    </div>
  </div>
</template>
