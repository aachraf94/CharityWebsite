const TIME_ZONE = "Africa/Algiers";

const money = new Intl.NumberFormat("fr-DZ", {
  style: "currency",
  currency: "DZD",
  trailingZeroDisplay: "stripIfInteger",
});
const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: TIME_ZONE });
const dateTime = new Intl.DateTimeFormat("fr-FR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: TIME_ZONE,
});

export const formatMoney = (value: number) => money.format(value);
export const formatDate = (value: Date) => date.format(value);
export const formatDateTime = (value: Date) => dateTime.format(value);

/** Reads an `<input type="datetime-local">` value as Algiers time (UTC+1, no DST). */
export function parseLocalDateTime(value: string) {
  return new Date(`${value}:00+01:00`);
}

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
