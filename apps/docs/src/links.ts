export function href(path: string) {
  const local = path.replace(/^\//, "");
  return import.meta.env.BASE_URL + local + (local.startsWith("docs/") ? "/" : "");
}
