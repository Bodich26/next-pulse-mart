type TDateFormatPreset = "shortDate" | "dateTime" | "iso";

const FORMATTERS: Record<"shortDate" | "dateTime", Intl.DateTimeFormat> = {
  shortDate: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  dateTime: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }),
};

function parseDateSafe(value: string): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDateValue(
  rawDate: string,
  preset: TDateFormatPreset,
): string {
  const parsed = parseDateSafe(rawDate);
  if (!parsed) return "";

  if (preset === "iso") {
    return parsed.toISOString();
  }

  return FORMATTERS[preset].format(parsed);
}
