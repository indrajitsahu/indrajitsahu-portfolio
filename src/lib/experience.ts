import { experienceStartDate } from "@/data/portfolio";

/**
 * Whole months since experienceStartDate, as years to one decimal (4.2).
 * Call it on the server and pass the result down: the page re-renders hourly,
 * so the value stays current without a hydration mismatch.
 */
export function getYearsOfExperience(now = new Date()): number {
  const start = new Date(experienceStartDate);
  const months =
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 + now.getUTCMonth() - start.getUTCMonth();
  return Math.round((months * 10) / 12) / 10;
}
