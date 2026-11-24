import prisma from "../lib/prisma.js";
import createSlug from "../lib/createSlug.js";

//CRUD

// INDEX
export async function index(req, res) {
  const books = await prisma.book.findMany();
  res.json(books);
}

//SHOW
export async function show(req, res) {
  const id = Number(req.params.id);

  const book = await prisma.book.findUnique({
    where: { id },
  });
  if (!book) {
    return res.status(404).json({ error: "Book not found!" });
  }
  res.json(book);
}

//STORE
export async function store(req, res) {
  const {
    title,
    author,
    publisher,
    publicationYear,
    pageNumber,
    price,
    description,
    cover,
    categoryId,
    isbn,
  } = req.body;

  const slug = createSlug(title, isbn);

  const newBook = await prisma.book.create({
    data: {
      title,
      author,
      publisher,
      publicationYear,
      pageNumber,
      price,
      description,
      cover,
      categoryId,
      slug,
      isbn,
    },
  });
  res.status(201).json(newBook);
}

// UPDATE (PUT)
export async function update(req, res) {
  const id = Number(req.params.id);

  const book = await prisma.book.findUnique({
    where: { id },
  });
  if (!book) {
    return res.status(404).json({ error: "Book not found!" });
  }

  const {
    title,
    author,
    publisher,
    publicationYear,
    pageNumber,
    price,
    description,
    cover,
    categoryId,
    isbn,
  } = req.body;

  const slug = createSlug(title, isbn);

  const updatedBook = await prisma.book.update({
    where: { id },
    data: {
      title,
      author,
      publisher,
      publicationYear,
      pageNumber,
      price,
      description,
      cover,
      categoryId,
      slug,
      isbn,
    },
  });
  res.json(updatedBook);
}

// MODIFY (PATCH)
export async function modify(req, res) {
  const id = Number(req.params.id);

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    return res.status(404).json({ error: "Book not found!" });
  }
  const title = req.body.title ?? book.title;
  const isbn = req.body.isbn ?? book.isbn;
  const slug = createSlug(title, isbn);

  const modifiedBook = await prisma.book.update({
    where: { id },
    data: { ...req.body, slug },
  });
  res.json(modifiedBook);
}

// DESTROY
export async function destroy(req, res) {
  const id = Number(req.params.id);

  const book = await prisma.book.findUnique({
    where: { id },
  });
  if (!book) {
    return res.status(404).json({ error: "Book not found!" });
  }

  await prisma.book.delete({
    where: { id },
  });

  res.sendStatus(204);
}
