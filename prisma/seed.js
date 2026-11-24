import prisma from "../lib/prisma.js";
import createSlug from "../lib/createSlug.js";
import { faker } from "@faker-js/faker";

// Seed logic function
async function main() {
  console.log("Seeding started");

  // Rimozione eventuali dati esistenti
  await prisma.book.deleteMany();
  await prisma.category.deleteMany();

  // Creazione categorie
  const categoryNames = [
    "Fiction",
    "Thriller",
    "Fantasy",
    "Travel",
    "Philosophy",
    "Comics",
  ];

  await prisma.category.createMany({
    data: categoryNames.map((cat) => ({
      name: cat,
      slug: cat.toLowerCase(),
    })),
  });

  // Lettura delle categorie appena create
  const categories = await prisma.category.findMany();
  console.log(categories);

  // Creazione libri
  const realBooks = [
    {
      title: "L'amore è una banana",
      author: "Paolo Nori",
      publisher: "Mondadori",
      publicationYear: 2026,
      category: "fiction",
      description:
        "In un condominio emiliano si incrociano scrittori più o meno famosi, vicini curiosi e personaggi di passaggio. Al centro c'è Bernardo Barigazzi, scrittore vedovo e padre di una ragazza dal nome insolito, finché una denuncia arriva a scompigliare tutto. Con la sua lingua parlata e ironica, Paolo Nori prova a raccontare l'amore: quello strano legame che ci tiene attaccati agli altri anche quando ci fanno arrabbiare.",
      pageNumber: 216,
      price: 18.05,
    },

    {
      title: "Fiori per Algernon",
      author: "Daniel Keyes",
      publisher: "Nord",
      publicationYear: 2025,
      pageNumber: 312,
      price: 17.0,
      isbn: "9788804668237",
      category: "fantasy",
      description:
        "Charlie Gordon ha trentadue anni, lavora in una panetteria e desidera più di ogni cosa diventare intelligente. Quando gli propongono un esperimento scientifico già provato su un topo di nome Algernon, accetta senza esitare. Un romanzo raccontato attraverso i diari del protagonista, che fa riflettere su cosa significhi davvero essere umani.",
    },
  ];

  const books = realBooks.map((book) => {
    const isbn = faker.commerce.isbn({ variant: 13, separator: "" });
    const slug = createSlug(book.title, isbn);
    const category = categories.find((cat) => cat.slug === book.category);

    return {
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      publicationYear: book.publicationYear,
      isbn,
      slug,
      categoryId: category.id,
      price: book.price,
      pageNumber: book.pageNumber,
      description: book.description,
    };
  });

  await prisma.book.createMany({
    data: books,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1); // termina il processo nel terminale
  })
  .finally(async () => {
    await prisma.$disconnect(); // chiude connessione al DB
  });
