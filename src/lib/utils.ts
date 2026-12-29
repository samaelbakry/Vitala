export { cn } from "cn"

export function formatDate(value: string | null) {
  if (!value) return "Not provided";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function displayValue(value: string | null) {
  return value?.trim() || "Not provided";
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function getCurrentMonth() {
  return new Date().toISOString().slice(0, 7);
}

export function formatMonth(month: string) {
  return new Date(`${month}-01T12:00:00`).toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    },
  );
}
