export function formatReadTime(minutes: number): string {
  const safeMinutes =
    Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : 1;

  return `${safeMinutes} min read`;
}
