/**
 * Whole months since the start date, as years to one decimal (4.2).
 * Call it on the server and pass the result down: the page re-renders hourly,
 * so the value stays current without a hydration mismatch.
 */
export function getYearsOfExperience(startDate: string, now = new Date()): number {
  const start = new Date(startDate);
  const months =
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 + now.getUTCMonth() - start.getUTCMonth();
  return Math.round((months * 10) / 12) / 10;
}

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "Nov 2025 - Present" */
export function formatPeriod(start: string, end: string | null, isCurrent: boolean): string {
  const last = isCurrent ? "Present" : end && monthYear.format(new Date(end));
  return [monthYear.format(new Date(start)), last].filter(Boolean).join(" - ");
}
