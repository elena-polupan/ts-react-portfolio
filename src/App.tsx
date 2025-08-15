import './App.css';
import { formatPrice } from '@/lib/formatPrice';

type PriceTagProps = {
  value: number;
  currency?: 'RUB' | 'USD' | 'EUR';
};

function PriceTag({ value, currency = 'RUB' }: PriceTagProps) {
  const formatted = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency
  }).format(value);
  return <p>Цена: {formatted}</p>;
}

export default function App() {
  return (
    <main style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>TS + React старт</h1>
      <p>Мини-шаблон для портфолио. Типы: props, union, опциональные поля.</p>
<p>Формат из утилиты: {formatPrice(1990, 'USD')}</p>
      <PriceTag value={1500} />
      {/* Попробуй ошибку: <PriceTag value="1500" /> */}
    </main>
  );
}
