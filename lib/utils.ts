export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Format numbers with Persian digits, e.g. 1250 -> ۱٬۲۵۰ */
export function fa(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat("fa-IR", options).format(value);
}
