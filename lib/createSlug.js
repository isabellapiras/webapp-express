export default function createSlug(title, isbn) {
  const cleanTitle = title.trim().toLowerCase().replaceAll(" ", "-");

  return `${cleanTitle}-${isbn}`;
}
