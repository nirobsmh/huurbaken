/** "Jan de Boer" → "JB": capitalized name parts only, so Dutch "de" / "van" are skipped. */
export function initials(name: string) {
  return name
    .split(" ")
    .filter((part) => part[0] === part[0]?.toUpperCase())
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}
