export function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function createSlugCandidate(title: string, hostNames: string[]) {
  const base = createSlug(title || hostNames.join(" "));
  return base || `event-${Date.now()}`;
}
