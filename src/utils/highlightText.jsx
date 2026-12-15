/**
 * Turns "*word*" markers in a plain string into <em> elements, so data files
 * can highlight a word without containing markup.
 *
 *   highlightText('Make it *simple*') → ['Make it ', <em>simple</em>]
 */
export function highlightText(text) {
  return text
    .split(/\*([^*]+)\*/)
    .map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part))
}
