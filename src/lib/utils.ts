export function formatINR(amount: number): string {
  return `â‚¹${amount.toLocaleString("en-IN")}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

