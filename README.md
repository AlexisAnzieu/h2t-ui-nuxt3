<div align="center">

# H2T.club

**La plateforme intra-communautaire du Plateau-Mont-Royal, à Montréal.**

Un réseau de relations bienveillantes, tissé à travers des projets communs locaux.

[**www.h2t.club**](https://www.h2t.club) · [Nous écrire](mailto:contact@h2t.club)

<img src="docs/accueil.jpg" alt="Page d'accueil de H2T.club : le menu et les œufs" width="820">

</div>

## Les œufs

Chaque projet de la communauté éclot dans son propre espace, qu'on appelle un « œuf ».

| Œuf | Ce qu'on y trouve |
| --- | --- |
| [`.initiative`](https://www.h2t.club/eggs/initiative) | Le tableau d'affichage des projets H2T, du bénévolat, de la culture et des news locales |
| [`.set dj`](https://www.h2t.club/eggs/set-dj) | Les soirées musicales enregistrées |
| [`.balados`](https://www.h2t.club/eggs/balados) | Les épisodes du balado sans filtre |
| [`.theque`](https://www.h2t.club/eggs/theque) | Les lectures de la communauté, reliées aux bibliothèques de Montréal |
| [`.sortir`](https://www.h2t.club/eggs/sortir) | Quoi faire à Montréal et au Québec |

<table>
  <tr>
    <td><img src="docs/initiative.jpg" alt="Page initiative : des affiches colorées par thématique"></td>
    <td><img src="docs/theque.jpg" alt="Page thèque : des piles de livres par thématique"></td>
  </tr>
</table>

## Pourquoi pas un groupe Facebook ?

Parce qu'ici, tes données ne sont pas à vendre. La plateforme reste indépendante, sans publicité, et son code est consultable par tout le monde.

## Démarrer

Il faut [Node.js](https://nodejs.org) 24 (voir [`.nvmrc`](.nvmrc)). Aucune variable d'environnement ni base de données n'est nécessaire.

```bash
git clone https://github.com/AlexisAnzieu/h2t-ui-nuxt3.git
cd h2t-ui-nuxt3
npm install
npm run dev
```

Le site tourne sur <http://localhost:3000>.

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run preview` | Aperçu local du build |

## Modifier le contenu

Tout le contenu est dans le code : une modification, un commit.

| Pour… | Modifier |
| --- | --- |
| Ajouter, retirer ou réordonner un œuf | [`data/navigation.ts`](data/navigation.ts), plus une page dans [`pages/eggs/`](pages/eggs) |
| Ajouter une initiative ou une thématique | [`pages/eggs/initiative.vue`](pages/eggs/initiative.vue) |
| Ajouter un livre | [`data/books.ts`](data/books.ts) (le lien vers le catalogue est généré à partir du titre) |
| Ajouter une soirée | [`pages/eggs/set-dj.vue`](pages/eggs/set-dj.vue) |
| Ajouter un épisode | [`pages/eggs/balados.vue`](pages/eggs/balados.vue) |

Le premier œuf de la liste occupe la grande tuile de l'accueil.

## Organisation

```text
assets/       Styles globaux
components/
  app/        Menu, logo, pied de page
  theque/     Livres de la thèque
  ui/         Éléments réutilisables (boutons, cartes, en-têtes…)
data/         Contenu : navigation et livres
docs/         Images de ce README
layouts/      Gabarit commun des pages
pages/        Accueil et œufs
public/       Images et fichiers statiques
server/api/   API de la thèque
```

## Sous le capot

[Nuxt 3](https://nuxt.com), [Vue 3](https://vuejs.org), TypeScript et [Tailwind CSS](https://tailwindcss.com), hébergé sur [Vercel](https://vercel.com).

Côté look : une affiche de club imprimée en risographie. Les encres, le papier et les typographies sont définis dans [`tailwind.config.ts`](tailwind.config.ts).

## Contribuer

Une idée, un bogue, un projet à afficher ? Ouvre une [issue](https://github.com/AlexisAnzieu/h2t-ui-nuxt3/issues), propose une pull request ou écris à [contact@h2t.club](mailto:contact@h2t.club).

## Licence

[MIT](LICENSE)

---

<div align="center">Codé avec ♥ à Montréal</div>
