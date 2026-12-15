/** Formats a list position as a two-digit label: 0 → "01", 11 → "12". */
export function formatIndex(index) {
  return String(index + 1).padStart(2, '0')
}
