import prisma from "../lib/prisma.js";
import createSlug from "../lib/createSlug.js";
import sendError from "../lib/sendError.js";
import isStringValid from "../lib/isStringValid.js";
import fs from "fs/promises";
import path from "path";

//CRUD
export async function index(req, res) {
  const books = await prisma.book.findMany({
    orderBy: { id: "desc" },
  });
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
    categoryId,
    isbn,
  } = req.body;

  // Il file lo prepara multer in req.file: nel DB salvo solo il percorso
  const cover = req.file ? `uploads/${req.file.filename}` : null;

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
    where: { id: Number(categoryId) },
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
      publicationYear: Number(publicationYear),
      pageNumber: pageNumber ? Number(pageNumber) : null,
      price: Number(price),
      description,
      cover,
      categoryId: Number(categoryId),
      slug,
      isbn,
    },
  });
  res.status(201).json(newBook);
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
    categoryId,
    isbn,
  } = req.body;

  // Il file lo prepara multer in req.file: nel DB salvo solo il percorso
  const cover = req.file ? `uploads/${req.file.filename}` : undefined;

  // Se uno dei campi obbligatori allora non può essere vuoto
  if (
    (title !== undefined && !isStringValid(title)) ||
    (author !== undefined && !isStringValid(author)) ||
    (publisher !== undefined && !isStringValid(publisher)) ||
    (isbn !== undefined && !isStringValid(isbn))
  ) {
    return sendError(
      res,
      400,
      "Title, author, publisher and isbn cannot be empty",
    );
  }

  // Se è stata modificata una categoria, controlla che esista
  if (categoryId !== undefined) {
    const category = await prisma.category.findUnique({
      where: { id: Number(categoryId) },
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
      publicationYear: publicationYear ? Number(publicationYear) : undefined,
      pageNumber: pageNumber ? Number(pageNumber) : undefined,
      price: price ? Number(price) : undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      description,
      cover,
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

  // Se cancello un libro con cover, cancello anche il file da public/uploads
  if (book.cover) {
    await fs.unlink(path.join(process.cwd(), "public", book.cover));
  }

  res.sendStatus(204);
}
