export function contentSlug(id: string): string {
  return id.replace(/\.mdx?$/i, "");
}

export function formatPeriod(start: Date, end?: Date): string {
  const formatMonth = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });
  const startLabel = formatMonth(start);

  if (!end) return startLabel;

  const endLabel = formatMonth(end);
  return startLabel === endLabel ? startLabel : `${startLabel} – ${endLabel}`;
}
