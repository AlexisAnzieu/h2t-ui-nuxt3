import { books } from "~/data/books";

// Recherche par titre dans le catalogue des bibliothèques de Montréal.
// Le catalogue attend un terme encodé façon formulaire, puis deux fois de plus.
const biblioLink = (title: string) => {
  const term = new URLSearchParams([["", title]]).toString().slice(1);
  const encoded = encodeURIComponent(encodeURIComponent(term));
  return `https://biblio.montreal.ca/catalogue/fr-ca/recherche-simple/simple/86/-1/${encoded}/perso?language=fr-CA`;
};

export default defineEventHandler(() =>
  books.map((book) => ({ ...book, link: biblioLink(book.title) }))
);
