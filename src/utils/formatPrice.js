export function formatPrice(price) {
  return `${price.toLocaleString('uk-UA', { maximumFractionDigits: 2 })} грн`
}
