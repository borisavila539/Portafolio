// Convierte **texto** en <strong>. Suficiente para los textos de profile.js.
export function RichText({ text }) {
  return text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}
