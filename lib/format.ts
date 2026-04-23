export function formatPlace(name: string, admin1?: string, country?: string) {
  return [name, admin1, country].filter(Boolean).join(", ");
}

export function formatHour(value: string) {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

export function formatDay(value: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(new Date(`${value}T12:00:00`));
}

export function formatFullTime(value: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}
