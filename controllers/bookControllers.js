import prisma from "../lib/prisma.js";
import createSlug from "../lib/createSlug.js";
import sendError from "../lib/sendError.js";
import isStringValid from "../lib/isStringValid.js";

//CRUD
export async function index(req, res) {
  const books = await prisma.book.findMany();
  res.json(books);
}

export async function show(req, res) {
  const id = Number(req.params.id);

  // validazione --> id è nr intero
  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid id");
  }

  const book = await prisma.book.findUnique({
    where: { id },
    include: { category: true },
  });

  // validazione --> deve esistere il libro
  if (!book) {
    return sendError(res, 404, "Book not found");
  }

  res.json(book);
}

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

  // validazione --> testo è stringa non vuoto
  if (
    !isStringValid(title) ||
    !isStringValid(author) ||
    !isStringValid(publisher) ||
    !isStringValid(isbn)
  ) {
    return sendError(
      res,
      400,
      "Title, author, publisher and isbn are required",
    );
  }

  // Validazione --> deve esistere la categoria
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
  });
  if (!category) {
    return sendError(res, 400, "Invalid category id");
  }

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

export async function update(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid id");
  }

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    return sendError(res, 404, "Book not found");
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

export async function modify(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid id");
  }

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    return sendError(res, 404, "Book not found");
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

  // Se è stata modificata una categoria, controlla che esista
  if (categoryId !== undefined) {
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!category) {
      return sendError(res, 400, "Invalid category id");
    }
  }

  const slug = createSlug(title ?? book.title, isbn ?? book.isbn);

  const modifiedBook = await prisma.book.update({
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

  res.json(modifiedBook);
}

export async function destroy(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return sendError(res, 400, "Invalid id");
  }

  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    return sendError(res, 404, "Book not found");
  }

  await prisma.book.delete({
    where: { id },
  });

  res.sendStatus(204);
}
