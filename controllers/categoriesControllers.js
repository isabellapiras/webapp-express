import prisma from "../lib/prisma.js";

export async function index(req, res) {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true, slug: true },
  });
  res.json(categories);
}
