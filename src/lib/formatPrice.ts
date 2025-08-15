export function formatPrice(value: number, currency: 'RUB' | 'USD' | 'EUR' = 'RUB') {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency }).format(value);
}
