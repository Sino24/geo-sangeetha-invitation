// Every image you drop into  src/assets/gallery/  shows up in the photo slider automatically.
// Files are shown in filename order, so name them 01.jpg, 02.jpg, 03.jpg ...
const modules = import.meta.glob('/src/assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

export const photos: string[] = Object.keys(modules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((k) => modules[k])
